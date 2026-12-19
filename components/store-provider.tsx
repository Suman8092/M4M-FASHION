"use client";

import * as React from "react";
import { PRODUCTS, STORE_INFO, type GarmentSize, type Product } from "@/lib/products";

export interface CartItem {
  product: Product;
  size: GarmentSize;
  quantity: number;
}

export interface AppliedPromo {
  code: string;
  percent: number;
  minSubtotal: number;
  label: string;
}

export interface InvoiceLine {
  productId: string;
  name: string;
  sku: string;
  size: GarmentSize;
  colour: string;
  quantity: number;
  rate: number;
  cost: number;
}

export interface Invoice {
  id: string; // e.g. M4M-INV-1001
  date: string;
  channel: "POS" | "Online";
  customerName: string;
  customerPhone: string;
  paymentMode: "Cash" | "UPI" | "Card" | "Split" | "COD";
  items: InvoiceLine[];
  subtotal: number;
  discount: number;
  promoCode?: string;
  shipping: number;
  total: number;
  status: "Completed" | "Returned" | "Exchanged";
}

export interface CustomerRecord {
  id: string;
  name: string;
  phone: string;
  email: string;
  preferredSize: GarmentSize;
  totalSpend: number;
  ordersCount: number;
  points: number;
  tier: "Silver" | "Gold" | "Platinum";
  lastVisit: string;
}

export interface ReturnRecord {
  id: string; // M4M-RET-... or M4M-EXC-...
  invoiceId: string;
  type: "Return" | "Exchange";
  productName: string;
  oldSize: GarmentSize;
  newSize?: GarmentSize;
  reason: string;
  condition: "Resellable" | "Damaged";
  adjustment: number;
  date: string;
}

export interface ExpenseRecord {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
}

export const PROMO_CODES: Record<string, AppliedPromo> = {
  M4M10: { code: "M4M10", percent: 10, minSubtotal: 0, label: "10% off first purchase" },
  M4M20: { code: "M4M20", percent: 20, minSubtotal: 2500, label: "20% off orders above ₹2,500" },
};

const SEED_INVOICES: Invoice[] = [
  {
    id: "M4M-INV-1001",
    date: "2026-12-19 10:42",
    channel: "POS",
    customerName: "Rohan Kulkarni",
    customerPhone: "+91 98201 44512",
    paymentMode: "UPI",
    items: [
      { productId: "oxford-sky", name: "Premium Oxford Shirt · Sky", sku: "M4M-SH001-SKY", size: "L", colour: "Sky Blue", quantity: 1, rate: 999, cost: 510 },
      { productId: "bone-tee", name: "Heavyweight Tee · Bone", sku: "M4M-TS001-BON", size: "L", colour: "Bone", quantity: 2, rate: 699, cost: 340 },
    ],
    subtotal: 2397,
    discount: 240,
    promoCode: "M4M10",
    shipping: 0,
    total: 2157,
    status: "Completed",
  },
  {
    id: "M4M-INV-1002",
    date: "2026-12-19 11:18",
    channel: "POS",
    customerName: "Siddharth Mehta",
    customerPhone: "+91 99012 77834",
    paymentMode: "Card",
    items: [
      { productId: "cardigan-olive", name: "Knit Cardigan · Olive", sku: "M4M-KN001-OLV", size: "M", colour: "Olive Green", quantity: 1, rate: 1499, cost: 780 },
      { productId: "hoodie-heather", name: "Fleece Hoodie · Heather Grey", sku: "M4M-HD001-GRY", size: "L", colour: "Heather Grey", quantity: 1, rate: 1299, cost: 650 },
    ],
    subtotal: 2798,
    discount: 560,
    promoCode: "M4M20",
    shipping: 0,
    total: 2238,
    status: "Completed",
  },
  {
    id: "M4M-INV-1003",
    date: "2026-12-19 12:05",
    channel: "Online",
    customerName: "Kabir Sharma",
    customerPhone: "+91 98110 66219",
    paymentMode: "UPI",
    items: [
      { productId: "oversized-ochre", name: "Oversized Tee · Ochre", sku: "M4M-TS003-OCH", size: "XL", colour: "Ochre Gold", quantity: 1, rate: 699, cost: 330 },
      { productId: "polo-forest", name: "Piqué Polo · Forest Green", sku: "M4M-PL001-FRG", size: "L", colour: "Forest Green", quantity: 1, rate: 899, cost: 430 },
    ],
    subtotal: 1598,
    discount: 0,
    shipping: 99,
    total: 1697,
    status: "Completed",
  },
];

