"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  Barcode,
  LayoutDashboard,
  MessageCircle,
  Package,
  Printer,
  Receipt,
  RefreshCcw,
  ScanLine,
  Settings,
  Shirt,
  ShoppingCart,
  Trash2,
  TrendingUp,
  Users,
  X,
  Plus,
  Minus,
} from "lucide-react";
import {
  PRD_CATEGORY_MASTER,
  STORE_INFO,
  formatINR,
  type GarmentSize,
  type Product,
} from "@/lib/products";
import { PROMO_CODES, useStore, type Invoice } from "@/components/store-provider";

type AdminTab =
  | "dashboard"
  | "pos"
  | "products"
  | "inventory"
  | "invoices"
  | "returns"
  | "customers"
  | "barcodes"
  | "expenses"
  | "settings";

const IMAGE_PRESETS = [
  { label: "Bone Tee", image: "/images/garments/bone-tee-front.webp", back: "/images/garments/bone-tee-back.webp", side: "/images/garments/bone-tee-side.webp", kind: "tee" as const },
  { label: "Black Graphic Tee", image: "/images/garments/cc-graphic-front.webp", back: "/images/garments/cc-graphic-back.webp", side: "/images/garments/cc-graphic-side.webp", kind: "tee" as const },
  { label: "Sky Oxford Shirt", image: "/images/garments/oxford-sky-front.webp", back: "/images/garments/oxford-sky-back.webp", side: "/images/garments/oxford-sky-side.webp", kind: "shirt" as const },
  { label: "Olive Cardigan", image: "/images/garments/cardigan-olive-front.webp", back: "/images/garments/cardigan-olive-back.webp", side: "/images/garments/cardigan-olive-side.webp", kind: "knit" as const },
  { label: "Grey Hoodie", image: "/images/garments/hoodie-heather-front.webp", back: "/images/garments/hoodie-heather-back.webp", side: "/images/garments/hoodie-heather-side.webp", kind: "hoodie" as const },
  { label: "Forest Polo", image: "/images/garments/polo-forest-front.webp", back: "/images/garments/polo-forest-back.webp", side: "/images/garments/polo-forest-side.webp", kind: "tee" as const },
];

const NAV_ITEMS: { id: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "pos", label: "POS Billing", icon: ShoppingCart },
  { id: "products", label: "Products (Add/Edit)", icon: Shirt },
  { id: "invoices", label: "Sales & Invoices", icon: Receipt },
  { id: "inventory", label: "Inventory Matrix", icon: Package },
  { id: "returns", label: "Returns & Exchanges", icon: RefreshCcw },
  { id: "customers", label: "Customers & Loyalty", icon: Users },
  { id: "barcodes", label: "Barcodes & Offers", icon: Barcode },
  { id: "expenses", label: "Expenses & Profit", icon: TrendingUp },
  { id: "settings", label: "Settings", icon: Settings },
];

function BarcodeBars({ code }: { code: string }) {
  const digits = code.split("").map((c) => Number.parseInt(c, 10) || 1);
  return (
    <div className="flex h-10 items-stretch justify-center gap-[1.5px] bg-white px-2 py-1" aria-hidden="true">
      {digits.map((d, i) => (
        <React.Fragment key={`${code}-${i}`}>
          <span className="bg-[#141414]" style={{ width: d % 2 === 0 ? "2px" : "1px" }} />
          <span className="bg-white" style={{ width: d > 5 ? "2px" : "1px" }} />
          <span className="bg-[#141414]" style={{ width: d % 3 === 0 ? "3px" : "1px" }} />
        </React.Fragment>
      ))}
    </div>
  );
}

