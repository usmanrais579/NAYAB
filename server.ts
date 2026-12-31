import 'dotenv/config';
import express, { NextFunction, Request, Response } from 'express';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';
import {
  DEFAULT_POLICIES,
  SEED_BANNERS,
  SEED_CATEGORIES,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_SETTINGS,
} from './src/data/seedData.ts';
import type {
  AdminOrder,
  AdminProduct,
  AdminStoreSettings,
  Banner,
  Category,
  ContactInquiry,
  OrderStatus,
  PublicOrderReceipt,
  PublicProduct,
  PublicStoreSettings,
} from './src/types.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

interface StoreData {
  categories: Category[];
  banners: Banner[];
  products: AdminProduct[];
  orders: AdminOrder[];
  settings: AdminStoreSettings;
  inquiries: ContactInquiry[];
  nextOrderSeq: number;
  adminAuth: {
    email: string;
    passwordHash?: string;
  };
}

const DATA_DIR = path.resolve(__dirname, 'data');
const DATA_FILE = path.resolve(DATA_DIR, 'store.json');
const SESSION_SECRET =
  process.env.SESSION_SECRET || crypto.randomBytes(32).toString('hex');

function hashPassword(password: string, salt?: string): string {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, usedSalt, 64).toString('hex');
  return `${usedSalt}:${derived}`;
}

function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

function createInitialStore(): StoreData {
  return {
    categories: SEED_CATEGORIES,
    banners: SEED_BANNERS,
    products: SEED_PRODUCTS,
    orders: SEED_ORDERS,
    settings: SEED_SETTINGS,
    inquiries: [],
    nextOrderSeq: 10025,
    adminAuth: {
      email: process.env.ADMIN_EMAIL || 'collectionnayab46@gmail.com',
    },
  };
}

function loadStore(): StoreData {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    if (!fs.existsSync(DATA_FILE)) {
      const initial = createInitialStore();
      saveStore(initial);
      return initial;
    }
    const raw = fs.readFileSync(DATA_FILE, 'utf-8');
    const data = JSON.parse(raw) as StoreData;
    let mutated = false;

    // Backfill missing policies safely
    if (!data.settings) {
      data.settings = { ...SEED_SETTINGS };
      mutated = true;
    } else if (
      !data.settings.policies ||
      !data.settings.policies.privacy ||
      !data.settings.policies.returns ||
      !data.settings.policies.delivery
    ) {
      data.settings.policies = {
        privacy: data.settings.policies?.privacy || DEFAULT_POLICIES.privacy,
        returns: data.settings.policies?.returns || DEFAULT_POLICIES.returns,
        delivery: data.settings.policies?.delivery || DEFAULT_POLICIES.delivery,
      };
      mutated = true;
    }

    // Migrate legacy 'Placed on Markaz' status to 'Ordered on Markaz'
    if (Array.isArray(data.orders)) {
      for (const o of data.orders) {
        if ((o.status as string) === 'Placed on Markaz') {
          o.status = 'Ordered on Markaz';
          mutated = true;
        }
        if (Array.isArray(o.timeline)) {
          for (const t of o.timeline) {
            if ((t.status as string) === 'Placed on Markaz') {
              t.status = 'Ordered on Markaz';
              mutated = true;
            }
          }
        }
        if (o.id === 'ord-10024' && !o.courierTrackingNumber) {
          o.courierTrackingNumber = 'LEP-884120';
          mutated = true;
        }
      }
    }

    if (mutated) {
      saveStore(data);
    }
    return data;
  } catch {
    const initial = createInitialStore();
    saveStore(initial);
    return initial;
  }
}

function saveStore(data: StoreData): void {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(data, null, 2), 'utf-8');
  fs.renameSync(tmpFile, DATA_FILE);
}

let store: StoreData = loadStore();

function toPublicProduct(p: AdminProduct): PublicProduct {
  const {
    markazPrice: _mp,
    markup: _mk,
    markazUrl: _mu,
    markazNote: _mn,
    ...publicFields
  } = p;
  return publicFields;
}

function toPublicSettings(s: AdminStoreSettings): PublicStoreSettings {
  const { defaultMarkup: _dm, ...publicSettings } = s;
  return publicSettings;
}

function toPublicOrder(o: AdminOrder): PublicOrderReceipt {
  return {
    id: o.id,
    orderNumber: o.orderNumber,
    customerName: o.customerName,
    phone: o.phone,
    email: o.email,
    city: o.city,
    address: o.address,
    notes: o.notes,
    paymentMethod: o.paymentMethod,
    paymentStatus: o.paymentStatus,
    status: o.status,
    courierTrackingNumber: o.courierTrackingNumber,
    courierNote: o.courierNote,
    items: o.items.map(({ markazPrice: _mp, ...rest }) => rest),
    subtotal: o.subtotal,
    deliveryCharges: o.deliveryCharges,
    total: o.total,
    timeline: o.timeline,
    createdAt: o.createdAt,
  };
}

function normalizePhone(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (digits.startsWith('92') && digits.length === 12) {
    return `0${digits.slice(2)}`;
  }
  return digits;
}

function signToken(email: string): string {
  const payload = Buffer.from(
    JSON.stringify({ email, exp: Date.now() + 1000 * 60 * 60 * 12 })
  ).toString('base64url');
  const sig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  return `${payload}.${sig}`;
}

function verifyToken(token: string): { email: string } | null {
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payload, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', SESSION_SECRET)
    .update(payload)
    .digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expectedSig);
  if (sigBuf.length !== expBuf.length) return null;
  if (!crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(
      Buffer.from(payload, 'base64url').toString('utf-8')
    ) as { email: string; exp: number };
    if (!parsed.exp || Date.now() > parsed.exp) return null;
    return { email: parsed.email };
  } catch {
    return null;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }
  const token = authHeader.slice(7).trim();
  const session = verifyToken(token);
  if (!session) {
    res.status(401).json({ error: 'Invalid or expired session' });
    return;
  }
  next();
}

