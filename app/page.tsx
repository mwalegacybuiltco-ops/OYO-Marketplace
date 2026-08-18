"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";

type AppItem = {
  id: string;
  name: string;
  category: string;
  description: string;
  signInInstructions?: string;
  installInstructions?: string;
  accessType?: string;
  price?: string;
  url: string;
  mark: string;
  color: string;
  published: boolean;
};

const starterApps: AppItem[] = [];

const emptyForm = { name: "", category: "", description: "", signInInstructions: "", installInstructions: "", accessType: "free", price: "", url: "" };

export default function Home() {
  const [apps, setApps] = useState<AppItem[]>(starterApps);
  const [activeTab, setActiveTab] = useState<"store" | "admin">("store");
  const [query, setQuery] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const stored = window.localStorage.getItem("oyo-app-catalog");
    if (stored) {
      try {
        const storedApps = JSON.parse(stored) as AppItem[];
        const realApps = storedApps.filter((app) => app.url && app.url !== "https://example.com" && app.description?.trim());
        setApps(realApps.map((app) => ({ ...app, signInInstructions: app.signInInstructions || "", installInstructions: app.installInstructions || "", accessType: app.accessType || "free", price: app.price || "" })));
      } catch { /* keep starter catalog */ }
    }
    setHydrated(true);
    if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js");
  }, []);

  useEffect(() => {
    if (hydrated) window.localStorage.setItem("oyo-app-catalog", JSON.stringify(apps));
  }, [apps, hydrated]);

  const visibleApps = useMemo(() => apps.filter((app) => {
    const haystack = `${app.name} ${app.category} ${app.description}`.toLowerCase();
    return app.published && Boolean(app.url && app.description?.trim()) && haystack.includes(query.toLowerCase());
  }), [apps, query]);

  function submitApp(event: FormEvent) {
    event.preventDefault();
    if (!form.name || !form.url || !form.description.trim() || (form.accessType === "paid" && !form.price.trim())) return;
    if (editingId) {
      setApps((items) => items.map((item) => item.id === editingId ? { ...item, ...form, mark: initials(form.name) } : item));
    } else {
      const colors = ["purple", "gold", "pink", "blue"];
      setApps((items) => [...items, { ...form, id: crypto.randomUUID(), mark: initials(form.name), color: colors[items.length % colors.length], published: true }]);
    }
    setForm(emptyForm);
    setEditingId(null);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1800);
  }

  function editApp(app: AppItem) {
    setForm({ name: app.name, category: app.category, description: app.description, signInInstructions: app.signInInstructions || "", installInstructions: app.installInstructions || "", accessType: app.accessType || "free", price: app.price || "", url: app.url });
    setEditingId(app.id);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <main className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <header className="nav">
        <button className="brand" onClick={() => setActiveTab("store")} aria-label="OYO App Store home">
          <span className="brand-mark">O</span>
          <span><strong>OYO</strong><small>APP STORE</small></span>
        </button>
        <nav aria-label="Main navigation">
          <button className={activeTab === "store" ? "active" : ""} onClick={() => setActiveTab("store")}>Discover</button>
          <button className={activeTab === "admin" ? "active" : ""} onClick={() => setActiveTab("admin")}>Admin</button>
        </nav>
        <div className="nav-actions">
          <label className="search"><span>⌕</span><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search OYO apps" aria-label="Search apps" /></label>
          <button className="avatar" onClick={() => setActiveTab("admin")} aria-label="Open admin">OY</button>
        </div>
      </header>

      {activeTab === "store" ? (
        <>
          <section className="hero">
            <div className="hero-copy">
              <p className="eyebrow"><span /> THE OYO UNIVERSE</p>
              <h1>Your world of OYO, <em>one tap away.</em></h1>
              <p className="hero-text">One beautiful marketplace for every OYO PWA. Discover useful apps, get free releases, and purchase premium experiences.</p>
              <div className="hero-actions">
                <a className="button gold" href="#apps">Explore apps <span>↗</span></a>
                <button className="text-button" onClick={() => setActiveTab("admin")}>Add your app <span>→</span></button>
              </div>
              <div className="trust"><span className="stack"><i>O</i><i>Y</i><i>O</i></span><span><strong>{apps.length} apps</strong><small>Built for your OYO life</small></span></div>
            </div>
            <div className="orbit" aria-hidden="true">
              <div className="orbit-ring ring-one" /><div className="orbit-ring ring-two" />
              <div className="planet"><span>OYO</span><small>APPS</small></div>
              {visibleApps.slice(0, 3).map((app, index) => <div key={app.id} className={`float-card card-${["a", "b", "c"][index]}`}><b>{app.mark}</b><span>{app.name}<small>{app.category || "OYO PWA"}</small></span></div>)}
            </div>
          </section>

          <section className="app-section" id="apps">
            <div className="section-heading"><div><p className="eyebrow"><span /> FREE & PREMIUM</p><h2>Explore PWAs</h2></div><p>{visibleApps.length} available</p></div>
            <div className="app-grid">
              {visibleApps.map((app) => <AppCard key={app.id} app={app} />)}
            </div>
            {visibleApps.length === 0 && <div className="empty"><span>＋</span><h3>{query ? "No apps found" : "No PWAs added yet"}</h3><p>{query ? "Try a different search." : "Your published PWAs will appear here after you add a link and description in Admin."}</p></div>}
          </section>
        </>
      ) : (
        <section className="admin-page">
          <div className="admin-intro"><p className="eyebrow"><span /> CATALOG CONTROL</p><h1>Manage your OYO apps.</h1><p>Add links, keep details current, and decide what appears in your store.</p></div>
          <div className="admin-layout">
            <form className="admin-form" onSubmit={submitApp}>
              <div className="form-heading"><div><span className="form-icon">+</span><div><h2>{editingId ? "Edit app" : "Add a new app"}</h2><p>Paste the live link and give your app a clear introduction.</p></div></div>{saved && <span className="saved">Saved ✓</span>}</div>
              <label>App name<input required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. OYO Planner" /></label>
              <div className="field-row"><label>Category<input value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} placeholder="Productivity" /></label><label>App link<input required type="url" value={form.url} onChange={(e) => setForm({ ...form, url: e.target.value })} placeholder="https://..." /></label></div>
              <div className="field-row"><label>Access<select value={form.accessType} onChange={(e) => setForm({ ...form, accessType: e.target.value, price: e.target.value === "free" ? "" : form.price })}><option value="free">Free</option><option value="paid">Paid</option></select></label>{form.accessType === "paid" && <label>Price<input required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} placeholder="$29 or $9/month" /></label>}</div>
              <label>Description<textarea required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="What does this app help people do?" rows={4} /></label>
              <div className="instructions-fields">
                <label><span className="label-title"><i>1</i> Sign-in instructions</span><textarea value={form.signInInstructions} onChange={(e) => setForm({ ...form, signInInstructions: e.target.value })} placeholder="Explain which account to use and the sign-in steps..." rows={4} /></label>
                <label><span className="label-title"><i>2</i> PWA download instructions</span><textarea value={form.installInstructions} onChange={(e) => setForm({ ...form, installInstructions: e.target.value })} placeholder="Explain how to install on iPhone, Android, or desktop..." rows={4} /></label>
              </div>
              <div className="form-actions"><button className="button gold" type="submit">{editingId ? "Save changes" : "Add to store"} <span>↗</span></button>{editingId && <button type="button" className="cancel" onClick={() => { setEditingId(null); setForm(emptyForm); }}>Cancel</button>}</div>
            </form>
            <div className="catalog-panel">
              <div className="catalog-title"><div><h2>Your catalog</h2><p>{apps.length} apps · {apps.filter((app) => app.published).length} published</p></div><span className="live-dot">● LIVE</span></div>
              <div className="catalog-list">
                {apps.length === 0 && <div className="catalog-empty"><span>＋</span><strong>No PWAs in your catalog</strong><p>Add a PWA link and description using the form. Its card will appear here once saved.</p></div>}
                {apps.map((app) => <div className="catalog-item" key={app.id}>
                  <div className={`mini-icon ${app.color}`}>{app.mark}</div>
                  <div className="catalog-copy"><strong>{app.name}</strong><span>{app.category || "Uncategorized"} · {app.accessType === "paid" ? app.price : "Free"}</span></div>
                  <button className={`status ${app.published ? "published" : ""}`} onClick={() => setApps((items) => items.map((item) => item.id === app.id ? { ...item, published: !item.published } : item))}>{app.published ? "Published" : "Hidden"}</button>
                  <button className="icon-action" onClick={() => editApp(app)} aria-label={`Edit ${app.name}`}>✎</button>
                  <button className="icon-action danger" onClick={() => setApps((items) => items.filter((item) => item.id !== app.id))} aria-label={`Delete ${app.name}`}>×</button>
                </div>)}
              </div>
            </div>
          </div>
          <div className="local-note"><span>⌁</span><div><strong>Saved on this device</strong><p>Your catalog is stored privately in this browser for this first version.</p></div></div>
        </section>
      )}

      <footer><div className="brand"><span className="brand-mark">O</span><span><strong>OYO</strong><small>APP STORE</small></span></div><p>One universe. Every OYO app.</p><span>© 2026 OYO</span></footer>
    </main>
  );
}

