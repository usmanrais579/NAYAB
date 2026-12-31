import React, { createContext, useContext, useEffect, useState } from 'react';
import { TRANSLATIONS } from '../i18n/translations';
import type {
  Banner,
  CartItem,
  Category,
  Language,
  PublicOrderReceipt,
  PublicProduct,
  PublicStoreSettings,
  SizeOption,
} from '../types';

interface StoreContextValue {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  categories: Category[];
  banners: Banner[];
  products: PublicProduct[];
  settings: PublicStoreSettings | null;
  loading: boolean;
  refreshPublicData: () => Promise<void>;
  cart: CartItem[];
  addToCart: (product: PublicProduct, size: SizeOption, colorName: string, colorHex: string, qty?: number) => void;
  updateCartQty: (productId: string, size: SizeOption, color: string, qty: number) => void;
  removeFromCart: (productId: string, size: SizeOption, color: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  lastPlacedOrder: PublicOrderReceipt | null;
  setLastPlacedOrder: (order: PublicOrderReceipt | null) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  adminToken: string | null;
  adminEmail: string | null;
  setAdminSession: (token: string | null, email?: string | null) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const CART_STORAGE_KEY = 'nayab_cart_v1';
const LANG_STORAGE_KEY = 'nayab_lang_v1';

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      return saved === 'ur' ? 'ur' : 'en';
    } catch {
      return 'en';
    }
  });

  const [categories, setCategories] = useState<Category[]>([]);
  const [banners, setBanners] = useState<Banner[]>([]);
  const [products, setProducts] = useState<PublicProduct[]>([]);
  const [settings, setSettings] = useState<PublicStoreSettings | null>(null);
  const [loading, setLoading] = useState(true);

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [lastPlacedOrder, setLastPlacedOrder] = useState<PublicOrderReceipt | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Admin auth token stays strictly in React memory (never localStorage/sessionStorage)
  const [adminToken, setAdminToken] = useState<string | null>(null);
  const [adminEmail, setAdminEmail] = useState<string | null>(null);

  const setAdminSession = (token: string | null, email?: string | null) => {
    setAdminToken(token);
    setAdminEmail(token ? email ?? null : null);
  };

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    try {
      localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // ignore storage failure
    }
  };

  useEffect(() => {
    const html = document.documentElement;
    html.dir = language === 'ur' ? 'rtl' : 'ltr';
    html.lang = language === 'ur' ? 'ur' : 'en';
  }, [language]);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore storage failure
    }
  }, [cart]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((cur) => (cur === msg ? null : cur));
    }, 3200);
  };

  const refreshPublicData = async () => {
    try {
      const res = await fetch('/api/public/bootstrap');
      if (!res.ok) throw new Error('Failed to load storefront');
      const data = await res.json();
      setCategories(data.categories || []);
      setBanners(data.banners || []);
      setProducts(data.products || []);
      setSettings(data.settings || null);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshPublicData();
  }, []);

  const t = (key: string): string => {
    return TRANSLATIONS[language][key] || TRANSLATIONS.en[key] || key;
  };

  const addToCart = (
    product: PublicProduct,
    size: SizeOption,
    colorName: string,
    colorHex: string,
    qty = 1
  ) => {
    setCart((prev) => {
      const idx = prev.findIndex(
        (i) => i.productId === product.id && i.size === size && i.color === colorName
      );
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: Math.min(20, next[idx].quantity + qty) };
        return next;
      }
      return [
        ...prev,
        {
          productId: product.id,
          slug: product.slug,
          name: product.name,
          nameUr: product.nameUr,
          image: product.images[0] || '',
          visualKey: product.visualKey,
          size,
          color: colorName,
          colorHex,
          sellingPrice: product.sellingPrice,
          quantity: qty,
        },
      ];
    });
    showToast(t('addedToCart'));
  };

  const updateCartQty = (
    productId: string,
    size: SizeOption,
    color: string,
    qty: number
  ) => {
    if (qty <= 0) {
      removeFromCart(productId, size, color);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.size === size && item.color === color
          ? { ...item, quantity: Math.min(20, qty) }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, size: SizeOption, color: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.productId === productId && item.size === size && item.color === color)
      )
    );
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const cartSubtotal = cart.reduce(
    (acc, item) => acc + item.sellingPrice * item.quantity,
    0
  );

  return (
    <StoreContext.Provider
      value={{
        language,
        setLanguage,
        t,
        categories,
        banners,
        products,
        settings,
        loading,
        refreshPublicData,
        cart,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        lastPlacedOrder,
        setLastPlacedOrder,
        toastMessage,
        showToast,
        adminToken,
        adminEmail,
        setAdminSession,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