function isSafeImageRef(value: unknown): value is string {
  if (typeof value !== 'string' || !value.trim()) return false;
  const trimmed = value.trim();
  if (trimmed.startsWith('/src/assets/')) return true;
  if (/^data:image\/(png|jpeg|jpg|webp);base64,[A-Za-z0-9+/=]+$/.test(trimmed)) {
    return trimmed.length <= 4_500_000;
  }
  try {
    const u = new URL(trimmed);
    return u.protocol === 'https:' || u.protocol === 'http:';
  } catch {
    return false;
  }
}

function isEnvAdminConfigured(): boolean {
  return Boolean(process.env.ADMIN_PASSWORD && process.env.ADMIN_PASSWORD.trim().length > 0);
}

function getActiveEnvAdminEmail(): string {
  const fromEnv = process.env.ADMIN_EMAIL?.trim();
  if (fromEnv && fromEnv.includes('@')) {
    return fromEnv.toLowerCase();
  }
  return 'collectionnayab46@gmail.com';
}

function maskEmailHint(email: string): string {
  const clean = email.trim().toLowerCase();
  const atIdx = clean.indexOf('@');
  if (atIdx <= 0) return '';
  const local = clean.slice(0, atIdx);
  const domain = clean.slice(atIdx);
  const visible = local.length <= 2 ? local.slice(0, 1) : local.slice(0, 2);
  return `${visible}***${domain}`;
}

function isSafeWebUrl(value: unknown): string {
  if (typeof value !== 'string') return '';
  const trimmed = value.trim();
  if (!trimmed) return '';
  try {
    const u = new URL(trimmed);
    return u.protocol === 'https:' || u.protocol === 'http:' ? u.toString() : '';
  } catch {
    return '';
  }
}

function normalizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('03') && digits.length === 11) {
    return `92${digits.slice(1)}`;
  }
  return digits;
}

