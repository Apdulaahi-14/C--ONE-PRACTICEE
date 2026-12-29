# Pharmacy Management System — UI Design

An interactive, high-fidelity design (clickable prototype) for the **Pharmacy Management
System** course project. It is a complete visual specification of the application: every
screen, component, colour, spacing rule and interaction the finished C# WinForms app
should reproduce.

**Theme:** teal & blue medical · **Screens:** 10 · **Format:** PNG screenshots (3200 × 2000),
a printable PDF, plus an interactive HTML version

> **Looking for the pictures?** All screens are rendered as images in [`Screens/`](Screens)
> and collected in **`Pharmacy-Management-System-Design.pdf`** — no code needed to view them.

---

## ▶ The screens (photos)

| File | Screen |
| :--- | :--- |
| `Screens/01-login.png` | Login — split brand panel + sign-in card |
| `Screens/02-dashboard.png` | Dashboard — KPIs, revenue chart, stock health, recent sales |
| `Screens/03-medicines.png` | Medicines inventory — filters + full stock table |
| `Screens/04-add-medicine.png` | Add-medicine dialog over inventory |
| `Screens/05-point-of-sale.png` | Point of sale — product grid + live cart |
| `Screens/06-receipt.png` | Completed-sale receipt dialog |
| `Screens/07-suppliers.png` | Supplier directory |
| `Screens/08-customers.png` | Customer list |
| `Screens/09-reports.png` | Reports — monthly revenue, category split, top sellers, expiry |
| `Screens/10-settings.png` | Settings — pharmacy profile, preferences, users & access |

One file with all ten pages: **`Pharmacy-Management-System-Design.pdf`**.

## ▶ How to open the interactive version

**Option A — live preview (easiest)**
A static server is already running from this folder:

```
http://localhost:8000
```

**Option B — open the file directly**
Double-click `Design/index.html` — it works offline in any modern browser.

**Demo login:** `admin` / `pharmacy123` (just press **Sign in**)

---

## Screens

| # | Screen | File section | What it specifies |
| :- | :--- | :--- | :--- |
| 1 | **Login** | `#loginScreen` | Split layout, brand panel, credentials card, remember-me |
| 2 | **Dashboard** | `#screen-dashboard` | 4 KPI cards, 7-day revenue chart, stock-health donut, recent sales, reorder list |
| 3 | **Medicines (Inventory)** | `#screen-inventory` | Stat strip, search + category/status filters, full medicine table with live stock bars, add-medicine dialog |
| 4 | **Point of Sale** | `#screen-pos` | Product grid + search, category chips, cart with quantity steppers, discount, payment methods, receipt |
| 5 | **Suppliers** | `#screen-suppliers` | Summary cards, supplier directory (contact, SKUs, balance, status) |
| 6 | **Customers** | `#screen-customers` | Patient list with visits, spend, last visit, condition tags |
| 7 | **Reports** | `#screen-reports` | Period selector, revenue/profit KPIs, 12-month bar chart, category donut, top sellers, expiry watchlist |
| 8 | **Settings** | `#screen-settings` | Pharmacy profile form, preference toggles |

### Interactions that work in the prototype
- Sign in / sign out (returns to the login screen)
- Sidebar navigation between all screens, page title updates
- Inventory: live search, category filter, status filter, row count
- **Add medicine** → dialog → row appears in inventory *and* in the POS product grid
- POS: add product, increase/decrease quantity, remove line, clear cart, change payment
  method, totals recalculate instantly, **Complete sale** → printed receipt
- Toasts confirm every action · `Esc` closes dialogs · `⌘K` / `Ctrl+K` focuses search
- Global top-bar search + `Enter` jumps to inventory with the query applied

---

## Design system

### Colour
| Token | Hex | Used for |
| :--- | :--- | :--- |
| `--teal-900 / 800` | `#05303a` / `#073d4a` | Sidebar gradient, login art panel |
| `--teal-600` | `#0e7490` | Primary buttons, links, headings accents |
| `--teal-500` | `#14919b` | Charts, active states, donut |
| `--teal-300` | `#6fd3c8` | Highlights on dark surfaces |
| `--teal-050` | `#ecf8f7` | Soft fills, icon tiles |
| `--blue-600` | `#2563eb` | Secondary data series, info chips |
| `--green-500` | `#10b981` | In stock / success |
| `--amber-500` | `#f59e0b` | Low stock, expiring |
| `--rose-500` | `#ef4444` | Out of stock, critical |
| `--violet-500` | `#8b5cf6` | Near-expiry series |
| `--ink-900` | `#0c1a24` | Primary text |
| `--ink-500` | `#5b7185` | Secondary text |
| `--line` | `#e3ebf2` | Borders |
| `--bg` | `#f4f7fb` | App background |