const SEED_CUSTOMERS: CustomerRecord[] = [
  { id: "C-101", name: "Rohan Kulkarni", phone: "+91 98201 44512", email: "rohan@example.in", preferredSize: "L", totalSpend: 16450, ordersCount: 6, points: 329, tier: "Gold", lastVisit: "2026-12-19" },
  { id: "C-102", name: "Siddharth Mehta", phone: "+91 99012 77834", email: "siddharth@example.in", preferredSize: "M", totalSpend: 31800, ordersCount: 11, points: 636, tier: "Platinum", lastVisit: "2026-12-19" },
  { id: "C-103", name: "Kabir Sharma", phone: "+91 98110 66219", email: "kabir@example.in", preferredSize: "XL", totalSpend: 6890, ordersCount: 3, points: 138, tier: "Silver", lastVisit: "2026-12-19" },
  { id: "C-104", name: "Arjun Nair", phone: "+91 97400 12345", email: "arjun@example.in", preferredSize: "L", totalSpend: 4200, ordersCount: 2, points: 84, tier: "Silver", lastVisit: "2026-12-16" },
];

const SEED_EXPENSES: ExpenseRecord[] = [
  { id: "EXP-01", title: "Store Rent (December)", category: "Store Rent", amount: 25000, date: "2026-12-01" },
  { id: "EXP-02", title: "Staff Salaries (3 Staff)", category: "Staff Salary", amount: 40000, date: "2026-12-05" },
  { id: "EXP-03", title: "Kraft Packaging & Labels", category: "Packaging", amount: 4500, date: "2026-12-10" },
  { id: "EXP-04", title: "Instagram Drop Campaign", category: "Marketing", amount: 10000, date: "2026-12-12" },
];

function computeTier(spend: number): "Silver" | "Gold" | "Platinum" {
  if (spend >= 30000) return "Platinum";
  if (spend >= 15000) return "Gold";
  return "Silver";
}

function buildInitialStock(): Record<string, Partial<Record<GarmentSize, number>>> {
  const map: Record<string, Partial<Record<GarmentSize, number>>> = {};
  for (const p of PRODUCTS) {
    map[p.id] = { ...p.stockBySize };
  }
  return map;
}

interface StoreContextValue {
  products: Product[];
  addProduct: (input: Omit<Product, "id" | "inStock" | "tag">) => Product;
  updateProduct: (id: string, patch: Partial<Pick<Product, "price" | "mrp" | "purchasePrice" | "rack">>) => void;
  deleteProduct: (id: string) => void;
  items: CartItem[];
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  addItem: (product: Product, size: GarmentSize, quantity?: number) => void;
  removeItem: (productId: string, size: GarmentSize) => void;
  updateQuantity: (productId: string, size: GarmentSize, quantity: number) => void;
  clearCart: () => void;
  totalCount: number;
  subtotal: number;
  promo: AppliedPromo | null;
  discount: number;
  applyPromo: (code: string) => { ok: boolean; message: string };
  removePromo: () => void;
  freeShippingThreshold: number;
  shippingFee: number;
  // BillZila Retail OS state
  stockMap: Record<string, Partial<Record<GarmentSize, number>>>;
  getVariantStock: (productId: string, size: GarmentSize) => number;
  adjustStock: (productId: string, size: GarmentSize, delta: number) => void;
  invoices: Invoice[];
  recordInvoice: (input: Omit<Invoice, "id" | "date" | "status">) => Invoice;
  customers: CustomerRecord[];
  returns: ReturnRecord[];
  processReturnOrExchange: (input: Omit<ReturnRecord, "id" | "date">) => ReturnRecord;
  expenses: ExpenseRecord[];
  addExpense: (input: Omit<ExpenseRecord, "id">) => void;
}

const STORAGE_KEY = "m4m-billzila-state-v2";

