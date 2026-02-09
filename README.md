# 🐔 CirFarm & Kukulezi Ecosystem

## 🌱 Overview

**CirFarm** is a vertically integrated poultry company based in **Bukavu, South Kivu (DRC)**. We combine sustainable agriculture with cutting-edge technology to revolutionize the white meat value chain.

This repository hosts the landing page for our ecosystem, bridging the gap between our physical operations (**The PTD Model**) and our digital innovation (**The Kukulezi AI Project**).

## 🧬 Project Structure

The platform is divided into three core pillars:

1. **CirFarm (The Entity):** The parent company operating on the **PTD Model** (Production, Transformation, Distribution).
2. **Kuku Lezi (The Product):** Our consumer-facing brand offering fresh, traceable poultry products to the Bukavu market.
3. **Kukulezi Project (The Tech):** An AI-powered SaaS & Marketplace solution:

- **Kukulezi-FM:** Flock Management AI for farmers (reducing mortality).
- **Kukulezi-MP:** Marketplace connecting 80+ smallholder farmers to buyers.

## 🎨 Design Philosophy

- **Aesthetic:** "East African Tech" — A blend of organic warmth and digital precision.
- **Palette:**
- **Cir Green (`#1B4D3E`):** Represents the deep vegetation of Kivu and stability.
- **Earth Orange (`#D97706`):** Represents the soil, sun, and energy of the community.
- **Tech Slate:** Represents modern innovation and data sovereignty.

- **UX Principle:** Mobile-first architecture, optimized for connectivity speeds in DRC.

## 🛠️ Technical Details

### Tech Stack

- **Structure:** HTML5 (Semantic)
- **Styling:** **Tailwind CSS** (via CDN for rapid deployment)
- **Interactivity:** **Alpine.js** (Mobile menu, state management) & **Vanilla JS** (Scroll observers)
- **Icons:** Lucide Icons
- **Fonts:** `Inter` (UI/Tech) and `Merriweather` (Headings/Trust)

### File Structure

```bash
cirfarm-website/
├── index.html             # Main entry point (includes Tailwind Config)
├── assets/
│   ├── images/
│   │   ├── hero-split.png     # The Farmer/Chef split image
│   │   ├── partners/          # Partner logo wall
│   │   └── products/          # Kuku Lezi product shots
│   ├── logos/
│   │   ├── logo_cirfarm.png   # Main Company Logo
│   │   ├── logo_kukulezi.png  # AI Project Icon
│   │   └── logo_community.png # Community Badge
└── README.md

```

## 🧩 Key Features

1. **The PTD Visualization:** Interactive cards explaining Production, Transformation, and Distribution.
2. **Product Catalog:** A grid layout showcasing Kuku Lezi products (Chicks, Meat, Eggs, Charcuterie).
3. **Innovation Spotlight:** A dark-mode, tech-centric section highlighting the AI metrics (-30% mortality).
4. **Community Hub:** A dedicated section for the 80+ farmers with WhatsApp/LinkedIn integration.

## 🎨 Color Reference (Tailwind Config)

If you need to extend the design, utilize these custom classes defined in the `<head>`:

| Color Name          | Hex Code  | Usage                                |
| ------------------- | --------- | ------------------------------------ |
| `bg-cir-green`      | `#1B4D3E` | Primary Buttons, Headers, Borders    |
| `text-earth-orange` | `#D97706` | Accents, Call-to-Actions, Highlights |
| `bg-tech-dark`      | `#0F172A` | AI/Innovation Section Background     |
| `text-tech-accent`  | `#10B981` | Success Metrics, Data Visuals        |

## 🚀 Deployment & Usage

1. **Local Development:**
   Simply open `index.html` in any modern web browser. No `npm install` or build step is required as it uses CDN links for Tailwind and Alpine.
2. **Updating Content:**

- **Images:** Replace files in the `assets` folder. Ensure aspect ratios are maintained for the product grid.
- **Text:** Edit the HTML text nodes directly.
- **Colors:** Modify the `tailwind.config` script object inside the `<head>` tag.

## 🌍 Context & Impact

- **Location:** South Kivu, DRC.
- **Target:** Reducing the reliance on imported frozen poultry by empowering local production.
- **Community:** Supporting over 80 local farmers through the Kukulezi Community.

## 📞 Contact

- **Operations:** Avenue de l'Hôpital, Bukavu – BP 162
- **Email:** contact@cirfarm.com
- **Phone:** +243 977543698
- **Legal ID:** 01-G4300-N12345J | **RCCM:** CD/BKV/RCCM/24-B-0567

_Built with ❤️ for the future of African Agriculture._