Semantic rule: **teal = brand/primary action · blue = information · green = healthy ·
amber = warning · rose = danger · violet = time-based risk.**

### Type
Font stack: Inter → Segoe UI → system sans (matches WinForms "Segoe UI" default).
Page title 21px/650 · Card title 15px/650 · KPI value 26px/650 tabular · Body 14px ·
Table cell 13px · Micro labels 10.5px tracked uppercase.

### Spacing & shape
4px base scale. Card radius 16px, buttons 10px, inputs 10px, pills 999px.
Card padding 18–20px, grid gap 16px. Shadows are soft and low-contrast
(`0 1px 3px rgba(12,26,36,.05)`); only primary buttons and modals get a coloured glow.

### Components
Buttons (primary / outline / ghost / soft / sm / lg) · icon button with notification dot ·
search field with shortcut hint · selects · toggle switch · checkbox · segmented control ·
chips & filters · status badges · trend pills (`↑ 12.4%`) · KPI card · stat strip ·
table (compact + standard, hover row, right-aligned numbers) · pagination · stock bar ·
donut + legend · bar chart · empty state · modal dialog · receipt · toast.

### Layout
Fixed 258px sidebar (collapses to 76px icon rail under 1080px) + sticky 86px top bar
+ 30px content padding. Card grids: 4-up KPI, `1.62fr / 1fr` split, 3-up, and
`1fr / 372px` for the POS register.

---

## Reproducing it in C# WinForms (next step)

| Design element | WinForms implementation |
| :--- | :--- |
| Sidebar nav | `Panel` + `Button`s, `FlatStyle.Flat`, `BackColor #05303a`, active `BackColor #0e7490` |
| Top bar | `Panel` docked `Top`, `Label` title, `TextBox` search, action `Button`s |
| Screens | One `Panel` per screen, swapped in a content `Panel` (`Visible = true/false`) |
| KPI cards | `Panel` with `BorderRadius` via `Region`/custom paint, `Label` value + caption |
| Tables | `DataGridView` with `AutoSizeColumnsMode.Fill`, alternating row colour `#fafdff` |
| Charts | `System.Windows.Forms.DataVisualization.Charting.Chart` (Column / Doughnut) |
| Add-medicine dialog | `Form` (modal, `ShowDialog()`) with `TextBox`, `ComboBox`, `DateTimePicker`, `NumericUpDown` |
| POS cart | `List<SaleItem>` bound to a `DataGridView`; totals in `Label`s |
| Receipt | `PrintDocument` + `PrintPreviewDialog` |
| Validation | `ErrorProvider` + `int.TryParse` / `decimal.TryParse` checks |
| Colours | Central `Theme.cs` class holding the hex constants above |

Suggested database tables (ADO.NET / SQL Server): `Users`, `Categories`, `Suppliers`,
`Medicines`, `Batches`, `Customers`, `Sales`, `SaleItems`, `Purchases`, `PurchaseItems`.

Suggested stored fields per medicine: `MedicineId, Name, Generic, CategoryId, BatchNo,
ExpiryDate, Quantity, ReorderLevel, BuyPrice, SellPrice, SupplierId`.

---

## Files

```
Pharmacy Management System/
├── README.md                              ← design spec (this document)
├── Pharmacy-Management-System-Design.pdf  ← all 10 screens, printable
├── Screens/                               ← PNG screenshots, 3200 × 2000
│   ├── 01-login.png … 10-settings.png
└── Design/                                ← interactive prototype
    ├── index.html   ← all screens + icon sprite
    ├── styles.css   ← design tokens & components
    └── app.js       ← demo data, routing, charts, POS, dialogs
```

> The data in the prototype (medicines, suppliers, customers, figures) is realistic sample
> content for the Somali market, intended as placeholder records for the design review.
