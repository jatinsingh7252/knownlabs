"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import type { Session } from "@supabase/supabase-js";
import { getSupabaseBrowserClient } from "@/lib/supabase";
import "@/styles/admin.css";

type TabId =
  | "dashboard"
  | "inquiries"
  | "blogs"
  | "projects"
  | "services"
  | "testimonials"
  | "faqs"
  | "images";

type CollectionTable = "blogs" | "projects" | "services" | "testimonials" | "faqs";

interface InquiryRow {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
  service: string | null;
  message: string;
  status: string;
  created_at: string;
}

interface AdminRow {
  id: string;
  [key: string]: unknown;
}

interface FieldSchema {
  key: string;
  label: string;
  type: "text" | "url" | "textarea" | "list" | "number" | "check" | "select";
  required?: boolean;
  options?: string[];
  defaultValue?: string | number | boolean;
  rows?: number;
  min?: number;
  max?: number;
}

interface TableSchema {
  label: string;
  singular: string;
  cols: string[];
  fields: FieldSchema[];
}

const BLOG_CATEGORIES = [
  "Website Development",
  "UI/UX Design",
  "App Development",
  "SEO",
  "Social Media & Video",
  "Agency Insights",
];

const SCHEMAS: Record<CollectionTable, TableSchema> = {
  blogs: {
    label: "Blogs",
    singular: "Blog Post",
    cols: ["title", "category", "read_time", "is_published", "published_at"],
    fields: [
      { key: "title", label: "Article title", type: "text", required: true },
      { key: "slug", label: "URL slug (auto-generated if empty)", type: "text" },
      {
        key: "category",
        label: "Category",
        type: "select",
        required: true,
        options: BLOG_CATEGORIES,
        defaultValue: "Website Development",
      },
      {
        key: "author",
        label: "Author",
        type: "text",
        required: true,
        defaultValue: "Jatin Singh",
      },
      {
        key: "read_time",
        label: "Read time (auto-estimated if empty)",
        type: "text",
        defaultValue: "",
      },
      {
        key: "cover_image",
        label: "Cover image URL (optional)",
        type: "url",
      },
      {
        key: "excerpt",
        label: "Short summary / excerpt",
        type: "textarea",
        required: true,
        rows: 2,
      },
      {
        key: "content",
        label: "Article content (supports ## Headings, - Bullets, **bold**)",
        type: "textarea",
        required: true,
        rows: 9,
      },
      { key: "sort_order", label: "Sort order", type: "number", defaultValue: 0 },
      {
        key: "is_published",
        label: "Publish immediately",
        type: "check",
        defaultValue: true,
      },
    ],
  },
  projects: {
    label: "Projects",
    singular: "Project",
    cols: ["title", "categories", "live_url", "is_published", "sort_order"],
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "slug", label: "Slug (auto if empty)", type: "text" },
      { key: "description", label: "Description", type: "textarea", required: true },
      { key: "categories", label: "Categories (one per line)", type: "list" },
      { key: "image_url", label: "Image URL", type: "url" },
      { key: "live_url", label: "Live site URL", type: "url" },
      { key: "deliverables", label: "Deliverables (one per line)", type: "list" },
      { key: "sort_order", label: "Sort order", type: "number", defaultValue: 0 },
      { key: "is_published", label: "Published", type: "check", defaultValue: true },
    ],
  },
  services: {
    label: "Services",
    singular: "Service",
    cols: ["title", "slug", "is_published", "sort_order"],
    fields: [
      { key: "title", label: "Title", type: "text", required: true },
      { key: "slug", label: "Slug (auto if empty)", type: "text" },
      { key: "description", label: "Description", type: "textarea", required: true },
      { key: "deliverables", label: "Deliverables (one per line)", type: "list" },
      { key: "sort_order", label: "Sort order", type: "number", defaultValue: 0 },
      { key: "is_published", label: "Published", type: "check", defaultValue: true },
    ],
  },
  testimonials: {
    label: "Testimonials",
    singular: "Testimonial",
    cols: ["name", "company", "rating", "is_published", "sort_order"],
    fields: [
      { key: "name", label: "Client name", type: "text", required: true },
      { key: "role", label: "Role", type: "text" },
      { key: "company", label: "Company", type: "text" },
      { key: "quote", label: "Testimonial", type: "textarea", required: true },
      {
        key: "rating",
        label: "Rating (1–5)",
        type: "number",
        required: true,
        min: 1,
        max: 5,
        defaultValue: 5,
      },
      { key: "sort_order", label: "Sort order", type: "number", defaultValue: 0 },
      { key: "is_published", label: "Published", type: "check", defaultValue: true },
    ],
  },
  faqs: {
    label: "FAQs",
    singular: "FAQ",
    cols: ["question", "is_published", "sort_order"],
    fields: [
      { key: "question", label: "Question", type: "text", required: true },
      { key: "answer", label: "Answer", type: "textarea", required: true },
      { key: "sort_order", label: "Sort order", type: "number", defaultValue: 0 },
      { key: "is_published", label: "Published", type: "check", defaultValue: true },
    ],
  },
};

const TABS: { id: TabId; label: string }[] = [
  { id: "dashboard", label: "Dashboard" },
  { id: "inquiries", label: "Inquiries" },
  { id: "blogs", label: "Blogs" },
  { id: "projects", label: "Projects" },
  { id: "services", label: "Services" },
  { id: "testimonials", label: "Testimonials" },
  { id: "faqs", label: "FAQs" },
  { id: "images", label: "Images" },
];

const BUCKET = "site-images";

