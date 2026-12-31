# 00_Stitch_UI_Prompts.md — NAYAB COLLECTION

> Ye file sirf **Google Stitch** ke liye hai. 6 Project Main Documents ka hissa nahi hai.

---

## A. Project Overview

- **Website Name:** NAYAB COLLECTION
- **Type:** Men's fashion online store (reselling model). Products Markaz app se aate hain, customer ko delivery Markaz karta hai.
- **Target Users:** Pakistan ke public customers (mobile-first, kyunke zyada orders mobile se aate hain).
- **Roles:**
  - **Public** (guest): browse, cart, checkout, order tracking. Customer account zaroori nahi.
  - **Admin** (sirf owner): products, orders, categories, banners, settings manage karta hai.
- **Language:** English + Urdu. Header mein language toggle (EN / اردو). Urdu mein poora layout **RTL** hota hai.
- **Payment:** Cash on Delivery (COD) aur Easypaisa.
- **Pricing rule:** Selling Price = Markaz Price + Rs 300. **Public screens par Markaz price kabhi nahi dikhni chahiye.** Sirf Admin screens par Markaz Price, Markup aur Selling Price teeno nazar aayen.

### Men's Categories (confirm/edit kar dein)

1. Shalwar Kameez / Suits
2. Kurta
3. Waistcoat
4. Shirts
5. T-Shirts & Polos
6. Jeans & Trousers
7. Shoes & Sandals
8. Winter Wear (Sweaters, Jackets, Hoodies)
9. Watches & Accessories

---

## B. Global Design Direction (har batch ke prompt mein shamil hai)

```
GLOBAL DESIGN DIRECTION — NAYAB COLLECTION (use this exact style on every screen)

Brand: NAYAB COLLECTION — premium men's fashion store, Pakistan. Tagline: "Premium Menswear, Delivered to Your Door".
Mood: professional, trustworthy, refined, modern. Clean and premium, not flashy. Generous white space.

Color palette:
- Primary (deep navy): #0F1B2D
- Accent (muted gold): #B8924A
- Background (warm off-white): #F7F5F0
- Surface / cards: #FFFFFF
- Text primary (charcoal): #1F2937
- Text secondary: #6B7280
- Borders / dividers: #E5E1D8
- Success: #2E7D5B
- Warning: #C77D0A
- Error: #B3261E

Typography:
- Headings: "Playfair Display" (serif), semi-bold
- Body / UI: "Inter" (sans-serif)
- Urdu text: "Noto Nastaliq Urdu", right-to-left, slightly larger line height

Components:
- Buttons: primary = navy background, white text, 8px radius; secondary = white with navy border; accent button (Add to Cart / Place Order) = gold background with navy text. Min height 48px on mobile.
- Cards: white, 12px radius, 1px #E5E1D8 border, very soft shadow (0 2px 8px rgba(15,27,45,0.06)).
- Forms: 48px inputs, 8px radius, visible labels above fields, clear focus ring in gold, inline error text in red.
- Modals / drawers: white, 16px radius, dim navy overlay.
- Icons: thin line icons (Lucide style), 1.5px stroke, navy.
- Badges: small pill shapes (New, Sale, Out of Stock, status badges).
- Spacing: 8px grid. Section padding 64px desktop, 32px mobile.
- Header: logo text "NAYAB COLLECTION" (serif, navy, small gold line below), search icon, cart icon with item count, language toggle EN | اردو.
- Footer: navy background, off-white text, columns (Shop, Help, Contact), payment badges (Cash on Delivery, Easypaisa), copyright.
- Photography style: clean studio shots of men's clothing on neutral backgrounds. Use realistic placeholder images.
- Use realistic English content (no lorem ipsum). Prices in Pakistani Rupees, format "Rs 3,499".
- Delivery is handled by courier; show "Cash on Delivery available" trust messaging.
```

---

## C. Total Screens Table

**Total: 20 screens**, har screen **Mobile + Desktop** dono ke liye = **40 designs**.

