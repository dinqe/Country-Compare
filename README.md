# Country Compare

A modern, fast web application for travelers and geography enthusiasts to compare countries side-by-side. Built with **Next.js (App Router)**, **TypeScript**, and powered by the [countries.dev](https://countries.dev) API.

---

## 🚀 Features

- **Side-by-Side Comparison:** Select any two countries from the curated list and compare their statistics simultaneously.
- **Comprehensive Metadata:**
  - **Identifiers:** Official name, native name, alpha-2/3 codes, capital city, demonym.
  - **Geography & Demographics:** Region, subregion, total population, surface area ($km^2$), and population density.
  - **Travel Details:** Calling codes, currencies (name, symbol, code), official languages, timezones, borders, and direct links to Google Maps.
  - **Visual Assets:** Official country flags.
- **Smart Edge Cases:**
  - **Duplicate Selector Detection:** Detects if the same country is selected in both dropdowns and displays a humorous notice banner.
- **One-Click Reset:** Instantly clears the comparison board and resets selections.

---

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Language:** [TypeScript](https://www.typescriptlang.org/)
- **Styling:** Vanilla CSS (Custom Design System, Fluid Typography & Responsive Grid)
- **Data Source:** [countries.dev](https://countries.dev/) REST API

---

## 🏁 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v18+ recommended) installed.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/dinqe/Country-Compare.git
   cd Country-Compare
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Building for Production

To create an optimized production build:

```bash
npm run build
npm start
```

---

## 📄 Specification

For detailed feature scope and requirements, refer to [SPEC.md](SPEC.md).