function TabIcon({ id }: { id: TabId }) {
  switch (id) {
    case "dashboard":
      return (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="3" width="7" height="9" rx="1.5" />
          <rect x="14" y="3" width="7" height="5" rx="1.5" />
          <rect x="14" y="12" width="7" height="9" rx="1.5" />
          <rect x="3" y="16" width="7" height="5" rx="1.5" />
        </svg>
      );
    case "inquiries":
      return (
        <svg viewBox="0 0 24 24">
          <rect x="2" y="4" width="20" height="16" rx="2" />
          <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
        </svg>
      );
    case "projects":
      return (
        <svg viewBox="0 0 24 24">
          <path d="M2 7h20v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7z" />
          <path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2" />
        </svg>
      );
    case "services":
      return (
        <svg viewBox="0 0 24 24">
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      );
    case "blogs":
      return (
        <svg viewBox="0 0 24 24">
          <path d="M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1 0-5H20" />
          <path d="M8 7h8M8 11h6" />
        </svg>
      );
    case "testimonials":
      return (
        <svg viewBox="0 0 24 24">
          <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
        </svg>
      );
    case "faqs":
      return (
        <svg viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
          <path d="M12 17h.01" />
        </svg>
      );
    case "images":
      return (
        <svg viewBox="0 0 24 24">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      );
  }
}

function slugify(s: string): string {
  return String(s || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function estimateReadTime(text: string): string {
  const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 180));
  return `${mins} min read`;
}