function AppCard({ app }: { app: AppItem }) {
  const [showInstructions, setShowInstructions] = useState(false);
  return <article className="app-card">
    <div className={`app-icon ${app.color}`}><span>{app.mark}</span><i /></div>
    <span className="category">{app.category || "OYO APP"}</span>
    <div className="app-title-row"><h3>{app.name}</h3><span className={`price-badge ${app.accessType === "paid" ? "paid" : ""}`}>{app.accessType === "paid" ? app.price : "FREE"}</span></div>
    <p>{app.description || "A new experience from the OYO universe."}</p>
    <button className="instructions-toggle" onClick={() => setShowInstructions(!showInstructions)} aria-expanded={showInstructions}><span>ⓘ</span> Sign in & install instructions <b>{showInstructions ? "−" : "+"}</b></button>
    {showInstructions && <div className="instructions-panel">
      <div><span className="step-number">1</span><section><strong>How to sign in</strong><p>{app.signInInstructions || "Open the app link and follow the sign-in prompts shown on screen."}</p></section></div>
      <div><span className="step-number">2</span><section><strong>How to install the PWA</strong><p>{app.installInstructions || "On iPhone, use Safari → Share → Add to Home Screen. On Android, use Chrome → Menu → Install app."}</p></section></div>
    </div>}
    <div className="card-footer"><span className="rating"><b>★</b> 4.9</span><a className={app.accessType === "paid" ? "purchase" : ""} href={app.url} target="_blank" rel="noreferrer" aria-label={`${app.accessType === "paid" ? "Purchase" : "Get"} ${app.name}`}>{app.accessType === "paid" ? "PURCHASE" : "GET FREE"} <span>↗</span></a></div>
  </article>;
}

function initials(name: string) {
  return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}
