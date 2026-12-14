import { useCallback, useEffect, useMemo, useState, type FormEvent } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Check,
  CircleDollarSign,
  Eye,
  EyeOff,
  FileImage,
  Files,
  LayoutDashboard,
  LoaderCircle,
  Plus,
  Search,
  Settings2,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { toast } from "sonner";
import Header from "@/components/Header";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";

type CatalogItem = Tables<"catalog_items">;
type MediaAsset = Tables<"media_assets">;
type PaymentRecord = Tables<"payment_records">;
type DashboardTab = "overview" | "media" | "software" | "books" | "payments";
type CatalogKind = "software" | "book";

const navigation: { id: DashboardTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "overview", label: "Overview", icon: LayoutDashboard },
  { id: "media", label: "Media & gallery", icon: Files },
  { id: "software", label: "Software listings", icon: Settings2 },
  { id: "books", label: "Published books", icon: BookOpen },
  { id: "payments", label: "Payment records", icon: CircleDollarSign },
];

const panelClass =
  "glass rounded-2xl border border-white/40 p-5 shadow-lg sm:p-6 dark:border-white/10";
const fieldClass =
  "mt-1 w-full rounded-lg border border-slate-300/80 bg-white/70 px-3 py-2.5 text-sm text-slate-900 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 dark:border-white/15 dark:bg-slate-950/40 dark:text-white";
const mutedClass = "text-sm text-slate-600 dark:text-slate-300";

const formatMoney = (amount: number, currency: string) =>
  new Intl.NumberFormat(undefined, { style: "currency", currency }).format(amount);

