import { a as require_react, o as __toESM, t as require_jsx_runtime } from "../index.js";
//#region app/page.tsx
var import_react = /* @__PURE__ */ __toESM(require_react(), 1);
var import_jsx_runtime = require_jsx_runtime();
var starterApps = [];
var emptyForm = {
	name: "",
	category: "",
	description: "",
	signInInstructions: "",
	installInstructions: "",
	accessType: "free",
	price: "",
	url: ""
};
function Home() {
	const [apps, setApps] = (0, import_react.useState)(starterApps);
	const [activeTab, setActiveTab] = (0, import_react.useState)("store");
	const [query, setQuery] = (0, import_react.useState)("");
	const [form, setForm] = (0, import_react.useState)(emptyForm);
	const [editingId, setEditingId] = (0, import_react.useState)(null);
	const [saved, setSaved] = (0, import_react.useState)(false);
	const [hydrated, setHydrated] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const stored = window.localStorage.getItem("oyo-app-catalog");
		if (stored) try {
			setApps(JSON.parse(stored).filter((app) => app.url && app.url !== "https://example.com" && app.description?.trim()).map((app) => ({
				...app,
				signInInstructions: app.signInInstructions || "",
				installInstructions: app.installInstructions || "",
				accessType: app.accessType || "free",
				price: app.price || ""
			})));
		} catch {}
		setHydrated(true);
		if ("serviceWorker" in navigator) navigator.serviceWorker.register("/sw.js");
	}, []);
	(0, import_react.useEffect)(() => {
		if (hydrated) window.localStorage.setItem("oyo-app-catalog", JSON.stringify(apps));
	}, [apps, hydrated]);
	const visibleApps = (0, import_react.useMemo)(() => apps.filter((app) => {
		const haystack = `${app.name} ${app.category} ${app.description}`.toLowerCase();
		return app.published && Boolean(app.url && app.description?.trim()) && haystack.includes(query.toLowerCase());
	}), [apps, query]);
	function submitApp(event) {
		event.preventDefault();
		if (!form.name || !form.url || !form.description.trim() || form.accessType === "paid" && !form.price.trim()) return;
		if (editingId) setApps((items) => items.map((item) => item.id === editingId ? {
			...item,
			...form,
			mark: initials(form.name)
		} : item));
		else {
			const colors = [
				"purple",
				"gold",
				"pink",
				"blue"
			];
			setApps((items) => [...items, {
				...form,
				id: crypto.randomUUID(),
				mark: initials(form.name),
				color: colors[items.length % colors.length],
				published: true
			}]);
		}
		setForm(emptyForm);
		setEditingId(null);
		setSaved(true);
		window.setTimeout(() => setSaved(false), 1800);
	}
	function editApp(app) {
		setForm({
			name: app.name,
			category: app.category,
			description: app.description,
			signInInstructions: app.signInInstructions || "",
			installInstructions: app.installInstructions || "",
			accessType: app.accessType || "free",
			price: app.price || "",
			url: app.url
		});
		setEditingId(app.id);
		window.scrollTo({
			top: 0,
			behavior: "smooth"
		});
	}
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", {
		className: "site-shell",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ambient ambient-one" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "ambient ambient-two" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("header", {
				className: "nav",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
						className: "brand",
						onClick: () => setActiveTab("store"),
						"aria-label": "OYO App Store home",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "brand-mark",
							children: "O"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "OYO" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "APP STORE" })] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
						"aria-label": "Main navigation",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: activeTab === "store" ? "active" : "",
							onClick: () => setActiveTab("store"),
							children: "Discover"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: activeTab === "admin" ? "active" : "",
							onClick: () => setActiveTab("admin"),
							children: "Admin"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "nav-actions",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", {
							className: "search",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "⌕" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
								value: query,
								onChange: (event) => setQuery(event.target.value),
								placeholder: "Search OYO apps",
								"aria-label": "Search apps"
							})]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
							className: "avatar",
							onClick: () => setActiveTab("admin"),
							"aria-label": "Open admin",
							children: "OY"
						})]
					})
				]
			}),
			activeTab === "store" ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "hero",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "hero-copy",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "eyebrow",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), " THE OYO UNIVERSE"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", { children: ["Your world of OYO, ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("em", { children: "one tap away." })] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "hero-text",
							children: "One beautiful marketplace for every OYO PWA. Discover useful apps, get free releases, and purchase premium experiences."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "hero-actions",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								className: "button gold",
								href: "#apps",
								children: ["Explore apps ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↗" })]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								className: "text-button",
								onClick: () => setActiveTab("admin"),
								children: ["Add your app ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "→" })]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "trust",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
								className: "stack",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "O" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "Y" }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "O" })
								]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("strong", { children: [apps.length, " apps"] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "Built for your OYO life" })] })]
						})
					]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "orbit",
					"aria-hidden": "true",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "orbit-ring ring-one" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "orbit-ring ring-two" }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "planet",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "OYO" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "APPS" })]
						}),
						visibleApps.slice(0, 3).map((app, index) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `float-card card-${[
								"a",
								"b",
								"c"
							][index]}`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: app.mark }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [app.name, /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: app.category || "OYO PWA" })] })]
						}, app.id))
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "app-section",
				id: "apps",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "section-heading",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
							className: "eyebrow",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), " FREE & PREMIUM"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Explore PWAs" })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [visibleApps.length, " available"] })]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "app-grid",
						children: visibleApps.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AppCard, { app }, app.id))
					}),
					visibleApps.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "empty",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "＋" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: query ? "No apps found" : "No PWAs added yet" }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: query ? "Try a different search." : "Your published PWAs will appear here after you add a link and description in Admin." })
						]
					})
				]
			})] }) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
				className: "admin-page",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "admin-intro",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
								className: "eyebrow",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {}), " CATALOG CONTROL"]
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", { children: "Manage your OYO apps." }),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Add links, keep details current, and decide what appears in your store." })
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "admin-layout",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
							className: "admin-form",
							onSubmit: submitApp,
							children: [
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-heading",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "form-icon",
										children: "+"
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: editingId ? "Edit app" : "Add a new app" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Paste the live link and give your app a clear introduction." })] })] }), saved && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "saved",
										children: "Saved ✓"
									})]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["App name", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
									required: true,
									value: form.name,
									onChange: (e) => setForm({
										...form,
										name: e.target.value
									}),
									placeholder: "e.g. OYO Planner"
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "field-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Category", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										value: form.category,
										onChange: (e) => setForm({
											...form,
											category: e.target.value
										}),
										placeholder: "Productivity"
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["App link", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										required: true,
										type: "url",
										value: form.url,
										onChange: (e) => setForm({
											...form,
											url: e.target.value
										}),
										placeholder: "https://..."
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "field-row",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Access", /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
										value: form.accessType,
										onChange: (e) => setForm({
											...form,
											accessType: e.target.value,
											price: e.target.value === "free" ? "" : form.price
										}),
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "free",
											children: "Free"
										}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
											value: "paid",
											children: "Paid"
										})]
									})] }), form.accessType === "paid" && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Price", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
										required: true,
										value: form.price,
										onChange: (e) => setForm({
											...form,
											price: e.target.value
										}),
										placeholder: "$29 or $9/month"
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: ["Description", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
									required: true,
									value: form.description,
									onChange: (e) => setForm({
										...form,
										description: e.target.value
									}),
									placeholder: "What does this app help people do?",
									rows: 4
								})] }),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "instructions-fields",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "label-title",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "1" }), " Sign-in instructions"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: form.signInInstructions,
										onChange: (e) => setForm({
											...form,
											signInInstructions: e.target.value
										}),
										placeholder: "Explain which account to use and the sign-in steps...",
										rows: 4
									})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
										className: "label-title",
										children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", { children: "2" }), " PWA download instructions"]
									}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
										value: form.installInstructions,
										onChange: (e) => setForm({
											...form,
											installInstructions: e.target.value
										}),
										placeholder: "Explain how to install on iPhone, Android, or desktop...",
										rows: 4
									})] })]
								}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "form-actions",
									children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
										className: "button gold",
										type: "submit",
										children: [
											editingId ? "Save changes" : "Add to store",
											" ",
											/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↗" })
										]
									}), editingId && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
										type: "button",
										className: "cancel",
										onClick: () => {
											setEditingId(null);
											setForm(emptyForm);
										},
										children: "Cancel"
									})]
								})
							]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "catalog-panel",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "catalog-title",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", { children: "Your catalog" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", { children: [
									apps.length,
									" apps · ",
									apps.filter((app) => app.published).length,
									" published"
								] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "live-dot",
									children: "● LIVE"
								})]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "catalog-list",
								children: [apps.length === 0 && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "catalog-empty",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "＋" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "No PWAs in your catalog" }),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Add a PWA link and description using the form. Its card will appear here once saved." })
									]
								}), apps.map((app) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "catalog-item",
									children: [
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
											className: `mini-icon ${app.color}`,
											children: app.mark
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
											className: "catalog-copy",
											children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: app.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [
												app.category || "Uncategorized",
												" · ",
												app.accessType === "paid" ? app.price : "Free"
											] })]
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											className: `status ${app.published ? "published" : ""}`,
											onClick: () => setApps((items) => items.map((item) => item.id === app.id ? {
												...item,
												published: !item.published
											} : item)),
											children: app.published ? "Published" : "Hidden"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											className: "icon-action",
											onClick: () => editApp(app),
											"aria-label": `Edit ${app.name}`,
											children: "✎"
										}),
										/* @__PURE__ */ (0, import_jsx_runtime.jsx)("button", {
											className: "icon-action danger",
											onClick: () => setApps((items) => items.filter((item) => item.id !== app.id)),
											"aria-label": `Delete ${app.name}`,
											children: "×"
										})
									]
								}, app.id))]
							})]
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "local-note",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "⌁" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "Saved on this device" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "Your catalog is stored privately in this browser for this first version." })] })]
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("footer", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "brand",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "brand-mark",
						children: "O"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "OYO" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("small", { children: "APP STORE" })] })]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: "One universe. Every OYO app." }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "© 2026 OYO" })
			] })
		]
	});
}
function AppCard({ app }) {
	const [showInstructions, setShowInstructions] = (0, import_react.useState)(false);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("article", {
		className: "app-card",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: `app-icon ${app.color}`,
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: app.mark }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("i", {})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "category",
				children: app.category || "OYO APP"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "app-title-row",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", { children: app.name }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: `price-badge ${app.accessType === "paid" ? "paid" : ""}`,
					children: app.accessType === "paid" ? app.price : "FREE"
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: app.description || "A new experience from the OYO universe." }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
				className: "instructions-toggle",
				onClick: () => setShowInstructions(!showInstructions),
				"aria-expanded": showInstructions,
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "ⓘ" }),
					" Sign in & install instructions ",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: showInstructions ? "−" : "+" })
				]
			}),
			showInstructions && /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "instructions-panel",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "step-number",
					children: "1"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "How to sign in" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: app.signInInstructions || "Open the app link and follow the sign-in prompts shown on screen." })] })] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "step-number",
					children: "2"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("strong", { children: "How to install the PWA" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { children: app.installInstructions || "On iPhone, use Safari → Share → Add to Home Screen. On Android, use Chrome → Menu → Install app." })] })] })]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "card-footer",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
					className: "rating",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("b", { children: "★" }), " 4.9"]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
					className: app.accessType === "paid" ? "purchase" : "",
					href: app.url,
					target: "_blank",
					rel: "noreferrer",
					"aria-label": `${app.accessType === "paid" ? "Purchase" : "Get"} ${app.name}`,
					children: [
						app.accessType === "paid" ? "PURCHASE" : "GET FREE",
						" ",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { children: "↗" })
					]
				})]
			})
		]
	});
}
function initials(name) {
	return name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase();
}
//#endregion
export { Home as default };
