# Systec & Solutions — HMI Product Catalog Webapp

Live product catalog + inquiry form for Systec & Solutions HMI Systems.

**Stack:** HTML/CSS/JS · GitHub Pages (free) · Google Sheets (form backend)

---

## 🚀 Deploy in 4 Steps

### Step 1 — Create GitHub Repository

```bash
# 1. Create new repo at github.com (e.g. "hmi-catalog")
# 2. Clone and add files
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/apacsystec/hmi-catalog.git
git push -u origin main
```

### Step 2 — Enable GitHub Pages

1. Go to your repo → **Settings** → **Pages**
2. Source: **GitHub Actions**
3. The workflow at `.github/workflows/deploy.yml` runs automatically on push
4. Your site goes live at: `https://apacsystec.github.io/hmi-catalog/`

---

### Step 3 — Setup Google Sheets (Inquiry Backend)

1. Open [Google Sheets](https://sheets.google.com) → Create new spreadsheet
2. Name it: **Systec HMI Inquiries**
3. Open **Extensions** → **Apps Script**
4. Paste the entire contents of `google-apps-script.js`
5. Update line 13: `const NOTIFY_EMAIL = "your@email.com";`
6. Click **Run** → select `setupSheet` → Grant permissions
7. Click **Deploy** → **New Deployment**
   - Type: **Web App**
   - Execute as: **Me**
   - Who has access: **Anyone**
8. Copy the **Web App URL**

### Step 4 — Connect Form to Google Sheets

1. Open `js/app.js`
2. Replace line 3:
   ```js
   const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
   ```
   With your actual Web App URL
3. Commit and push:
   ```bash
   git add js/app.js
   git commit -m "Connect inquiry form to Google Sheets"
   git push
   ```

---

## 📁 Project Structure

```
hmi-catalog/
├── index.html                  ← Main HTML page
├── css/
│   └── style.css               ← All styles
├── js/
│   ├── data.js                 ← Product data (edit here to update products)
│   └── app.js                  ← App logic + form submission
├── google-apps-script.js       ← Paste this in Google Apps Script
├── .github/
│   └── workflows/
│       └── deploy.yml          ← Auto-deploy to GitHub Pages
└── README.md
```

---

## ✏️ Updating Product Data

All product data is in **`js/data.js`** — edit the `PRODUCTS` array to add/update models.

Each product has:
```js
{
  id: "wave221",          // unique ID
  family: "wave",         // wave | pilot | control | modi | tablet | ex
  name: "WAVE 221",       // display name
  tagline: "...",         // short description
  screen: "21.5\"",
  resolution: "1920×1080 FHD",
  ip: "IP65",
  housing: "Stainless Steel 1.4301",
  weight: "~10 kg",
  cpu: "Intel Core i5-1145G7E · 1.5/4.1 GHz",
  ram: "8 GB",
  storage: "128 GB SSD",
  os: ["Windows 10/11", "IGEL OS"],   // array
  use: "MES · ERP · Process Control",
  features: ["PCT Multi-touch", "IP65"],  // array, shown as tags
  badge: null,            // or "4K" | "IP67" | "IoT" | "ATEX" etc.
  url: "https://..."      // link to official datasheet
}
```

---

## 🔧 Customization

| What | Where |
|---|---|
| Company name / logo | `index.html` — nav logo section |
| Colors | `css/style.css` — `:root` variables |
| Contact email in footer | `index.html` — footer section |
| Notification email | `google-apps-script.js` line 13 |
| Google Script URL | `js/app.js` line 3 |
| Add/edit products | `js/data.js` — PRODUCTS array |

---

## 📊 Google Sheets Columns

When inquiries arrive, the sheet records:

| Column | Content |
|---|---|
| Timestamp | ISO timestamp |
| Date (Local) | Bangkok timezone |
| Name | Customer name |
| Company | Company name |
| Email | Contact email |
| Phone | Phone number |
| Country | Selected country |
| Product Interest | Selected product |
| Message | Customer message |
| Source URL | Page URL |
| Status | "New" (update manually) |

You also receive an **email notification** for each submission.

---

## 🌐 Live URL

After setup: `https://apacsystec.github.io/hmi-catalog/`

**Cost: $0** — GitHub Pages + Google Sheets are both free.
