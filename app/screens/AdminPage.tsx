"use client";

import { useEffect, useMemo, useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Database,
  FileText,
  ImageIcon,
  Library,
  Loader2,
  Mail,
  MapPinned,
  Megaphone,
  Pencil,
  Plus,
  Save,
  Search,
  ShieldCheck,
  Store,
  Tags,
  Upload,
  Users,
  X,
  XCircle,
} from "lucide-react";
import { Header } from "@/components/nv/Header";
import { Footer } from "@/components/nv/Footer";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/components/ui/sonner";
import type { ApprovalStatus, ImportStatus, NewsletterStatus, UserRole } from "@/lib/supabase/database.types";
import type { AdminAction, AdminDashboardData, AdminViewer, ReviewItem } from "@/lib/admin/dashboard";

type TabKey =
  | "overview"
  | "merchants"
  | "events"
  | "offers"
  | "articles"
  | "magazines"
  | "ads"
  | "directory"
  | "audience"
  | "imports"
  | "analytics";

type CreateFormKey = "magazine" | "ad" | "tag" | "import";

const tabs: { key: TabKey; label: string; icon: typeof Store }[] = [
  { key: "overview", label: "Overview", icon: BarChart3 },
  { key: "merchants", label: "Merchants", icon: Store },
  { key: "events", label: "Events", icon: CalendarDays },
  { key: "offers", label: "Offers", icon: Megaphone },
  { key: "articles", label: "Articles", icon: FileText },
  { key: "magazines", label: "Magazines", icon: Library },
  { key: "ads", label: "Ads", icon: Megaphone },
  { key: "directory", label: "Directory", icon: Tags },
  { key: "audience", label: "Audience", icon: Users },
  { key: "imports", label: "Imports", icon: Upload },
  { key: "analytics", label: "Analytics", icon: Activity },
];

const approvalStatuses: ApprovalStatus[] = ["pending", "approved", "rejected", "archived"];
const newsletterStatuses: NewsletterStatus[] = ["subscribed", "unsubscribed", "bounced"];
const importStatuses: ImportStatus[] = ["uploaded", "validating", "ready", "imported", "failed"];
const userRoles: UserRole[] = ["guest", "user", "merchant", "organizer", "admin"];
const adminTables = {
  merchant: "merchants",
  event: "events",
  offer: "offers",
} as const;