const slugify = (value: string) =>
  value
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const AdminDashboard = () => {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState<DashboardTab>("overview");
  const [catalog, setCatalog] = useState<CatalogItem[]>([]);
  const [assets, setAssets] = useState<MediaAsset[]>([]);
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [loadError, setLoadError] = useState("");
  const [loading, setLoading] = useState(true);
  const [bookPublishingEnabled, setBookPublishingEnabled] = useState(false);
  const [bookPublishingSettingError, setBookPublishingSettingError] = useState("");
  const [savingBookPublishingVisibility, setSavingBookPublishingVisibility] = useState(false);
  const [catalogEditor, setCatalogEditor] = useState<{ kind: CatalogKind; item?: CatalogItem }>();
  const [paymentEditor, setPaymentEditor] = useState<PaymentRecord | null | undefined>();
  const [assetFilter, setAssetFilter] = useState("all");
  const [uploading, setUploading] = useState(false);

  const loadRecords = useCallback(async () => {
    setLoading(true);
    setLoadError("");
    const [catalogResult, assetsResult, paymentsResult, publishingSettingResult] = await Promise.all([
      supabase.from("catalog_items").select("*").order("created_at", { ascending: false }),
      supabase.from("media_assets").select("*").order("created_at", { ascending: false }),
      supabase.from("payment_records").select("*").order("created_at", { ascending: false }),
      supabase
        .from("site_settings")
        .select("value")
        .eq("key", "book_publishing_enabled")
        .maybeSingle(),
    ]);

    const errors = [
      catalogResult.error,
      assetsResult.error,
      paymentsResult.error,
      publishingSettingResult.error,
    ].filter(Boolean);
    if (catalogResult.data) setCatalog(catalogResult.data);
    if (assetsResult.data) setAssets(assetsResult.data);
    if (paymentsResult.data) setPayments(paymentsResult.data);
    if (publishingSettingResult.error) {
      setBookPublishingSettingError(publishingSettingResult.error.message);
      setBookPublishingEnabled(false);
    } else if (publishingSettingResult.data) {
      setBookPublishingEnabled(publishingSettingResult.data.value);
      setBookPublishingSettingError("");
    } else {
      setBookPublishingEnabled(false);
      setBookPublishingSettingError("The setting is missing. Apply the publishing visibility migration.");
    }
    if (errors.length > 0) {
      const message = errors.map((error) => error?.message).join("; ");
      setLoadError(message);
      toast.error(`Could not load all dashboard data: ${message}`);
    }
    setLoading(false);
  }, []);

  const toggleBookPublishingVisibility = async () => {
    if (bookPublishingSettingError) {
      toast.error(`Publishing visibility is unavailable: ${bookPublishingSettingError}`);
      return;
    }

    setSavingBookPublishingVisibility(true);
    const { data, error } = await supabase
      .from("site_settings")
      .update({ value: !bookPublishingEnabled })
      .eq("key", "book_publishing_enabled")
      .select("value")
      .maybeSingle();

    if (error) {
      toast.error(`Could not update publishing visibility: ${error.message}`);
    } else if (!data) {
      const message = "Publishing setting was not found. Apply the publishing visibility migration.";
      setBookPublishingSettingError(message);
      toast.error(message);
    } else {
      setBookPublishingEnabled(data.value);
      toast.success(data.value ? "Book publishing section is now visible." : "Book publishing section is now hidden.");
    }
    setSavingBookPublishingVisibility(false);
  };

  useEffect(() => {
    void loadRecords();
  }, [loadRecords]);

  const softwareItems = useMemo(() => catalog.filter((item) => item.kind === "software"), [catalog]);
  const bookItems = useMemo(() => catalog.filter((item) => item.kind === "book"), [catalog]);
  const outstandingCount = payments.filter(
    (payment) => !["paid", "refunded", "cancelled"].includes(payment.status),
  ).length;
  const visibleAssets = assets.filter((asset) => assetFilter === "all" || asset.category === assetFilter);

  const saveCatalogItem = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!catalogEditor) return;
    const formData = new FormData(event.currentTarget);
    const title = String(formData.get("title") ?? "").trim();
    const slug = slugify(String(formData.get("slug") || title));
    const routePath = String(formData.get("route_path") ?? "").trim();
    const priceValue = String(formData.get("price_amount") ?? "").trim();
    const priceAmount = priceValue === "" ? null : Number(priceValue);
    const priceCurrency = String(formData.get("price_currency") ?? "LKR").toUpperCase();

    if (!title || !slug) {
      toast.error("Add a title and a valid URL slug.");
      return;
    }
    if (routePath && !routePath.startsWith("/")) {
      toast.error("The service route must be a local path starting with /.");
      return;
    }
    if (routePath && (routePath.startsWith("//") || !/^\/[a-z0-9/_-]*$/i.test(routePath))) {
      toast.error("Use a local service path containing only letters, numbers, /, _ or -.");
      return;
    }
    if (priceAmount !== null && (!Number.isFinite(priceAmount) || priceAmount < 0)) {
      toast.error("Enter a valid non-negative price.");
      return;
    }
    if (!/^[A-Z]{3}$/.test(priceCurrency)) {
      toast.error("Enter a valid three-letter currency code.");
      return;
    }

    const values = {
      kind: catalogEditor.kind,
      title,
      slug,
      description: String(formData.get("description") ?? "").trim(),
      category: String(formData.get("category") ?? "").trim(),
      route_path: catalogEditor.kind === "software" ? routePath || null : null,
      icon_key: String(formData.get("icon_key") ?? "globe"),
      cover_image_url: String(formData.get("cover_image_url") ?? "").trim() || null,
      price_amount: catalogEditor.kind === "book" ? priceAmount : null,
      price_currency: priceCurrency,
      status: String(formData.get("status") ?? "draft"),
      sort_order: Number(formData.get("sort_order") ?? 0),
      updated_at: new Date().toISOString(),
    };

    const result = catalogEditor.item
      ? await supabase.from("catalog_items").update(values).eq("id", catalogEditor.item.id)
      : await supabase
          .from("catalog_items")
          .insert({ ...values, created_by: user?.id ?? null });

    if (result.error) {
      toast.error(`Could not save listing: ${result.error.message}`);
      return;
    }
    toast.success(`${catalogEditor.kind === "book" ? "Book" : "Software listing"} saved.`);
    setCatalogEditor(undefined);
    await loadRecords();
  };

  const deleteCatalogItem = async (item: CatalogItem) => {
    if (!window.confirm(`Delete "${item.title}"? This cannot be undone.`)) return;
    const { error } = await supabase.from("catalog_items").delete().eq("id", item.id);
    if (error) {
      toast.error(`Could not delete listing: ${error.message}`);
      return;
    }
    toast.success("Listing deleted.");
    await loadRecords();
  };

  const uploadAsset = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) {
      toast.error("Choose a file to upload.");
      return;
    }
    if (file.size > 15 * 1024 * 1024) {
      toast.error("Files must be 15 MB or smaller.");
      return;
    }
    const allowedTypes = [
      "image/jpeg",
      "image/png",
      "image/webp",
      "image/gif",
      "image/svg+xml",
      "application/pdf",
    ];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Upload a JPG, PNG, WebP, GIF, SVG, or PDF file.");
      return;
    }
    if (!user) {
      toast.error("Your session has expired. Sign in again before uploading.");
      return;
    }

    setUploading(true);
    const safeName = file.name.replace(/[^\w.-]/g, "-");
    const storagePath = `${user.id}/${Date.now()}-${crypto.randomUUID()}-${safeName}`;
    const { error: uploadError } = await supabase.storage
      .from("site-assets")
      .upload(storagePath, file, { contentType: file.type, upsert: false });

    if (uploadError) {
      toast.error(`Upload failed: ${uploadError.message}`);
      setUploading(false);
      return;
    }

    const { data: publicUrl } = supabase.storage.from("site-assets").getPublicUrl(storagePath);
    const { error: metadataError } = await supabase.from("media_assets").insert({
      title: String(formData.get("title") || file.name).trim(),
      alt_text: String(formData.get("alt_text") ?? "").trim(),
      category: String(formData.get("category") ?? "gallery"),
      file_name: file.name,
      storage_path: storagePath,
      public_url: publicUrl.publicUrl,
      content_type: file.type,
      size_bytes: file.size,
      created_by: user.id,
    });

    if (metadataError) {
      const { error: cleanupError } = await supabase.storage.from("site-assets").remove([storagePath]);
      if (cleanupError) {
        console.error("Could not remove uploaded file after metadata failure:", cleanupError.message);
      }
      toast.error(`Could not save upload details: ${metadataError.message}`);
      setUploading(false);
      return;
    }

    toast.success("File uploaded to the media library.");
    form.reset();
    setUploading(false);
    await loadRecords();
  };

  const deleteAsset = async (asset: MediaAsset) => {
    if (!window.confirm(`Delete "${asset.file_name}" from the media library?`)) return;
    const { error: storageError } = await supabase.storage.from("site-assets").remove([asset.storage_path]);
    if (storageError) {
      toast.error(`Could not delete file: ${storageError.message}`);
      return;
    }
    const { error: metadataError } = await supabase.from("media_assets").delete().eq("id", asset.id);
    if (metadataError) {
      toast.error(`The file was removed, but its media record could not be deleted: ${metadataError.message}`);
      await loadRecords();
      return;
    }
    toast.success("Media file deleted.");
    await loadRecords();
  };

  const savePayment = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const amount = Number(formData.get("amount"));
    const amountPaid = Number(formData.get("amount_paid") || 0);
    const selectedStatus = String(formData.get("status") ?? "pending");
    const currency = String(formData.get("currency") ?? "LKR").toUpperCase();
    if (!Number.isFinite(amount) || !Number.isFinite(amountPaid) || amount < 0 || amountPaid < 0 || amountPaid > amount) {
      toast.error("Check the amount and amount paid. Amount paid cannot exceed the total.");
      return;
    }
    if (!/^[A-Z]{3}$/.test(currency)) {
      toast.error("Enter a valid three-letter currency code.");
      return;
    }
    if (selectedStatus === "paid" && amountPaid !== amount) {
      toast.error("Set the amount paid equal to the full amount before marking the record paid.");
      return;
    }
    if (selectedStatus === "partially_paid" && (amountPaid <= 0 || amountPaid >= amount)) {
      toast.error("A partially paid record must have a payment between zero and the full amount.");
      return;
    }

    const values = {
      reference: String(formData.get("reference") ?? "").trim(),
      customer_name: String(formData.get("customer_name") ?? "").trim(),
      customer_email: String(formData.get("customer_email") ?? "").trim(),
      description: String(formData.get("description") ?? "").trim(),
      amount,
      amount_paid: amountPaid,
      currency,
      status: selectedStatus,
      due_date: String(formData.get("due_date") ?? "") || null,
      notes: String(formData.get("notes") ?? "").trim(),
      updated_at: new Date().toISOString(),
    };

    if (!values.reference || !values.customer_name) {
      toast.error("Reference and customer name are required.");
      return;
    }
    const result = paymentEditor
      ? await supabase.from("payment_records").update(values).eq("id", paymentEditor.id)
      : await supabase.from("payment_records").insert({ ...values, created_by: user?.id ?? null });

    if (result.error) {
      toast.error(`Could not save payment record: ${result.error.message}`);
      return;
    }
    toast.success("Payment record saved.");
    setPaymentEditor(undefined);
    await loadRecords();
  };

  const deletePayment = async (payment: PaymentRecord) => {
    if (!window.confirm(`Delete payment record "${payment.reference}"?`)) return;
    const { error } = await supabase.from("payment_records").delete().eq("id", payment.id);
    if (error) {
      toast.error(`Could not delete payment record: ${error.message}`);
      return;
    }
    toast.success("Payment record deleted.");
    await loadRecords();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50/80 to-purple-100/60 dark:from-slate-900 dark:via-purple-900/50 dark:to-indigo-950">
      <Header />
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-blue-700 dark:text-blue-300">Fixmation workspace</p>
            <h1 className="mt-2 text-3xl font-bold tracking-tight text-slate-950 dark:text-white sm:text-4xl">Admin dashboard</h1>
            <p className={`mt-2 ${mutedClass}`}>Manage site content, media, published books, and payment records.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-slate-600 dark:text-slate-300">{user?.email}</span>
            <Button type="button" variant="outline" onClick={() => void loadRecords()} disabled={loading}>
              {loading ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : null}
              Refresh
            </Button>
          </div>
        </div>

        {loadError && (
          <div role="alert" className="mb-6 rounded-xl border border-rose-300/70 bg-rose-100/70 p-4 text-sm text-rose-900 dark:border-rose-300/20 dark:bg-rose-950/40 dark:text-rose-200">
            Dashboard data could not be fully loaded. Confirm the content-dashboard migration has been applied and that your account has the admin role. Details: {loadError}
          </div>
        )}

        <div className="grid gap-6 lg:grid-cols-[15rem_minmax(0,1fr)]">
          <aside className={`${panelClass} h-fit lg:sticky lg:top-24`}>
            <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">Management</p>
            <nav aria-label="Admin dashboard sections" className="flex gap-2 overflow-x-auto lg:flex-col lg:overflow-visible">
              {navigation.map((item) => (
                <button
                  type="button"
                  key={item.id}
                  onClick={() => {
                    setActiveTab(item.id);
                    setCatalogEditor(undefined);
                    setPaymentEditor(undefined);
                  }}
                  aria-current={activeTab === item.id ? "page" : undefined}
                  className={`inline-flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeTab === item.id
                      ? "bg-blue-600 text-white shadow-lg shadow-blue-900/15"
                      : "text-slate-700 hover:bg-white/50 dark:text-slate-200 dark:hover:bg-white/5"
                  }`}
                >
                  <item.icon aria-hidden="true" className="h-4 w-4" />
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="mt-5 border-t border-white/40 pt-4 dark:border-white/10">
              <Link to="/" className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300">
                View public website <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
              </Link>
            </div>
          </aside>

          <div className="min-w-0 space-y-6">
            {activeTab === "overview" && (
              <OverviewPanel
                loading={loading}
                softwareCount={softwareItems.length}
                bookCount={bookItems.length}
                assetCount={assets.length}
                paymentCount={outstandingCount}
                latestPayments={payments.slice(0, 5)}
                onOpenPayments={() => setActiveTab("payments")}
              />
            )}

            {activeTab === "media" && (
              <section className="space-y-5">
                <div>
                  <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Media library</h2>
                  <p className={`mt-1 ${mutedClass}`}>Upload and organize company images, book covers, and gallery assets.</p>
                </div>
                <form onSubmit={uploadAsset} className={`${panelClass} grid gap-4 sm:grid-cols-2`}>
                  <label className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    Choose file
                    <Input name="file" type="file" accept="image/jpeg,image/png,image/webp,image/gif,image/svg+xml,application/pdf" required className="mt-1 h-auto py-2" />
                    <span className="mt-1 block text-xs text-slate-500">JPG, PNG, WebP, GIF, SVG or PDF, up to 15 MB.</span>
                  </label>
                  <label className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    Display name
                    <Input name="title" placeholder="Optional file title" className="mt-1" />
                  </label>
                  <label className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    Alt text
                    <Input name="alt_text" placeholder="Describe the image for accessibility" className="mt-1" />
                  </label>
                  <label className="text-sm font-medium text-slate-800 dark:text-slate-200">
                    Gallery / use
                    <select name="category" className={fieldClass}>
                      <option value="gallery">Gallery</option>
                      <option value="company-logo">Company logo</option>
                      <option value="background">Background</option>
                      <option value="software">Software</option>
                      <option value="book">Book cover</option>
                      <option value="other">Other</option>
                    </select>
                  </label>
                  <div className="sm:col-span-2">
                    <Button type="submit" disabled={uploading}>
                      {uploading ? <LoaderCircle className="mr-2 h-4 w-4 animate-spin" /> : <Upload className="mr-2 h-4 w-4" />}
                      {uploading ? "Uploading..." : "Upload to media library"}
                    </Button>
                  </div>
                </form>

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h3 className="font-semibold text-slate-950 dark:text-white">Assets ({visibleAssets.length})</h3>
                  <label className="inline-flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                    <Search aria-hidden="true" className="h-4 w-4" />
                    <select value={assetFilter} onChange={(event) => setAssetFilter(event.target.value)} className="rounded-lg border border-slate-300 bg-white/70 px-3 py-2 dark:border-white/15 dark:bg-slate-950/40">
                      <option value="all">All media</option>
                      <option value="gallery">Gallery</option>
                      <option value="company-logo">Company logo</option>
                      <option value="background">Background</option>
                      <option value="software">Software</option>
                      <option value="book">Book cover</option>
                      <option value="other">Other</option>
                    </select>
                  </label>
                </div>
                {visibleAssets.length === 0 ? (
                  <EmptyPanel title="No media in this collection" description="Upload an image or PDF to begin organizing the gallery." />
                ) : (
                  <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    {visibleAssets.map((asset) => (
                      <article key={asset.id} className={`${panelClass} overflow-hidden p-0`}>
                        {asset.content_type.startsWith("image/") ? (
                          <img src={asset.public_url} alt={asset.alt_text || asset.title} className="h-40 w-full object-cover" loading="lazy" />
                        ) : (
                          <div className="flex h-40 items-center justify-center bg-slate-100/70 dark:bg-slate-950/30">
                            <FileImage aria-hidden="true" className="h-10 w-10 text-blue-700 dark:text-blue-300" />
                          </div>
                        )}
                        <div className="p-4">
                          <div className="flex items-start justify-between gap-3">
                            <div className="min-w-0">
                              <h4 className="truncate font-semibold text-slate-950 dark:text-white">{asset.title}</h4>
                              <p className="mt-1 truncate text-xs text-slate-500">{asset.category} · {(asset.size_bytes / 1024).toFixed(0)} KB</p>
                            </div>
                            <Button type="button" variant="ghost" size="icon" aria-label={`Delete ${asset.title}`} onClick={() => void deleteAsset(asset)}>
                              <Trash2 className="h-4 w-4 text-rose-600" />
                            </Button>
                          </div>
                          <Input readOnly value={asset.public_url} aria-label={`${asset.title} public URL`} className="mt-3 text-xs" onFocus={(event) => event.currentTarget.select()} />
                        </div>
                      </article>
                    ))}
                  </div>
                )}
              </section>
            )}

            {(activeTab === "software" || activeTab === "books") && (
              <>
              {activeTab === "books" && (
                <section className={`${panelClass} flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between`}>
                  <div>
                    <h2 className="text-lg font-semibold text-slate-950 dark:text-white">Publishing section visibility</h2>
                    <p className={`mt-1 ${mutedClass}`}>
                      {bookPublishingEnabled
                        ? "The Book publishing section is visible on the public website."
                        : "The Book publishing section is hidden from the public website."}
                    </p>
                    {bookPublishingSettingError && (
                      <p role="alert" className="mt-2 text-sm text-rose-700 dark:text-rose-300">
                        Apply the publishing visibility migration to enable this control. {bookPublishingSettingError}
                      </p>
                    )}
                  </div>
                  <Button
                    type="button"
                    variant={bookPublishingEnabled ? "outline" : "default"}
                    onClick={() => void toggleBookPublishingVisibility()}
                    disabled={loading || savingBookPublishingVisibility || Boolean(bookPublishingSettingError)}
                  >
                    {bookPublishingEnabled
                      ? <EyeOff aria-hidden="true" className="mr-2 h-4 w-4" />
                      : <Eye aria-hidden="true" className="mr-2 h-4 w-4" />}
                    {savingBookPublishingVisibility
                      ? "Saving..."
                      : bookPublishingEnabled
                        ? "Hide publishing section"
                        : "Show publishing section"}
                  </Button>
                </section>
              )}
              <CatalogPanel
                kind={activeTab === "books" ? "book" : "software"}
                items={activeTab === "books" ? bookItems : softwareItems}
                editor={catalogEditor}
                onAdd={() => setCatalogEditor({ kind: activeTab === "books" ? "book" : "software" })}
                onEdit={(item) => {
                  if (item.kind === "software" || item.kind === "book") {
                    setCatalogEditor({ kind: item.kind, item });
                  }
                }}
                onCancel={() => setCatalogEditor(undefined)}
                onSave={saveCatalogItem}
                onDelete={(item) => void deleteCatalogItem(item)}
              />
              </>
            )}

            {activeTab === "payments" && (
              <PaymentPanel
                items={payments}
                editor={paymentEditor}
                onAdd={() => setPaymentEditor(null)}
                onEdit={(item) => setPaymentEditor(item)}
                onCancel={() => setPaymentEditor(undefined)}
                onSave={savePayment}
                onDelete={(item) => void deletePayment(item)}
              />
            )}
          </div>
        </div>
      </main>
    </div>
  );
};

type OverviewPanelProps = {
  loading: boolean;
  softwareCount: number;
  bookCount: number;
  assetCount: number;
  paymentCount: number;
  latestPayments: PaymentRecord[];
  onOpenPayments: () => void;
};

const OverviewPanel = ({
  loading,
  softwareCount,
  bookCount,
  assetCount,
  paymentCount,
  latestPayments,
  onOpenPayments,
}: OverviewPanelProps) => {
  const stats = [
    { title: "Software listings", value: softwareCount, icon: Settings2 },
    { title: "Book catalogue", value: bookCount, icon: BookOpen },
    { title: "Media assets", value: assetCount, icon: Files },
    { title: "Open payment records", value: paymentCount, icon: CircleDollarSign },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Overview</h2>
        <p className={`mt-1 ${mutedClass}`}>A snapshot of your Fixmation site content.</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <article key={stat.title} className={panelClass}>
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{stat.title}</span>
              <stat.icon aria-hidden="true" className="h-5 w-5 text-blue-700 dark:text-blue-300" />
            </div>
            <p className="mt-5 text-3xl font-bold text-slate-950 dark:text-white">{loading ? "—" : stat.value}</p>
          </article>
        ))}
      </div>
      <section className={panelClass}>
        <div className="mb-5 flex items-center justify-between gap-3">
          <div>
            <h3 className="font-semibold text-slate-950 dark:text-white">Recent payment records</h3>
            <p className="mt-1 text-xs text-slate-500">Manual tracking only; no online payments are processed here.</p>
          </div>
          <Button type="button" variant="outline" size="sm" onClick={onOpenPayments}>View all</Button>
        </div>
        {latestPayments.length === 0 ? (
          <p className={mutedClass}>No payment records have been added.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[34rem] text-left text-sm">
              <thead className="text-xs uppercase tracking-wide text-slate-500">
                <tr><th className="pb-3">Reference</th><th className="pb-3">Customer</th><th className="pb-3">Amount</th><th className="pb-3">Status</th></tr>
              </thead>
              <tbody className="divide-y divide-white/40 dark:divide-white/10">
                {latestPayments.map((item) => (
                  <tr key={item.id}>
                    <td className="py-3 font-medium text-slate-900 dark:text-white">{item.reference}</td>
                    <td className="py-3 text-slate-600 dark:text-slate-300">{item.customer_name}</td>
                    <td className="py-3 text-slate-600 dark:text-slate-300">{formatMoney(item.amount, item.currency)}</td>
                    <td className="py-3"><StatusBadge status={item.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

type CatalogPanelProps = {
  kind: CatalogKind;
  items: CatalogItem[];
  editor: { kind: CatalogKind; item?: CatalogItem } | undefined;
  onAdd: () => void;
  onEdit: (item: CatalogItem) => void;
  onCancel: () => void;
  onSave: (event: FormEvent<HTMLFormElement>) => void;
  onDelete: (item: CatalogItem) => void;
};

const CatalogPanel = ({ kind, items, editor, onAdd, onEdit, onCancel, onSave, onDelete }: CatalogPanelProps) => {
  const isBook = kind === "book";
  const noun = isBook ? "book" : "software listing";
  const editingItem = editor?.kind === kind ? editor.item : undefined;

  return (
    <section className="space-y-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-slate-950 dark:text-white">{isBook ? "Published books" : "Software listings"}</h2>
          <p className={`mt-1 ${mutedClass}`}>{isBook ? "Published books appear on the home page and Book Publishing page." : "Published software listings appear on the home page."}</p>
        </div>
        <Button type="button" onClick={onAdd}><Plus className="mr-2 h-4 w-4" />Add {noun}</Button>
      </div>

      {editor?.kind === kind && (
        <form onSubmit={onSave} className={`${panelClass} space-y-4`}>
          <div className="flex items-center justify-between gap-3">
            <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{editingItem ? `Edit ${noun}` : `Add ${noun}`}</h3>
            <Button type="button" variant="ghost" size="icon" aria-label="Close editor" onClick={onCancel}><X className="h-4 w-4" /></Button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Title"><Input required name="title" defaultValue={editingItem?.title} placeholder={isBook ? "Book title" : "Service name"} /></Field>
            <Field label="URL slug"><Input name="slug" defaultValue={editingItem?.slug} placeholder="Generated from title if empty" /></Field>
            <Field label="Category"><Input name="category" defaultValue={editingItem?.category} placeholder={isBook ? "Technology" : "Software"} /></Field>
            <Field label="Display order"><Input name="sort_order" type="number" defaultValue={editingItem?.sort_order ?? 0} /></Field>
            {!isBook && (
              <>
                <Field label="Page path"><Input name="route_path" defaultValue={editingItem?.route_path ?? ""} placeholder="/web-applications" /></Field>
                <Field label="Icon"><select name="icon_key" defaultValue={editingItem?.icon_key ?? "globe"} className={fieldClass}><option value="globe">Globe / web</option><option value="smartphone">Mobile</option><option value="building">Enterprise</option></select></Field>
              </>
            )}
            {isBook && (
              <>
                <Field label="Price (optional)"><Input name="price_amount" type="number" min="0" step="0.01" defaultValue={editingItem?.price_amount ?? ""} /></Field>
                <Field label="Currency"><Input name="price_currency" defaultValue={editingItem?.price_currency ?? "LKR"} maxLength={3} /></Field>
              </>
            )}
            <Field label="Cover / thumbnail image URL"><Input name="cover_image_url" type="url" defaultValue={editingItem?.cover_image_url ?? ""} placeholder="Upload an asset, then paste its public URL" /></Field>
            <Field label="Publication status"><select name="status" defaultValue={editingItem?.status ?? "draft"} className={fieldClass}><option value="draft">Draft</option><option value="published">Published</option><option value="archived">Archived</option></select></Field>
          </div>
          <Field label="Description"><Textarea required name="description" rows={3} defaultValue={editingItem?.description} placeholder="Describe this listing." /></Field>
          <div className="flex flex-wrap gap-3">
            <Button type="submit"><Check className="mr-2 h-4 w-4" />Save {noun}</Button>
            <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
          </div>
        </form>
      )}

      {items.length === 0 ? (
        <EmptyPanel title={`No ${noun}s yet`} description={`Add a ${noun} and choose whether it is a draft or published.`} />
      ) : (
        <div className="space-y-3">
          {items.map((item) => (
            <article key={item.id} className={`${panelClass} flex flex-col gap-4 sm:flex-row sm:items-center`}>
              {item.cover_image_url && isBook ? <img src={item.cover_image_url} alt="" className="h-16 w-12 rounded-lg object-cover" /> : null}
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-semibold text-slate-950 dark:text-white">{item.title}</h3>
                  <StatusBadge status={item.status} />
                </div>
                <p className="mt-1 line-clamp-2 text-sm text-slate-600 dark:text-slate-300">{item.description}</p>
                <p className="mt-2 text-xs text-slate-500">{item.category || "Uncategorized"} · /{item.slug}{item.price_amount !== null ? ` · ${formatMoney(item.price_amount, item.price_currency)}` : ""}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <Button type="button" variant="outline" size="sm" onClick={() => onEdit(item)}>Edit</Button>
                <Button type="button" variant="ghost" size="icon" aria-label={`Delete ${item.title}`} onClick={() => onDelete(item)}><Trash2 className="h-4 w-4 text-rose-600" /></Button>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

type PaymentPanelProps = {
  items: PaymentRecord[];
  editor: PaymentRecord | null | undefined;
  onAdd: () => void;
  onEdit: (item: PaymentRecord) => void;
  onCancel: () => void;
  onSave: (event: FormEvent<HTMLFormElement>) => void;
  onDelete: (item: PaymentRecord) => void;
};

const PaymentPanel = ({ items, editor, onAdd, onEdit, onCancel, onSave, onDelete }: PaymentPanelProps) => (
  <section className="space-y-5">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="text-2xl font-bold text-slate-950 dark:text-white">Payment records</h2>
        <p className={`mt-1 ${mutedClass}`}>Manual invoice and payment tracking only. No payment gateway or card data is connected.</p>
      </div>
      <Button type="button" onClick={onAdd}><Plus className="mr-2 h-4 w-4" />Add record</Button>
    </div>
    {editor !== undefined && (
      <form onSubmit={onSave} className={`${panelClass} space-y-4`}>
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-semibold text-slate-950 dark:text-white">{editor ? "Edit payment record" : "Add payment record"}</h3>
          <Button type="button" variant="ghost" size="icon" aria-label="Close payment editor" onClick={onCancel}><X className="h-4 w-4" /></Button>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Invoice / reference"><Input required name="reference" defaultValue={editor?.reference} placeholder="INV-2026-001" /></Field>
          <Field label="Customer name"><Input required name="customer_name" defaultValue={editor?.customer_name} /></Field>
          <Field label="Customer email"><Input name="customer_email" type="email" defaultValue={editor?.customer_email} /></Field>
          <Field label="Description"><Input name="description" defaultValue={editor?.description} /></Field>
          <Field label="Amount"><Input required name="amount" type="number" min="0" step="0.01" defaultValue={editor?.amount ?? ""} /></Field>
          <Field label="Amount paid"><Input name="amount_paid" type="number" min="0" step="0.01" defaultValue={editor?.amount_paid ?? 0} /></Field>
          <Field label="Currency"><Input required name="currency" defaultValue={editor?.currency ?? "LKR"} maxLength={3} /></Field>
          <Field label="Status"><select name="status" defaultValue={editor?.status ?? "pending"} className={fieldClass}><option value="pending">Pending</option><option value="partially_paid">Partially paid</option><option value="paid">Paid</option><option value="overdue">Overdue</option><option value="refunded">Refunded</option><option value="cancelled">Cancelled</option></select></Field>
          <Field label="Due date"><Input name="due_date" type="date" defaultValue={editor?.due_date ?? ""} /></Field>
        </div>
        <Field label="Internal notes"><Textarea name="notes" rows={3} defaultValue={editor?.notes} placeholder="Do not enter card numbers, security codes, or passwords." /></Field>
        <div className="flex flex-wrap gap-3">
          <Button type="submit"><Check className="mr-2 h-4 w-4" />Save record</Button>
          <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>
        </div>
      </form>
    )}
    {items.length === 0 ? (
      <EmptyPanel title="No payment records" description="Add an invoice or payment record to start tracking manually." />
    ) : (
      <div className={`${panelClass} overflow-x-auto p-0`}>
        <table className="w-full min-w-[48rem] text-left text-sm">
          <thead className="border-b border-white/40 text-xs uppercase tracking-wide text-slate-500 dark:border-white/10">
            <tr><th className="px-5 py-4">Reference</th><th className="px-5 py-4">Customer</th><th className="px-5 py-4">Total / paid</th><th className="px-5 py-4">Due</th><th className="px-5 py-4">Status</th><th className="px-5 py-4">Actions</th></tr>
          </thead>
          <tbody className="divide-y divide-white/40 dark:divide-white/10">
            {items.map((item) => (
              <tr key={item.id}>
                <td className="px-5 py-4"><span className="font-semibold text-slate-950 dark:text-white">{item.reference}</span><span className="mt-1 block text-xs text-slate-500">{item.description}</span></td>
                <td className="px-5 py-4"><span className="text-slate-800 dark:text-slate-200">{item.customer_name}</span><span className="mt-1 block text-xs text-slate-500">{item.customer_email}</span></td>
                <td className="px-5 py-4"><span className="font-medium">{formatMoney(item.amount, item.currency)}</span><span className="mt-1 block text-xs text-slate-500">Paid {formatMoney(item.amount_paid, item.currency)}</span></td>
                <td className="px-5 py-4 text-slate-600 dark:text-slate-300">{item.due_date || "—"}</td>
                <td className="px-5 py-4"><StatusBadge status={item.status} /></td>
                <td className="px-5 py-4"><div className="flex gap-1"><Button type="button" variant="outline" size="sm" onClick={() => onEdit(item)}>Edit</Button><Button type="button" variant="ghost" size="icon" aria-label={`Delete ${item.reference}`} onClick={() => onDelete(item)}><Trash2 className="h-4 w-4 text-rose-600" /></Button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    )}
  </section>
);

const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
    {label}
    {children}
  </label>
);

const StatusBadge = ({ status }: { status: string }) => {
  const tone = status === "published" || status === "paid"
    ? "bg-emerald-100/70 text-emerald-800 dark:bg-emerald-400/10 dark:text-emerald-200"
    : status === "overdue" || status === "archived" || status === "cancelled"
      ? "bg-rose-100/70 text-rose-800 dark:bg-rose-400/10 dark:text-rose-200"
      : "bg-amber-100/70 text-amber-800 dark:bg-amber-400/10 dark:text-amber-200";
  return <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${tone}`}>{status.replace(/_/g, " ")}</span>;
};

const EmptyPanel = ({ title, description }: { title: string; description: string }) => (
  <div className={`${panelClass} py-10 text-center`}>
    <Files aria-hidden="true" className="mx-auto h-8 w-8 text-blue-700 dark:text-blue-300" />
    <h3 className="mt-3 font-semibold text-slate-950 dark:text-white">{title}</h3>
    <p className={`mx-auto mt-1 max-w-md ${mutedClass}`}>{description}</p>
  </div>
);

export default AdminDashboard;