export function BillZilaAdmin() {
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab") as AdminTab | null;
  const [tab, setTab] = React.useState<AdminTab>(
    rawTab && NAV_ITEMS.some((n) => n.id === rawTab) ? rawTab : "dashboard",
  );

  const {
    products,
    addProduct,
    deleteProduct,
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
  } = useStore();

  // Add Product form state
  const [newProd, setNewProd] = React.useState({
    name: "",
    sku: "",
    category: "shirts" as Product["category"],
    subcategory: "Casual",
    colourName: "Jet Black",
    fit: "Regular" as Product["fit"],
    purchasePrice: "450",
    mrp: "1499",
    price: "999",
    rack: "B-04",
    openingQty: "8",
    presetIdx: 2,
  });

  // POS Billing state
  const [posQuery, setPosQuery] = React.useState("");
  const [posCat, setPosCat] = React.useState("all");
  const [posCart, setPosCart] = React.useState<{ product: Product; size: GarmentSize; qty: number }[]>([]);
  const [posCustomer, setPosCustomer] = React.useState("Walk-in Customer");
  const [posPhone, setPosPhone] = React.useState("");
  const [posPayment, setPosPayment] = React.useState<Invoice["paymentMode"]>("UPI");
  const [posCoupon, setPosCoupon] = React.useState("");
  const [receiptModal, setReceiptModal] = React.useState<Invoice | null>(null);
  const [posToast, setPosToast] = React.useState<string | null>(null);

  // Returns state
  const [retInvId, setRetInvId] = React.useState(invoices[0]?.id ?? "");
  const [retProductName, setRetProductName] = React.useState("");
  const [retType, setRetType] = React.useState<"Return" | "Exchange">("Exchange");
  const [retNewSize, setRetNewSize] = React.useState<GarmentSize>("L");
  const [retCondition, setRetCondition] = React.useState<"Resellable" | "Damaged">("Resellable");
  const [retReason, setRetReason] = React.useState("Size fit issue");

  // Expense form state
  const [expTitle, setExpTitle] = React.useState("");
  const [expCat, setExpCat] = React.useState("Miscellaneous");
  const [expAmt, setExpAmt] = React.useState("");

  // Derived real-time metrics
  const metrics = React.useMemo(() => {
    const netSales = invoices.reduce((s, i) => s + i.total, 0);
    const cogs = invoices.reduce(
      (s, i) => s + i.items.reduce((ls, l) => ls + l.cost * l.quantity, 0),
      0,
    );
    const grossProfit = netSales - cogs;
    const totalExpenses = expenses.reduce((s, e) => s + e.amount, 0);
    const operatingProfit = grossProfit - totalExpenses;

    let totalUnits = 0;
    let inventoryValue = 0;
    let lowStockCount = 0;
    let outOfStockCount = 0;

    for (const p of products) {
      for (const s of p.sizes) {
        const qty = stockMap[p.id]?.[s] ?? 0;
        totalUnits += qty;
        inventoryValue += qty * p.purchasePrice;
        if (qty === 0) outOfStockCount += 1;
        else if (qty <= p.minStock) lowStockCount += 1;
      }
    }

    const byPayment: Record<string, number> = {};
    const byCategory: Record<string, number> = {};
    for (const inv of invoices) {
      byPayment[inv.paymentMode] = (byPayment[inv.paymentMode] ?? 0) + inv.total;
      for (const line of inv.items) {
        const prod = products.find((p) => p.id === line.productId);
        const cat = prod?.category ?? "other";
        byCategory[cat] = (byCategory[cat] ?? 0) + line.rate * line.quantity;
      }
    }

    return {
      netSales,
      cogs,
      grossProfit,
      totalExpenses,
      operatingProfit,
      totalUnits,
      inventoryValue,
      lowStockCount,
      outOfStockCount,
      byPayment,
      byCategory,
    };
  }, [products, invoices, expenses, stockMap]);

  const posFiltered = React.useMemo(() => {
    const q = posQuery.trim().toLowerCase();
    return products.filter((p) => {
      if (posCat !== "all" && p.category !== posCat) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.barcode.includes(q)
      );
    });
  }, [products, posQuery, posCat]);

  const addToPosCart = (product: Product, size: GarmentSize) => {
    const available = getVariantStock(product.id, size);
    if (available <= 0) {
      setPosToast(`${product.name} (${size}) is out of stock.`);
      window.setTimeout(() => setPosToast(null), 2000);
      return;
    }
    setPosCart((prev) => {
      const idx = prev.findIndex((i) => i.product.id === product.id && i.size === size);
      if (idx >= 0) {
        if (prev[idx].qty >= available) return prev;
        const next = [...prev];
        next[idx] = { ...next[idx], qty: next[idx].qty + 1 };
        return next;
      }
      return [...prev, { product, size, qty: 1 }];
    });
  };

  const handleBarcodeEnter = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key !== "Enter") return;
    e.preventDefault();
    const q = posQuery.trim().toLowerCase();
    if (!q) return;
    const match = products.find((p) => p.barcode === q || p.sku.toLowerCase() === q);
    if (match) {
      const size = match.sizes.includes("L") ? "L" : match.sizes[0];
      addToPosCart(match, size);
      setPosQuery("");
      setPosToast(`Scanned: ${match.name} (${size})`);
      window.setTimeout(() => setPosToast(null), 1800);
    }
  };

  const posSubtotal = posCart.reduce((s, i) => s + i.product.price * i.qty, 0);
  const appliedPosPromo = PROMO_CODES[posCoupon.trim().toUpperCase()];
  const posDiscount =
    appliedPosPromo && posSubtotal >= appliedPosPromo.minSubtotal
      ? Math.round((posSubtotal * appliedPosPromo.percent) / 100)
      : 0;
  const posTotal = Math.max(0, posSubtotal - posDiscount);

  const handleCompletePosBill = () => {
    if (posCart.length === 0) return;
    const inv = recordInvoice({
      channel: "POS",
      customerName: posCustomer.trim() || "Walk-in Customer",
      customerPhone: posPhone.trim(),
      paymentMode: posPayment,
      items: posCart.map((i) => ({
        productId: i.product.id,
        name: i.product.name,
        sku: i.product.sku,
        size: i.size,
        colour: i.product.colourName,
        quantity: i.qty,
        rate: i.product.price,
        cost: i.product.purchasePrice,
      })),
      subtotal: posSubtotal,
      discount: posDiscount,
      promoCode: appliedPosPromo && posDiscount > 0 ? appliedPosPromo.code : undefined,
      shipping: 0,
      total: posTotal,
    });
    setPosCart([]);
    setPosCoupon("");
    setReceiptModal(inv);
  };

  const selectedInvoiceForReturn = invoices.find((i) => i.id === retInvId) ?? invoices[0];

  const handleProcessReturn = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInvoiceForReturn) return;
    const line =
      selectedInvoiceForReturn.items.find((l) => l.name === retProductName) ??
      selectedInvoiceForReturn.items[0];
    if (!line) return;
    processReturnOrExchange({
      invoiceId: selectedInvoiceForReturn.id,
      type: retType,
      productName: line.name,
      oldSize: line.size,
      newSize: retType === "Exchange" ? retNewSize : undefined,
      reason: retReason,
      condition: retCondition,
      adjustment: retType === "Return" ? -line.rate : 0,
    });
    setPosToast(`${retType} processed for ${selectedInvoiceForReturn.id}`);
    window.setTimeout(() => setPosToast(null), 2200);
  };

  const buildWaUrl = (inv: Invoice) => {
    const text = encodeURIComponent(
      `Hi ${inv.customerName},\n\nThank you for shopping with ${STORE_INFO.name} – ${STORE_INFO.tagline}.\nInvoice: ${inv.id}\nAmount: ${formatINR(inv.total)}\nPayment: ${inv.paymentMode}\n\nWe look forward to seeing you again!`,
    );
    return `https://wa.me/?text=${text}`;
  };

  const handleAddProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const preset = IMAGE_PRESETS[newProd.presetIdx] ?? IMAGE_PRESETS[0];
    const qty = Math.max(0, Number.parseInt(newProd.openingQty, 10) || 0);
    const skuVal = newProd.sku.trim().toUpperCase() || `M4M-NEW-${String(products.length + 1).padStart(3, "0")}`;
    const created = addProduct({
      name: newProd.name.trim(),
      sku: skuVal,
      barcode: `89040010${String(110 + products.length + 1).padStart(4, "0")}`,
      category: newProd.category,
      subcategory: newProd.subcategory.trim() || "Casual",
      label: "M4M Studio",
      colourName: newProd.colourName.trim() || "Black",
      color: "#141414",
      kind: preset.kind,
      fit: newProd.fit,
      pattern: "Solid",
      season: "All Season",
      purchasePrice: Number.parseFloat(newProd.purchasePrice) || 400,
      mrp: Number.parseFloat(newProd.mrp) || 1299,
      price: Number.parseFloat(newProd.price) || 999,
      taxRate: 5,
      hsn: newProd.category === "shirts" ? "6205" : "6109",
      sizes: ["S", "M", "L", "XL"],
      stockBySize: { S: qty, M: qty, L: qty, XL: qty },
      minStock: 4,
      fabric: "100% cotton blend (M4M Pupri)",
      care: "Machine wash cold",
      rack: newProd.rack.trim() || "A-01",
      supplier: "Direct Mill",
      description: `${newProd.name.trim()} — ${newProd.fit} fit in ${newProd.colourName.trim()}.`,
      details: [newProd.fit, newProd.colourName.trim(), `Rack ${newProd.rack.trim() || "A-01"}`],
      image: preset.image,
      backImage: preset.back,
      sideImage: preset.side,
    });
    setNewProd({ ...newProd, name: "", sku: "" });
    setPosToast(`Added "${created.name}" (${skuVal}) — live in Storefront, POS & Inventory!`);
    window.setTimeout(() => setPosToast(null), 2600);
  };

  return (
    <div className="flex min-h-svh w-full flex-col lg:flex-row">
      {/* Standalone BillZila Sidebar */}
      <aside className="border-b border-white/10 bg-[#141414] text-[#f2f1ee] lg:min-h-svh lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-4">
          <div>
            <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#D62839]">
              BillZila Retail OS
            </p>
            <p className="text-sm font-semibold tracking-wide">{STORE_INFO.shortName} · {STORE_INFO.storeCode}</p>
            <p className="text-[10px] text-[#8d8d8a]">{STORE_INFO.city}</p>
          </div>
          <span className="border border-white/20 px-1.5 py-0.5 font-mono text-[10px] text-[#a7a6a1]">
            INR
          </span>
        </div>

        <nav className="flex gap-1 overflow-x-auto p-2 lg:flex-col lg:p-3" aria-label="BillZila modules">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex shrink-0 items-center gap-2.5 px-3 py-2 text-left text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-[#D62839] text-white"
                    : "text-[#a7a6a1] hover:bg-white/5 hover:text-[#f2f1ee]"
                }`}
              >
                <Icon className="size-3.5 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        <div className="border-t border-white/10 p-3">
          <Link
            href="/"
            className="flex items-center justify-center gap-2 border border-white/20 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#f2f1ee] transition-colors hover:border-[#D62839] hover:text-[#D62839]"
          >
            <ArrowLeft className="size-3.5" />
            Back to Storefront
          </Link>
        </div>

        <div className="hidden border-t border-white/10 p-4 text-[10px] leading-relaxed text-[#7f7f7c] lg:block">
          <p className="font-medium text-[#f2f1ee]">{STORE_INFO.partner}</p>
          <p className="mt-0.5">Tenant: {STORE_INFO.slug} · {STORE_INFO.timeZone}</p>
        </div>
      </aside>

      {/* Main Content */}
      <div className="min-w-0 flex-1 p-4 sm:p-6 lg:p-8">
        {posToast ? (
          <div className="mb-4 border border-[#D62839]/40 bg-card px-4 py-2 text-xs font-medium text-foreground">
            {posToast}
          </div>
        ) : null}

        {/* DASHBOARD */}
        {tab === "dashboard" && (
          <div className="space-y-8">
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border pb-4">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#D62839]">
                  Real-Time Overview · {STORE_INFO.storeCode}
                </p>
                <h1 className="mt-1 text-2xl font-medium tracking-tight">Store Dashboard</h1>
              </div>
              <button
                type="button"
                onClick={() => setTab("pos")}
                className="border border-foreground bg-foreground px-4 py-2 text-xs font-medium uppercase tracking-[0.12em] text-background hover:bg-transparent hover:text-foreground cursor-pointer"
              >
                + New POS Bill
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                { label: "Total Sales", value: formatINR(metrics.netSales), sub: `${invoices.length} invoices` },
                { label: "Gross Profit", value: formatINR(metrics.grossProfit), sub: `COGS ${formatINR(metrics.cogs)}` },
                { label: "Operating Profit", value: formatINR(metrics.operatingProfit), sub: `Exp ${formatINR(metrics.totalExpenses)}` },
                { label: "Available Stock", value: `${metrics.totalUnits} pcs`, sub: formatINR(metrics.inventoryValue) },
                { label: "Customers", value: String(customers.length), sub: "CRM active" },
                { label: "Low Stock Variants", value: String(metrics.lowStockCount), sub: "Needs reorder", alert: metrics.lowStockCount > 0 },
                { label: "Out of Stock", value: String(metrics.outOfStockCount), sub: "Variants at 0", alert: metrics.outOfStockCount > 0 },
                { label: "Returns / Exchanges", value: String(returns.length), sub: "Linked to invoices" },
              ].map((kpi) => (
                <div key={kpi.label} className="border border-border bg-card p-4">
                  <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
                    {kpi.label}
                  </p>
                  <p className={`mt-2 font-mono text-xl font-semibold ${kpi.alert ? "text-[#D62839]" : "text-foreground"}`}>
                    {kpi.value}
                  </p>
                  <p className="mt-1 text-[11px] text-muted-foreground">{kpi.sub}</p>
                </div>
              ))}
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              <div className="border border-border bg-card p-5">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Category-wise Sales (gross)
                </h2>
                <div className="mt-4 space-y-3">
                  {Object.entries(metrics.byCategory).map(([cat, amt]) => {
                    const max = Math.max(1, ...Object.values(metrics.byCategory));
                    return (
                      <div key={cat}>
                        <div className="flex justify-between text-xs">
                          <span className="capitalize font-medium">{cat}</span>
                          <span className="font-mono">{formatINR(amt)}</span>
                        </div>
                        <div className="mt-1 h-2 bg-muted">
                          <div className="h-full bg-[#141414]" style={{ width: `${(amt / max) * 100}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="border border-border bg-card p-5">
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Payment Method Breakdown
                </h2>
                <div className="mt-4 space-y-3">
                  {Object.entries(metrics.byPayment).map(([mode, amt]) => {
                    const max = Math.max(1, ...Object.values(metrics.byPayment));
                    return (
                      <div key={mode}>
                        <div className="flex justify-between text-xs">
                          <span className="font-medium">{mode}</span>
                          <span className="font-mono">{formatINR(amt)}</span>
                        </div>
                        <div className="mt-1 h-2 bg-muted">
                          <div className="h-full bg-[#D62839]" style={{ width: `${(amt / max) * 100}%` }} />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* POS BILLING */}
        {tab === "pos" && (
          <div className="grid gap-6 xl:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)]">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-3">
                <div className="relative flex-1 min-w-52">
                  <ScanLine className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-[#D62839]" />
                  <input
                    type="text"
                    value={posQuery}
                    onChange={(e) => setPosQuery(e.target.value)}
                    onKeyDown={handleBarcodeEnter}
                    placeholder="Scan barcode (e.g. 890400100103) or search SKU / name..."
                    className="h-10 w-full border border-foreground/30 bg-card pl-10 pr-3 text-xs focus:border-foreground focus:outline-none"
                  />
                </div>
                <select
                  value={posCat}
                  onChange={(e) => setPosCat(e.target.value)}
                  className="h-10 border border-border bg-card px-3 text-xs cursor-pointer"
                >
                  <option value="all">All Categories</option>
                  <option value="t-shirts">T-Shirts</option>
                  <option value="shirts">Shirts</option>
                  <option value="knitwear">Knitwear</option>
                  <option value="hoodies">Hoodies &amp; Fleece</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {posFiltered.map((product) => (
                  <div key={product.id} className="flex flex-col justify-between border border-border bg-card p-3">
                    <div>
                      <div className="aspect-[4/3] bg-muted/60 p-2">
                        {product.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={product.image} alt={product.name} className="size-full object-contain" />
                        ) : null}
                      </div>
                      <p className="mt-2 line-clamp-1 text-xs font-medium">{product.name}</p>
                      <div className="mt-0.5 flex items-center justify-between font-mono text-[11px]">
                        <span className="font-semibold">{formatINR(product.price)}</span>
                        <span className="text-muted-foreground">{product.rack}</span>
                      </div>
                    </div>

                    <div className="mt-2.5 flex flex-wrap gap-1">
                      {product.sizes.map((s) => {
                        const qty = getVariantStock(product.id, s);
                        return (
                          <button
                            key={s}
                            type="button"
                            disabled={qty === 0}
                            onClick={() => addToPosCart(product, s)}
                            title={`${qty} available`}
                            className="border border-border px-1.5 py-0.5 text-[10px] font-medium hover:border-foreground hover:bg-foreground hover:text-background disabled:opacity-30 cursor-pointer"
                          >
                            {s} ({qty})
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="h-fit border border-border bg-card p-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em]">Current Bill</h2>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {(() => {
                    const count = posCart.reduce((s, i) => s + i.qty, 0);
                    return `${count} ${count === 1 ? "item" : "items"}`;
                  })()}
                </span>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-2">
                <input
                  value={posCustomer}
                  onChange={(e) => setPosCustomer(e.target.value)}
                  placeholder="Customer name"
                  className="h-9 border border-border bg-background px-2.5 text-xs focus:border-foreground focus:outline-none"
                />
                <input
                  value={posPhone}
                  onChange={(e) => setPosPhone(e.target.value)}
                  placeholder="Mobile (+91...)"
                  className="h-9 border border-border bg-background px-2.5 text-xs focus:border-foreground focus:outline-none"
                />
              </div>

              <div className="mt-4 max-h-64 divide-y divide-border overflow-y-auto border-y border-border">
                {posCart.length === 0 ? (
                  <p className="py-8 text-center text-xs text-muted-foreground">
                    Tap any size button or scan a barcode to add items.
                  </p>
                ) : (
                  posCart.map((line) => (
                    <div key={`${line.product.id}-${line.size}`} className="flex items-center justify-between gap-2 py-2.5 text-xs">
                      <div className="min-w-0">
                        <p className="truncate font-medium">{line.product.name}</p>
                        <p className="text-[11px] text-muted-foreground">
                          {line.size} · {formatINR(line.product.price)}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <div className="inline-flex items-center border border-border">
                          <button
                            type="button"
                            aria-label={`Decrease quantity of ${line.product.name}`}
                            onClick={() =>
                              setPosCart((prev) =>
                                prev
                                  .map((i) =>
                                    i.product.id === line.product.id && i.size === line.size
                                      ? { ...i, qty: i.qty - 1 }
                                      : i,
                                  )
                                  .filter((i) => i.qty > 0),
                              )
                            }
                            className="px-1.5 py-1 cursor-pointer"
                          >
                            <Minus className="size-3" />
                          </button>
                          <span className="min-w-5 text-center font-mono">{line.qty}</span>
                          <button
                            type="button"
                            aria-label={`Increase quantity of ${line.product.name}`}
                            onClick={() => addToPosCart(line.product, line.size)}
                            className="px-1.5 py-1 cursor-pointer"
                          >
                            <Plus className="size-3" />
                          </button>
                        </div>
                        <span className="w-14 text-right font-mono font-medium">
                          {formatINR(line.product.price * line.qty)}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="mt-4 space-y-2.5">
                <input
                  value={posCoupon}
                  onChange={(e) => setPosCoupon(e.target.value)}
                  placeholder="Coupon (M4M10 / M4M20)"
                  className="h-9 w-full border border-border bg-background px-2.5 font-mono text-xs uppercase placeholder:font-sans placeholder:normal-case focus:border-foreground focus:outline-none"
                />

                <div className="grid grid-cols-4 gap-1.5">
                  {(["UPI", "Cash", "Card", "Split"] as const).map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setPosPayment(m)}
                      className={`h-8 border text-[11px] font-medium cursor-pointer ${
                        posPayment === m
                          ? "border-foreground bg-foreground text-background"
                          : "border-border hover:border-foreground/40"
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>

                <dl className="space-y-1 border-t border-border pt-3 text-xs">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Subtotal</dt>
                    <dd className="font-mono">{formatINR(posSubtotal)}</dd>
                  </div>
                  {posDiscount > 0 ? (
                    <div className="flex justify-between text-[#D62839]">
                      <dt>Discount ({appliedPosPromo?.code})</dt>
                      <dd className="font-mono">-{formatINR(posDiscount)}</dd>
                    </div>
                  ) : null}
                  <div className="flex justify-between border-t border-border pt-2 text-sm font-semibold">
                    <dt>Grand Total (incl. GST)</dt>
                    <dd className="font-mono">{formatINR(posTotal)}</dd>
                  </div>
                </dl>

                <button
                  type="button"
                  disabled={posCart.length === 0}
                  onClick={handleCompletePosBill}
                  className="w-full border border-foreground bg-foreground py-3 text-xs font-medium uppercase tracking-[0.14em] text-background hover:bg-transparent hover:text-foreground disabled:opacity-40 cursor-pointer"
                >
                  Complete Bill · {formatINR(posTotal)}
                </button>
              </div>
            </aside>
          </div>
        )}

        {/* SALES & INVOICES */}
        {tab === "invoices" && (
          <div className="space-y-4">
            <h1 className="text-2xl font-medium tracking-tight">Sales &amp; Invoices</h1>
            <div className="overflow-x-auto border border-border bg-card">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Invoice</th>
                    <th className="px-4 py-3">Channel</th>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Payment</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Amount</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {invoices.map((inv) => (
                    <tr key={inv.id}>
                      <td className="px-4 py-3 font-mono font-medium">{inv.id}</td>
                      <td className="px-4 py-3">{inv.channel}</td>
                      <td className="px-4 py-3">{inv.customerName}</td>
                      <td className="px-4 py-3">{inv.paymentMode}</td>
                      <td className="px-4 py-3">
                        <span className={`px-2 py-0.5 text-[10px] font-medium uppercase ${inv.status === "Completed" ? "bg-muted" : "bg-[#D62839]/15 text-[#D62839]"}`}>
                          {inv.status}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-mono font-medium">{formatINR(inv.total)}</td>
                      <td className="px-4 py-3 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setReceiptModal(inv)}
                            className="inline-flex items-center gap-1 border border-border px-2 py-1 text-[10px] hover:border-foreground cursor-pointer"
                          >
                            <Printer className="size-3" /> Receipt
                          </button>
                          <a
                            href={buildWaUrl(inv)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 border border-border px-2 py-1 text-[10px] hover:border-foreground"
                          >
                            <MessageCircle className="size-3" /> WA
                          </a>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* PRODUCTS CRUD */}
        {tab === "products" && (
          <div className="grid gap-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
            <form onSubmit={handleAddProduct} className="space-y-4 border border-border bg-card p-5 h-fit">
              <div>
                <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-[#D62839]">
                  Add New Garment
                </p>
                <h1 className="mt-1 text-lg font-medium tracking-tight">Create Product &amp; Variants</h1>
              </div>

              <label className="block text-xs font-medium">
                Product Name *
                <input
                  required
                  value={newProd.name}
                  onChange={(e) => setNewProd({ ...newProd, name: e.target.value })}
                  placeholder="e.g. M4M Checked Casual Shirt"
                  className="mt-1 h-9 w-full border border-border bg-background px-3 text-xs focus:border-foreground focus:outline-none"
                />
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-medium">
                  SKU (auto if blank)
                  <input
                    value={newProd.sku}
                    onChange={(e) => setNewProd({ ...newProd, sku: e.target.value })}
                    placeholder="M4M-SH002-BLK"
                    className="mt-1 h-9 w-full border border-border bg-background px-3 font-mono text-xs uppercase"
                  />
                </label>
                <label className="block text-xs font-medium">
                  Rack Number
                  <input
                    value={newProd.rack}
                    onChange={(e) => setNewProd({ ...newProd, rack: e.target.value })}
                    className="mt-1 h-9 w-full border border-border bg-background px-3 font-mono text-xs"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-medium">
                  Category
                  <select
                    value={newProd.category}
                    onChange={(e) => setNewProd({ ...newProd, category: e.target.value as Product["category"] })}
                    className="mt-1 h-9 w-full border border-border bg-background px-2.5 text-xs"
                  >
                    <option value="shirts">Shirts</option>
                    <option value="t-shirts">T-Shirts</option>
                    <option value="hoodies">Hoodies &amp; Fleece</option>
                    <option value="knitwear">Knitwear</option>
                  </select>
                </label>
                <label className="block text-xs font-medium">
                  Subcategory
                  <input
                    value={newProd.subcategory}
                    onChange={(e) => setNewProd({ ...newProd, subcategory: e.target.value })}
                    className="mt-1 h-9 w-full border border-border bg-background px-3 text-xs"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-medium">
                  Colour
                  <input
                    value={newProd.colourName}
                    onChange={(e) => setNewProd({ ...newProd, colourName: e.target.value })}
                    className="mt-1 h-9 w-full border border-border bg-background px-3 text-xs"
                  />
                </label>
                <label className="block text-xs font-medium">
                  Fit Type
                  <select
                    value={newProd.fit}
                    onChange={(e) => setNewProd({ ...newProd, fit: e.target.value as Product["fit"] })}
                    className="mt-1 h-9 w-full border border-border bg-background px-2.5 text-xs"
                  >
                    <option value="Regular">Regular</option>
                    <option value="Slim">Slim</option>
                    <option value="Oversized">Oversized</option>
                  </select>
                </label>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <label className="block text-xs font-medium">
                  Purchase (₹)
                  <input
                    required
                    type="number"
                    min="1"
                    value={newProd.purchasePrice}
                    onChange={(e) => setNewProd({ ...newProd, purchasePrice: e.target.value })}
                    className="mt-1 h-9 w-full border border-border bg-background px-2.5 font-mono text-xs"
                  />
                </label>
                <label className="block text-xs font-medium">
                  MRP (₹)
                  <input
                    required
                    type="number"
                    min="1"
                    value={newProd.mrp}
                    onChange={(e) => setNewProd({ ...newProd, mrp: e.target.value })}
                    className="mt-1 h-9 w-full border border-border bg-background px-2.5 font-mono text-xs"
                  />
                </label>
                <label className="block text-xs font-medium">
                  Selling (₹)
                  <input
                    required
                    type="number"
                    min="1"
                    value={newProd.price}
                    onChange={(e) => setNewProd({ ...newProd, price: e.target.value })}
                    className="mt-1 h-9 w-full border border-border bg-background px-2.5 font-mono text-xs"
                  />
                </label>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-medium">
                  Opening Stock (per size S–XL)
                  <input
                    required
                    type="number"
                    min="0"
                    value={newProd.openingQty}
                    onChange={(e) => setNewProd({ ...newProd, openingQty: e.target.value })}
                    className="mt-1 h-9 w-full border border-border bg-background px-3 font-mono text-xs"
                  />
                </label>
                <label className="block text-xs font-medium">
                  Garment Image Style
                  <select
                    value={newProd.presetIdx}
                    onChange={(e) => setNewProd({ ...newProd, presetIdx: Number(e.target.value) })}
                    className="mt-1 h-9 w-full border border-border bg-background px-2.5 text-xs"
                  >
                    {IMAGE_PRESETS.map((pr, idx) => (
                      <option key={pr.label} value={idx}>{pr.label}</option>
                    ))}
                  </select>
                </label>
              </div>

              <button
                type="submit"
                className="w-full border border-foreground bg-foreground py-2.5 text-xs font-medium uppercase tracking-[0.14em] text-background hover:bg-transparent hover:text-foreground cursor-pointer"
              >
                + Save Product to Store &amp; POS
              </button>
            </form>

            <div className="border border-border bg-card p-5">
              <div className="flex items-center justify-between border-b border-border pb-3">
                <h2 className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                  Catalogue ({products.length} Products)
                </h2>
                <Link href="/shop" className="text-[11px] text-[#D62839] hover:underline">
                  View live shop →
                </Link>
              </div>
              <ul className="divide-y divide-border text-xs">
                {products.map((p) => (
                  <li key={p.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="size-11 shrink-0 bg-muted/70 p-1">
                        {p.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={p.image} alt="" className="size-full object-contain" />
                        ) : null}
                      </div>
                      <div className="min-w-0">
                        <p className="truncate font-medium">{p.name}</p>
                        <p className="font-mono text-[10px] text-muted-foreground">
                          {p.sku} · {p.subcategory} · {formatINR(p.price)} (MRP {formatINR(p.mrp)})
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteProduct(p.id)}
                      aria-label={`Delete ${p.name}`}
                      className="p-1.5 text-muted-foreground hover:text-[#D62839] cursor-pointer"
                    >
                      <Trash2 className="size-3.5" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* INVENTORY MATRIX */}
        {tab === "inventory" && (
          <div className="space-y-6">
            <h1 className="text-2xl font-medium tracking-tight">Size &amp; Colour Inventory Matrix</h1>
            <div className="overflow-x-auto border border-border bg-card">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Product / SKU</th>
                    <th className="px-3 py-3">Rack</th>
                    <th className="px-3 py-3 text-center">S</th>
                    <th className="px-3 py-3 text-center">M</th>
                    <th className="px-3 py-3 text-center">L</th>
                    <th className="px-3 py-3 text-center">XL</th>
                    <th className="px-3 py-3 text-center">XXL</th>
                    <th className="px-4 py-3 text-right">Total</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {products.map((p) => {
                    const total = p.sizes.reduce((sum, s) => sum + getVariantStock(p.id, s), 0);
                    return (
                      <tr key={p.id}>
                        <td className="px-4 py-3">
                          <p className="font-medium">{p.name}</p>
                          <p className="font-mono text-[10px] text-muted-foreground">{p.sku} · {p.colourName}</p>
                        </td>
                        <td className="px-3 py-3 font-mono text-[11px]">{p.rack}</td>
                        {(["S", "M", "L", "XL", "XXL"] as GarmentSize[]).map((sz) => {
                          if (!p.sizes.includes(sz)) {
                            return <td key={sz} className="px-3 py-3 text-center text-muted-foreground">—</td>;
                          }
                          const qty = getVariantStock(p.id, sz);
                          return (
                            <td key={sz} className="px-2 py-2 text-center">
                              <div className="inline-flex items-center gap-1 border border-border px-1 py-0.5">
                                <button
                                  type="button"
                                  onClick={() => adjustStock(p.id, sz, -1)}
                                  className="px-1 text-muted-foreground hover:text-foreground cursor-pointer"
                                >
                                  -
                                </button>
                                <span className={`min-w-5 font-mono font-semibold ${qty <= p.minStock ? "text-[#D62839]" : ""}`}>
                                  {qty}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => adjustStock(p.id, sz, 1)}
                                  className="px-1 text-muted-foreground hover:text-foreground cursor-pointer"
                                >
                                  +
                                </button>
                              </div>
                            </td>
                          );
                        })}
                        <td className="px-4 py-3 text-right font-mono font-semibold">{total}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="border border-border bg-card p-5">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                PRD Category Master (11 Main Categories)
              </h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {PRD_CATEGORY_MASTER.map((cat) => (
                  <div key={cat.name} className="border border-border/80 p-3">
                    <p className="text-xs font-semibold">{cat.name}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">{cat.subs.join(" · ")}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* RETURNS & EXCHANGES */}
        {tab === "returns" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <form onSubmit={handleProcessReturn} className="space-y-4 border border-border bg-card p-5">
              <h1 className="text-lg font-medium tracking-tight">Process Return / Exchange</h1>
              <label className="block text-xs font-medium">
                Select Invoice
                <select
                  value={retInvId}
                  onChange={(e) => setRetInvId(e.target.value)}
                  className="mt-1 h-9 w-full border border-border bg-background px-2.5 text-xs"
                >
                  {invoices.map((inv) => (
                    <option key={inv.id} value={inv.id}>
                      {inv.id} — {inv.customerName} ({formatINR(inv.total)})
                    </option>
                  ))}
                </select>
              </label>

              <label className="block text-xs font-medium">
                Purchased Item
                <select
                  value={retProductName}
                  onChange={(e) => setRetProductName(e.target.value)}
                  className="mt-1 h-9 w-full border border-border bg-background px-2.5 text-xs"
                >
                  {(selectedInvoiceForReturn?.items ?? []).map((line) => (
                    <option key={`${line.sku}-${line.size}`} value={line.name}>
                      {line.name} (Size {line.size} · {formatINR(line.rate)})
                    </option>
                  ))}
                </select>
              </label>

              <div className="grid grid-cols-2 gap-3">
                <label className="block text-xs font-medium">
                  Type
                  <select
                    value={retType}
                    onChange={(e) => setRetType(e.target.value as "Return" | "Exchange")}
                    className="mt-1 h-9 w-full border border-border bg-background px-2.5 text-xs"
                  >
                    <option value="Exchange">Exchange</option>
                    <option value="Return">Return</option>
                  </select>
                </label>

                <label className="block text-xs font-medium">
                  Condition
                  <select
                    value={retCondition}
                    onChange={(e) => setRetCondition(e.target.value as "Resellable" | "Damaged")}
                    className="mt-1 h-9 w-full border border-border bg-background px-2.5 text-xs"
                  >
                    <option value="Resellable">Resellable (restore stock)</option>
                    <option value="Damaged">Damaged (isolate stock)</option>
                  </select>
                </label>
              </div>

              {retType === "Exchange" && (
                <label className="block text-xs font-medium">
                  New Size
                  <select
                    value={retNewSize}
                    onChange={(e) => setRetNewSize(e.target.value as GarmentSize)}
                    className="mt-1 h-9 w-full border border-border bg-background px-2.5 text-xs"
                  >
                    {(["S", "M", "L", "XL", "XXL"] as GarmentSize[]).map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </label>
              )}

              <label className="block text-xs font-medium">
                Reason
                <input
                  value={retReason}
                  onChange={(e) => setRetReason(e.target.value)}
                  className="mt-1 h-9 w-full border border-border bg-background px-2.5 text-xs"
                />
              </label>

              <button
                type="submit"
                className="w-full border border-foreground bg-foreground py-2.5 text-xs font-medium uppercase tracking-[0.12em] text-background cursor-pointer"
              >
                Approve &amp; Update Stock
              </button>
            </form>

            <div className="border border-border bg-card p-5">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Return &amp; Exchange Log
              </h2>
              {returns.length === 0 ? (
                <p className="mt-6 text-xs text-muted-foreground">No returns or exchanges logged yet.</p>
              ) : (
                <ul className="mt-4 divide-y divide-border text-xs">
                  {returns.map((r) => (
                    <li key={r.id} className="py-3">
                      <div className="flex justify-between font-mono font-medium">
                        <span>{r.id} · {r.type}</span>
                        <span>{r.condition}</span>
                      </div>
                      <p className="mt-1 text-foreground">{r.productName}</p>
                      <p className="text-muted-foreground">
                        Invoice {r.invoiceId} · {r.oldSize} {r.newSize ? `→ ${r.newSize}` : ""} · {r.reason}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        )}

        {/* CUSTOMERS & LOYALTY */}
        {tab === "customers" && (
          <div className="space-y-4">
            <h1 className="text-2xl font-medium tracking-tight">Customer CRM &amp; Loyalty</h1>
            <div className="overflow-x-auto border border-border bg-card">
              <table className="w-full text-left text-xs">
                <thead className="border-b border-border bg-muted/50 text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Customer</th>
                    <th className="px-4 py-3">Phone</th>
                    <th className="px-4 py-3">Pref Size</th>
                    <th className="px-4 py-3">Orders</th>
                    <th className="px-4 py-3">Tier</th>
                    <th className="px-4 py-3 text-right">Points</th>
                    <th className="px-4 py-3 text-right">Total Spend</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {customers.map((c) => (
                    <tr key={c.id}>
                      <td className="px-4 py-3 font-medium">{c.name}</td>
                      <td className="px-4 py-3 font-mono">{c.phone}</td>
                      <td className="px-4 py-3">{c.preferredSize}</td>
                      <td className="px-4 py-3 font-mono">{c.ordersCount}</td>
                      <td className="px-4 py-3">
                        <span className="border border-border px-2 py-0.5 text-[10px] font-semibold uppercase">
                          M4M {c.tier}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-right font-mono">{c.points} pts</td>
                      <td className="px-4 py-3 text-right font-mono font-medium">{formatINR(c.totalSpend)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* BARCODES & OFFERS */}
        {tab === "barcodes" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h1 className="text-2xl font-medium tracking-tight">Barcode Labels &amp; Active Offers</h1>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex items-center gap-2 border border-foreground px-4 py-2 text-xs font-medium uppercase tracking-wider cursor-pointer"
              >
                <Printer className="size-3.5" /> Print Labels
              </button>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {products.slice(0, 6).map((p) => (
                <div key={p.id} className="border border-dashed border-foreground/40 bg-white p-3.5 text-center text-[#141414]">
                  <p className="text-[10px] font-bold tracking-[0.2em] uppercase">
                    <span className="text-[#D62839]">MADE FOR</span> MEN
                  </p>
                  <p className="mt-1 text-xs font-medium">{p.name}</p>
                  <p className="text-[10px] text-[#6b6a66]">
                    Size: L · Colour: {p.colourName} · MRP {formatINR(p.mrp)}
                  </p>
                  <div className="mt-2">
                    <BarcodeBars code={p.barcode} />
                    <p className="font-mono text-[10px] tracking-widest">{p.barcode}</p>
                  </div>
                  <p className="mt-0.5 font-mono text-[9px] text-[#6b6a66]">{p.sku}-L</p>
                </div>
              ))}
            </div>

            <div className="border border-border bg-card p-5">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Active Coupon Codes
              </h2>
              <div className="mt-3 grid gap-3 sm:grid-cols-2">
                {Object.values(PROMO_CODES).map((promo) => (
                  <div key={promo.code} className="border border-border p-3 text-xs">
                    <p className="font-mono font-semibold text-[#D62839]">{promo.code}</p>
                    <p className="mt-0.5 font-medium">{promo.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* EXPENSES & PROFIT */}
        {tab === "expenses" && (
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="space-y-4">
              <h1 className="text-2xl font-medium tracking-tight">Expenses &amp; P&amp;L Summary</h1>
              <div className="border border-border bg-card p-5">
                <dl className="space-y-2.5 text-sm">
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Net Sales</dt>
                    <dd className="font-mono font-medium">{formatINR(metrics.netSales)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Cost of Goods Sold</dt>
                    <dd className="font-mono">-{formatINR(metrics.cogs)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2 font-medium">
                    <dt>Gross Profit</dt>
                    <dd className="font-mono">{formatINR(metrics.grossProfit)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt className="text-muted-foreground">Operating Expenses</dt>
                    <dd className="font-mono">-{formatINR(metrics.totalExpenses)}</dd>
                  </div>
                  <div className="flex justify-between border-t border-border pt-2 text-base font-semibold">
                    <dt>Operating Profit</dt>
                    <dd className={`font-mono ${metrics.operatingProfit < 0 ? "text-[#D62839]" : ""}`}>
                      {formatINR(metrics.operatingProfit)}
                    </dd>
                  </div>
                </dl>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const amt = Number.parseFloat(expAmt);
                  if (!expTitle.trim() || !amt) return;
                  addExpense({
                    title: expTitle.trim(),
                    category: expCat,
                    amount: amt,
                    date: new Date().toISOString().slice(0, 10),
                  });
                  setExpTitle("");
                  setExpAmt("");
                }}
                className="space-y-3 border border-border bg-card p-5"
              >
                <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                  Record Expense
                </h2>
                <input
                  required
                  value={expTitle}
                  onChange={(e) => setExpTitle(e.target.value)}
                  placeholder="Expense title (e.g. Electricity Bill)"
                  className="h-9 w-full border border-border bg-background px-3 text-xs"
                />
                <div className="grid grid-cols-2 gap-3">
                  <select
                    value={expCat}
                    onChange={(e) => setExpCat(e.target.value)}
                    className="h-9 border border-border bg-background px-2.5 text-xs"
                  >
                    <option>Store Rent</option>
                    <option>Staff Salary</option>
                    <option>Electricity Bill</option>
                    <option>Packaging</option>
                    <option>Marketing</option>
                    <option>Miscellaneous</option>
                  </select>
                  <input
                    required
                    type="number"
                    min="1"
                    value={expAmt}
                    onChange={(e) => setExpAmt(e.target.value)}
                    placeholder="Amount (₹)"
                    className="h-9 border border-border bg-background px-3 font-mono text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full border border-foreground bg-foreground py-2 text-xs font-medium uppercase tracking-wider text-background cursor-pointer"
                >
                  Add Expense
                </button>
              </form>
            </div>

            <div className="border border-border bg-card p-5">
              <h2 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                Expense Ledger
              </h2>
              <ul className="mt-4 divide-y divide-border text-xs">
                {expenses.map((exp) => (
                  <li key={exp.id} className="flex items-center justify-between py-3">
                    <div>
                      <p className="font-medium">{exp.title}</p>
                      <p className="text-[11px] text-muted-foreground">{exp.category} · {exp.date}</p>
                    </div>
                    <span className="font-mono font-medium">{formatINR(exp.amount)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {/* SETTINGS */}
        {tab === "settings" && (
          <div className="max-w-2xl space-y-4">
            <h1 className="text-2xl font-medium tracking-tight">Tenant &amp; Store Settings</h1>
            <dl className="divide-y divide-border border border-border bg-card text-xs">
              {[
                ["Business Name", STORE_INFO.name],
                ["Tenant Name / Slug", `${STORE_INFO.shortName} (${STORE_INFO.slug})`],
                ["Store Code", STORE_INFO.storeCode],
                ["Tagline", STORE_INFO.tagline],
                ["Platform", STORE_INFO.platform],
                ["Technology Partner", STORE_INFO.partner],
                ["Currency / Time Zone", `${STORE_INFO.currency} · ${STORE_INFO.timeZone}`],
                ["Phone (Google Verified)", STORE_INFO.phone],
                ["WhatsApp Enquiry", STORE_INFO.whatsappDisplay],
                ["Google Rating", `${STORE_INFO.rating.toFixed(1)} ★ (${STORE_INFO.reviewCount} reviews)`],
                ["Instagram", STORE_INFO.instagramHandle],
                ["GSTIN", STORE_INFO.gstin],
                ["Store Address", `${STORE_INFO.address} (${STORE_INFO.plusCode})`],
                ["Return & Exchange Policy", `${STORE_INFO.returnDays} days unworn with tags & original invoice`],
                ["Document Prefixes", "M4M-INV- · M4M-PO- · M4M-PB- · M4M-RET- · M4M-EXC- · M4M-CN-"],
              ].map(([k, v]) => (
                <div key={k} className="flex justify-between gap-4 px-4 py-3">
                  <dt className="text-muted-foreground">{k}</dt>
                  <dd className="text-right font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}
      </div>

      {/* PRINTABLE RECEIPT MODAL */}
      {receiptModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/60 p-4 backdrop-blur-xs" role="dialog" aria-modal="true">
          <div className="relative w-full max-w-sm border border-border bg-white p-6 text-[#141414] shadow-2xl">
            <button
              type="button"
              onClick={() => setReceiptModal(null)}
              aria-label="Close receipt"
              className="absolute right-3 top-3 p-1 text-[#6b6a66] hover:text-[#141414] cursor-pointer"
            >
              <X className="size-4" />
            </button>
            <div className="border-b border-dashed border-[#141414]/30 pb-3 text-center">
              <p className="text-sm font-bold tracking-[0.14em] uppercase">
                <span className="text-[#D62839]">MADE FOR</span> MEN
              </p>
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#6b6a66]">{STORE_INFO.tagline}</p>
              <p className="mt-1 text-[10px] text-[#6b6a66]">{STORE_INFO.address}</p>
              <p className="font-mono text-[10px] text-[#6b6a66]">GSTIN: {STORE_INFO.gstin}</p>
            </div>

            <div className="my-3 flex justify-between font-mono text-[10px]">
              <span>{receiptModal.id}</span>
              <span>{receiptModal.date}</span>
            </div>
            <p className="mb-2 text-[11px]">
              Customer: <strong>{receiptModal.customerName}</strong> ({receiptModal.paymentMode})
            </p>

            <ul className="divide-y divide-dashed divide-[#141414]/20 border-y border-dashed border-[#141414]/30 py-1 text-xs">
              {receiptModal.items.map((l) => (
                <li key={`${l.sku}-${l.size}`} className="flex justify-between py-1.5">
                  <span>
                    {l.name} ({l.size}) × {l.quantity}
                  </span>
                  <span className="font-mono">{formatINR(l.rate * l.quantity)}</span>
                </li>
              ))}
            </ul>

            <dl className="mt-3 space-y-1 text-xs">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-mono">{formatINR(receiptModal.subtotal)}</span>
              </div>
              {receiptModal.discount > 0 ? (
                <div className="flex justify-between text-[#D62839]">
                  <span>Discount</span>
                  <span className="font-mono">-{formatINR(receiptModal.discount)}</span>
                </div>
              ) : null}
              <div className="flex justify-between border-t border-[#141414] pt-1.5 text-sm font-bold">
                <span>TOTAL (incl. GST)</span>
                <span className="font-mono">{formatINR(receiptModal.total)}</span>
              </div>
            </dl>

            <p className="mt-3 text-center text-[9px] text-[#6b6a66]">
              14-day exchange with original tags &amp; invoice · Powered by BillZila
            </p>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#141414] bg-[#141414] py-2 text-[11px] font-medium uppercase tracking-wider text-white cursor-pointer"
              >
                <Printer className="size-3.5" /> Print
              </button>
              <a
                href={buildWaUrl(receiptModal)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-1.5 border border-[#141414] py-2 text-[11px] font-medium uppercase tracking-wider"
              >
                <MessageCircle className="size-3.5" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