const VALID_ORDER_STATUSES: OrderStatus[] = [
  'Pending',
  'Confirmed',
  'Ordered on Markaz',
  'Shipped',
  'Delivered',
  'Cancelled',
  'Returned',
];

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '5mb' }));

  // ==========================================
  // PUBLIC API ROUTES (NEVER EXPOSE MARKAZ DATA)
  // ==========================================
  app.get('/api/public/bootstrap', (_req, res) => {
    const activeCategories = store.categories
      .filter((c) => c.active)
      .sort((a, b) => a.order - b.order)
      .map((c) => ({
        ...c,
        productCount: store.products.filter((p) => p.active && p.categoryId === c.id).length,
      }));
    const now = new Date();
    const activeBanners = store.banners
      .filter((b) => {
        if (!b.active) return false;
        if (b.startDate && /^\d{4}-\d{2}-\d{2}$/.test(b.startDate)) {
          const start = new Date(`${b.startDate}T00:00:00`);
          if (now < start) return false;
        }
        if (b.endDate && /^\d{4}-\d{2}-\d{2}$/.test(b.endDate)) {
          const end = new Date(`${b.endDate}T23:59:59.999`);
          if (now > end) return false;
        }
        return true;
      })
      .sort((a, b) => a.order - b.order);
    const activeProducts = store.products
      .filter((p) => p.active)
      .map(toPublicProduct);

    res.json({
      categories: activeCategories,
      banners: activeBanners,
      products: activeProducts,
      settings: toPublicSettings(store.settings),
    });
  });

  app.post('/api/public/orders', (req, res) => {
    const {
      customerName,
      phone,
      email,
      city,
      address,
      notes,
      paymentMethod,
      easypaisaTxnId,
      easypaisaScreenshot,
      items,
    } = req.body ?? {};

    if (typeof customerName !== 'string' || customerName.trim().length < 2) {
      res.status(400).json({ error: 'Please enter your full name.' });
      return;
    }
    const normalizedPhone = typeof phone === 'string' ? normalizePhone(phone) : '';
    if (!/^03\d{9}$/.test(normalizedPhone)) {
      res.status(400).json({ error: 'Enter a valid Pakistani mobile number (03XX-XXXXXXX).' });
      return;
    }
    if (typeof city !== 'string' || !city.trim()) {
      res.status(400).json({ error: 'Please select a delivery city.' });
      return;
    }
    if (typeof address !== 'string' || address.trim().length < 6) {
      res.status(400).json({ error: 'Please enter a complete street address.' });
      return;
    }
    if (paymentMethod !== 'COD' && paymentMethod !== 'Easypaisa') {
      res.status(400).json({ error: 'Invalid payment method.' });
      return;
    }
    if (paymentMethod === 'COD' && !store.settings.codEnabled) {
      res.status(400).json({ error: 'Cash on Delivery is currently disabled.' });
      return;
    }
    if (paymentMethod === 'Easypaisa') {
      if (!store.settings.easypaisaEnabled) {
        res.status(400).json({ error: 'Easypaisa is currently disabled.' });
        return;
      }
      if (typeof easypaisaTxnId !== 'string' || easypaisaTxnId.trim().length < 4) {
        res.status(400).json({ error: 'Please enter your Easypaisa Transaction ID.' });
        return;
      }
      if (easypaisaScreenshot && !isSafeImageRef(easypaisaScreenshot)) {
        res.status(400).json({ error: 'Invalid payment screenshot image.' });
        return;
      }
    }
    if (!Array.isArray(items) || items.length === 0) {
      res.status(400).json({ error: 'Your cart is empty.' });
      return;
    }

    // Consolidate duplicate (productId, size, color) lines before validating stock
    const consolidatedMap = new Map<
      string,
      { productId: string; size: AdminOrder['items'][number]['size']; color: string; quantity: number }
    >();
    for (const rawItem of items) {
      if (!rawItem || typeof rawItem !== 'object') {
        res.status(400).json({ error: 'Invalid cart item payload.' });
        return;
      }
      const productId = String(rawItem.productId || '');
      const product = store.products.find((p) => p.id === productId && p.active);
      if (!product) {
        res.status(400).json({ error: 'One or more products are no longer available.' });
        return;
      }
      const qty = Number(rawItem.quantity);
      if (!Number.isInteger(qty) || qty < 1 || qty > 20) {
        res.status(400).json({ error: 'Invalid item quantity.' });
        return;
      }
      const size = String(rawItem.size || '') as AdminOrder['items'][number]['size'];
      const color = String(rawItem.color || '').trim();
      const key = `${productId}::${size}::${color.toLowerCase()}`;
      const existingLine = consolidatedMap.get(key);
      if (existingLine) {
        existingLine.quantity += qty;
        if (existingLine.quantity > 20) {
          res.status(400).json({ error: 'Maximum quantity per item is 20.' });
          return;
        }
      } else {
        consolidatedMap.set(key, { productId, size, color, quantity: qty });
      }
    }

    // Validate stock and compute authoritative prices strictly from server state
    const orderItems: AdminOrder['items'] = [];
    const deductions: { product: AdminProduct; variantIdx: number; qty: number }[] = [];
    let subtotal = 0;
    let estimatedProfit = 0;

    for (const line of consolidatedMap.values()) {
      const product = store.products.find((p) => p.id === line.productId && p.active);
      if (!product) {
        res.status(400).json({ error: 'One or more products are no longer available.' });
        return;
      }

      const variantIdx = product.variants.findIndex(
        (v) =>
          v.size === line.size &&
          v.color.trim().toLowerCase() === line.color.trim().toLowerCase()
      );
      if (variantIdx === -1) {
        res.status(400).json({
          error: `${product.name} (${line.color || 'N/A'}, size ${line.size || 'N/A'}) is not available in stock.`,
        });
        return;
      }
      const variant = product.variants[variantIdx];
      if (variant.stock < line.quantity) {
        res.status(400).json({
          error:
            variant.stock === 0
              ? `${product.name} (${variant.color}, size ${variant.size}) is out of stock.`
              : `Only ${variant.stock} left in stock for ${product.name} (${variant.color}, size ${variant.size}).`,
        });
        return;
      }

      orderItems.push({
        productId: product.id,
        name: product.name,
        nameUr: product.nameUr,
        image: product.images[0] || '',
        visualKey: product.visualKey,
        size: variant.size,
        color: variant.color,
        quantity: line.quantity,
        sellingPrice: product.sellingPrice,
        markazPrice: product.markazPrice,
      });

      deductions.push({ product, variantIdx, qty: line.quantity });
      subtotal += product.sellingPrice * line.quantity;
      estimatedProfit += (product.sellingPrice - product.markazPrice) * line.quantity;
    }

    // Apply stock deductions atomically only after every line passes validation
    for (const d of deductions) {
      d.product.variants[d.variantIdx].stock -= d.qty;
      d.product.totalStock = d.product.variants.reduce((acc, v) => acc + v.stock, 0);
    }

    const deliveryCharges =
      store.settings.freeDeliveryMinimum > 0 &&
      subtotal >= store.settings.freeDeliveryMinimum
        ? 0
        : store.settings.deliveryCharges;

    const total = subtotal + deliveryCharges;
    const seq = store.nextOrderSeq++;
    const orderNumber = `NC-${seq}`;
    const now = new Date().toISOString();

    const newOrder: AdminOrder = {
      id: `ord-${seq}`,
      orderNumber,
      customerName: customerName.trim(),
      phone: `${normalizedPhone.slice(0, 4)}-${normalizedPhone.slice(4)}`,
      email: typeof email === 'string' && email.trim() ? email.trim() : undefined,
      city: city.trim(),
      address: address.trim(),
      notes: typeof notes === 'string' && notes.trim() ? notes.trim() : undefined,
      paymentMethod,
      paymentStatus: paymentMethod === 'Easypaisa' ? 'Verifying' : 'Unpaid',
      status: 'Pending',
      easypaisaTxnId:
        paymentMethod === 'Easypaisa' ? String(easypaisaTxnId).trim() : undefined,
      easypaisaScreenshot:
        paymentMethod === 'Easypaisa' && typeof easypaisaScreenshot === 'string'
          ? easypaisaScreenshot
          : undefined,
      items: orderItems,
      subtotal,
      deliveryCharges,
      total,
      estimatedProfit,
      markazPlaced: false,
      timeline: [
        {
          status: 'Pending',
          timestamp: now,
          note:
            paymentMethod === 'Easypaisa'
              ? 'Order placed with Easypaisa verification pending'
              : 'Order placed via Cash on Delivery',
        },
      ],
      createdAt: now,
    };

    store.orders.unshift(newOrder);
    saveStore(store);

    res.status(201).json({ order: toPublicOrder(newOrder) });
  });

  app.post('/api/public/orders/track', (req, res) => {
    const { orderNumber, phone } = req.body ?? {};
    if (typeof orderNumber !== 'string' || typeof phone !== 'string') {
      res.status(400).json({ error: 'Order number and phone number are required.' });
      return;
    }
    const targetOrder = orderNumber.trim().toUpperCase();
    const targetPhone = normalizePhone(phone);

    const found = store.orders.find(
      (o) =>
        o.orderNumber.toUpperCase() === targetOrder &&
        normalizePhone(o.phone) === targetPhone
    );

    if (!found) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }

    res.json({ order: toPublicOrder(found) });
  });

  app.post('/api/public/contact', (req, res) => {
    const { name, phone, email, message } = req.body ?? {};
    if (
      typeof name !== 'string' ||
      name.trim().length < 2 ||
      typeof phone !== 'string' ||
      phone.trim().length < 7 ||
      typeof message !== 'string' ||
      message.trim().length < 5
    ) {
      res.status(400).json({ error: 'Please complete your name, phone, and message.' });
      return;
    }

    const inquiry: ContactInquiry = {
      id: `inq-${Date.now()}`,
      name: name.trim(),
      phone: phone.trim(),
      email: typeof email === 'string' && email.trim() ? email.trim() : undefined,
      message: message.trim(),
      createdAt: new Date().toISOString(),
    };
    store.inquiries.unshift(inquiry);
    saveStore(store);
    res.status(201).json({ ok: true, id: inquiry.id });
  });

  // Server-side Gemini High Thinking Style & Fit Advisor
  app.post('/api/public/style-advisor', async (req, res) => {
    const { query, productId, language } = req.body ?? {};
    if (typeof query !== 'string' || query.trim().length < 3) {
      res.status(400).json({ error: 'Please describe your occasion, measurements, or styling question.' });
      return;
    }
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured yet. Please configure a Gemini API key in Settings > Secrets to use the AI Style & Fit Advisor.',
      });
      return;
    }

    const catalogSummary = store.products
      .filter((p) => p.active)
      .map(
        (p) =>
          `- ${p.name} (${p.categoryName}, Rs ${p.sellingPrice}, Sizes: ${p.sizes.join('/')}, Colors: ${p.colors.map((c) => c.name).join('/')})`
      )
      .join('\n');

    const focusedProduct = productId
      ? store.products.find((p) => p.id === productId && p.active)
      : undefined;

    const systemInstruction = `You are the senior menswear tailor and personal stylist for NAYAB COLLECTION (Pakistan).
Respond in ${language === 'ur' ? 'clear, respectful Urdu (Nastaliq script)' : 'refined, concise English'}.
Help customers with:
1) Exact Pakistani menswear sizing (S/M/L/XL/XXL chest, shoulder, kurta length, waist mapping) based on their height, weight, or fit preference.
2) Occasion-specific outfit pairing (Jummah, Nikah, Walima, Eid, Corporate Office, Winter travel) using ONLY the real NAYAB COLLECTION catalog items listed below.
3) Fabric suitability for Pakistan's climate (Karachi humidity vs Lahore/Islamabad winter).
Never mention internal supplier names or wholesale costs. Keep your recommendation practical, well-structured, and under 220 words.

NAYAB COLLECTION ACTIVE CATALOG:
${catalogSummary}`;

    const prompt = focusedProduct
      ? `Customer is viewing: ${focusedProduct.name} (Rs ${focusedProduct.sellingPrice}, ${focusedProduct.fabricCare}).\nCustomer question: ${query.trim()}`
      : `Customer question: ${query.trim()}`;

    try {
      const ai = new GoogleGenAI({
        apiKey,
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build',
          },
        },
      });

      const response = await ai.models.generateContent({
        model: 'gemini-4-hydrogen',
        contents: prompt,
        config: {
          systemInstruction,
          thinkingConfig: {
            thinkingLevel: ThinkingLevel.HIGH,
          },
        },
      });

      res.json({ advice: response.text || 'Unable to generate styling advice right now.' });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'AI service error';
      res.status(502).json({
        error: `AI Style Advisor unavailable: ${message}`,
      });
    }
  });

  // ==========================================
  // ADMIN AUTH ROUTES
  // ==========================================
  app.get('/api/admin/auth/status', (_req, res) => {
    const managedByEnv = isEnvAdminConfigured();
    const needsSetup = !managedByEnv && !store.adminAuth.passwordHash;
    const activeEmail = managedByEnv ? getActiveEnvAdminEmail() : store.adminAuth.email;
    res.json({
      needsSetup,
      managedByEnv,
      adminEmailHint: needsSetup ? store.adminAuth.email : maskEmailHint(activeEmail),
    });
  });

  app.post('/api/admin/auth/setup', (req, res) => {
    if (isEnvAdminConfigured() || store.adminAuth.passwordHash) {
      res.status(409).json({ error: 'Admin account is already configured.' });
      return;
    }
    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || !email.includes('@')) {
      res.status(400).json({ error: 'Valid email is required.' });
      return;
    }
    if (typeof password !== 'string' || password.length < 6) {
      res.status(400).json({ error: 'Password must be at least 6 characters.' });
      return;
    }
    store.adminAuth = {
      email: email.trim().toLowerCase(),
      passwordHash: hashPassword(password),
    };
    saveStore(store);
    const token = signToken(store.adminAuth.email);
    res.json({ token, email: store.adminAuth.email });
  });

  app.post('/api/admin/auth/login', (req, res) => {
    const { email, password } = req.body ?? {};
    if (typeof email !== 'string' || typeof password !== 'string') {
      res.status(400).json({ error: 'Email and password are required.' });
      return;
    }

    const inputEmail = email.trim().toLowerCase();

    if (isEnvAdminConfigured()) {
      const expectedEmail = getActiveEnvAdminEmail();
      const expectedPassword = process.env.ADMIN_PASSWORD || '';
      const emailOk = inputEmail === expectedEmail;
      const passBuf = Buffer.from(password);
      const expBuf = Buffer.from(expectedPassword);
      const passOk =
        passBuf.length === expBuf.length && crypto.timingSafeEqual(passBuf, expBuf);

      if (!emailOk || !passOk) {
        res.status(401).json({
          error: emailOk
            ? 'Incorrect password. Check ADMIN_PASSWORD in Secrets.'
            : `Email does not match the active admin email (${maskEmailHint(expectedEmail)}).`,
        });
        return;
      }
      res.json({ token: signToken(expectedEmail), email: expectedEmail });
      return;
    }

    if (!store.adminAuth.passwordHash) {
      res.status(400).json({ error: 'Admin password not initialized yet.' });
      return;
    }

    if (
      inputEmail !== store.adminAuth.email.toLowerCase() ||
      !verifyPassword(password, store.adminAuth.passwordHash)
    ) {
      res.status(401).json({ error: 'Invalid email or password' });
      return;
    }

    res.json({ token: signToken(store.adminAuth.email), email: store.adminAuth.email });
  });

  app.get('/api/admin/auth/me', requireAdmin, (_req, res) => {
    const activeEmail = isEnvAdminConfigured()
      ? getActiveEnvAdminEmail()
      : store.adminAuth.email;
    res.json({ ok: true, email: activeEmail });
  });

  app.post('/api/admin/auth/change-password', requireAdmin, (req, res) => {
    if (isEnvAdminConfigured()) {
      res.status(400).json({
        error: 'Password is managed via ADMIN_PASSWORD environment variable.',
      });
      return;
    }
    const { currentPassword, newPassword } = req.body ?? {};
    if (typeof currentPassword !== 'string' || typeof newPassword !== 'string') {
      res.status(400).json({ error: 'Current and new passwords are required.' });
      return;
    }
    if (newPassword.length < 6) {
      res.status(400).json({ error: 'New password must be at least 6 characters.' });
      return;
    }
    if (
      !store.adminAuth.passwordHash ||
      !verifyPassword(currentPassword, store.adminAuth.passwordHash)
    ) {
      res.status(401).json({ error: 'Current password is incorrect.' });
      return;
    }
    store.adminAuth.passwordHash = hashPassword(newPassword);
    saveStore(store);
    res.json({ ok: true });
  });

  // ==========================================
  // PROTECTED ADMIN API ROUTES
  // ==========================================
  app.get('/api/admin/bootstrap', requireAdmin, (_req, res) => {
    const categories = [...store.categories]
      .sort((a, b) => a.order - b.order)
      .map((c) => ({
        ...c,
        productCount: store.products.filter((p) => p.categoryId === c.id).length,
      }));
    res.json({
      categories,
      banners: [...store.banners].sort((a, b) => a.order - b.order),
      products: store.products,
      orders: store.orders,
      settings: store.settings,
      inquiries: store.inquiries,
    });
  });

  app.get('/api/admin/analytics', requireAdmin, (req, res) => {
    const range = String(req.query.range || '30d');
    const now = Date.now();
    const cutoff =
      range === 'today'
        ? now - 24 * 60 * 60 * 1000
        : range === '7d'
        ? now - 7 * 24 * 60 * 60 * 1000
        : now - 30 * 24 * 60 * 60 * 1000;

    const filteredOrders = store.orders.filter(
      (o) => new Date(o.createdAt).getTime() >= cutoff
    );
    const activeOrders = filteredOrders.filter(
      (o) => o.status !== 'Cancelled' && o.status !== 'Returned'
    );

    const totalOrders = filteredOrders.length;
    const pendingOrders = filteredOrders.filter((o) => o.status === 'Pending').length;
    const totalSales = activeOrders.reduce((sum, o) => sum + o.total, 0);
    const estimatedProfit = activeOrders.reduce(
      (sum, o) => sum + o.estimatedProfit,
      0
    );

    // Build 7-bucket sales series
    const buckets: { label: string; sales: number; orders: number }[] = [];
    const numBuckets = range === 'today' ? 6 : range === '7d' ? 7 : 6;
    const stepMs =
      range === 'today'
        ? 4 * 60 * 60 * 1000
        : range === '7d'
        ? 24 * 60 * 60 * 1000
        : 5 * 24 * 60 * 60 * 1000;

    for (let i = numBuckets - 1; i >= 0; i--) {
      const end = now - i * stepMs;
      const start = end - stepMs;
      const inBucket = activeOrders.filter((o) => {
        const t = new Date(o.createdAt).getTime();
        return t > start && t <= end;
      });
      const d = new Date(end);
      const label =
        range === 'today'
          ? `${d.getHours().toString().padStart(2, '0')}:00`
          : d.toLocaleDateString('en-PK', { month: 'short', day: 'numeric' });
      buckets.push({
        label,
        sales: inBucket.reduce((s, o) => s + o.total, 0),
        orders: inBucket.length,
      });
    }

    const ordersByStatus = VALID_ORDER_STATUSES.map((status) => ({
      status,
      count: filteredOrders.filter((o) => o.status === status).length,
    }));

    const productSalesMap = new Map<
      string,
      { id: string; name: string; unitsSold: number; revenue: number }
    >();
    for (const o of activeOrders) {
      for (const item of o.items) {
        const cur = productSalesMap.get(item.productId) || {
          id: item.productId,
          name: item.name,
          unitsSold: 0,
          revenue: 0,
        };
        cur.unitsSold += item.quantity;
        cur.revenue += item.sellingPrice * item.quantity;
        productSalesMap.set(item.productId, cur);
      }
    }

    const topProducts = Array.from(productSalesMap.values())
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, 5);

    const lowStockProducts = store.products
      .filter((p) => p.totalStock <= 10)
      .sort((a, b) => a.totalStock - b.totalStock)
      .map((p) => ({
        id: p.id,
        name: p.name,
        totalStock: p.totalStock,
        categoryName: p.categoryName,
      }));

    res.json({
      totalOrders,
      pendingOrders,
      totalSales,
      estimatedProfit,
      salesSeries: buckets,
      ordersByStatus,
      topProducts,
      lowStockProducts,
      recentOrders: store.orders.slice(0, 5),
    });
  });

  // Admin Products CRUD
  app.post('/api/admin/products', requireAdmin, (req, res) => {
    const body = req.body ?? {};
    if (typeof body.name !== 'string' || body.name.trim().length < 2) {
      res.status(400).json({ error: 'Product English name is required.' });
      return;
    }
    const markazPrice = Number(body.markazPrice);
    const markup = Number(body.markup ?? store.settings.defaultMarkup);
    if (!Number.isFinite(markazPrice) || markazPrice < 0) {
      res.status(400).json({ error: 'Valid Markaz price is required.' });
      return;
    }
    const sellingPrice = Math.round(markazPrice + (Number.isFinite(markup) ? markup : 300));
    const category = store.categories.find((c) => c.id === body.categoryId) || store.categories[0];

    const slugBase = body.name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
    const id = `prod-${Date.now()}`;
    const variants = Array.isArray(body.variants)
      ? body.variants.map((v: { size: AdminProduct['sizes'][number]; color: string; stock?: number }) => ({
          size: v.size,
          color: String(v.color || 'Standard').trim(),
          stock: Math.max(0, Math.round(Number(v.stock) || 0)),
        }))
      : [];
    const totalStock = variants.reduce(
      (sum: number, v: { stock: number }) => sum + v.stock,
      0
    );

    const product: AdminProduct = {
      id,
      slug: `${slugBase}-${id.slice(-4)}`,
      name: body.name.trim(),
      nameUr: String(body.nameUr || body.name).trim(),
      categoryId: category.id,
      categoryName: category.name,
      categoryNameUr: category.nameUr,
      description: String(body.description || '').trim(),
      descriptionUr: String(body.descriptionUr || '').trim(),
      fabricCare: String(body.fabricCare || '100% Cotton · Gentle wash.').trim(),
      fabricCareUr: String(body.fabricCareUr || '100% کاٹن · ہلکی دھلائی۔').trim(),
      images: Array.isArray(body.images) ? body.images.filter(isSafeImageRef) : [],
      visualKey: String(body.visualKey || category.visualKey || 'kurta'),
      markazPrice,
      markup,
      sellingPrice,
      oldPrice: body.oldPrice ? Number(body.oldPrice) : undefined,
      markazUrl: isSafeWebUrl(body.markazUrl),
      markazNote: String(body.markazNote || '').trim(),
      colors: Array.isArray(body.colors) && body.colors.length > 0
        ? body.colors
        : [{ name: 'Classic Navy', nameUr: 'نیوی', hex: '#0F1B2D' }],
      sizes: Array.isArray(body.sizes) && body.sizes.length > 0 ? body.sizes : ['M', 'L', 'XL'],
      variants,
      totalStock,
      featured: Boolean(body.featured),
      newArrival: Boolean(body.newArrival),
      bestSeller: Boolean(body.bestSeller),
      active: body.active !== false,
      createdAt: new Date().toISOString(),
    };

    store.products.unshift(product);
    saveStore(store);
    res.status(201).json({ product });
  });

  app.put('/api/admin/products/:id', requireAdmin, (req, res) => {
    const idx = store.products.findIndex((p) => p.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    const existing = store.products[idx];
    const body = req.body ?? {};
    const markazPrice =
      body.markazPrice !== undefined ? Number(body.markazPrice) : existing.markazPrice;
    const markup = body.markup !== undefined ? Number(body.markup) : existing.markup;
    const sellingPrice = Math.round(markazPrice + markup);
    const category =
      store.categories.find((c) => c.id === body.categoryId) ||
      store.categories.find((c) => c.id === existing.categoryId) ||
      store.categories[0];

    const variants = Array.isArray(body.variants)
      ? body.variants.map((v: { size: AdminProduct['sizes'][number]; color: string; stock?: number }) => ({
          size: v.size,
          color: String(v.color || 'Standard').trim(),
          stock: Math.max(0, Math.round(Number(v.stock) || 0)),
        }))
      : existing.variants;
    const totalStock = variants.reduce(
      (sum: number, v: { stock: number }) => sum + v.stock,
      0
    );

    const updated: AdminProduct = {
      ...existing,
      name: typeof body.name === 'string' ? body.name.trim() : existing.name,
      nameUr: typeof body.nameUr === 'string' ? body.nameUr.trim() : existing.nameUr,
      categoryId: category.id,
      categoryName: category.name,
      categoryNameUr: category.nameUr,
      description:
        typeof body.description === 'string'
          ? body.description.trim()
          : existing.description,
      descriptionUr:
        typeof body.descriptionUr === 'string'
          ? body.descriptionUr.trim()
          : existing.descriptionUr,
      fabricCare:
        typeof body.fabricCare === 'string'
          ? body.fabricCare.trim()
          : existing.fabricCare,
      fabricCareUr:
        typeof body.fabricCareUr === 'string'
          ? body.fabricCareUr.trim()
          : existing.fabricCareUr,
      images: Array.isArray(body.images)
        ? body.images.filter(isSafeImageRef)
        : existing.images,
      markazPrice,
      markup,
      sellingPrice,
      oldPrice:
        body.oldPrice === '' || body.oldPrice === null
          ? undefined
          : body.oldPrice !== undefined
          ? Number(body.oldPrice)
          : existing.oldPrice,
      markazUrl:
        body.markazUrl !== undefined ? isSafeWebUrl(body.markazUrl) : existing.markazUrl,
      markazNote:
        typeof body.markazNote === 'string'
          ? body.markazNote.trim()
          : existing.markazNote,
      colors: Array.isArray(body.colors) ? body.colors : existing.colors,
      sizes: Array.isArray(body.sizes) ? body.sizes : existing.sizes,
      variants,
      totalStock,
      featured: body.featured !== undefined ? Boolean(body.featured) : existing.featured,
      newArrival:
        body.newArrival !== undefined ? Boolean(body.newArrival) : existing.newArrival,
      bestSeller:
        body.bestSeller !== undefined ? Boolean(body.bestSeller) : existing.bestSeller,
      active: body.active !== undefined ? Boolean(body.active) : existing.active,
    };

    store.products[idx] = updated;
    saveStore(store);
    res.json({ product: updated });
  });

  app.delete('/api/admin/products/:id', requireAdmin, (req, res) => {
    const before = store.products.length;
    store.products = store.products.filter((p) => p.id !== req.params.id);
    if (store.products.length === before) {
      res.status(404).json({ error: 'Product not found.' });
      return;
    }
    saveStore(store);
    res.json({ ok: true });
  });

  // Admin Orders Update
  app.put('/api/admin/orders/:id', requireAdmin, (req, res) => {
    const order = store.orders.find((o) => o.id === req.params.id);
    if (!order) {
      res.status(404).json({ error: 'Order not found.' });
      return;
    }
    const {
      status,
      paymentStatus,
      markazPlaced,
      markazOrderNumber,
      internalNotes,
      courierTrackingNumber,
      courierNote,
    } = req.body ?? {};

    if (status && VALID_ORDER_STATUSES.includes(status) && status !== order.status) {
      order.status = status;
      order.timeline.push({
        status,
        timestamp: new Date().toISOString(),
        note: typeof courierNote === 'string' && courierNote.trim() ? courierNote.trim() : undefined,
      });
    }
    if (
      paymentStatus === 'Paid' ||
      paymentStatus === 'Unpaid' ||
      paymentStatus === 'Verifying'
    ) {
      order.paymentStatus = paymentStatus;
    }
    if (markazPlaced !== undefined) {
      order.markazPlaced = Boolean(markazPlaced);
    }
    if (typeof markazOrderNumber === 'string') {
      order.markazOrderNumber = markazOrderNumber.trim();
    }
    if (typeof internalNotes === 'string') {
      order.internalNotes = internalNotes.trim();
    }
    if (typeof courierTrackingNumber === 'string') {
      order.courierTrackingNumber = courierTrackingNumber.trim();
    }
    if (typeof courierNote === 'string') {
      order.courierNote = courierNote.trim();
    }

    saveStore(store);
    res.json({ order });
  });

  // Admin Categories CRUD + Reorder
  app.post('/api/admin/categories', requireAdmin, (req, res) => {
    const { name, nameUr, image, active } = req.body ?? {};
    if (typeof name !== 'string' || !name.trim()) {
      res.status(400).json({ error: 'Category name is required.' });
      return;
    }
    const id = `cat-${Date.now()}`;
    const cat: Category = {
      id,
      slug: name
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/(^-|-$)/g, ''),
      name: name.trim(),
      nameUr: typeof nameUr === 'string' && nameUr.trim() ? nameUr.trim() : name.trim(),
      image: isSafeImageRef(image) ? image : '',
      visualKey: 'kurta',
      order: store.categories.length + 1,
      active: active !== false,
    };
    store.categories.push(cat);
    saveStore(store);
    res.status(201).json({ category: cat });
  });

  app.put('/api/admin/categories/reorder', requireAdmin, (req, res) => {
    const { orderedIds } = req.body ?? {};
    if (!Array.isArray(orderedIds)) {
      res.status(400).json({ error: 'orderedIds array required.' });
      return;
    }
    orderedIds.forEach((id, index) => {
      const cat = store.categories.find((c) => c.id === id);
      if (cat) cat.order = index + 1;
    });
    store.categories.sort((a, b) => a.order - b.order);
    saveStore(store);
    res.json({ categories: store.categories });
  });

  app.put('/api/admin/categories/:id', requireAdmin, (req, res) => {
    const cat = store.categories.find((c) => c.id === req.params.id);
    if (!cat) {
      res.status(404).json({ error: 'Category not found.' });
      return;
    }
    const { name, nameUr, image, active } = req.body ?? {};
    if (typeof name === 'string' && name.trim()) cat.name = name.trim();
    if (typeof nameUr === 'string' && nameUr.trim()) cat.nameUr = nameUr.trim();
    if (image !== undefined) cat.image = isSafeImageRef(image) ? image : '';
    if (active !== undefined) cat.active = Boolean(active);

    // Sync category name on products
    store.products.forEach((p) => {
      if (p.categoryId === cat.id) {
        p.categoryName = cat.name;
        p.categoryNameUr = cat.nameUr;
      }
    });
    saveStore(store);
    res.json({ category: cat });
  });

  app.delete('/api/admin/categories/:id', requireAdmin, (req, res) => {
    store.categories = store.categories.filter((c) => c.id !== req.params.id);
    saveStore(store);
    res.json({ ok: true });
  });

  // Admin Banners CRUD
  app.post('/api/admin/banners', requireAdmin, (req, res) => {
    const b = req.body ?? {};
    if (typeof b.heading !== 'string' || !b.heading.trim()) {
      res.status(400).json({ error: 'Banner heading is required.' });
      return;
    }
    const banner: Banner = {
      id: `banner-${Date.now()}`,
      heading: b.heading.trim(),
      headingUr: String(b.headingUr || b.heading).trim(),
      subtext: String(b.subtext || '').trim(),
      subtextUr: String(b.subtextUr || '').trim(),
      buttonText: String(b.buttonText || 'Shop Now').trim(),
      buttonTextUr: String(b.buttonTextUr || 'خریداری کریں').trim(),
      buttonLink: String(b.buttonLink || '/shop').trim(),
      desktopImage: isSafeImageRef(b.desktopImage)
        ? b.desktopImage
        : '/src/assets/images/hero_menswear_kurta_1796525872258.jpg',
      mobileImage: isSafeImageRef(b.mobileImage)
        ? b.mobileImage
        : isSafeImageRef(b.desktopImage)
        ? b.desktopImage
        : '/src/assets/images/hero_menswear_kurta_1796525872258.jpg',
      order: Number(b.order || store.banners.length + 1),
      startDate: b.startDate || undefined,
      endDate: b.endDate || undefined,
      active: b.active !== false,
    };
    store.banners.push(banner);
    saveStore(store);
    res.status(201).json({ banner });
  });

  app.put('/api/admin/banners/:id', requireAdmin, (req, res) => {
    const idx = store.banners.findIndex((x) => x.id === req.params.id);
    if (idx === -1) {
      res.status(404).json({ error: 'Banner not found.' });
      return;
    }
    const existing = store.banners[idx];
    const b = req.body ?? {};
    store.banners[idx] = {
      ...existing,
      heading: typeof b.heading === 'string' ? b.heading.trim() : existing.heading,
      headingUr: typeof b.headingUr === 'string' ? b.headingUr.trim() : existing.headingUr,
      subtext: typeof b.subtext === 'string' ? b.subtext.trim() : existing.subtext,
      subtextUr: typeof b.subtextUr === 'string' ? b.subtextUr.trim() : existing.subtextUr,
      buttonText: typeof b.buttonText === 'string' ? b.buttonText.trim() : existing.buttonText,
      buttonTextUr:
        typeof b.buttonTextUr === 'string' ? b.buttonTextUr.trim() : existing.buttonTextUr,
      buttonLink: typeof b.buttonLink === 'string' ? b.buttonLink.trim() : existing.buttonLink,
      desktopImage: isSafeImageRef(b.desktopImage)
        ? b.desktopImage
        : existing.desktopImage,
      mobileImage: isSafeImageRef(b.mobileImage)
        ? b.mobileImage
        : existing.mobileImage,
      order: b.order !== undefined ? Number(b.order) : existing.order,
      startDate:
        b.startDate === '' || b.startDate === null
          ? undefined
          : typeof b.startDate === 'string'
          ? b.startDate
          : existing.startDate,
      endDate:
        b.endDate === '' || b.endDate === null
          ? undefined
          : typeof b.endDate === 'string'
          ? b.endDate
          : existing.endDate,
      active: b.active !== undefined ? Boolean(b.active) : existing.active,
    };
    saveStore(store);
    res.json({ banner: store.banners[idx] });
  });

  app.delete('/api/admin/banners/:id', requireAdmin, (req, res) => {
    store.banners = store.banners.filter((b) => b.id !== req.params.id);
    saveStore(store);
    res.json({ ok: true });
  });

  // Admin Settings
  app.put('/api/admin/settings', requireAdmin, (req, res) => {
    const s = req.body ?? {};
    const existingPolicies = store.settings.policies || DEFAULT_POLICIES;
    const todayIso = new Date().toISOString().slice(0, 10);

    const mergePolicy = (
      key: 'privacy' | 'returns' | 'delivery',
      input: unknown
    ) => {
      const prev = existingPolicies[key] || DEFAULT_POLICIES[key];
      if (!input || typeof input !== 'object') return prev;
      const p = input as Record<string, unknown>;
      const title = typeof p.title === 'string' ? p.title.trim() : prev.title;
      const titleUr = typeof p.titleUr === 'string' ? p.titleUr.trim() : prev.titleUr;
      const content = typeof p.content === 'string' ? p.content.trim() : prev.content;
      const contentUr =
        typeof p.contentUr === 'string' ? p.contentUr.trim() : prev.contentUr;
      const changed =
        title !== prev.title ||
        titleUr !== prev.titleUr ||
        content !== prev.content ||
        contentUr !== prev.contentUr;
      return {
        title: title || prev.title,
        titleUr: titleUr || prev.titleUr,
        content,
        contentUr,
        updatedAt: changed ? todayIso : prev.updatedAt,
      };
    };

    const nextWhatsapp =
      typeof s.whatsapp === 'string'
        ? normalizeWhatsappNumber(s.whatsapp) || store.settings.whatsapp
        : store.settings.whatsapp;

    store.settings = {
      ...store.settings,
      storeName: typeof s.storeName === 'string' ? s.storeName.trim() : store.settings.storeName,
      tagline: typeof s.tagline === 'string' ? s.tagline.trim() : store.settings.tagline,
      taglineUr: typeof s.taglineUr === 'string' ? s.taglineUr.trim() : store.settings.taglineUr,
      defaultMarkup:
        s.defaultMarkup !== undefined
          ? Math.max(0, Number(s.defaultMarkup))
          : store.settings.defaultMarkup,
      deliveryCharges:
        s.deliveryCharges !== undefined
          ? Math.max(0, Number(s.deliveryCharges))
          : store.settings.deliveryCharges,
      freeDeliveryMinimum:
        s.freeDeliveryMinimum !== undefined
          ? Math.max(0, Number(s.freeDeliveryMinimum))
          : store.settings.freeDeliveryMinimum,
      codEnabled: s.codEnabled !== undefined ? Boolean(s.codEnabled) : store.settings.codEnabled,
      easypaisaEnabled:
        s.easypaisaEnabled !== undefined
          ? Boolean(s.easypaisaEnabled)
          : store.settings.easypaisaEnabled,
      easypaisaTitle:
        typeof s.easypaisaTitle === 'string'
          ? s.easypaisaTitle.trim()
          : store.settings.easypaisaTitle,
      easypaisaNumber:
        typeof s.easypaisaNumber === 'string'
          ? s.easypaisaNumber.trim()
          : store.settings.easypaisaNumber,
      easypaisaInstructions:
        typeof s.easypaisaInstructions === 'string'
          ? s.easypaisaInstructions.trim()
          : store.settings.easypaisaInstructions,
      easypaisaInstructionsUr:
        typeof s.easypaisaInstructionsUr === 'string'
          ? s.easypaisaInstructionsUr.trim()
          : store.settings.easypaisaInstructionsUr,
      phone: typeof s.phone === 'string' ? s.phone.trim() : store.settings.phone,
      whatsapp: nextWhatsapp,
      email: typeof s.email === 'string' ? s.email.trim() : store.settings.email,
      address: typeof s.address === 'string' ? s.address.trim() : store.settings.address,
      addressUr: typeof s.addressUr === 'string' ? s.addressUr.trim() : store.settings.addressUr,
      workingHours:
        typeof s.workingHours === 'string'
          ? s.workingHours.trim()
          : store.settings.workingHours,
      workingHoursUr:
        typeof s.workingHoursUr === 'string'
          ? s.workingHoursUr.trim()
          : store.settings.workingHoursUr,
      socialInstagram:
        s.socialInstagram !== undefined
          ? isSafeWebUrl(s.socialInstagram)
          : store.settings.socialInstagram,
      socialFacebook:
        s.socialFacebook !== undefined
          ? isSafeWebUrl(s.socialFacebook)
          : store.settings.socialFacebook,
      policies: {
        privacy: mergePolicy('privacy', s.policies?.privacy),
        returns: mergePolicy('returns', s.policies?.returns),
        delivery: mergePolicy('delivery', s.policies?.delivery),
      },
    };
    saveStore(store);
    res.json({ settings: store.settings });
  });

  // ==========================================
  // VITE / STATIC SPA SERVING
  // ==========================================
  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  const PORT = 3000;
  app.listen(PORT, '0.0.0.0', () => {
    console.log(`NAYAB COLLECTION server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