| # | Screen Name | Role | Purpose | Batch |
|---|-------------|------|---------|-------|
| 1 | Home | Public | Hero banner, categories, featured and new products, trust section | 1 |
| 2 | Shop | Public | Product listing with category tabs, filters, sort, search | 1 |
| 3 | Product Detail | Public | Product images, price, size/color selection, add to cart | 1 |
| 4 | Cart | Public | Cart items, quantity change, order summary | 1 |
| 5 | Checkout | Public | Guest checkout form, COD / Easypaisa payment | 1 |
| 6 | Order Success | Public | Order confirmation, order number, next steps | 2 |
| 7 | Track Order | Public | Order number + phone se order status | 2 |
| 8 | About Us | Public | Brand story, values | 2 |
| 9 | Contact | Public | Contact form, phone/WhatsApp, address | 2 |
| 10 | FAQ | Public | Common questions (accordion) | 2 |
| 11 | Delivery & Return Policy | Public | Delivery time, return/exchange rules | 3 |
| 12 | Admin Login | Admin | Admin sign-in | 3 |
| 13 | Admin Dashboard | Admin | Sales, orders, profit overview | 3 |
| 14 | Admin Products | Admin | Products list with search/filter/actions | 3 |
| 15 | Admin Add/Edit Product | Admin | Product form with Markaz price and auto selling price | 3 |
| 16 | Admin Orders | Admin | Orders list with status filters | 4 |
| 17 | Admin Order Detail | Admin | Single order details, status update, Markaz order note | 4 |
| 18 | Admin Categories | Admin | Add/edit/reorder categories | 4 |
| 19 | Admin Banners | Admin | Homepage banners management | 4 |
| 20 | Admin Settings | Admin | Markup amount, Easypaisa details, contact info, delivery charges | 4 |

> Screen names final hain. Inhi naamon se baad mein routes aur App Flow banega. Stitch mein har screen ka naam isi table ke mutabiq rakhein (e.g. "Home - Mobile", "Home - Desktop").

---

## D. Batch-wise Prompts

Har batch ka prompt neeche code block mein hai. Pehle **Mobile** version banwayen, phir wohi prompt **Desktop** ke liye dobara dein.

---

### Batch 1 — Screens 1 to 5 (Home, Shop, Product Detail, Cart, Checkout)