function fmtDate(d?: string | null): string {
  if (!d) return "—";
  return new Date(d).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function fmtShortDate(d?: string | null): string {
  if (!d) return "—";
  return new Date(d).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function fmtContact(i: { email: string | null; phone: string | null }): string {
  return [i.email, i.phone].filter(Boolean).join(" · ") || "—";
}

function waReplyHref(phone: string | null): string {
  let digits = String(phone || "").replace(/[^0-9]/g, "");
  if (digits.length === 10) digits = "91" + digits;
  return digits.length >= 7 ? "https://wa.me/" + digits : "";
}

function safeHref(v: unknown): string {
  const s = String(v || "").trim();
  if (!s) return "";
  if (/^https?:\/\//i.test(s) || s.startsWith("/")) return s;
  if (/^[a-zA-Z0-9._/-]+$/.test(s)) return "/" + s;
  return "";
}

export function AdminStudio() {
  const sb = useMemo(() => getSupabaseBrowserClient(), []);
  const [session, setSession] = useState<Session | null>(null);
  const [checkingAuth, setCheckingAuth] = useState(true);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPass, setLoginPass] = useState("");
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginNotice, setLoginNotice] = useState<string>("");

  const [tab, setTab] = useState<TabId>("dashboard");
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toastMsg, setToastMsg] = useState("");
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Dashboard / shared counts
  const [inquiries, setInquiries] = useState<InquiryRow[]>([]);
  const [blogs, setBlogs] = useState<AdminRow[]>([]);
  const [projects, setProjects] = useState<AdminRow[]>([]);
  const [services, setServices] = useState<AdminRow[]>([]);
  const [testimonials, setTestimonials] = useState<AdminRow[]>([]);
  const [faqs, setFaqs] = useState<AdminRow[]>([]);
  const [images, setImages] = useState<{ name: string; url: string }[]>([]);
  const [loadingView, setLoadingView] = useState(false);
  const [viewError, setViewError] = useState<string>("");

  // Filters
  const [inqFilter, setInqFilter] = useState("all");
  const [inqSearch, setInqSearch] = useState("");
  const [blogFilter, setBlogFilter] = useState("all");
  const [colSearch, setColSearch] = useState("");

  // Inquiry modal
  const [activeInquiry, setActiveInquiry] = useState<InquiryRow | null>(null);
  const [inqStatusDraft, setInqStatusDraft] = useState("read");

  // Collection editor modal
  const [editModal, setEditModal] = useState<{
    table: CollectionTable;
    id: string | null;
    values: Record<string, string | number | boolean>;
  } | null>(null);

  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const toast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToastMsg(""), 2600);
  }, []);

  const verifyAdminSession = useCallback(
    async (s: Session | null) => {
      if (!s) {
        setSession(null);
        setCheckingAuth(false);
        return;
      }
      const { data: ok, error } = await sb.rpc("is_admin");
      if (error || !ok) {
        const email = s.user?.email || "";
        await sb.auth.signOut();
        setSession(null);
        setLoginNotice(
          `This login (${email}) is not on the admin allowlist. Add it in Supabase: insert into public.admin_users (user_id) select id from auth.users where email = '${email}';`
        );
        setCheckingAuth(false);
        return;
      }
      setLoginNotice("");
      setSession(s);
      setCheckingAuth(false);
    },
    [sb]
  );

  useEffect(() => {
    let mounted = true;
    sb.auth.getSession().then(({ data }) => {
      if (mounted) verifyAdminSession(data.session);
    });
    const { data: listener } = sb.auth.onAuthStateChange((_ev, s) => {
      if (!mounted) return;
      if (!s) {
        setSession(null);
        setCheckingAuth(false);
      } else {
        verifyAdminSession(s);
      }
    });
    return () => {
      mounted = false;
      listener.subscription.unsubscribe();
    };
  }, [sb, verifyAdminSession]);

  const loadDashboard = useCallback(async () => {
    setLoadingView(true);
    setViewError("");
    try {
      const [inqRes, projRes, svcRes, tstRes, blogRes] = await Promise.all([
        sb
          .from("inquiries")
          .select("*")
          .order("created_at", { ascending: false })
          .limit(1000),
        sb.from("projects").select("*").order("sort_order", { ascending: true }),
        sb.from("services").select("*").order("sort_order", { ascending: true }),
        sb
          .from("testimonials")
          .select("*")
          .order("sort_order", { ascending: true }),
        sb.from("blogs").select("*").order("sort_order", { ascending: true }),
      ]);
      if (inqRes.error) throw inqRes.error;
      setInquiries((inqRes.data || []) as InquiryRow[]);
      setProjects((projRes.data || []) as AdminRow[]);
      setServices((svcRes.data || []) as AdminRow[]);
      setTestimonials((tstRes.data || []) as AdminRow[]);
      setBlogs((blogRes.data || []) as AdminRow[]);
    } catch (e: unknown) {
      setViewError(e instanceof Error ? e.message : "Failed to load dashboard.");
    } finally {
      setLoadingView(false);
    }
  }, [sb]);

  const loadCollection = useCallback(
    async (t: CollectionTable) => {
      setLoadingView(true);
      setViewError("");
      try {
        const { data, error } = await sb
          .from(t)
          .select("*")
          .order("sort_order", { ascending: true });
        if (error) throw error;
        const rows = (data || []) as AdminRow[];
        if (t === "blogs") setBlogs(rows);
        else if (t === "projects") setProjects(rows);
        else if (t === "services") setServices(rows);
        else if (t === "testimonials") setTestimonials(rows);
        else if (t === "faqs") setFaqs(rows);
      } catch (e: unknown) {
        setViewError(e instanceof Error ? e.message : "Failed to load table.");
      } finally {
        setLoadingView(false);
      }
    },
    [sb]
  );

  const loadImages = useCallback(async () => {
    setLoadingView(true);
    setViewError("");
    try {
      const { data, error } = await sb.storage
        .from(BUCKET)
        .list("", { limit: 100, sortBy: { column: "created_at", order: "desc" } });
      if (error) throw error;
      const list = (data || [])
        .filter((f) => f.name !== ".emptyFolderPlaceholder")
        .map((f) => ({
          name: f.name,
          url: sb.storage.from(BUCKET).getPublicUrl(f.name).data.publicUrl,
        }));
      setImages(list);
    } catch (e: unknown) {
      setViewError(e instanceof Error ? e.message : "Failed to list media.");
    } finally {
      setLoadingView(false);
    }
  }, [sb]);

  const refreshTab = useCallback(
    (target: TabId) => {
      if (target === "dashboard") return loadDashboard();
      if (target === "inquiries") return loadDashboard();
      if (target === "images") return loadImages();
      return loadCollection(target);
    },
    [loadCollection, loadDashboard, loadImages]
  );

  useEffect(() => {
    if (session) refreshTab(tab);
  }, [session, tab, refreshTab]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (editModal) setEditModal(null);
        else if (activeInquiry) setActiveInquiry(null);
        else if (drawerOpen) setDrawerOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [editModal, activeInquiry, drawerOpen]);

  const switchTab = (next: TabId) => {
    setTab(next);
    setColSearch("");
    setDrawerOpen(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginBusy(true);
    setLoginNotice("");
    const { data, error } = await sb.auth.signInWithPassword({
      email: loginEmail.trim(),
      password: loginPass,
    });
    if (error) {
      toast("Sign in failed: " + error.message);
      setLoginBusy(false);
      return;
    }
    await verifyAdminSession(data.session);
    setLoginBusy(false);
  };

  const handleSignOut = async () => {
    await sb.auth.signOut();
    setSession(null);
  };

  const openEditor = (table: CollectionTable, row: AdminRow | null) => {
    const schema = SCHEMAS[table];
    const values: Record<string, string | number | boolean> = {};
    for (const f of schema.fields) {
      const existing = row ? row[f.key] : undefined;
      if (f.type === "list") {
        values[f.key] = Array.isArray(existing) ? existing.join("\n") : "";
      } else if (f.type === "check") {
        values[f.key] =
          existing !== undefined
            ? Boolean(existing)
            : Boolean(f.defaultValue);
      } else if (f.type === "number") {
        values[f.key] =
          existing !== undefined && existing !== null
            ? Number(existing)
            : Number(f.defaultValue ?? 0);
      } else {
        values[f.key] =
          existing !== undefined && existing !== null
            ? String(existing)
            : String(f.defaultValue ?? "");
      }
    }
    setEditModal({ table, id: row ? row.id : null, values });
  };

  const saveEditor = async () => {
    if (!editModal) return;
    const { table, id, values } = editModal;
    const schema = SCHEMAS[table];
    const payload: Record<string, unknown> = {};

    for (const f of schema.fields) {
      const raw = values[f.key];
      if (f.type === "check") {
        payload[f.key] = Boolean(raw);
      } else if (f.type === "number") {
        const n = parseInt(String(raw ?? "0"), 10);
        if (
          Number.isNaN(n) ||
          (f.min !== undefined && n < f.min) ||
          (f.max !== undefined && n > f.max)
        ) {
          toast(`${f.label} must be between ${f.min} and ${f.max}.`);
          return;
        }
        payload[f.key] = n;
      } else if (f.type === "list") {
        payload[f.key] = String(raw ?? "")
          .split("\n")
          .map((s) => s.trim())
          .filter(Boolean);
      } else {
        const trimmed = String(raw ?? "").trim();
        if (f.required && !trimmed) {
          toast(`${f.label} is required.`);
          return;
        }
        payload[f.key] = trimmed;
      }
    }

    if ("slug" in payload && !payload.slug && payload.title) {
      payload.slug = slugify(String(payload.title));
    }
    if (table === "blogs" && !payload.read_time && payload.content) {
      payload.read_time = estimateReadTime(String(payload.content));
    }

    const { error } = id
      ? await sb.from(table).update(payload).eq("id", id)
      : await sb.from(table).insert([payload]);

    if (error) {
      toast("Save failed: " + error.message);
      return;
    }
    setEditModal(null);
    toast("Saved.");
    refreshTab(table);
  };

  const deleteRow = async (table: CollectionTable | "inquiries", id: string) => {
    if (!confirm("Delete this item? This cannot be undone.")) return;
    const { error } = await sb.from(table).delete().eq("id", id);
    if (error) {
      toast("Delete failed: " + error.message);
      return;
    }
    toast("Deleted.");
    refreshTab(tab);
  };

  const openInquiryDetail = async (row: InquiryRow) => {
    const next = { ...row };
    if (next.status === "new") {
      await sb.from("inquiries").update({ status: "read" }).eq("id", row.id);
      next.status = "read";
      setInquiries((prev) =>
        prev.map((x) => (x.id === row.id ? { ...x, status: "read" } : x))
      );
    }
    setActiveInquiry(next);
    setInqStatusDraft(next.status);
  };

  const saveInquiryStatus = async () => {
    if (!activeInquiry) return;
    const { error } = await sb
      .from("inquiries")
      .update({ status: inqStatusDraft })
      .eq("id", activeInquiry.id);
    if (error) {
      toast("Save failed: " + error.message);
      return;
    }
    setActiveInquiry(null);
    toast("Status updated.");
    loadDashboard();
  };

  const handleUploadImage = async (file: File) => {
    toast("Uploading…");
    const name = `${Date.now()}-${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
    const { error } = await sb.storage
      .from(BUCKET)
      .upload(name, file, { upsert: false });
    if (error) {
      toast("Upload failed: " + error.message);
      return;
    }
    toast("Uploaded.");
    if (fileInputRef.current) fileInputRef.current.value = "";
    loadImages();
  };

  const handleDeleteImage = async (name: string) => {
    if (!confirm("Delete this image?")) return;
    const { error } = await sb.storage.from(BUCKET).remove([name]);
    if (error) {
      toast("Delete failed: " + error.message);
      return;
    }
    toast("Deleted.");
    loadImages();
  };

  const newCount = inquiries.filter((i) => i.status === "new").length;
  const repliedCount = inquiries.filter((i) => i.status === "replied").length;
  const replyRate = inquiries.length
    ? Math.round((repliedCount / inquiries.length) * 100)
    : 0;
  const pubBlogs = blogs.filter((b) => Boolean(b.is_published)).length;
  const draftBlogs = blogs.length - pubBlogs;
  const pubProjects = projects.filter((p) => Boolean(p.is_published)).length;
  const pubServices = services.filter((s) => Boolean(s.is_published)).length;
  const pubTestimonials = testimonials.filter((t) =>
    Boolean(t.is_published)
  ).length;

  const statusCounts = ["new", "read", "replied", "archived"].map((st) => ({
    label: st[0].toUpperCase() + st.slice(1),
    count: inquiries.filter((i) => i.status === st).length,
  }));
  const maxStatus = Math.max(1, ...statusCounts.map((s) => s.count));

  const topServices = useMemo(() => {
    const map: Record<string, number> = {};
    inquiries.forEach((i) => {
      const k = i.service || "General";
      map[k] = (map[k] || 0) + 1;
    });
    return Object.entries(map)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4);
  }, [inquiries]);
  const maxSvc = Math.max(1, ...topServices.map((s) => s[1]));

  const filteredInquiries = useMemo(() => {
    const q = inqSearch.trim().toLowerCase();
    return inquiries.filter((r) => {
      if (inqFilter !== "all" && r.status !== inqFilter) return false;
      if (!q) return true;
      return [r.name, r.email, r.phone, r.service, r.message].some((v) =>
        String(v || "").toLowerCase().includes(q)
      );
    });
  }, [inquiries, inqFilter, inqSearch]);

  const currentRows: AdminRow[] =
    tab === "blogs"
      ? blogs
      : tab === "projects"
      ? projects
      : tab === "services"
      ? services
      : tab === "testimonials"
      ? testimonials
      : tab === "faqs"
      ? faqs
      : [];

  const filteredCollectionRows = useMemo(() => {
    const q = colSearch.trim().toLowerCase();
    return currentRows.filter((r) => {
      if (tab === "blogs" && blogFilter === "published" && !r.is_published)
        return false;
      if (tab === "blogs" && blogFilter === "draft" && r.is_published)
        return false;
      if (!q) return true;
      return Object.values(r).some((v) =>
        String(v || "").toLowerCase().includes(q)
      );
    });
  }, [currentRows, colSearch, tab, blogFilter]);

  if (checkingAuth) {
    return (
      <div className="admin-shell">
        <div className="empty" style={{ paddingTop: "120px" }}>
          Checking Studio session…
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="admin-shell">
        <nav className="anav" aria-label="Admin header">
          <div className="anav-inner">
            <Link className="abrand" href="/">
              <img src="/assets/img/logo-k.png" alt="KnownLabs" />
              <span>
                Known<span className="labs">Labs</span>.
              </span>
              <span className="tag">Admin</span>
            </Link>
            <div className="anav-actions">
              <Link className="btn btn-ghost btn-sm" href="/">
                <span className="anav-back-full">← Back to site</span>
                <span className="anav-back-short">← Site</span>
              </Link>
            </div>
          </div>
        </nav>

        <div className="login-shell">
          <div className="login-card">
            <div className="login-brand">
              <img src="/assets/img/logo-k.png" alt="KnownLabs" />
            </div>
            <h1>Admin Studio</h1>
            <p>
              Sign in to manage inquiries, blogs, projects &amp; site content.
            </p>
            {loginNotice ? (
              <div className="notice">{loginNotice}</div>
            ) : null}
            <form onSubmit={handleLogin}>
              <div className="field">
                <label htmlFor="login-email">Email</label>
                <input
                  type="email"
                  id="login-email"
                  required
                  placeholder="you@knownlabs.com"
                  autoComplete="username"
                  value={loginEmail}
                  onChange={(e) => setLoginEmail(e.target.value)}
                />
              </div>
              <div className="field">
                <label htmlFor="login-pass">Password</label>
                <input
                  type="password"
                  id="login-pass"
                  required
                  placeholder="••••••••"
                  autoComplete="current-password"
                  value={loginPass}
                  onChange={(e) => setLoginPass(e.target.value)}
                />
              </div>
              <button
                className="btn btn-amber"
                type="submit"
                disabled={loginBusy}
                style={{ width: "100%", justifyContent: "center", padding: "13px 20px" }}
              >
                {loginBusy ? "Signing in…" : "Sign in to Studio"}
              </button>
            </form>
          </div>
        </div>
        {toastMsg ? (
          <div className="toast show" role="status" aria-live="polite">
            {toastMsg}
          </div>
        ) : null}
      </div>
    );
  }

  const activeTabLabel = TABS.find((t) => t.id === tab)?.label || "Dashboard";

  return (
    <div className="admin-shell">
      <nav className="anav" aria-label="Admin navigation">
        <div className="anav-inner">
          <a
            className="abrand"
            href="#dashboard"
            onClick={(e) => {
              e.preventDefault();
              switchTab("dashboard");
            }}
          >
            <img src="/assets/img/logo-k.png" alt="KnownLabs" />
            <span>
              Known<span className="labs">Labs</span>.
            </span>
            <span className="tag">Admin</span>
          </a>

          <div className="anav-links" role="tablist" aria-label="Admin sections">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                role="tab"
                aria-selected={t.id === tab}
                className={`anav-btn${t.id === tab ? " active" : ""}`}
                onClick={() => switchTab(t.id)}
              >
                <span>{t.label}</span>
                {t.id === "inquiries" && newCount > 0 ? (
                  <span className="cnt">{newCount}</span>
                ) : null}
              </button>
            ))}
          </div>

          <div className="anav-actions">
            <Link
              className="btn btn-ghost btn-sm anav-desktop-only"
              href="/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Site ↗
            </Link>
            <button
              className="btn btn-ghost btn-sm anav-desktop-only"
              type="button"
              onClick={handleSignOut}
            >
              Sign out
            </button>
            <button
              className="aburger"
              type="button"
              aria-label="Open admin menu"
              aria-expanded={drawerOpen}
              onClick={() => setDrawerOpen(true)}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <div
        className={`amenu${drawerOpen ? " open" : ""}`}
        aria-hidden={!drawerOpen}
      >
        <div className="amenu-head">
          <div className="abrand" style={{ color: "#fff" }}>
            <img src="/assets/img/logo-k-white.png" alt="KnownLabs" />
            <span>
              Known<span className="labs">Labs</span>.
            </span>
            <span className="tag">Admin</span>
          </div>
          <button
            className="amenu-close"
            type="button"
            aria-label="Close menu"
            onClick={() => setDrawerOpen(false)}
          >
            ✕
          </button>
        </div>

        <div className="amenu-tabs">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`amenu-tab${t.id === tab ? " active" : ""}`}
              onClick={() => switchTab(t.id)}
            >
              <TabIcon id={t.id} />
              <span>{t.label}</span>
              {t.id === "inquiries" && newCount > 0 ? (
                <span className="cnt">{newCount}</span>
              ) : null}
            </button>
          ))}
        </div>

        <button
          className="btn btn-amber"
          type="button"
          style={{ width: "100%", justifyContent: "center", marginBottom: "16px" }}
          onClick={() => {
            switchTab("blogs");
            openEditor("blogs", null);
          }}
        >
          + New Blog Post
        </button>

        <div className="amenu-foot">
          <div className="amenu-user">Signed in: {session.user?.email}</div>
          <div className="amenu-links">
            <Link
              className="amenu-link"
              href="/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Live Site ↗
            </Link>
            <Link
              className="amenu-link"
              href="/blogs"
              target="_blank"
              rel="noopener noreferrer"
            >
              View Blogs ↗
            </Link>
          </div>
          <button
            className="btn btn-danger"
            type="button"
            style={{ width: "100%", justifyContent: "center" }}
            onClick={handleSignOut}
          >
            Sign out
          </button>
        </div>
      </div>

      <div className="subbar">
        <div className="crumb">
          KnownLabs Studio / <strong>{activeTabLabel}</strong>
        </div>
        <div className="user-pill">
          <span className="dot" />
          <span>{session.user?.email}</span>
        </div>
      </div>

      <main className="main">
        {viewError ? <div className="notice">{viewError}</div> : null}

        {loadingView ? (
          <div className="empty">Loading workspace…</div>
        ) : tab === "dashboard" ? (
          <>
            <div className="page-head">
              <div>
                <h2>Executive Dashboard</h2>
                <p className="sub">
                  Live overview of incoming client leads, portfolio &amp; blog
                  content.
                </p>
              </div>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                <button
                  className="btn btn-ghost"
                  type="button"
                  onClick={() => {
                    switchTab("projects");
                    openEditor("projects", null);
                  }}
                >
                  + Add Project
                </button>
                <button
                  className="btn btn-amber"
                  type="button"
                  onClick={() => {
                    switchTab("blogs");
                    openEditor("blogs", null);
                  }}
                >
                  + New Blog Post
                </button>
              </div>
            </div>

            <div className="stats">
              <div className="stat">
                <div className="stat-top">
                  <span className="l">New Inquiries</span>
                  <span className="stat-ic">
                    <TabIcon id="inquiries" />
                  </span>
                </div>
                <div className="n">{newCount}</div>
                <div className="hint">
                  {newCount ? "Needs follow-up" : "All caught up"}
                </div>
              </div>
              <div className="stat">
                <div className="stat-top">
                  <span className="l">Total Inquiries</span>
                  <span className="stat-ic">
                    <TabIcon id="dashboard" />
                  </span>
                </div>
                <div className="n">{inquiries.length}</div>
                <div className="hint">{replyRate}% marked replied</div>
              </div>
              <div className="stat">
                <div className="stat-top">
                  <span className="l">Published Blogs</span>
                  <span className="stat-ic">
                    <TabIcon id="blogs" />
                  </span>
                </div>
                <div className="n">{pubBlogs}</div>
                <div className="hint">
                  {draftBlogs} draft{draftBlogs === 1 ? "" : "s"} · {blogs.length}{" "}
                  total
                </div>
              </div>
              <div className="stat">
                <div className="stat-top">
                  <span className="l">Live Portfolio</span>
                  <span className="stat-ic">
                    <TabIcon id="projects" />
                  </span>
                </div>
                <div className="n">{pubProjects}</div>
                <div className="hint">
                  {pubServices} services · {pubTestimonials} reviews
                </div>
              </div>
            </div>

            <div className="dash-grid">
              <div className="panel">
                <div className="panel-head">
                  <h3>Inquiry Pipeline</h3>
                  <button
                    className="btn btn-ghost btn-sm"
                    type="button"
                    onClick={() => switchTab("inquiries")}
                  >
                    Open Inbox →
                  </button>
                </div>
                <div className="bar-list">
                  {statusCounts.map((s) => (
                    <div key={s.label} className="bar-row">
                      <div className="bar-lbl">
                        <span>{s.label}</span>
                        <span>{s.count}</span>
                      </div>
                      <div className="bar-track">
                        <div
                          className="bar-fill"
                          style={{
                            width: `${Math.round((s.count / maxStatus) * 100)}%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {topServices.length ? (
                  <>
                    <div
                      className="panel-head"
                      style={{ marginTop: "22px", marginBottom: "12px" }}
                    >
                      <h3>Most Requested Services</h3>
                    </div>
                    <div className="bar-list">
                      {topServices.map(([svcName, cnt]) => (
                        <div key={svcName} className="bar-row">
                          <div className="bar-lbl">
                            <span>{svcName}</span>
                            <span>{cnt}</span>
                          </div>
                          <div className="bar-track">
                            <div
                              className="bar-fill"
                              style={{
                                width: `${Math.round((cnt / maxSvc) * 100)}%`,
                                background: "#141416",
                              }}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : null}
              </div>

              <div className="panel">
                <div className="panel-head">
                  <h3>Quick Actions</h3>
                </div>
                <div className="quick-grid">
                  <button
                    className="quick-btn"
                    type="button"
                    onClick={() => {
                      switchTab("blogs");
                      openEditor("blogs", null);
                    }}
                  >
                    <strong>Write Blog Post</strong>
                    <span>Publish SEO insights</span>
                  </button>
                  <button
                    className="quick-btn"
                    type="button"
                    onClick={() => {
                      switchTab("projects");
                      openEditor("projects", null);
                    }}
                  >
                    <strong>Add Case Study</strong>
                    <span>Showcase new work</span>
                  </button>
                  <button
                    className="quick-btn"
                    type="button"
                    onClick={() => switchTab("images")}
                  >
                    <strong>Upload Media</strong>
                    <span>Add screenshots</span>
                  </button>
                  <button
                    className="quick-btn"
                    type="button"
                    onClick={() => {
                      switchTab("testimonials");
                      openEditor("testimonials", null);
                    }}
                  >
                    <strong>Add Testimonial</strong>
                    <span>Unlocks homepage reviews</span>
                  </button>
                </div>

                <div
                  className="panel-head"
                  style={{ marginTop: "22px", marginBottom: "12px" }}
                >
                  <h3>Recent Blogs</h3>
                  <button
                    className="btn btn-ghost btn-sm"
                    type="button"
                    onClick={() => switchTab("blogs")}
                  >
                    Manage →
                  </button>
                </div>

                {blogs.length ? (
                  <div className="recent-blogs-list">
                    {blogs.slice(0, 4).map((b) => (
                      <div key={b.id} className="recent-blog-item">
                        <div className="recent-blog-info">
                          <div className="recent-blog-title">
                            {String(b.title || "")}
                          </div>
                          <div className="recent-blog-meta">
                            {String(b.category || "")} ·{" "}
                            {String(b.read_time || "")}
                          </div>
                        </div>
                        <span
                          className={`badge ${
                            b.is_published ? "b-pub" : "b-draft"
                          }`}
                        >
                          {b.is_published ? "Published" : "Draft"}
                        </span>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div
                    style={{
                      fontSize: ".86rem",
                      color: "var(--muted)",
                      padding: "12px",
                      border: "1px dashed var(--line2)",
                      borderRadius: "12px",
                    }}
                  >
                    No blog rows in Supabase yet.
                  </div>
                )}
              </div>
            </div>

            <div className="panel-head" style={{ marginBottom: "12px" }}>
              <h3>Latest Inquiries</h3>
              <button
                className="btn btn-ghost btn-sm"
                type="button"
                onClick={() => switchTab("inquiries")}
              >
                View all ({inquiries.length}) →
              </button>
            </div>
            <div className="tablewrap">
              <table>
                <thead>
                  <tr>
                    <th>Lead</th>
                    <th>Service</th>
                    <th>Status</th>
                    <th>Received</th>
                  </tr>
                </thead>
                <tbody>
                  {inquiries.length ? (
                    inquiries.slice(0, 5).map((i) => (
                      <tr key={i.id}>
                        <td data-label="Lead">
                          <div>
                            <strong>{i.name}</strong>
                            <br />
                            <span
                              style={{ color: "var(--muted)", fontSize: ".82rem" }}
                            >
                              {fmtContact(i)}
                            </span>
                          </div>
                        </td>
                        <td data-label="Service">
                          <span>{i.service || "—"}</span>
                        </td>
                        <td data-label="Status">
                          <span className={`badge b-${i.status}`}>{i.status}</span>
                        </td>
                        <td
                          data-label="Received"
                          style={{ whiteSpace: "nowrap", color: "var(--muted)" }}
                        >
                          <span>{fmtDate(i.created_at)}</span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={4} className="empty">
                        No inquiries yet.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : tab === "inquiries" ? (
          <>
            <div className="page-head">
              <div>
                <h2>Inquiries</h2>
                <p className="sub">
                  Messages submitted through your website contact form.
                </p>
              </div>
            </div>
            <div className="toolbar">
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                {["all", "new", "read", "replied", "archived"].map((f) => (
                  <button
                    key={f}
                    type="button"
                    className={`chipbtn${f === inqFilter ? " active" : ""}`}
                    onClick={() => setInqFilter(f)}
                  >
                    {f[0].toUpperCase() + f.slice(1)}
                  </button>
                ))}
              </div>
              <div className="spacer" />
              <div className="searchbox">
                <svg viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.35-4.35" />
                </svg>
                <input
                  type="search"
                  placeholder="Search leads…"
                  value={inqSearch}
                  onChange={(e) => setInqSearch(e.target.value)}
                  aria-label="Search inquiries"
                />
              </div>
            </div>

            <div className="tablewrap">
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Contact</th>
                    <th>Service</th>
                    <th>Status</th>
                    <th>Received</th>
                    <th />
                  </tr>
                </thead>
                <tbody>
                  {filteredInquiries.length ? (
                    filteredInquiries.map((i) => (
                      <tr key={i.id}>
                        <td data-label="Name">
                          <strong>{i.name}</strong>
                        </td>
                        <td data-label="Contact">
                          <span style={{ fontSize: ".85rem" }}>
                            {fmtContact(i)}
                          </span>
                        </td>
                        <td data-label="Service">
                          <span>{i.service || "—"}</span>
                        </td>
                        <td data-label="Status">
                          <span className={`badge b-${i.status}`}>{i.status}</span>
                        </td>
                        <td
                          data-label="Received"
                          style={{
                            whiteSpace: "nowrap",
                            fontSize: ".84rem",
                            color: "var(--muted)",
                          }}
                        >
                          <span>{fmtDate(i.created_at)}</span>
                        </td>
                        <td style={{ whiteSpace: "nowrap" }}>
                          <button
                            className="btn btn-ghost btn-sm"
                            type="button"
                            onClick={() => openInquiryDetail(i)}
                          >
                            View
                          </button>{" "}
                          <button
                            className="btn btn-danger btn-sm"
                            type="button"
                            onClick={() => deleteRow("inquiries", i.id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={6} className="empty">
                        No matching inquiries found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </>
        ) : tab === "images" ? (
          <>
            <div className="page-head">
              <div>
                <h2>Media Library</h2>
                <p className="sub">
                  Upload screenshots &amp; blog covers to Supabase Storage (
                  <code>{BUCKET}</code>).
                </p>
              </div>
            </div>
            <div
              className="drop"
              onClick={() => fileInputRef.current?.click()}
            >
              <strong>Click to upload an image</strong>
              <div style={{ fontSize: ".82rem", marginTop: "6px", color: "var(--dim)" }}>
                PNG, JPG, or WebP — copy the generated URL into Projects or Blogs
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                if (e.target.files?.[0]) handleUploadImage(e.target.files[0]);
              }}
            />
            {images.length ? (
              <div className="imggrid">
                {images.map((img) => (
                  <div key={img.name} className="imgcard">
                    <img src={img.url} loading="lazy" alt={img.name} />
                    <div className="meta">
                      <div
                        style={{
                          fontSize: ".8rem",
                          fontWeight: 600,
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          marginBottom: "8px",
                        }}
                      >
                        {img.name}
                      </div>
                      <div style={{ display: "flex", gap: "8px" }}>
                        <button
                          className="btn btn-ghost btn-sm"
                          type="button"
                          onClick={() => {
                            navigator.clipboard.writeText(img.url);
                            toast("URL copied.");
                          }}
                        >
                          Copy URL
                        </button>
                        <button
                          className="btn btn-danger btn-sm"
                          type="button"
                          onClick={() => handleDeleteImage(img.name)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="empty">
                No images yet — upload your first one above.
              </div>
            )}
          </>
        ) : (
          (() => {
            const cTable = tab as CollectionTable;
            const S = SCHEMAS[cTable];
            const isBlogs = cTable === "blogs";
            return (
              <>
                <div className="page-head">
                  <div>
                    <h2>{S.label}</h2>
                    <p className="sub">
                      Manage {S.label.toLowerCase()} published on the KnownLabs
                      website.
                    </p>
                  </div>
                  <button
                    className="btn btn-amber"
                    type="button"
                    onClick={() => openEditor(cTable, null)}
                  >
                    + Add {S.singular}
                  </button>
                </div>

                <div className="toolbar">
                  {isBlogs ? (
                    <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                      {["all", "published", "draft"].map((f) => (
                        <button
                          key={f}
                          type="button"
                          className={`chipbtn${f === blogFilter ? " active" : ""}`}
                          onClick={() => setBlogFilter(f)}
                        >
                          {f[0].toUpperCase() + f.slice(1)}
                        </button>
                      ))}
                    </div>
                  ) : null}
                  <div className="spacer" />
                  <div className="searchbox">
                    <svg viewBox="0 0 24 24">
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.35-4.35" />
                    </svg>
                    <input
                      type="search"
                      placeholder={`Filter ${S.label.toLowerCase()}…`}
                      value={colSearch}
                      onChange={(e) => setColSearch(e.target.value)}
                      aria-label={`Filter ${S.label}`}
                    />
                  </div>
                </div>

                <div className="tablewrap">
                  <table>
                    <thead>
                      <tr>
                        {S.cols.map((c) => (
                          <th key={c}>{c.replace(/_/g, " ")}</th>
                        ))}
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {filteredCollectionRows.length ? (
                        filteredCollectionRows.map((r) => (
                          <tr key={r.id}>
                            {S.cols.map((col) => {
                              const val = r[col];
                              return (
                                <td
                                  key={col}
                                  data-label={col.replace(/_/g, " ")}
                                >
                                  {col === "is_published" ? (
                                    <span
                                      className={`badge ${
                                        val ? "b-pub" : "b-draft"
                                      }`}
                                    >
                                      {val ? "Published" : "Draft"}
                                    </span>
                                  ) : col === "category" ? (
                                    <span className="badge b-cat">
                                      {String(val || "Insights")}
                                    </span>
                                  ) : col === "published_at" ? (
                                    <span
                                      style={{
                                        color: "var(--muted)",
                                        fontSize: ".84rem",
                                        whiteSpace: "nowrap",
                                      }}
                                    >
                                      {fmtShortDate(String(val || ""))}
                                    </span>
                                  ) : col === "categories" ||
                                    col === "deliverables" ? (
                                    <span>
                                      {Array.isArray(val) && val.length
                                        ? val.join(", ")
                                        : "—"}
                                    </span>
                                  ) : col === "live_url" ||
                                    col === "image_url" ? (
                                    safeHref(val) ? (
                                      <a
                                        href={safeHref(val)}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        style={{
                                          color: "var(--amber-d)",
                                          fontWeight: 600,
                                        }}
                                      >
                                        link ↗
                                      </a>
                                    ) : (
                                      <span>{String(val || "—")}</span>
                                    )
                                  ) : col === "title" ? (
                                    <div>
                                      <strong>{String(val || "")}</strong>
                                      {isBlogs && r.slug ? (
                                        <div
                                          style={{
                                            fontSize: ".76rem",
                                            color: "var(--dim)",
                                            marginTop: "2px",
                                          }}
                                        >
                                          /blog/{String(r.slug)}
                                        </div>
                                      ) : null}
                                    </div>
                                  ) : col === "question" || col === "name" ? (
                                    <strong>{String(val || "")}</strong>
                                  ) : (
                                    <span>
                                      {val == null || val === ""
                                        ? "—"
                                        : String(val)}
                                    </span>
                                  )}
                                </td>
                              );
                            })}
                            <td style={{ whiteSpace: "nowrap" }}>
                              {isBlogs && r.slug ? (
                                <>
                                  <Link
                                    className="btn btn-ghost btn-sm"
                                    href={`/blog/${encodeURIComponent(
                                      String(r.slug)
                                    )}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                  >
                                    Preview ↗
                                  </Link>{" "}
                                </>
                              ) : null}
                              <button
                                className="btn btn-ghost btn-sm"
                                type="button"
                                onClick={() => openEditor(cTable, r)}
                              >
                                Edit
                              </button>{" "}
                              <button
                                className="btn btn-danger btn-sm"
                                type="button"
                                onClick={() => deleteRow(cTable, r.id)}
                              >
                                Delete
                              </button>
                            </td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan={S.cols.length + 1} className="empty">
                            Nothing here yet — add your first{" "}
                            {S.singular.toLowerCase()}.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </>
            );
          })()
        )}
      </main>

      {/* INQUIRY DETAIL MODAL */}
      {activeInquiry ? (
        <div
          className="overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setActiveInquiry(null);
          }}
        >
          <div className="modal">
            <h3>Inquiry from {activeInquiry.name}</h3>
            <div className="field">
              <label>Contact</label>
              <div>{fmtContact(activeInquiry)}</div>
            </div>
            <div className="field">
              <label>Service</label>
              <div>{activeInquiry.service || "—"}</div>
            </div>
            <div className="field">
              <label>Message</label>
              <div
                style={{
                  background: "#fafaf8",
                  border: "1px solid var(--line)",
                  borderRadius: "12px",
                  padding: "14px",
                  whiteSpace: "pre-wrap",
                }}
              >
                {activeInquiry.message}
              </div>
            </div>
            <div className="field">
              <label>Received</label>
              <div>{fmtDate(activeInquiry.created_at)}</div>
            </div>
            <div className="field">
              <label htmlFor="m-status">Status</label>
              <select
                id="m-status"
                value={inqStatusDraft}
                onChange={(e) => setInqStatusDraft(e.target.value)}
              >
                {["new", "read", "replied", "archived"].map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            <div className="actions">
              {activeInquiry.email ? (
                <a
                  className="btn btn-ghost"
                  href={`mailto:${activeInquiry.email}?subject=${encodeURIComponent(
                    "Re: Your inquiry with KnownLabs"
                  )}`}
                >
                  Email reply
                </a>
              ) : null}
              {activeInquiry.phone ? (
                <a className="btn btn-ghost" href={`tel:${activeInquiry.phone}`}>
                  Call
                </a>
              ) : null}
              {waReplyHref(activeInquiry.phone) ? (
                <a
                  className="btn btn-dark2"
                  target="_blank"
                  rel="noopener noreferrer"
                  href={waReplyHref(activeInquiry.phone)}
                >
                  Reply on WhatsApp
                </a>
              ) : null}
              <button
                className="btn btn-ghost"
                type="button"
                onClick={() => setActiveInquiry(null)}
              >
                Close
              </button>
              <button
                className="btn btn-primary"
                type="button"
                onClick={saveInquiryStatus}
              >
                Save status
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* COLLECTION EDITOR MODAL */}
      {editModal ? (
        <div
          className="overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setEditModal(null);
          }}
        >
          <div className="modal">
            <h3>
              {editModal.id ? "Edit" : "Add"}{" "}
              {SCHEMAS[editModal.table].singular}
            </h3>
            {SCHEMAS[editModal.table].fields.map((f) => {
              const val = editModal.values[f.key];
              const setVal = (v: string | number | boolean) =>
                setEditModal((prev) =>
                  prev
                    ? { ...prev, values: { ...prev.values, [f.key]: v } }
                    : prev
                );

              if (f.type === "select") {
                return (
                  <div key={f.key} className="field">
                    <label htmlFor={`f-${f.key}`}>{f.label}</label>
                    <select
                      id={`f-${f.key}`}
                      value={String(val ?? "")}
                      onChange={(e) => setVal(e.target.value)}
                    >
                      {(f.options || []).map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                );
              }
              if (f.type === "textarea") {
                const words = String(val || "")
                  .trim()
                  .split(/\s+/)
                  .filter(Boolean).length;
                return (
                  <div key={f.key} className="field">
                    <label htmlFor={`f-${f.key}`}>{f.label}</label>
                    <textarea
                      id={`f-${f.key}`}
                      style={
                        f.rows ? { minHeight: `${f.rows * 24}px` } : undefined
                      }
                      value={String(val ?? "")}
                      onChange={(e) => setVal(e.target.value)}
                    />
                    {f.key === "content" ? (
                      <div className="hint">
                        {words} words · ~{estimateReadTime(String(val || ""))}
                      </div>
                    ) : null}
                  </div>
                );
              }
              if (f.type === "list") {
                return (
                  <div key={f.key} className="field">
                    <label htmlFor={`f-${f.key}`}>{f.label}</label>
                    <textarea
                      id={`f-${f.key}`}
                      style={{ minHeight: "80px" }}
                      value={String(val ?? "")}
                      onChange={(e) => setVal(e.target.value)}
                    />
                  </div>
                );
              }
              if (f.type === "check") {
                return (
                  <div key={f.key} className="field">
                    <label className="check">
                      <input
                        type="checkbox"
                        checked={Boolean(val)}
                        onChange={(e) => setVal(e.target.checked)}
                      />{" "}
                      {f.label}
                    </label>
                  </div>
                );
              }
              if (f.type === "number") {
                return (
                  <div key={f.key} className="field">
                    <label htmlFor={`f-${f.key}`}>{f.label}</label>
                    <input
                      id={`f-${f.key}`}
                      type="number"
                      min={f.min}
                      max={f.max}
                      value={Number(val ?? 0)}
                      onChange={(e) => setVal(e.target.value)}
                    />
                  </div>
                );
              }
              return (
                <div key={f.key} className="field">
                  <label htmlFor={`f-${f.key}`}>{f.label}</label>
                  <input
                    id={`f-${f.key}`}
                    type={f.type}
                    value={String(val ?? "")}
                    onChange={(e) => setVal(e.target.value)}
                  />
                </div>
              );
            })}

            <div className="actions">
              <button
                className="btn btn-ghost"
                type="button"
                onClick={() => setEditModal(null)}
              >
                Cancel
              </button>
              <button
                className="btn btn-amber"
                type="button"
                onClick={saveEditor}
              >
                {editModal.id ? "Save changes" : "Publish / Save"}
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {toastMsg ? (
        <div className="toast show" role="status" aria-live="polite">
          {toastMsg}
        </div>
      ) : null}
    </div>
  );
}