function formatDate(value?: string | null) {
  if (!value) return "-";
  return new Intl.DateTimeFormat("en-AU", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(new Date(value));
}

function safeText(value?: string | number | null) {
  if (value == null || value === "") return "-";
  return String(value);
}

function jsonRecord(value: unknown): Record<string, unknown> {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

function metaString(value: unknown, key: string) {
  const item = jsonRecord(value)[key];
  return typeof item === "string" ? item : "";
}

function dateInputValue(value?: string | null) {
  return value ? value.slice(0, 10) : "";
}

function statusClass(status: string) {
  if (status === "approved" || status === "subscribed" || status === "imported" || status === "ready") {
    return "bg-emerald-500/10 text-emerald-700";
  }
  if (status === "pending" || status === "uploaded" || status === "validating" || status === "draft") {
    return "bg-amber-500/10 text-amber-800";
  }
  if (status === "rejected" || status === "failed" || status === "bounced") {
    return "bg-nv-red/10 text-nv-red";
  }
  return "bg-muted text-muted-foreground";
}

function metricIcon(tone: string) {
  if (tone === "green") return CheckCircle2;
  if (tone === "amber") return Activity;
  if (tone === "ink") return Database;
  return ShieldCheck;
}

function adminActionToast(action: AdminAction) {
  switch (action.action) {
    case "setApprovalStatus":
      return {
        title: "Status updated",
        description: `Marked as ${action.status}.`,
      };
    case "toggleMerchantFlag":
      return {
        title: action.value ? "Flag enabled" : "Flag disabled",
        description: `${action.field === "featured" ? "Featured" : "Verified"} status saved.`,
      };
    case "setArticlePublished":
      return {
        title: action.published ? "Article published" : "Article unpublished",
        description: action.published ? "The article is now live." : "The article is back in draft.",
      };
    case "updateArticle":
      return { title: "Article saved", description: "Editorial changes have been saved." };
    case "updateArticleImage":
    case "updateArticleLayoutImage":
      return { title: "Article image saved", description: "The new image is attached to this article." };
    case "upsertMagazineEdition":
      return {
        title: action.id ? "Magazine updated" : "Magazine created",
        description: action.id ? "Edition details have been saved." : "The new edition has been added.",
      };
    case "deleteMagazineEdition":
      return { title: "Magazine deleted", description: "The edition was removed." };
    case "updateMagazineCover":
      return { title: "Cover saved", description: "Magazine cover image updated." };
    case "upsertAd":
      return {
        title: action.id ? "Ad updated" : "Ad created",
        description: action.id ? "Placement changes have been saved." : "A new placement has been added.",
      };
    case "deleteAd":
      return { title: "Ad deleted", description: "The placement was removed." };
    case "setAdActive":
      return {
        title: action.is_active ? "Ad activated" : "Ad paused",
        description: "Placement status updated.",
      };
    case "updateAdImage":
      return { title: "Ad image saved", description: "The placement image was updated." };
    case "updateCategory":
      return { title: "Category saved", description: "Directory copy has been updated." };
    case "updateCategoryImage":
      return { title: "Category image saved", description: "The home card image has been updated." };
    case "updateCategoryNavImage":
      return { title: "Navbar image saved", description: "The category dropdown image has been updated." };
    case "updateSuburb":
      return { title: "Suburb saved", description: "Local intelligence has been updated." };
    case "upsertTag":
      return {
        title: action.id ? "Tag updated" : "Tag created",
        description: action.id ? "Taxonomy changes have been saved." : "The new semantic tag has been added.",
      };
    case "deleteTag":
      return { title: "Tag deleted", description: "The semantic tag was removed." };
    case "setNewsletterStatus":
      return { title: "Subscriber updated", description: `Status changed to ${action.status}.` };
    case "deleteNewsletter":
      return { title: "Subscriber deleted", description: "The newsletter record was removed." };
    case "setUserRole":
      return { title: "Role updated", description: `User role changed to ${action.role}.` };
    case "createImportJob":
      return { title: "Import job created", description: "The job is ready for the next step." };
    case "setImportStatus":
      return { title: "Import updated", description: `Status changed to ${action.status}.` };
    case "updateMerchantMedia":
    case "updateEventImage":
    case "updateOfferImage":
      return { title: "Media saved", description: "The image update has been saved." };
    default:
      return { title: "Saved", description: "Admin change completed." };
  }
}

function readableArticleType(value?: string | null) {
  if (!value) return "Uncategorised";
  return value
    .split("_")
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(" ");
}

function groupByApproval<T extends { approval_status: ApprovalStatus }>(rows: T[]) {
  return rows.reduce(
    (acc, row) => {
      acc[row.approval_status] = [...(acc[row.approval_status] ?? []), row];
      return acc;
    },
    {} as Partial<Record<ApprovalStatus, T[]>>,
  );
}

const StatusBadge = ({ status }: { status: string }) => (
  <span className={`inline-flex w-max rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClass(status)}`}>
    {status}
  </span>
);

const Field = ({
  label,
  name,
  defaultValue,
  placeholder,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue?: string | number | null;
  placeholder?: string;
  type?: string;
}) => (
  <label className="block min-w-0 text-xs font-semibold text-muted-foreground">
    {label}
    <input
      name={name}
      type={type}
      defaultValue={defaultValue ?? ""}
      placeholder={placeholder}
      className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-nv-red/50"
    />
  </label>
);

const TextAreaField = ({
  label,
  name,
  defaultValue,
  rows = 3,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  rows?: number;
}) => (
  <label className="block min-w-0 text-xs font-semibold text-muted-foreground">
    {label}
    <textarea
      name={name}
      defaultValue={defaultValue ?? ""}
      rows={rows}
      className="mt-1 w-full rounded-md border border-border bg-background px-3 py-2 text-sm text-foreground outline-none transition-colors focus:border-nv-red/50"
    />
  </label>
);

const SelectField = ({
  label,
  name,
  defaultValue,
  options,
}: {
  label: string;
  name: string;
  defaultValue?: string | null;
  options: string[];
}) => (
  <label className="block min-w-0 text-xs font-semibold text-muted-foreground">
    {label}
    <select
      name={name}
      defaultValue={defaultValue ?? options[0]}
      className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-nv-red/50"
    >
      {options.map((option) => (
        <option key={option} value={option}>
          {option}
        </option>
      ))}
    </select>
  </label>
);

const ActionButton = ({
  children,
  onClick,
  disabled,
  variant = "secondary",
}: {
  children: React.ReactNode;
  onClick?: () => void;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger";
}) => {
  const cls =
    variant === "primary"
      ? "bg-nv-red text-nv-paper hover:bg-nv-red-bright"
      : variant === "danger"
        ? "border border-nv-red/30 bg-nv-red/10 text-nv-red hover:bg-nv-red hover:text-nv-paper"
        : "border border-border bg-card text-foreground hover:border-nv-red/40 hover:text-nv-red";

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`inline-flex h-9 items-center justify-center gap-1.5 rounded-md px-3 text-xs font-bold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${cls}`}
    >
      {disabled && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
      {children}
    </button>
  );
};

const Panel = ({
  eyebrow,
  title,
  children,
  action,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) => (
  <section className="rounded-lg border border-border bg-card shadow-soft">
    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-border p-5">
      <div>
        <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">{eyebrow}</p>
        <h2 className="mt-2 font-display text-3xl tracking-tight">{title}</h2>
      </div>
      {action}
    </div>
    <div className="p-5">{children}</div>
  </section>
);

const EmptyState = ({ label }: { label: string }) => (
  <p className="rounded-md border border-dashed border-border bg-muted/30 p-8 text-center text-sm text-muted-foreground">
    {label}
  </p>
);

const PaginationControls = ({
  page,
  totalPages,
  total,
  from,
  to,
  onPageChange,
}: {
  page: number;
  totalPages: number;
  total: number;
  from: number;
  to: number;
  onPageChange: (page: number) => void;
}) => (
  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-muted/25 px-3 py-2">
    <p className="text-xs font-semibold text-muted-foreground">
      Showing {from}-{to} of {total}
    </p>
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => onPageChange(Math.max(1, page - 1))}
        disabled={page <= 1}
        className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-card px-2 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-50"
      >
        <ChevronLeft className="h-3.5 w-3.5" />
        Prev
      </button>
      <span className="text-xs font-bold text-muted-foreground">
        {page}/{totalPages}
      </span>
      <button
        type="button"
        onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        disabled={page >= totalPages}
        className="inline-flex h-8 items-center gap-1 rounded-md border border-border bg-card px-2 text-xs font-bold disabled:cursor-not-allowed disabled:opacity-50"
      >
        Next
        <ChevronRight className="h-3.5 w-3.5" />
      </button>
    </div>
  </div>
);

function PaginatedList<T extends { id: string }>({
  items,
  pageSize = 10,
  emptyLabel,
  render,
}: {
  items: T[];
  pageSize?: number;
  emptyLabel: string;
  render: (item: T) => React.ReactNode;
}) {
  const [page, setPage] = useState(1);

  useEffect(() => {
    setPage(1);
  }, [items]);

  if (items.length === 0) {
    return <EmptyState label={emptyLabel} />;
  }

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * pageSize;
  const pageItems = items.slice(start, start + pageSize);

  return (
    <>
      <PaginationControls
        page={safePage}
        totalPages={totalPages}
        total={items.length}
        from={start + 1}
        to={Math.min(items.length, start + pageItems.length)}
        onPageChange={setPage}
      />
      <div className="space-y-3">{pageItems.map(render)}</div>
      {totalPages > 1 && (
        <div className="mt-4">
          <PaginationControls
            page={safePage}
            totalPages={totalPages}
            total={items.length}
            from={start + 1}
            to={Math.min(items.length, start + pageItems.length)}
            onPageChange={setPage}
          />
        </div>
      )}
    </>
  );
}

const ImageControl = ({
  label,
  currentUrl,
  area,
  entity,
  disabled,
  onUploaded,
}: {
  label: string;
  currentUrl?: string | null;
  area: string;
  entity: string;
  disabled?: boolean;
  onUploaded: (url: string) => void | Promise<void>;
}) => {
  const [file, setFile] = useState<File | null>(null);
  const [localUrl, setLocalUrl] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState("");
  const imageUrl = localUrl ?? currentUrl ?? "";

  const upload = async () => {
    if (!file) {
      setUploadError("Choose an image first.");
      return;
    }

    setUploading(true);
    setUploadError("");

    try {
      const body = new FormData();
      body.set("file", file);
      body.set("area", area);
      body.set("entity", entity);

      const response = await fetch("/admin/upload", {
        method: "POST",
        body,
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.error ?? "Upload failed.");
      }

      await onUploaded(result.url);
      setLocalUrl(result.url);
    } catch (caught) {
      setUploadError(caught instanceof Error ? caught.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="rounded-md border border-border bg-muted/20 p-3">
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-md border border-border bg-card">
          {imageUrl ? (
            <img src={imageUrl} alt={`${label} preview`} className="h-full w-full object-cover" />
          ) : (
            <ImageIcon className="h-5 w-5 text-muted-foreground" />
          )}
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground">{label}</p>
          {imageUrl ? (
            <a href={imageUrl} target="_blank" rel="noreferrer" className="mt-1 block truncate text-xs font-semibold text-nv-red hover:underline">
              Open image
            </a>
          ) : (
            <p className="mt-1 text-xs text-muted-foreground">No image yet</p>
          )}
          {uploadError && <p className="mt-1 text-xs text-nv-red">{uploadError}</p>}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <input
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          onChange={(event) => setFile(event.target.files?.[0] ?? null)}
          className="max-w-full text-xs text-muted-foreground file:mr-3 file:h-8 file:rounded-md file:border-0 file:bg-card file:px-3 file:text-xs file:font-bold file:text-foreground"
        />
        <ActionButton disabled={disabled || uploading} onClick={upload}>
          {uploading ? "Uploading" : "Upload"}
        </ActionButton>
      </div>
    </div>
  );
};

const AdminPage = ({ viewer, data }: { viewer: AdminViewer; data: AdminDashboardData }) => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>("overview");
  const [error, setError] = useState("");
  const [pendingKey, setPendingKey] = useState("");
  const [openCreateForm, setOpenCreateForm] = useState<CreateFormKey | null>(null);
  const [editingItems, setEditingItems] = useState<Record<string, boolean>>({});
  const [articleFilter, setArticleFilter] = useState("all");
  const [articleMagazineFilter, setArticleMagazineFilter] = useState("all");
  const [newMagazineCoverUrl, setNewMagazineCoverUrl] = useState("");
  const [magazineCoverUrls, setMagazineCoverUrls] = useState<Record<string, string>>({});
  const [articleImageUrls, setArticleImageUrls] = useState<
    Record<string, Partial<Record<"featured" | "card" | "magazine", string>>>
  >({});
  const [isPending, startTransition] = useTransition();

  const startEditing = (key: string) => {
    setEditingItems((current) => ({ ...current, [key]: true }));
  };

  const stopEditing = (key: string) => {
    setEditingItems((current) => {
      const next = { ...current };
      delete next[key];
      return next;
    });
  };

  const isEditing = (key: string) => Boolean(editingItems[key]);

  const handleActionSuccess = (key: string, action: AdminAction) => {
    const feedback = adminActionToast(action);
    toast.success(feedback.title, { description: feedback.description });

    if (key.endsWith("-new")) {
      setOpenCreateForm(null);
    }
    if (key === "magazine-new") {
      setNewMagazineCoverUrl("");
    }
    if ("id" in action && action.id) {
      if (action.action === "updateArticle") stopEditing(`article-${action.id}`);
      if (action.action === "upsertMagazineEdition") stopEditing(`magazine-${action.id}`);
      if (action.action === "upsertAd") stopEditing(`ad-${action.id}`);
      if (action.action === "updateCategory") stopEditing(`category-${action.id}`);
      if (action.action === "updateSuburb") stopEditing(`suburb-${action.id}`);
      if (action.action === "setImportStatus") stopEditing(`import-${action.id}`);
      if (action.action === "setUserRole") stopEditing(`user-role-${action.id}`);
      if (action.action === "setNewsletterStatus") stopEditing(`newsletter-${action.id}`);
    }
  };

  const execute = async (key: string, action: AdminAction) => {
    setPendingKey(key);
    setError("");

    try {
      const response = await fetch("/admin/actions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(action),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) {
        throw new Error(result.error ?? "Admin action failed.");
      }
      handleActionSuccess(key, action);
      router.refresh();
    } catch (caught) {
      const message = caught instanceof Error ? caught.message : "Admin action failed.";
      setError(message);
      toast.error("Admin action failed", { description: message });
      throw new Error(message);
    } finally {
      setPendingKey("");
    }
  };

  const run = (key: string, action: AdminAction) => {
    startTransition(() => {
      void execute(key, action).catch(() => {});
    });
  };

  const submit = (key: string, actionFactory: (formData: FormData) => AdminAction) => (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    run(key, actionFactory(new FormData(event.currentTarget)));
  };

  const byStatus = useMemo(
    () => ({
      merchants: groupByApproval(data.merchants),
      events: groupByApproval(data.events),
      offers: groupByApproval(data.offers),
    }),
    [data.events, data.merchants, data.offers],
  );

  const articleMagazineCounts = useMemo(() => {
    return data.articles.reduce(
      (acc, article) => {
        const key = article.magazine_edition_id ?? "none";
        acc.all += 1;
        acc[key] = (acc[key] ?? 0) + 1;
        return acc;
      },
      { all: 0, none: 0 } as Record<string, number>,
    );
  }, [data.articles]);

  const magazineScopedArticles = useMemo(() => {
    if (articleMagazineFilter === "all") return data.articles;
    if (articleMagazineFilter === "none") {
      return data.articles.filter((article) => !article.magazine_edition_id);
    }
    return data.articles.filter((article) => article.magazine_edition_id === articleMagazineFilter);
  }, [articleMagazineFilter, data.articles]);

  const articleTabs = useMemo(() => {
    const typeCounts = magazineScopedArticles.reduce(
      (acc, article) => {
        const value = article.article_type || "uncategorised";
        acc[value] = (acc[value] ?? 0) + 1;
        return acc;
      },
      {} as Record<string, number>,
    );

    const typeTabs = Object.entries(typeCounts)
      .sort(([first], [second]) => first.localeCompare(second))
      .map(([value, count]) => ({
        value: `type:${value}`,
        label: readableArticleType(value),
        count,
      }));

    return [
      { value: "all", label: "All", count: magazineScopedArticles.length },
      { value: "drafts", label: "Drafts", count: magazineScopedArticles.filter((article) => !article.published_at).length },
      { value: "published", label: "Published", count: magazineScopedArticles.filter((article) => Boolean(article.published_at)).length },
      ...typeTabs,
    ];
  }, [magazineScopedArticles]);

  const filteredArticles = useMemo(() => {
    if (articleFilter === "drafts") return magazineScopedArticles.filter((article) => !article.published_at);
    if (articleFilter === "published") return magazineScopedArticles.filter((article) => Boolean(article.published_at));
    if (articleFilter.startsWith("type:")) {
      const type = articleFilter.slice(5);
      return magazineScopedArticles.filter((article) => (article.article_type || "uncategorised") === type);
    }
    return magazineScopedArticles;
  }, [articleFilter, magazineScopedArticles]);

  const isBusy = (key: string) => pendingKey === key || (isPending && pendingKey === key);
  const magazineCoverUrl = (edition: AdminDashboardData["magazineEditions"][number]) =>
    magazineCoverUrls[edition.id] ?? edition.cover_image ?? "";
  const articleImageUrl = (
    article: AdminDashboardData["articles"][number],
    field: "featured" | "card" | "magazine",
  ) => {
    const overrides = articleImageUrls[article.id] ?? {};
    if (overrides[field] != null) return overrides[field] ?? "";
    if (field === "featured") return article.featured_image ?? "";
    if (field === "card") return article.card_image ?? "";
    return article.magazine_image ?? "";
  };
  const setArticleImageUrl = (
    articleId: string,
    field: "featured" | "card" | "magazine",
    url: string,
  ) => {
    setArticleImageUrls((current) => ({
      ...current,
      [articleId]: {
        ...current[articleId],
        [field]: url,
      },
    }));
  };

  const approvalActions = (item: { id: string; approval_status: ApprovalStatus }, table: "merchants" | "events" | "offers") => (
    <div className="flex flex-wrap gap-2">
      {approvalStatuses.map((status) => (
        <ActionButton
          key={status}
          disabled={item.approval_status === status || isBusy(`${table}-${item.id}-${status}`)}
          variant={status === "approved" ? "primary" : status === "rejected" ? "danger" : "secondary"}
          onClick={() =>
            run(`${table}-${item.id}-${status}`, {
              action: "setApprovalStatus",
              table,
              id: item.id,
              status,
            })
          }
        >
          {status}
        </ActionButton>
      ))}
    </div>
  );

  const reviewAction = (item: ReviewItem) => {
    if (item.type === "article") {
      return (
        <ActionButton
          variant="primary"
          disabled={isBusy(`publish-${item.id}`)}
          onClick={() => run(`publish-${item.id}`, { action: "setArticlePublished", id: item.id, published: true })}
        >
          Publish
        </ActionButton>
      );
    }

    return (
      <div className="flex flex-wrap gap-2">
        <ActionButton
          variant="primary"
          disabled={isBusy(`approve-${item.id}`)}
          onClick={() =>
            run(`approve-${item.id}`, {
              action: "setApprovalStatus",
              table: adminTables[item.type],
              id: item.id,
              status: "approved",
            })
          }
        >
          Approve
        </ActionButton>
        <ActionButton
          variant="danger"
          disabled={isBusy(`reject-${item.id}`)}
          onClick={() =>
            run(`reject-${item.id}`, {
              action: "setApprovalStatus",
              table: adminTables[item.type],
              id: item.id,
              status: "rejected",
            })
          }
        >
          Reject
        </ActionButton>
      </div>
    );
  };

  return (
    <main className="min-h-screen bg-background font-body text-foreground antialiased">
      <Header />

      <section className="border-b border-border bg-gradient-paper">
        <div className="container mx-auto py-10 sm:py-12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/"
              className="inline-flex h-9 items-center rounded-full border border-border bg-card px-3 text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground shadow-soft transition-colors hover:border-nv-red/30 hover:text-nv-red"
            >
              Back home
            </Link>
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex h-8 items-center rounded-full border border-border bg-card px-3 text-xs font-semibold text-muted-foreground shadow-soft">
                Live Supabase
              </span>
              <span className="inline-flex h-8 items-center rounded-full border border-nv-red/25 bg-nv-red/10 px-3 text-xs font-semibold text-nv-red shadow-soft">
                {viewer.role}: {viewer.email}
              </span>
            </div>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-end">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red">Operations</p>
              <h1 className="mt-3 max-w-4xl font-display text-4xl leading-[0.98] tracking-tight text-balance sm:text-5xl md:text-6xl">
                Manage the neighbourhood platform.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-7 text-muted-foreground text-pretty">
                Approvals, listings, articles, ads, directory taxonomy, users, newsletter records, imports and analytics are wired to the database.
                Signed in as {viewer.name}.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <ActionButton variant="primary" onClick={() => setActiveTab("overview")}>
                  Review queue <ArrowUpRight className="h-4 w-4" />
                </ActionButton>
                <ActionButton onClick={() => setActiveTab("imports")}>
                  Import data <Upload className="h-4 w-4" />
                </ActionButton>
              </div>
            </div>

            <aside className="rounded-lg border border-border bg-card p-5 shadow-soft">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-muted-foreground">Today</p>
                  <p className="mt-2 text-2xl font-black tracking-tight">{data.reviewQueue.length} open items</p>
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-md bg-nv-red/10 text-nv-red">
                  <ShieldCheck className="h-6 w-6" />
                </div>
              </div>
              <div className="mt-5 space-y-3 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Merchants pending</span>
                  <span className="font-bold">{byStatus.merchants.pending?.length ?? 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Events pending</span>
                  <span className="font-bold">{byStatus.events.pending?.length ?? 0}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Offers pending</span>
                  <span className="font-bold">{byStatus.offers.pending?.length ?? 0}</span>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="sticky top-0 z-30 border-b border-border bg-background/95 backdrop-blur">
        <div className="container mx-auto flex gap-2 overflow-x-auto py-3">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveTab(tab.key)}
              className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-md px-3 text-sm font-bold transition-colors ${
                activeTab === tab.key
                  ? "bg-nv-red text-nv-paper"
                  : "border border-border bg-card text-muted-foreground hover:border-nv-red/40 hover:text-nv-red"
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      <section className="container mx-auto space-y-6 py-8 sm:py-10">
        {activeTab === "overview" && (
          <>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {data.metrics.map((item) => {
                const Icon = metricIcon(item.tone);
                return (
                  <article key={item.label} className="rounded-lg border border-border bg-card p-5 shadow-soft">
                    <div className="flex items-start justify-between gap-4">
                      <span className="flex h-10 w-10 items-center justify-center rounded-md bg-nv-red/10 text-nv-red">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                        Live
                      </span>
                    </div>
                    <p className="mt-5 font-display text-4xl tracking-tight">{item.value}</p>
                    <p className="mt-2 text-sm font-semibold text-foreground">{item.label}</p>
                    <p className="mt-1 text-xs text-muted-foreground">{item.detail}</p>
                  </article>
                );
              })}
            </div>

            <Panel eyebrow="Review queue" title="Needs attention">
              <PaginatedList
                items={data.reviewQueue}
                pageSize={8}
                emptyLabel="Nothing pending. Suspiciously peaceful, but we'll take it."
                render={(item) => (
                    <div key={`${item.type}-${item.id}`} className="grid gap-3 rounded-md border border-border p-4 lg:grid-cols-[110px_minmax(0,1fr)_110px_110px_190px] lg:items-center">
                      <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-nv-red">{item.type}</span>
                      <span className="min-w-0">
                        <span className="block truncate font-semibold">{item.title}</span>
                        <span className="mt-1 block truncate text-xs text-muted-foreground">{item.subtitle}</span>
                      </span>
                      <StatusBadge status={item.status} />
                      <span className={`w-max rounded-full px-2.5 py-1 text-xs font-semibold ${item.priority === "High" ? "bg-nv-red/10 text-nv-red" : item.priority === "Med" ? "bg-amber-100 text-amber-800" : "bg-muted text-muted-foreground"}`}>
                        {item.priority}
                      </span>
                      {reviewAction(item)}
                    </div>
                )}
              />
            </Panel>
          </>
        )}

        {activeTab === "merchants" && (
          <Panel eyebrow="Merchant approvals" title="Businesses and places">
            <PaginatedList
              items={data.merchants}
              pageSize={8}
              emptyLabel="No merchants found."
              render={(merchant) => (
                <article key={merchant.id} className="rounded-md border border-border p-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">{merchant.name}</h3>
                        <StatusBadge status={merchant.approval_status} />
                        {merchant.featured && <span className="rounded-full bg-nv-red/10 px-2 py-0.5 text-xs font-semibold text-nv-red">Featured</span>}
                        {merchant.verified && <span className="rounded-full bg-emerald-500/10 px-2 py-0.5 text-xs font-semibold text-emerald-700">Verified</span>}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {data.lookups.categoriesById[merchant.category_id ?? ""]?.name ?? "No category"} - {data.lookups.suburbsById[merchant.suburb_id ?? ""]?.name ?? "No suburb"} - trust {merchant.trust_score}
                      </p>
                      <p className="mt-2 text-sm text-foreground/80">{safeText(merchant.short_description ?? merchant.description)}</p>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <ActionButton
                        disabled={isBusy(`merchant-featured-${merchant.id}`)}
                        onClick={() => run(`merchant-featured-${merchant.id}`, { action: "toggleMerchantFlag", id: merchant.id, field: "featured", value: !merchant.featured })}
                      >
                        {merchant.featured ? "Unfeature" : "Feature"}
                      </ActionButton>
                      <ActionButton
                        disabled={isBusy(`merchant-verified-${merchant.id}`)}
                        onClick={() => run(`merchant-verified-${merchant.id}`, { action: "toggleMerchantFlag", id: merchant.id, field: "verified", value: !merchant.verified })}
                      >
                        {merchant.verified ? "Unverify" : "Verify"}
                      </ActionButton>
                    </div>
                  </div>
                  <div className="mt-4 grid gap-3 md:grid-cols-2">
                    <ImageControl
                      label="Logo"
                      currentUrl={merchant.logo_url}
                      area="merchants"
                      entity={merchant.slug}
                      disabled={isBusy(`merchant-logo-${merchant.id}`)}
                      onUploaded={(url) =>
                        run(`merchant-logo-${merchant.id}`, {
                          action: "updateMerchantMedia",
                          id: merchant.id,
                          values: { logo_url: url },
                        })
                      }
                    />
                    <ImageControl
                      label="Hero image"
                      currentUrl={merchant.hero_image_url}
                      area="merchants"
                      entity={merchant.slug}
                      disabled={isBusy(`merchant-hero-${merchant.id}`)}
                      onUploaded={(url) =>
                        run(`merchant-hero-${merchant.id}`, {
                          action: "updateMerchantMedia",
                          id: merchant.id,
                          values: { hero_image_url: url },
                        })
                      }
                    />
                  </div>
                  <div className="mt-4">{approvalActions(merchant, "merchants")}</div>
                </article>
              )}
            />
          </Panel>
        )}

        {activeTab === "events" && (
          <Panel eyebrow="Event moderation" title="Community calendar">
            <PaginatedList
              items={data.events}
              pageSize={8}
              emptyLabel="No events found."
              render={(event) => (
                <article key={event.id} className="rounded-md border border-border p-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">{event.title}</h3>
                        <StatusBadge status={event.approval_status} />
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {safeText(event.event_type)} - {data.lookups.suburbsById[event.suburb_id ?? ""]?.name ?? "No suburb"} - starts {formatDate(event.start_date)}
                      </p>
                      <p className="mt-2 text-sm text-foreground/80">{safeText(event.description)}</p>
                    </div>
                    {approvalActions(event, "events")}
                  </div>
                  <div className="mt-4 max-w-xl">
                    <ImageControl
                      label="Featured image"
                      currentUrl={event.featured_image}
                      area="events"
                      entity={event.slug}
                      disabled={isBusy(`event-image-${event.id}`)}
                      onUploaded={(url) =>
                        run(`event-image-${event.id}`, {
                          action: "updateEventImage",
                          id: event.id,
                          featured_image: url,
                        })
                      }
                    />
                  </div>
                </article>
              )}
            />
          </Panel>
        )}

        {activeTab === "offers" && (
          <Panel eyebrow="Offer moderation" title="Deals and vouchers">
            <PaginatedList
              items={data.offers}
              pageSize={8}
              emptyLabel="No offers found."
              render={(offer) => (
                <article key={offer.id} className="rounded-md border border-border p-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold">{offer.title}</h3>
                        <StatusBadge status={offer.approval_status} />
                        {offer.is_featured && <span className="rounded-full bg-nv-red/10 px-2 py-0.5 text-xs font-semibold text-nv-red">Featured</span>}
                      </div>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {data.lookups.merchantsById[offer.merchant_id]?.name ?? "Unknown merchant"} - expires {formatDate(offer.expiry_date)}
                      </p>
                      <p className="mt-2 text-sm text-foreground/80">{safeText(offer.description)}</p>
                    </div>
                    {approvalActions(offer, "offers")}
                  </div>
                  <div className="mt-4 max-w-xl">
                    <ImageControl
                      label="Offer image"
                      currentUrl={offer.featured_image}
                      area="offers"
                      entity={offer.slug}
                      disabled={isBusy(`offer-image-${offer.id}`)}
                      onUploaded={(url) =>
                        run(`offer-image-${offer.id}`, {
                          action: "updateOfferImage",
                          id: offer.id,
                          featured_image: url,
                        })
                      }
                    />
                  </div>
                </article>
              )}
            />
          </Panel>
        )}

        {activeTab === "articles" && (
          <Panel
            eyebrow="Editorial"
            title="Articles and publishing"
            action={<span className="text-sm text-muted-foreground">{filteredArticles.length} shown</span>}
          >
            <div className="mb-4 grid gap-3 lg:grid-cols-[minmax(0,1fr)_280px] lg:items-start">
              <Tabs value={articleFilter} onValueChange={setArticleFilter}>
                <div className="overflow-x-auto pb-1">
                  <TabsList className="h-auto justify-start gap-1 bg-muted/40 p-1">
                    {articleTabs.map((tab) => (
                      <TabsTrigger
                        key={tab.value}
                        value={tab.value}
                        className="gap-2 rounded-md px-3 py-2 text-xs font-bold data-[state=active]:bg-nv-red data-[state=active]:text-nv-paper"
                      >
                        <span>{tab.label}</span>
                        <span className="rounded-full bg-background/80 px-1.5 py-0.5 text-[10px] text-muted-foreground data-[state=active]:text-nv-ink">
                          {tab.count}
                        </span>
                      </TabsTrigger>
                    ))}
                  </TabsList>
                </div>
              </Tabs>
              <label className="block min-w-0 text-xs font-semibold text-muted-foreground">
                Parent magazine
                <select
                  value={articleMagazineFilter}
                  onChange={(event) => setArticleMagazineFilter(event.target.value)}
                  className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-nv-red/50"
                >
                  <option value="all">All parent magazines ({articleMagazineCounts.all ?? 0})</option>
                  <option value="none">No parent magazine ({articleMagazineCounts.none ?? 0})</option>
                  {data.magazineEditions.map((edition) => (
                    <option key={edition.id} value={edition.id}>
                      {edition.title} ({articleMagazineCounts[edition.id] ?? 0})
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <PaginatedList
              items={filteredArticles}
              pageSize={6}
              emptyLabel="No articles match this tab."
              render={(article) => {
                const editKey = `article-${article.id}`;
                const featuredImage = articleImageUrl(article, "featured");
                const cardImage = articleImageUrl(article, "card");
                const magazineImage = articleImageUrl(article, "magazine");
                const previewImage = cardImage || featuredImage || magazineImage;
                const magazineEdition = article.magazine_edition_id
                  ? data.lookups.magazineEditionsById[article.magazine_edition_id]?.title ?? "Unknown edition"
                  : "";

                if (!isEditing(editKey)) {
                  return (
                    <article key={article.id} className="rounded-md border border-border bg-card/60 p-4">
                      <div className="grid gap-4 lg:grid-cols-[96px_minmax(0,1fr)_auto] lg:items-start">
                        <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-md border border-border bg-muted/30 lg:w-24">
                          {previewImage ? (
                            <img src={previewImage} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <FileText className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <StatusBadge status={article.published_at ? "published" : "draft"} />
                            <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                              {readableArticleType(article.article_type)}
                            </span>
                            {magazineEdition && (
                              <span className="rounded-full bg-nv-red/10 px-2.5 py-1 text-xs font-semibold text-nv-red">
                                {magazineEdition}
                              </span>
                            )}
                          </div>
                          <h3 className="mt-3 truncate font-semibold">{article.title}</h3>
                          <p className="mt-1 truncate text-xs text-muted-foreground">{article.slug}</p>
                          <p className="mt-2 line-clamp-2 text-sm text-foreground/80">{safeText(article.excerpt)}</p>
                          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                            <span>{article.published_at ? `Published ${formatDate(article.published_at)}` : "Not published"}</span>
                            {article.magazine_page && (
                              <span>
                                Page {article.magazine_page}
                                {article.magazine_page_end && article.magazine_page_end !== article.magazine_page
                                  ? `-${article.magazine_page_end}`
                                  : ""}
                              </span>
                            )}
                          </div>
                        </div>
                        <div className="flex flex-wrap gap-2 lg:justify-end">
                          <ActionButton
                            disabled={isBusy(`publish-${article.id}`)}
                            variant={article.published_at ? "secondary" : "primary"}
                            onClick={() => run(`publish-${article.id}`, { action: "setArticlePublished", id: article.id, published: !article.published_at })}
                          >
                            {article.published_at ? "Unpublish" : "Publish"}
                          </ActionButton>
                          <ActionButton onClick={() => startEditing(editKey)}>
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </ActionButton>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <form
                    key={article.id}
                    onSubmit={submit(editKey, (formData) => ({
                      action: "updateArticle",
                      id: article.id,
                      values: {
                        title: String(formData.get("title") ?? ""),
                        excerpt: String(formData.get("excerpt") ?? ""),
                        content: String(formData.get("content") ?? ""),
                        seo_title: String(formData.get("seo_title") ?? ""),
                        seo_description: String(formData.get("seo_description") ?? ""),
                        featured_image: featuredImage || String(formData.get("featured_image") ?? ""),
                        card_image: cardImage || String(formData.get("card_image") ?? ""),
                        magazine_image: magazineImage || String(formData.get("magazine_image") ?? ""),
                        article_type: String(formData.get("article_type") ?? ""),
                        magazine_edition_id: String(formData.get("magazine_edition_id") ?? "") || null,
                        magazine_page: formData.get("magazine_page") ? Number(formData.get("magazine_page")) : null,
                        magazine_page_end: formData.get("magazine_page_end") ? Number(formData.get("magazine_page_end")) : null,
                        magazine_section_number: formData.get("magazine_section_number") ? Number(formData.get("magazine_section_number")) : null,
                      },
                    }))}
                    className="rounded-md border border-nv-red/30 bg-card p-4 shadow-soft"
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold">{article.title}</h3>
                        <p className="text-xs text-muted-foreground">
                          {article.slug} - {article.published_at ? `Published ${formatDate(article.published_at)}` : "Draft"}
                        </p>
                        {magazineEdition && (
                          <p className="mt-1 text-xs font-semibold text-nv-red">
                            Magazine: {magazineEdition}
                            {article.magazine_page
                              ? ` - page ${article.magazine_page}${article.magazine_page_end && article.magazine_page_end !== article.magazine_page ? `-${article.magazine_page_end}` : ""}`
                              : ""}
                          </p>
                        )}
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <ActionButton onClick={() => stopEditing(editKey)}>
                          <X className="h-3.5 w-3.5" />
                          Cancel
                        </ActionButton>
                        <button
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-nv-red px-3 text-xs font-bold text-nv-paper transition-colors hover:bg-nv-red-bright disabled:cursor-not-allowed disabled:opacity-50"
                          disabled={isBusy(editKey)}
                        >
                          {isBusy(editKey) ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                          Save changes
                        </button>
                      </div>
                    </div>
                    <div className="grid gap-3 md:grid-cols-2">
                      <Field label="Title" name="title" defaultValue={article.title} />
                      <Field label="Type" name="article_type" defaultValue={article.article_type} />
                      <Field label="SEO title" name="seo_title" defaultValue={article.seo_title} />
                      <Field label="SEO description" name="seo_description" defaultValue={article.seo_description} />
                      <label className="block min-w-0 text-xs font-semibold text-muted-foreground">
                        Featured image URL
                        <input
                          name="featured_image"
                          value={featuredImage}
                          onChange={(event) => setArticleImageUrl(article.id, "featured", event.target.value)}
                          className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-nv-red/50"
                        />
                      </label>
                      <label className="block min-w-0 text-xs font-semibold text-muted-foreground">
                        Magazine edition
                        <select
                          name="magazine_edition_id"
                          defaultValue={article.magazine_edition_id ?? ""}
                          className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-nv-red/50"
                        >
                          <option value="">Not a magazine article</option>
                          {data.magazineEditions.map((edition) => (
                            <option key={edition.id} value={edition.id}>
                              {edition.title}
                            </option>
                          ))}
                        </select>
                      </label>
                      <Field label="Magazine page" name="magazine_page" type="number" defaultValue={article.magazine_page} />
                      <Field label="Magazine page end" name="magazine_page_end" type="number" defaultValue={article.magazine_page_end} />
                      <Field label="Section number" name="magazine_section_number" type="number" defaultValue={article.magazine_section_number} />
                      <label className="block min-w-0 text-xs font-semibold text-muted-foreground md:col-span-2">
                        Card/grid image URL
                        <input
                          name="card_image"
                          value={cardImage}
                          onChange={(event) => setArticleImageUrl(article.id, "card", event.target.value)}
                          className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-nv-red/50"
                        />
                      </label>
                      <label className="block min-w-0 text-xs font-semibold text-muted-foreground md:col-span-2">
                        Magazine/page image URL
                        <input
                          name="magazine_image"
                          value={magazineImage}
                          onChange={(event) => setArticleImageUrl(article.id, "magazine", event.target.value)}
                          className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-nv-red/50"
                        />
                      </label>
                      <div className="md:col-span-2">
                        <ImageControl
                          label="Featured image"
                          currentUrl={featuredImage}
                          area="articles"
                          entity={article.slug}
                          disabled={isBusy(`article-image-${article.id}`)}
                          onUploaded={async (url) => {
                            await execute(`article-image-${article.id}`, {
                              action: "updateArticleImage",
                              id: article.id,
                              featured_image: url,
                            });
                            setArticleImageUrl(article.id, "featured", url);
                          }}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <ImageControl
                          label="Card/grid image"
                          currentUrl={cardImage}
                          area="articles"
                          entity={`${article.slug}-card`}
                          disabled={isBusy(`article-card-image-${article.id}`)}
                          onUploaded={async (url) => {
                            await execute(`article-card-image-${article.id}`, {
                              action: "updateArticleLayoutImage",
                              id: article.id,
                              field: "card_image",
                              url,
                            });
                            setArticleImageUrl(article.id, "card", url);
                          }}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <ImageControl
                          label="Magazine/page image"
                          currentUrl={magazineImage}
                          area="articles"
                          entity={`${article.slug}-magazine`}
                          disabled={isBusy(`article-magazine-image-${article.id}`)}
                          onUploaded={async (url) => {
                            await execute(`article-magazine-image-${article.id}`, {
                              action: "updateArticleLayoutImage",
                              id: article.id,
                              field: "magazine_image",
                              url,
                            });
                            setArticleImageUrl(article.id, "magazine", url);
                          }}
                        />
                      </div>
                      <div className="md:col-span-2">
                        <TextAreaField label="Excerpt" name="excerpt" defaultValue={article.excerpt} />
                      </div>
                      <div className="md:col-span-2">
                        <TextAreaField label="Content" name="content" defaultValue={article.content} rows={5} />
                      </div>
                    </div>
                  </form>
                );
              }}
            />
          </Panel>
        )}

        {activeTab === "magazines" && (
          <Panel
            eyebrow="Home magazines"
            title="Carousel editions"
            action={
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">{data.magazineEditions.length} editions</span>
                <ActionButton
                  variant={openCreateForm === "magazine" ? "secondary" : "primary"}
                  onClick={() => setOpenCreateForm(openCreateForm === "magazine" ? null : "magazine")}
                >
                  {openCreateForm === "magazine" ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  {openCreateForm === "magazine" ? "Cancel" : "New edition"}
                </ActionButton>
              </div>
            }
          >
            <p className="mb-4 rounded-md border border-border bg-muted/25 px-3 py-2 text-xs font-semibold text-muted-foreground">
              Editions save by slug. They appear on the home page and magazine page only after they have a full image URL and a publish date.
            </p>
            {openCreateForm === "magazine" && (
              <form
                onSubmit={submit("magazine-new", (formData) => ({
                  action: "upsertMagazineEdition",
                  values: {
                    title: String(formData.get("title") ?? ""),
                    slug: String(formData.get("slug") ?? ""),
                    month: Number(formData.get("month") ?? 0),
                    year: Number(formData.get("year") ?? 0),
                    cover_image: String(formData.get("cover_image") ?? ""),
                    published_at: String(formData.get("published_at") ?? ""),
                    feature: String(formData.get("feature") ?? ""),
                    label: String(formData.get("label") ?? ""),
                    description: String(formData.get("description") ?? ""),
                    pdfUrl: String(formData.get("pdfUrl") ?? ""),
                  },
                }))}
                className="mb-5 grid gap-3 rounded-md border border-dashed border-nv-red/40 bg-nv-red/5 p-4 md:grid-cols-4"
              >
                <Field label="Title" name="title" placeholder="June 2026" />
                <Field label="Slug" name="slug" placeholder="june-2026" />
                <Field label="Month number" name="month" type="number" defaultValue={data.magazineEditions[0]?.month ?? 5} />
                <Field label="Year" name="year" type="number" defaultValue={data.magazineEditions[0]?.year ?? 2026} />
                <Field label="Feature suburb" name="feature" placeholder="Little Bay" />
                <Field label="Label" name="label" placeholder="Latest Magazine" />
                <Field label="PDF URL" name="pdfUrl" />
                <Field label="Publish date" name="published_at" type="date" />
                <label className="block min-w-0 text-xs font-semibold text-muted-foreground md:col-span-4">
                  Cover image URL
                  <input
                    name="cover_image"
                    value={newMagazineCoverUrl}
                    onChange={(event) => setNewMagazineCoverUrl(event.target.value)}
                    className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-nv-red/50"
                  />
                </label>
                <div className="md:col-span-4">
                  <ImageControl
                    label="Upload cover"
                    currentUrl={newMagazineCoverUrl}
                    area="magazines"
                    entity="new-edition"
                    disabled={isBusy("magazine-new-upload")}
                    onUploaded={setNewMagazineCoverUrl}
                  />
                </div>
                <div className="md:col-span-4">
                  <TextAreaField label="Home-page description" name="description" />
                </div>
                <button
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-nv-red px-3 text-sm font-bold text-nv-paper disabled:cursor-not-allowed disabled:opacity-50 md:col-span-4"
                  disabled={isBusy("magazine-new")}
                >
                  {isBusy("magazine-new") ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                  Create magazine edition
                </button>
              </form>
            )}

            <PaginatedList
              items={data.magazineEditions}
              pageSize={6}
              emptyLabel="No magazine editions found."
              render={(edition) => {
                const metadata = jsonRecord(edition.metadata_json);
                const coverUrl = magazineCoverUrl(edition);
                const isVisible =
                  Boolean(coverUrl) &&
                  Boolean(edition.published_at) &&
                  Date.parse(edition.published_at ?? "") <= Date.now();
                const editKey = `magazine-${edition.id}`;

                if (!isEditing(editKey)) {
                  return (
                    <article key={edition.id} className="rounded-md border border-border bg-card/60 p-4">
                      <div className="grid gap-4 md:grid-cols-[88px_minmax(0,1fr)_auto] md:items-center">
                        <div className="flex aspect-[3/4] w-full items-center justify-center overflow-hidden rounded-md border border-border bg-muted/30 md:w-20">
                          {coverUrl ? (
                            <img src={coverUrl} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <Library className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="truncate font-semibold">{edition.title}</h3>
                            <StatusBadge status={isVisible ? "visible" : "hidden"} />
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">
                            {edition.slug} - {edition.published_at ? `Published ${formatDate(edition.published_at)}` : "No publish date"}
                          </p>
                          <p className="mt-2 line-clamp-2 text-sm text-foreground/80">
                            {metaString(metadata, "description") || "No home-page description yet."}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2 md:justify-end">
                          <ActionButton onClick={() => startEditing(editKey)}>
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </ActionButton>
                          <ActionButton
                            variant="danger"
                            disabled={isBusy(`magazine-delete-${edition.id}`)}
                            onClick={() => run(`magazine-delete-${edition.id}`, { action: "deleteMagazineEdition", id: edition.id })}
                          >
                            Delete
                          </ActionButton>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <form
                    key={edition.id}
                    onSubmit={submit(editKey, (formData) => ({
                      action: "upsertMagazineEdition",
                      id: edition.id,
                      values: {
                        title: String(formData.get("title") ?? ""),
                        slug: String(formData.get("slug") ?? ""),
                        month: Number(formData.get("month") ?? 0),
                        year: Number(formData.get("year") ?? 0),
                        cover_image: coverUrl || String(formData.get("cover_image") ?? ""),
                        published_at: String(formData.get("published_at") ?? ""),
                        feature: String(formData.get("feature") ?? ""),
                        label: String(formData.get("label") ?? ""),
                        description: String(formData.get("description") ?? ""),
                        pdfUrl: String(formData.get("pdfUrl") ?? ""),
                      },
                    }))}
                    className="rounded-md border border-nv-red/30 bg-card p-4 shadow-soft"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="min-w-0">
                        <h3 className="truncate font-semibold">{edition.title}</h3>
                        <p className="text-xs text-muted-foreground">
                          {edition.slug} - {edition.published_at ? `Published ${formatDate(edition.published_at)}` : "No publish date"}
                        </p>
                        <StatusBadge status={isVisible ? "visible" : "hidden"} />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <ActionButton onClick={() => stopEditing(editKey)}>
                          <X className="h-3.5 w-3.5" />
                          Cancel
                        </ActionButton>
                        <button
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-nv-red px-3 text-xs font-bold text-nv-paper disabled:cursor-not-allowed disabled:opacity-50"
                          disabled={isBusy(editKey)}
                        >
                          {isBusy(editKey) ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                          Save
                        </button>
                        <ActionButton
                          variant="danger"
                          disabled={isBusy(`magazine-delete-${edition.id}`)}
                          onClick={() => run(`magazine-delete-${edition.id}`, { action: "deleteMagazineEdition", id: edition.id })}
                        >
                          Delete
                        </ActionButton>
                      </div>
                    </div>

                    <div className="grid gap-3 md:grid-cols-4">
                      <Field label="Title" name="title" defaultValue={edition.title} />
                      <Field label="Slug" name="slug" defaultValue={edition.slug} />
                      <Field label="Month number" name="month" type="number" defaultValue={edition.month} />
                      <Field label="Year" name="year" type="number" defaultValue={edition.year} />
                      <Field label="Feature suburb" name="feature" defaultValue={metaString(metadata, "feature")} />
                      <Field label="Label" name="label" defaultValue={metaString(metadata, "label")} />
                      <Field label="PDF URL" name="pdfUrl" defaultValue={metaString(metadata, "pdfUrl")} />
                      <Field label="Publish date" name="published_at" type="date" defaultValue={dateInputValue(edition.published_at)} />
                      <label className="block min-w-0 text-xs font-semibold text-muted-foreground">
                        Cover image URL
                        <input
                          name="cover_image"
                          value={coverUrl}
                          onChange={(event) =>
                            setMagazineCoverUrls((current) => ({
                              ...current,
                              [edition.id]: event.target.value,
                            }))
                          }
                          className="mt-1 h-10 w-full rounded-md border border-border bg-background px-3 text-sm text-foreground outline-none transition-colors focus:border-nv-red/50"
                        />
                      </label>
                      <div className="md:col-span-4">
                        <ImageControl
                          label="Cover image"
                          currentUrl={coverUrl}
                          area="magazines"
                          entity={edition.slug}
                          disabled={isBusy(`magazine-cover-${edition.id}`)}
                          onUploaded={async (url) => {
                            await execute(`magazine-cover-${edition.id}`, {
                              action: "updateMagazineCover",
                              id: edition.id,
                              slug: edition.slug,
                              cover_image: url,
                            });
                            setMagazineCoverUrls((current) => ({
                              ...current,
                              [edition.id]: url,
                            }));
                          }}
                        />
                      </div>
                      <div className="md:col-span-4">
                        <TextAreaField label="Home-page description" name="description" defaultValue={metaString(metadata, "description")} />
                      </div>
                    </div>
                  </form>
                );
              }}
            />
          </Panel>
        )}

        {activeTab === "ads" && (
          <Panel
            eyebrow="Advertisements"
            title="Placements"
            action={
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm text-muted-foreground">{data.ads.filter((ad) => ad.is_active).length} active</span>
                <ActionButton
                  variant={openCreateForm === "ad" ? "secondary" : "primary"}
                  onClick={() => setOpenCreateForm(openCreateForm === "ad" ? null : "ad")}
                >
                  {openCreateForm === "ad" ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  {openCreateForm === "ad" ? "Cancel" : "New ad"}
                </ActionButton>
              </div>
            }
          >
            {openCreateForm === "ad" && (
              <form
                onSubmit={submit("ad-new", (formData) => ({
                  action: "upsertAd",
                  values: {
                    title: String(formData.get("title") ?? ""),
                    placement: String(formData.get("placement") ?? ""),
                    image_url: String(formData.get("image_url") ?? ""),
                    target_url: String(formData.get("target_url") ?? ""),
                    is_active: formData.get("is_active") === "on",
                  },
                }))}
                className="mb-5 grid gap-3 rounded-md border border-dashed border-nv-red/40 bg-nv-red/5 p-4 md:grid-cols-5"
              >
                <Field label="Title" name="title" placeholder="Sponsor name" />
                <Field label="Placement" name="placement" placeholder="category_eats" />
                <Field label="Image URL" name="image_url" />
                <Field label="Target URL" name="target_url" />
                <label className="flex items-end gap-2 text-sm font-semibold">
                  <input name="is_active" type="checkbox" defaultChecked className="mb-3 h-4 w-4" />
                  <span className="mb-2">Active</span>
                </label>
                <button
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-nv-red px-3 text-sm font-bold text-nv-paper disabled:cursor-not-allowed disabled:opacity-50 md:col-span-5"
                  disabled={isBusy("ad-new")}
                >
                  {isBusy("ad-new") ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                  Create ad
                </button>
              </form>
            )}

            <PaginatedList
              items={data.ads}
              pageSize={8}
              emptyLabel="No ads found."
              render={(ad) => {
                const editKey = `ad-${ad.id}`;

                if (!isEditing(editKey)) {
                  return (
                    <article key={ad.id} className="rounded-md border border-border bg-card/60 p-4">
                      <div className="grid gap-4 md:grid-cols-[96px_minmax(0,1fr)_auto] md:items-center">
                        <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-md border border-border bg-muted/30 md:w-24">
                          {ad.image_url ? (
                            <img src={ad.image_url} alt="" className="h-full w-full object-cover" />
                          ) : (
                            <Megaphone className="h-5 w-5 text-muted-foreground" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <h3 className="truncate font-semibold">{ad.title}</h3>
                            <StatusBadge status={ad.is_active ? "active" : "inactive"} />
                          </div>
                          <p className="mt-1 text-xs text-muted-foreground">{ad.placement}</p>
                          <p className="mt-2 truncate text-sm text-foreground/80">{ad.target_url || "No target URL"}</p>
                        </div>
                        <div className="flex flex-wrap gap-2 md:justify-end">
                          <ActionButton onClick={() => startEditing(editKey)}>
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </ActionButton>
                          <ActionButton onClick={() => run(`ad-active-${ad.id}`, { action: "setAdActive", id: ad.id, is_active: !ad.is_active })}>
                            {ad.is_active ? "Pause" : "Activate"}
                          </ActionButton>
                          <ActionButton variant="danger" onClick={() => run(`ad-delete-${ad.id}`, { action: "deleteAd", id: ad.id })}>
                            Delete
                          </ActionButton>
                        </div>
                      </div>
                    </article>
                  );
                }

                return (
                  <form
                    key={ad.id}
                    onSubmit={submit(editKey, (formData) => ({
                      action: "upsertAd",
                      id: ad.id,
                      values: {
                        title: String(formData.get("title") ?? ""),
                        placement: String(formData.get("placement") ?? ""),
                        image_url: String(formData.get("image_url") ?? ""),
                        target_url: String(formData.get("target_url") ?? ""),
                        start_date: String(formData.get("start_date") ?? ""),
                        end_date: String(formData.get("end_date") ?? ""),
                        is_active: formData.get("is_active") === "on",
                      },
                    }))}
                    className="rounded-md border border-nv-red/30 bg-card p-4 shadow-soft"
                  >
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
                      <div className="flex min-w-0 flex-wrap items-center gap-2">
                        <h3 className="truncate font-semibold">{ad.title}</h3>
                        <StatusBadge status={ad.is_active ? "active" : "inactive"} />
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <ActionButton onClick={() => stopEditing(editKey)}>
                          <X className="h-3.5 w-3.5" />
                          Cancel
                        </ActionButton>
                        <button
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-nv-red px-3 text-xs font-bold text-nv-paper disabled:cursor-not-allowed disabled:opacity-50"
                          disabled={isBusy(editKey)}
                        >
                          {isBusy(editKey) ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                          Save
                        </button>
                        <ActionButton onClick={() => run(`ad-active-${ad.id}`, { action: "setAdActive", id: ad.id, is_active: !ad.is_active })}>
                          {ad.is_active ? "Pause" : "Activate"}
                        </ActionButton>
                        <ActionButton variant="danger" onClick={() => run(`ad-delete-${ad.id}`, { action: "deleteAd", id: ad.id })}>
                          Delete
                        </ActionButton>
                      </div>
                    </div>
                    <div className="grid gap-3 md:grid-cols-3">
                      <Field label="Title" name="title" defaultValue={ad.title} />
                      <Field label="Placement" name="placement" defaultValue={ad.placement} />
                      <Field label="Target URL" name="target_url" defaultValue={ad.target_url} />
                      <Field label="Image URL" name="image_url" defaultValue={ad.image_url} />
                      <div className="md:col-span-3">
                        <ImageControl
                          label="Ad image"
                          currentUrl={ad.image_url}
                          area="ads"
                          entity={ad.placement}
                          disabled={isBusy(`ad-image-${ad.id}`)}
                          onUploaded={(url) =>
                            run(`ad-image-${ad.id}`, {
                              action: "updateAdImage",
                              id: ad.id,
                              image_url: url,
                            })
                          }
                        />
                      </div>
                      <Field label="Start date" name="start_date" defaultValue={ad.start_date} />
                      <Field label="End date" name="end_date" defaultValue={ad.end_date} />
                      <label className="flex items-center gap-2 text-sm font-semibold">
                        <input name="is_active" type="checkbox" defaultChecked={ad.is_active} className="h-4 w-4" />
                        Active
                      </label>
                    </div>
                  </form>
                );
              }}
            />
          </Panel>
        )}

        {activeTab === "directory" && (
          <div className="grid gap-6 xl:grid-cols-2">
            <Panel eyebrow="Categories" title="Labels and page copy">
              <div className="space-y-3">
                {data.categories.map((category) => {
                  const editKey = `category-${category.id}`;

                  if (!isEditing(editKey)) {
                    return (
                      <article key={category.id} className="rounded-md border border-border bg-card/60 p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="flex min-w-0 gap-3">
                            <div className="grid shrink-0 grid-cols-2 gap-2">
                              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-md border border-border bg-muted/40" title="Home card image">
                                {category.hero_image ? (
                                  <img src={category.hero_image} alt={`${category.name} home card`} className="h-full w-full object-cover" />
                                ) : (
                                  <ImageIcon className="h-5 w-5 text-muted-foreground" />
                                )}
                              </div>
                              <div className="flex h-16 w-16 items-center justify-center overflow-hidden rounded-md border border-border bg-muted/40" title="Navbar image">
                                {category.nav_image || category.hero_image ? (
                                  <img src={category.nav_image ?? category.hero_image ?? ""} alt={`${category.name} navbar`} className="h-full w-full object-cover" />
                                ) : (
                                  <ImageIcon className="h-5 w-5 text-muted-foreground" />
                                )}
                              </div>
                            </div>
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-2">
                                <h3 className="truncate font-semibold">{category.name}</h3>
                                <span className="rounded-full bg-muted px-2.5 py-1 text-xs font-semibold text-muted-foreground">
                                  {category.group_name}
                                </span>
                              </div>
                              <p className="mt-1 text-xs text-muted-foreground">Sort {category.sort_order} - {category.slug}</p>
                              <p className="mt-1 text-xs text-muted-foreground">
                                Navbar: {category.nav_image ? "custom image" : category.hero_image ? "using home image" : "no image"}
                              </p>
                              <p className="mt-2 line-clamp-2 text-sm text-foreground/80">{safeText(category.blurb)}</p>
                            </div>
                          </div>
                          <ActionButton onClick={() => startEditing(editKey)}>
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </ActionButton>
                        </div>
                      </article>
                    );
                  }

                  return (
                    <form
                      key={category.id}
                      onSubmit={submit(editKey, (formData) => ({
                        action: "updateCategory",
                        id: category.id,
                        slug: category.slug,
                        values: {
                          name: String(formData.get("name") ?? ""),
                          group_name: String(formData.get("group_name") ?? "") as "Services" | "Discovery",
                          blurb: String(formData.get("blurb") ?? ""),
                          tagline: String(formData.get("tagline") ?? ""),
                          sort_order: Number(formData.get("sort_order") ?? 0),
                        },
                      }))}
                      className="rounded-md border border-nv-red/30 bg-card p-4 shadow-soft"
                    >
                      <div className="grid gap-3 md:grid-cols-2">
                        <Field label="Name" name="name" defaultValue={category.name} />
                        <SelectField label="Group" name="group_name" defaultValue={category.group_name} options={["Services", "Discovery"]} />
                        <Field label="Tagline" name="tagline" defaultValue={category.tagline} />
                        <Field label="Sort" name="sort_order" type="number" defaultValue={category.sort_order} />
                        <div className="md:col-span-2">
                          <TextAreaField label="Blurb" name="blurb" defaultValue={category.blurb} />
                        </div>
                        <div className="md:col-span-2">
                          <ImageControl
                            label="Home card image"
                            currentUrl={category.hero_image}
                            area="categories"
                            entity={category.slug}
                            disabled={isBusy(`category-image-${category.id}`)}
                            onUploaded={(url) =>
                              execute(`category-image-${category.id}`, {
                                action: "updateCategoryImage",
                                id: category.id,
                                slug: category.slug,
                                hero_image: url,
                              })
                            }
                          />
                        </div>
                        <div className="md:col-span-2">
                          <ImageControl
                            label="Navbar dropdown image"
                            currentUrl={category.nav_image ?? category.hero_image}
                            area="categories"
                            entity={`${category.slug}-nav`}
                            disabled={isBusy(`category-nav-image-${category.id}`)}
                            onUploaded={(url) =>
                              execute(`category-nav-image-${category.id}`, {
                                action: "updateCategoryNavImage",
                                id: category.id,
                                slug: category.slug,
                                nav_image: url,
                              })
                            }
                          />
                          <div className="mt-2 flex flex-wrap items-center gap-2">
                            <ActionButton
                              disabled={!category.hero_image || isBusy(`category-nav-home-${category.id}`)}
                              onClick={() =>
                                run(`category-nav-home-${category.id}`, {
                                  action: "updateCategoryNavImage",
                                  id: category.id,
                                  slug: category.slug,
                                  nav_image: null,
                                })
                              }
                            >
                              Use home image
                            </ActionButton>
                            <p className="text-xs text-muted-foreground">
                              This keeps the navbar tied to the home card image.
                            </p>
                          </div>
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <ActionButton onClick={() => stopEditing(editKey)}>
                          <X className="h-3.5 w-3.5" />
                          Cancel
                        </ActionButton>
                        <button
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-nv-red px-3 text-xs font-bold text-nv-paper disabled:cursor-not-allowed disabled:opacity-50"
                          disabled={isBusy(editKey)}
                        >
                          {isBusy(editKey) ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                          Save category
                        </button>
                      </div>
                    </form>
                  );
                })}
              </div>
            </Panel>

            <Panel eyebrow="Suburbs" title="Intelligence">
              <div className="space-y-3">
                {data.suburbs.map((suburb) => {
                  const editKey = `suburb-${suburb.id}`;

                  if (!isEditing(editKey)) {
                    return (
                      <article key={suburb.id} className="rounded-md border border-border bg-card/60 p-4">
                        <div className="flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h3 className="font-semibold">{suburb.name}</h3>
                            <p className="mt-1 text-xs text-muted-foreground">
                              Family {suburb.family_score} - Wellness {suburb.wellness_score} - Safety {suburb.safety_score}
                            </p>
                            <p className="mt-2 line-clamp-2 text-sm text-foreground/80">{safeText(suburb.local_vibe)}</p>
                          </div>
                          <ActionButton onClick={() => startEditing(editKey)}>
                            <Pencil className="h-3.5 w-3.5" />
                            Edit
                          </ActionButton>
                        </div>
                      </article>
                    );
                  }

                  return (
                    <form
                      key={suburb.id}
                      onSubmit={submit(editKey, (formData) => ({
                        action: "updateSuburb",
                        id: suburb.id,
                        values: {
                          local_vibe: String(formData.get("local_vibe") ?? ""),
                          family_score: Number(formData.get("family_score") ?? 0),
                          wellness_score: Number(formData.get("wellness_score") ?? 0),
                          nightlife_score: Number(formData.get("nightlife_score") ?? 0),
                          safety_score: Number(formData.get("safety_score") ?? 0),
                        },
                      }))}
                      className="rounded-md border border-nv-red/30 bg-card p-4 shadow-soft"
                    >
                      <h3 className="mb-3 font-semibold">{suburb.name}</h3>
                      <div className="grid gap-3 md:grid-cols-4">
                        <Field label="Family" name="family_score" type="number" defaultValue={suburb.family_score} />
                        <Field label="Wellness" name="wellness_score" type="number" defaultValue={suburb.wellness_score} />
                        <Field label="Nightlife" name="nightlife_score" type="number" defaultValue={suburb.nightlife_score} />
                        <Field label="Safety" name="safety_score" type="number" defaultValue={suburb.safety_score} />
                        <div className="md:col-span-4">
                          <TextAreaField label="Local vibe" name="local_vibe" defaultValue={suburb.local_vibe} />
                        </div>
                      </div>
                      <div className="mt-3 flex flex-wrap gap-2">
                        <ActionButton onClick={() => stopEditing(editKey)}>
                          <X className="h-3.5 w-3.5" />
                          Cancel
                        </ActionButton>
                        <button
                          className="inline-flex h-9 items-center justify-center gap-1.5 rounded-md bg-nv-red px-3 text-xs font-bold text-nv-paper disabled:cursor-not-allowed disabled:opacity-50"
                          disabled={isBusy(editKey)}
                        >
                          {isBusy(editKey) ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Save className="h-3.5 w-3.5" />}
                          Save suburb
                        </button>
                      </div>
                    </form>
                  );
                })}
              </div>
            </Panel>

            <Panel
              eyebrow="Semantic tags"
              title="Taxonomy"
              action={
                <ActionButton
                  variant={openCreateForm === "tag" ? "secondary" : "primary"}
                  onClick={() => setOpenCreateForm(openCreateForm === "tag" ? null : "tag")}
                >
                  {openCreateForm === "tag" ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                  {openCreateForm === "tag" ? "Cancel" : "New tag"}
                </ActionButton>
              }
            >
              {openCreateForm === "tag" && (
                <form
                  onSubmit={submit("tag-new", (formData) => ({
                    action: "upsertTag",
                    values: {
                      name: String(formData.get("name") ?? ""),
                      slug: String(formData.get("slug") ?? ""),
                      type: String(formData.get("type") ?? ""),
                      category: String(formData.get("category") ?? ""),
                      description: String(formData.get("description") ?? ""),
                    },
                  }))}
                  className="mb-5 grid gap-3 rounded-md border border-dashed border-nv-red/40 bg-nv-red/5 p-4 md:grid-cols-3"
                >
                  <Field label="Name" name="name" />
                  <Field label="Slug" name="slug" />
                  <Field label="Type" name="type" placeholder="audience" />
                  <Field label="Category" name="category" />
                  <div className="md:col-span-2">
                    <Field label="Description" name="description" />
                  </div>
                  <button
                    className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-nv-red px-3 text-sm font-bold text-nv-paper disabled:cursor-not-allowed disabled:opacity-50 md:col-span-3"
                    disabled={isBusy("tag-new")}
                  >
                    {isBusy("tag-new") ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                    Create tag
                  </button>
                </form>
              )}
              <PaginatedList
                items={data.tags}
                pageSize={12}
                emptyLabel="No semantic tags found."
                render={(tag) => (
                  <div key={tag.id} className="flex items-center justify-between gap-3 rounded-md border border-border p-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold">{tag.name}</p>
                      <p className="truncate text-xs text-muted-foreground">{tag.type} - {tag.category ?? tag.slug}</p>
                    </div>
                    <ActionButton variant="danger" onClick={() => run(`tag-delete-${tag.id}`, { action: "deleteTag", id: tag.id })}>
                      Delete
                    </ActionButton>
                  </div>
                )}
              />
            </Panel>
          </div>
        )}

        {activeTab === "audience" && (
          <div className="grid gap-6 xl:grid-cols-2">
            <Panel eyebrow="Users" title="Roles">
              <PaginatedList
                items={data.users}
                pageSize={10}
                emptyLabel="No users found."
                render={(user) => {
                  const editKey = `user-role-${user.id}`;

                  return (
                    <div key={user.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-card/60 p-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold">{user.email}</p>
                          <StatusBadge status={user.role} />
                        </div>
                        <p className="text-xs text-muted-foreground">{user.full_name ?? "No name"} - joined {formatDate(user.created_at)}</p>
                      </div>
                      {isEditing(editKey) ? (
                        <div className="flex flex-wrap items-center gap-2">
                          <select
                            defaultValue={user.role}
                            onChange={(event) => run(editKey, { action: "setUserRole", id: user.id, role: event.target.value as UserRole })}
                            className="h-10 rounded-md border border-border bg-background px-3 text-sm"
                          >
                            {userRoles.map((role) => (
                              <option key={role} value={role}>{role}</option>
                            ))}
                          </select>
                          <ActionButton onClick={() => stopEditing(editKey)}>
                            <X className="h-3.5 w-3.5" />
                            Close
                          </ActionButton>
                        </div>
                      ) : (
                        <ActionButton onClick={() => startEditing(editKey)}>
                          <Pencil className="h-3.5 w-3.5" />
                          Edit role
                        </ActionButton>
                      )}
                    </div>
                  );
                }}
              />
            </Panel>

            <Panel eyebrow="Newsletter" title="Subscriptions">
              <PaginatedList
                items={data.newsletters}
                pageSize={10}
                emptyLabel="No newsletter subscribers found."
                render={(subscriber) => {
                  const editKey = `newsletter-${subscriber.id}`;

                  return (
                    <div key={subscriber.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-card/60 p-4">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="font-semibold">{subscriber.email}</p>
                          <StatusBadge status={subscriber.status} />
                        </div>
                        <p className="text-xs text-muted-foreground">Joined {formatDate(subscriber.created_at)}</p>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        {isEditing(editKey) ? (
                          <>
                            <select
                              defaultValue={subscriber.status}
                              onChange={(event) => run(editKey, { action: "setNewsletterStatus", id: subscriber.id, status: event.target.value as NewsletterStatus })}
                              className="h-9 rounded-md border border-border bg-background px-2 text-sm"
                            >
                              {newsletterStatuses.map((status) => (
                                <option key={status} value={status}>{status}</option>
                              ))}
                            </select>
                            <ActionButton onClick={() => stopEditing(editKey)}>
                              <X className="h-3.5 w-3.5" />
                              Close
                            </ActionButton>
                          </>
                        ) : (
                          <ActionButton onClick={() => startEditing(editKey)}>
                            <Pencil className="h-3.5 w-3.5" />
                            Edit status
                          </ActionButton>
                        )}
                        <ActionButton variant="danger" onClick={() => run(`newsletter-delete-${subscriber.id}`, { action: "deleteNewsletter", id: subscriber.id })}>
                          Delete
                        </ActionButton>
                      </div>
                    </div>
                  );
                }}
              />
            </Panel>
          </div>
        )}

        {activeTab === "imports" && (
          <Panel
            eyebrow="Excel imports"
            title="Import jobs"
            action={
              <ActionButton
                variant={openCreateForm === "import" ? "secondary" : "primary"}
                onClick={() => setOpenCreateForm(openCreateForm === "import" ? null : "import")}
              >
                {openCreateForm === "import" ? <X className="h-3.5 w-3.5" /> : <Plus className="h-3.5 w-3.5" />}
                {openCreateForm === "import" ? "Cancel" : "New job"}
              </ActionButton>
            }
          >
            {openCreateForm === "import" && (
              <form
                onSubmit={submit("import-new", (formData) => ({
                  action: "createImportJob",
                  values: {
                    import_type: String(formData.get("import_type") ?? "merchants"),
                    file_name: String(formData.get("file_name") ?? ""),
                    total_rows: Number(formData.get("total_rows") ?? 0),
                    valid_rows: Number(formData.get("valid_rows") ?? 0),
                    invalid_rows: Number(formData.get("invalid_rows") ?? 0),
                  },
                }))}
                className="mb-5 grid gap-3 rounded-md border border-dashed border-nv-red/40 bg-nv-red/5 p-4 md:grid-cols-5"
              >
                <SelectField label="Type" name="import_type" options={["merchants", "suburbs", "articles", "events", "offers", "semantic_tags"]} />
                <Field label="File name" name="file_name" placeholder="directory.xlsx" />
                <Field label="Total rows" name="total_rows" type="number" defaultValue={0} />
                <Field label="Valid rows" name="valid_rows" type="number" defaultValue={0} />
                <Field label="Invalid rows" name="invalid_rows" type="number" defaultValue={0} />
                <button
                  className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-nv-red px-3 text-sm font-bold text-nv-paper disabled:cursor-not-allowed disabled:opacity-50 md:col-span-5"
                  disabled={isBusy("import-new")}
                >
                  {isBusy("import-new") ? <Loader2 className="h-4 w-4 animate-spin" /> : <Plus className="h-4 w-4" />}
                  Create import job
                </button>
              </form>
            )}

            <PaginatedList
              items={data.importJobs}
              pageSize={10}
              emptyLabel="No import jobs yet."
              render={(job) => {
                const editKey = `import-${job.id}`;

                return (
                  <div key={job.id} className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-border bg-card/60 p-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <p className="font-semibold">{job.file_name}</p>
                        <StatusBadge status={job.status} />
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {job.import_type} - {job.valid_rows}/{job.total_rows} valid - {job.invalid_rows} invalid
                      </p>
                    </div>
                    {isEditing(editKey) ? (
                      <div className="flex flex-wrap items-center gap-2">
                        <select
                          defaultValue={job.status}
                          onChange={(event) => run(editKey, { action: "setImportStatus", id: job.id, status: event.target.value as ImportStatus })}
                          className="h-9 rounded-md border border-border bg-background px-2 text-sm"
                        >
                          {importStatuses.map((status) => (
                            <option key={status} value={status}>{status}</option>
                          ))}
                        </select>
                        <ActionButton onClick={() => stopEditing(editKey)}>
                          <X className="h-3.5 w-3.5" />
                          Close
                        </ActionButton>
                      </div>
                    ) : (
                      <ActionButton onClick={() => startEditing(editKey)}>
                        <Pencil className="h-3.5 w-3.5" />
                        Change status
                      </ActionButton>
                    )}
                  </div>
                );
              }}
            />
          </Panel>
        )}

        {activeTab === "analytics" && (
          <div className="grid gap-6 xl:grid-cols-2">
            <Panel eyebrow="Search" title="Recent queries">
              <PaginatedList
                items={data.searchEvents}
                pageSize={10}
                emptyLabel="No search events in the last 24 hours."
                render={(event) => (
                    <div key={event.id} className="flex items-center justify-between gap-3 rounded-md border border-border p-3">
                      <span className="inline-flex min-w-0 items-center gap-2">
                        <Search className="h-4 w-4 text-nv-red" />
                        <span className="truncate text-sm font-semibold">{event.query}</span>
                      </span>
                      <span className="text-xs text-muted-foreground">{event.results_count} results</span>
                    </div>
                )}
              />
            </Panel>

            <Panel eyebrow="Audit log" title="Admin activity">
              <PaginatedList
                items={data.auditLogs}
                pageSize={10}
                emptyLabel="No admin actions recorded yet."
                render={(log) => (
                    <div key={log.id} className="rounded-md border border-border p-3">
                      <p className="text-sm font-semibold">{log.action}</p>
                      <p className="text-xs text-muted-foreground">
                        {log.entity_type} - {formatDate(log.created_at)}
                      </p>
                    </div>
                )}
              />
            </Panel>
          </div>
        )}
      </section>

      <section className="border-y border-border bg-nv-ink text-nv-paper">
        <div className="container mx-auto grid gap-8 py-12 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-nv-red-bright">Working controls</p>
            <h2 className="mt-3 max-w-3xl font-display text-3xl tracking-tight sm:text-4xl">
              Every visible admin control on this page now reads from or writes to Supabase.
            </h2>
          </div>
          <div className="rounded-lg border border-nv-paper/10 bg-nv-paper/5 p-5">
            <div className="mb-4 flex items-center gap-3">
              {error ? <XCircle className="h-5 w-5 text-nv-red-bright" /> : <CheckCircle2 className="h-5 w-5 text-nv-red-bright" />}
              <p className="text-sm font-semibold">Protected by admin session checks</p>
            </div>
            <p className="text-sm text-nv-paper/60">
              Actions go through `/admin/actions`, verify the current user, use the server service role, then write an audit log.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default AdminPage;