```
Design 5 connected screens for "NAYAB COLLECTION", a premium men's fashion online store in Pakistan. Device: [MOBILE / DESKTOP — select in Stitch]. The store supports English and Urdu (RTL); design in English for this batch and include a visible EN | اردو language toggle in the header.

[PASTE THE GLOBAL DESIGN DIRECTION BLOCK HERE]

SCREEN 1 — Home
- Header (logo, search, cart with count badge, language toggle). On mobile: hamburger menu, logo, search and cart icons.
- Hero banner: large lifestyle photo of a well-dressed man in a kurta, headline "Dress with Distinction", subtext "Premium menswear. Cash on Delivery across Pakistan.", gold button "Shop Now".
- Trust strip with 4 items: Cash on Delivery, Easypaisa Accepted, Nationwide Delivery, Easy Exchange.
- "Shop by Category" grid: Shalwar Kameez, Kurta, Waistcoat, Shirts, T-Shirts & Polos, Jeans & Trousers, Shoes & Sandals, Winter Wear, Watches & Accessories (image tile with label each).
- "New Arrivals" product row (4 product cards; mobile: horizontal scroll). Card: image, name, price "Rs 3,499", small "New" badge.
- "Best Sellers" product row (4 cards, one with "Sale" badge showing old price struck through).
- Promo banner: "Winter Collection Is Here" with button.
- "Why Choose Us" 3 columns: Quality Checked, Fast Delivery, Easy Exchange.
- Footer.

SCREEN 2 — Shop
- Page title "All Products" with breadcrumb (Home / Shop).
- Category chips/tabs (All, Shalwar Kameez, Kurta, Waistcoat, Shirts, ...).
- Filters: Size (S, M, L, XL, XXL), Color swatches, Price range slider (Rs 500 – Rs 15,000), Availability. Desktop: left sidebar. Mobile: "Filter" button opening a bottom sheet.
- Sort dropdown: Newest, Price Low to High, Price High to Low.
- Product grid (12 cards; desktop 4 columns, mobile 2 columns): image, name, price, color dots, badges. Examples: "Premium Cotton Shalwar Kameez – Charcoal Rs 3,499", "Classic Embroidered Kurta – Ivory Rs 2,799", "Formal Waistcoat – Navy Rs 4,299", "Slim Fit Oxford Shirt – Sky Blue Rs 2,499".
- "Load More" button. Also show an empty state variant ("No products found, clear filters").

SCREEN 3 — Product Detail
- Breadcrumb. Image gallery: main image with 4 thumbnails (desktop) / swipeable carousel with dots (mobile).
- Product name "Premium Cotton Shalwar Kameez – Charcoal", price "Rs 3,499", short description, "In Stock" badge.
- Color selector (swatches). Size selector (S, M, L, XL, XXL; out-of-stock sizes disabled). "Size Guide" link opening a modal with a size chart table.
- Quantity stepper. Gold "Add to Cart" button and secondary "Order via WhatsApp" button. On mobile, a sticky bottom bar with price and Add to Cart.
- Info accordion: Description, Fabric & Care, Delivery & Exchange.
- Trust icons: Cash on Delivery, Easypaisa, Easy Exchange.
- "You May Also Like" row of 4 product cards.

SCREEN 4 — Cart
- Title "Your Cart (3 items)". List of items: image, name, selected size and color, quantity stepper, line price, remove button.
- Order summary card: Subtotal, Delivery Charges, Total, gold "Proceed to Checkout" button, link "Continue Shopping".
- Delivery note: "Cash on Delivery and Easypaisa available".
- Also show empty cart state with illustration and "Start Shopping" button.

SCREEN 5 — Checkout (guest checkout, no account needed)
- Step indicator: Cart > Details > Payment.
- Form: Full Name, Phone Number (03XX-XXXXXXX), Email (optional), City (dropdown), Complete Address, Order Notes (optional).
- Payment method radio cards: "Cash on Delivery" and "Easypaisa". When Easypaisa is selected show a panel: Account Title "Nayab Collection", Easypaisa number "0300-1234567", instruction "Send the total amount, then enter your Transaction ID and upload a screenshot", fields Transaction ID and screenshot upload.
- Order summary sidebar (desktop) / collapsible summary (mobile) with items, subtotal, delivery, total.
- Gold "Place Order" button. Show inline validation error state on the phone field.

Navigation: Home category tiles and product cards open Shop and Product Detail. Add to Cart opens Cart (or a mini-cart toast). Cart "Proceed to Checkout" opens Checkout. Header cart icon opens Cart. Logo opens Home.
```

---

### Batch 2 — Screens 6 to 10 (Order Success, Track Order, About Us, Contact, FAQ)

```
Design 5 connected screens for "NAYAB COLLECTION", a premium men's fashion online store in Pakistan. Device: [MOBILE / DESKTOP — select in Stitch]. Keep the exact same header, footer and style as the earlier screens, with the EN | اردو toggle.

[PASTE THE GLOBAL DESIGN DIRECTION BLOCK HERE]

SCREEN 6 — Order Success
- Green check icon, heading "Thank You! Your Order Is Placed", order number "NC-10024".
- Summary card: items, total "Rs 7,298", payment method "Cash on Delivery", delivery address, phone.
- Timeline of next steps: Order Confirmed, Being Prepared, On the Way, Delivered. Note: "We will call you to confirm your order."
- For Easypaisa orders show a note: "Payment will be verified within a few hours".
- Buttons: "Track Your Order" and "Continue Shopping".

SCREEN 7 — Track Order
- Heading "Track Your Order". Form: Order Number and Phone Number, button "Track Order".
- Result state: status timeline (Order Placed, Confirmed, Shipped, Out for Delivery, Delivered) with the current step highlighted, order items list, delivery address, courier tracking note.
- Also show a "Order not found" error state.

SCREEN 8 — About Us
- Hero with heading "About NAYAB COLLECTION" and short brand story.
- Our Story section (image + text), "Our Promise" 3 value cards (Quality First, Honest Prices, Reliable Delivery), a numbers strip (e.g. 5,000+ Happy Customers, 9 Categories, Nationwide Delivery), and a call-to-action banner "Explore the Collection".

SCREEN 9 — Contact
- Heading "Contact Us". Contact form: Name, Phone, Email, Message, Send button. Success message state.
- Contact info cards: Phone/WhatsApp "0300-1234567", Email "support@nayabcollection.pk", Working hours "Mon – Sat, 10 AM – 8 PM", City "Pakistan".
- Floating WhatsApp button. Social media icons.

SCREEN 10 — FAQ
- Heading "Frequently Asked Questions". Search box. Accordion list (first item expanded) in groups: Ordering, Payment, Delivery, Exchange & Returns. Example questions: "How do I place an order?", "Is Cash on Delivery available?", "How do I pay with Easypaisa?", "How long does delivery take?", "Can I exchange a wrong size?".
- Bottom card: "Still have questions? Contact us" with button.

Navigation: Order Success buttons open Track Order and Shop. Footer links open About Us, Contact, FAQ, Delivery & Return Policy. Header logo opens Home.
```