const StoreContext = React.createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = React.useState<Product[]>(PRODUCTS);
  const [items, setItems] = React.useState<CartItem[]>([]);
  const [promo, setPromo] = React.useState<AppliedPromo | null>(null);
  const [stockMap, setStockMap] = React.useState<Record<string, Partial<Record<GarmentSize, number>>>>(buildInitialStock);
  const [invoices, setInvoices] = React.useState<Invoice[]>(SEED_INVOICES);
  const [customers, setCustomers] = React.useState<CustomerRecord[]>(SEED_CUSTOMERS);
  const [returns, setReturns] = React.useState<ReturnRecord[]>([]);
  const [expenses, setExpenses] = React.useState<ExpenseRecord[]>(SEED_EXPENSES);
  const [hydrated, setHydrated] = React.useState(false);
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  React.useEffect(() => {
    const raf = requestAnimationFrame(() => {
      try {
        const raw = window.localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed.products) && parsed.products.length > 0) setProducts(parsed.products);
          if (Array.isArray(parsed.items)) setItems(parsed.items);
          if (parsed.stockMap && typeof parsed.stockMap === "object") setStockMap(parsed.stockMap);
          if (Array.isArray(parsed.invoices)) setInvoices(parsed.invoices);
          if (Array.isArray(parsed.customers)) setCustomers(parsed.customers);
          if (Array.isArray(parsed.returns)) setReturns(parsed.returns);
          if (Array.isArray(parsed.expenses)) setExpenses(parsed.expenses);
        }
      } catch {
        // ignore malformed storage
      }
      setHydrated(true);
    });
    return () => cancelAnimationFrame(raf);
  }, []);

  React.useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ products, items, stockMap, invoices, customers, returns, expenses }),
      );
    } catch {
      // ignore quota errors
    }
  }, [products, items, stockMap, invoices, customers, returns, expenses, hydrated]);

  const addProduct = React.useCallback((input: Omit<Product, "id" | "inStock" | "tag">): Product => {
    const slugBase = input.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "m4m-item";
    const id = `${slugBase}-${Date.now().toString(36).slice(-4)}`;
    const product: Product = {
      ...input,
      id,
      tag: `₹${Math.round(input.price).toLocaleString("en-IN")}`,
      inStock: true,
    };
    setProducts((prev) => [product, ...prev]);
    setStockMap((prev) => ({ ...prev, [id]: { ...input.stockBySize } }));
    return product;
  }, []);

  const updateProduct = React.useCallback(
    (id: string, patch: Partial<Pick<Product, "price" | "mrp" | "purchasePrice" | "rack">>) => {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                ...patch,
                tag: patch.price !== undefined ? `₹${Math.round(patch.price).toLocaleString("en-IN")}` : p.tag,
              }
            : p,
        ),
      );
    },
    [],
  );

  const deleteProduct = React.useCallback((id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    setItems((prev) => prev.filter((i) => i.product.id !== id));
  }, []);

  const getVariantStock = React.useCallback(
    (productId: string, size: GarmentSize) => stockMap[productId]?.[size] ?? 0,
    [stockMap],
  );

  const adjustStock = React.useCallback((productId: string, size: GarmentSize, delta: number) => {
    setStockMap((prev) => {
      const current = prev[productId]?.[size] ?? 0;
      const nextVal = Math.max(0, current + delta);
      return {
        ...prev,
        [productId]: {
          ...(prev[productId] ?? {}),
          [size]: nextVal,
        },
      };
    });
  }, []);

  const addItem = React.useCallback((product: Product, size: GarmentSize, quantity = 1) => {
    setItems((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
        return next;
      }
      return [...prev, { product, size, quantity }];
    });
    setIsCartOpen(true);
  }, []);

  const removeItem = React.useCallback((productId: string, size: GarmentSize) => {
    setItems((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
  }, []);

  const updateQuantity = React.useCallback((productId: string, size: GarmentSize, quantity: number) => {
    if (quantity <= 0) {
      setItems((prev) => prev.filter((i) => !(i.product.id === productId && i.size === size)));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.product.id === productId && i.size === size ? { ...i, quantity } : i)),
    );
  }, []);

  const clearCart = React.useCallback(() => {
    setItems([]);
    setPromo(null);
  }, []);

  const totalCount = React.useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);
  const subtotal = React.useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items],
  );

  const applyPromo = React.useCallback(
    (raw: string) => {
      const code = raw.trim().toUpperCase();
      const found = PROMO_CODES[code];
      if (!found) {
        return { ok: false, message: "Invalid code. Try M4M10 or M4M20." };
      }
      if (subtotal < found.minSubtotal) {
        return {
          ok: false,
          message: `Add ₹${(found.minSubtotal - subtotal).toLocaleString("en-IN")} more for ${found.code}.`,
        };
      }
      setPromo(found);
      return { ok: true, message: `${found.code} applied — ${found.label}.` };
    },
    [subtotal],
  );

  const removePromo = React.useCallback(() => setPromo(null), []);

  const discount = React.useMemo(() => {
    if (!promo || subtotal < promo.minSubtotal) return 0;
    return Math.round((subtotal * promo.percent) / 100);
  }, [promo, subtotal]);

  const recordInvoice = React.useCallback(
    (input: Omit<Invoice, "id" | "date" | "status">): Invoice => {
      const nextNum = 1001 + invoices.length;
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      const inv: Invoice = {
        ...input,
        id: `M4M-INV-${nextNum}`,
        date: dateStr,
        status: "Completed",
      };

      // Deduct exact variant stock (PRD Business Rule: block negative stock)
      setStockMap((prev) => {
        const next = { ...prev };
        for (const line of inv.items) {
          const prodMap = { ...(next[line.productId] ?? {}) };
          prodMap[line.size] = Math.max(0, (prodMap[line.size] ?? 0) - line.quantity);
          next[line.productId] = prodMap;
        }
        return next;
      });

      setInvoices((prev) => [inv, ...prev]);

      // Upsert customer CRM + loyalty points (1 point per ₹50 spent)
      if (inv.customerName && inv.customerName !== "Walk-in Customer") {
        const earned = Math.floor(inv.total / 50);
        setCustomers((prev) => {
          const existing = prev.find(
            (c) => c.phone === inv.customerPhone || c.name.toLowerCase() === inv.customerName.toLowerCase(),
          );
          if (existing) {
            const newSpend = existing.totalSpend + inv.total;
            return prev.map((c) =>
              c.id === existing.id
                ? {
                    ...c,
                    totalSpend: newSpend,
                    ordersCount: c.ordersCount + 1,
                    points: c.points + earned,
                    tier: computeTier(newSpend),
                    lastVisit: dateStr.slice(0, 10),
                  }
                : c,
            );
          }
          return [
            {
              id: `C-${101 + prev.length}`,
              name: inv.customerName,
              phone: inv.customerPhone || "—",
              email: "—",
              preferredSize: inv.items[0]?.size ?? "L",
              totalSpend: inv.total,
              ordersCount: 1,
              points: earned,
              tier: computeTier(inv.total),
              lastVisit: dateStr.slice(0, 10),
            },
            ...prev,
          ];
        });
      }

      return inv;
    },
    [invoices.length],
  );

  const processReturnOrExchange = React.useCallback(
    (input: Omit<ReturnRecord, "id" | "date">): ReturnRecord => {
      const prefix = input.type === "Return" ? "M4M-RET-" : "M4M-EXC-";
      const rec: ReturnRecord = {
        ...input,
        id: `${prefix}${101 + returns.length}`,
        date: new Date().toISOString().slice(0, 10),
      };
      setReturns((prev) => [rec, ...prev]);

      // Update invoice status
      setInvoices((prev) =>
        prev.map((inv) =>
          inv.id === input.invoiceId
            ? { ...inv, status: input.type === "Return" ? "Returned" : "Exchanged" }
            : inv,
        ),
      );

      // Stock rules: only resellable returns restore stock; exchange deducts new size
      const matchProduct = PRODUCTS.find((p) => p.name === input.productName);
      if (matchProduct) {
        setStockMap((prev) => {
          const prodMap = { ...(prev[matchProduct.id] ?? {}) };
          if (input.condition === "Resellable") {
            prodMap[input.oldSize] = (prodMap[input.oldSize] ?? 0) + 1;
          }
          if (input.type === "Exchange" && input.newSize) {
            prodMap[input.newSize] = Math.max(0, (prodMap[input.newSize] ?? 0) - 1);
          }
          return { ...prev, [matchProduct.id]: prodMap };
        });
      }

      return rec;
    },
    [returns.length],
  );

  const addExpense = React.useCallback((input: Omit<ExpenseRecord, "id">) => {
    setExpenses((prev) => [{ ...input, id: `EXP-${String(prev.length + 1).padStart(2, "0")}` }, ...prev]);
  }, []);

  const value = React.useMemo<StoreContextValue>(
    () => ({
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      items,
      isCartOpen,
      setIsCartOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalCount,
      subtotal,
      promo,
      discount,
      applyPromo,
      removePromo,
      freeShippingThreshold: STORE_INFO.freeShippingThreshold,
      shippingFee: STORE_INFO.shippingFee,
      stockMap,
      getVariantStock,
      adjustStock,
      invoices,
      recordInvoice,
      customers,
      returns,
      processReturnOrExchange,
      expenses,
      addExpense,
    }),
    [
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      items,
      isCartOpen,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      totalCount,
      subtotal,
      promo,
      discount,
      applyPromo,
      removePromo,
      stockMap,
      getVariantStock,
      adjustStock,
      invoices,
      recordInvoice,
      customers,
      returns,
      processReturnOrExchange,
      expenses,
      addExpense,
    ],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = React.useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used inside <StoreProvider>");
  return ctx;
}