---

### Batch 3 — Screens 11 to 15 (Delivery & Return Policy, Admin Login, Admin Dashboard, Admin Products, Admin Add/Edit Product)

```
Design 5 connected screens for "NAYAB COLLECTION". Device: [MOBILE / DESKTOP — select in Stitch]. Screen 11 is a public page (same header and footer as before). Screens 12 to 15 are the ADMIN panel: no public header or footer; use a clean admin layout. Desktop: left sidebar navigation (Dashboard, Products, Orders, Categories, Banners, Settings, Logout) with top bar. Mobile: top bar with menu drawer and bottom navigation (Dashboard, Products, Orders, More). Same colors and fonts as the global style, but denser and more functional.

[PASTE THE GLOBAL DESIGN DIRECTION BLOCK HERE]

SCREEN 11 — Delivery & Return Policy
- Heading, last-updated date, table of contents anchors. Sections: Delivery Time (3–7 working days), Delivery Charges, Cash on Delivery, Easypaisa Payments, Exchange Policy (exchange within 7 days for wrong size or defect), How to Request an Exchange. Readable article layout with callout boxes.

SCREEN 12 — Admin Login
- Centered card on navy background: logo, "Admin Sign In", Email, Password (show/hide), "Sign In" button, error state "Invalid email or password". No sign-up and no social login.

SCREEN 13 — Admin Dashboard
- Greeting "Welcome back". Date filter (Today, 7 Days, 30 Days).
- 4 stat cards: Total Orders, Pending Orders, Total Sales "Rs 245,800", Estimated Profit "Rs 42,300".
- Line chart "Sales over time", bar chart "Orders by status", "Top Selling Products" list, "Recent Orders" table (order no., customer, total, status badge, date) with "View All" link, "Low stock" alert card.

SCREEN 14 — Admin Products
- Title "Products" with "+ Add Product" button, search box, filters (Category, Status: Active/Hidden, Stock).
- Table (desktop) / cards (mobile): thumbnail, name, category, Markaz Price, Selling Price, stock status, active toggle, Edit and Delete actions. Include columns "Markaz Price Rs 3,199" and "Selling Price Rs 3,499". Pagination. Show delete confirmation modal and empty state.

SCREEN 15 — Admin Add/Edit Product
- Form sections: Basic Info (Name English, Name Urdu, Category dropdown, Description English, Description Urdu), Images (drag-and-drop upload, up to 6 images, reorder, set main), Pricing (Markaz Price input "3199", Markup "300" prefilled and editable, **Selling Price auto-calculated "3499" read-only**, optional Old Price for sale), Variants (size checkboxes S–XXL, color list with color picker, stock per variant), Internal (Markaz product link or note — admin only), Status (Active / Hidden, Featured, New Arrival toggles).
- Sticky footer with "Save Product" and "Cancel". Show validation error state.

Navigation: Admin Login opens Admin Dashboard. Sidebar links open Products, Orders, Categories, Banners, Settings. "+ Add Product" and "Edit" open Add/Edit Product. Save returns to Products.
```

---

### Batch 4 — Screens 16 to 20 (Admin Orders, Admin Order Detail, Admin Categories, Admin Banners, Admin Settings)

```
Design 5 connected ADMIN screens for "NAYAB COLLECTION". Device: [MOBILE / DESKTOP — select in Stitch]. Use the same admin layout as the previous batch (desktop: left sidebar and top bar; mobile: top bar, drawer and bottom navigation).

[PASTE THE GLOBAL DESIGN DIRECTION BLOCK HERE]

SCREEN 16 — Admin Orders
- Title "Orders", search (order no., name, phone), status tabs with counts: All, Pending, Confirmed, Placed on Markaz, Shipped, Delivered, Cancelled.
- Table (desktop) / cards (mobile): order no. "NC-10024", customer name, phone, city, total, payment method (COD / Easypaisa) with payment status (Paid / Unpaid / Verifying), order status badge, date, "View" action. Date filter and export button.

SCREEN 17 — Admin Order Detail
- Header: order no., date, status badge, status dropdown with "Update Status" button.
- Customer card: name, phone (tap to call, WhatsApp button), full address, city, notes.
- Items table: image, name, size, color, quantity, Selling Price, and **Markaz Price** (admin only), line totals; summary showing Subtotal, Delivery, Total, and "Estimated Profit Rs 600".
- Payment card: method, Easypaisa Transaction ID and uploaded screenshot preview, "Mark as Paid" button.
- Markaz fulfilment card: checkbox "Order placed on Markaz", input for Markaz order/tracking number, internal notes.
- Status history timeline. "Print Order" button.

SCREEN 18 — Admin Categories
- Title "Categories" with "+ Add Category". List of the 9 men's categories (drag handle to reorder, image thumbnail, English name, Urdu name, product count, active toggle, edit and delete). Add/Edit modal with name (EN/UR), image upload, active toggle.

SCREEN 19 — Admin Banners
- Title "Homepage Banners" with "+ Add Banner". Grid of banner cards with preview image, heading, button link, order number, active toggle, edit and delete. Add/Edit form: banner image upload (separate mobile and desktop images), heading EN/UR, subtext EN/UR, button text and link, start/end date, active toggle. Live preview panel.

SCREEN 20 — Admin Settings
- Tabs/sections: Pricing (default markup "Rs 300", delivery charges, free-delivery minimum), Payments (enable/disable COD and Easypaisa, Easypaisa account title and number, instructions text), Store Info (store name, logo upload, phone, WhatsApp, email, address, working hours, social links), Account (change admin password). "Save Changes" button with success toast.

Navigation: Orders "View" opens Order Detail (back arrow returns to Orders). Sidebar links open Dashboard, Products, Orders, Categories, Banners, Settings.
```

---

## E. Istemal Ki Hidayat (Mere Liye / Aapke Liye)

1. **Tarteeb:** Batch 1 → 2 → 3 → 4. Har batch pehle Mobile, phir Desktop.
2. **Prompt kaise dena hai:** Har batch ke code block ko copy karein. `[PASTE THE GLOBAL DESIGN DIRECTION BLOCK HERE]` ki jagah **Section B ka poora block** paste karein. `[MOBILE / DESKTOP]` ko apni current device selection ke mutabiq rakhein.
3. **Mobile + Desktop:** Stitch mein prompt box ke paas device type (Mobile / Desktop/Web) select hota hai. Wohi prompt dono baar dein, sirf device badal dein. Agar aapke Stitch interface mein ye option alag jagah ho to mujhe bata dein.
4. **Naming:** Har screen ko Section C ke naam par rakhein, saath Mobile/Desktop ka suffix (e.g. `Home - Mobile`, `Home - Desktop`).
5. **Consistency tips:**
   - Pehle batch ki screens pasand aa jayen tabhi agla batch karein.
   - Agar kisi batch ka look pichle se different aaye to Stitch ko kahein: "Match the style, colors and components of the previous screens exactly."
   - Colors, fonts aur header/footer har batch mein same rahen.
6. **Urdu:** Is stage par screens English mein bana lein. Urdu/RTL ka reference dekhne ke liye Batch 1 ke baad Home screen ka ek extra Urdu RTL version banwa sakte hain (Stitch ko kahein: "Create an Urdu RTL version of the Home screen"). Ye optional hai.
7. **Issue ho to:** Mujhe screenshot dikhayein, main chhota fix prompt de dunga.
8. **Aakhir mein UI Zip:** Saari 40 designs ban jayen to Stitch ka **Export / Download code** option use kar ke saari screens ka UI code **Zip** download karein (agar export ka option alag naam se ho to mujhe bata dein). Phir wo Zip mujhe review ke liye de dein.
9. Placeholder phone number, email aur Easypaisa number baad mein admin settings se asli kiye jayenge.
