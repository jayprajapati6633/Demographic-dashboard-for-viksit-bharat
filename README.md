# Demographic Dashboard for Viksit Bharat 2047

An interactive analytics, GIS mapping, and AI forecasting platform built to visualize and analyze demographic indicators across the **33 districts of Gujarat, India**, aligned with the **Viksit Bharat 2047** development vision.

---

## Features

- **Comprehensive Demographic Dashboards**: Dedicated views for **Population**, **Education**, **Literacy**, **Health**, **Employment**, **Urbanization**, and **District Analysis**.
- **Interactive Gujarat Maps**: Geospatial visualization across all 33 districts using **React Leaflet** and a custom interactive **SVG District Map** with indicator selectors and legends.
- **District Comparison**: Side-by-side multi-district benchmarking across key socio-economic and demographic metrics.
- **AI Predictions & 2047 Forecasting**: Built-in Linear Regression ML pipeline (`src/lib/ml`) generating projections through **2026–2047** with model validation metrics (**MAE**, **RMSE**, **R²**) and comparative forecasting.
- **Viksit AI Copilot**: Context-aware demographic intelligence & policy advisor (`/api/ai/copilot`) powered by InsForge AI.
- **Open Government Data Sync**: Integration with the **data.gov.in** API (`/api/data-gov`) for fetching live census and demographic datasets.
- **Smart Global Filtering & Reports**: Filter across Year, District, Gender, and Region Type (Urban/Rural/Total), plus downloadable/printable report views.
- **Authentication & Backend**: Powered by **InsForge** (`@insforge/sdk`) for auth, database, and AI capabilities, with built-in local/demo dataset fallbacks so the app runs out of the box.

---

## Tech Stack

- **Framework**: Next.js 16 (App Router) & React 19
- **Language**: TypeScript
- **Styling & UI**: Tailwind CSS v4, shadcn/ui, Framer Motion, Lucide React, `next-themes`
- **Charts**: Recharts
- **Maps**: Leaflet & React Leaflet
- **Backend / Auth / AI**: InsForge (`@insforge/sdk`) & Supabase client compatibility

---

## Project Structure

```text
├── src/
│   ├── app/
│   │   ├── (auth)/             # Login & Signup pages
│   │   ├── api/
│   │   │   ├── ai/copilot/     # Viksit AI Copilot endpoint
│   │   │   ├── data-gov/       # data.gov.in proxy & preset fetcher
│   │   │   └── predictions/    # ML forecasting & district comparison APIs
│   │   ├── dashboard/          # Main analytics, sector pages, maps, reports, settings
│   │   ├── ai-predictions/     # Standalone AI predictions view
│   │   ├── district-analysis/  # District-level analysis view
│   │   └── gujarat-map/        # Interactive Gujarat map view
│   ├── components/
│   │   ├── ai/                 # ViksitBharatAiCopilot component
│   │   ├── auth/               # Auth UI & showcase
│   │   ├── charts/             # Reusable Recharts bar & line charts
│   │   ├── data-gov/           # Data.gov.in sync modal
│   │   ├── filters/            # Global filter bar
│   │   ├── layout/             # Header, sidebar, theme & status badges
│   │   ├── maps/               # Leaflet & SVG Gujarat map components
│   │   ├── predictions/        # Forecasting charts, validation cards, 2047 projections
│   │   └── ui/                 # shadcn/ui primitives
│   └── lib/
│       ├── api/                # data.gov.in client & presets
│       ├── map/                # District SVG paths, colors, and map helpers
│       ├── ml/                 # Linear regression model, preprocessor, metrics, insights
│       ├── demo-data.ts        # Built-in Gujarat 33-district dataset
│       ├── historical-data.ts  # Historical series & indicator metadata
│       └── insforge.ts         # InsForge & database client setup
├── public/                     # Static assets
├── gujarat_districts_final.csv
├── gujarat_districtwise_2026_estimates.csv
└── package.json
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+ (20+ recommended)
- **npm** (or pnpm / yarn)

### Installation

1. **Clone the repository** and navigate to the project root:
   ```bash
   cd "Demographic dashboard for viksit bharat 2047"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_INSFORGE_URL=your-insforge-project-url
   NEXT_PUBLIC_INSFORGE_ANON_KEY=your-insforge-anon-key
   INSFORGE_ACCESS_KEY=your-insforge-access-key
   DATA_GOV_IN_API_KEY=your-data-gov-in-api-key
   ```
   > **Note:** If backend or external API keys are omitted, the dashboard falls back to its built-in Gujarat demographic datasets for local exploration.

4. **Run the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Script | Description |
| :--- | :--- |
| `npm run dev` | Starts the Next.js development server |
| `npm run build` | Creates an optimized production build |
| `npm run start` | Runs the production server |
| `npm run lint` | Runs ESLint across the codebase |

---

## API Endpoints

- `POST /api/ai/copilot` — Queries **Viksit AI** with Gujarat demographic context and policy benchmarks.
- `GET /api/data-gov` — Fetches records from `data.gov.in` using a preset (e.g. `GUJARAT_PCA_2011`) or custom `resourceId`.
- `GET / POST /api/predictions` — Runs the ML prediction pipeline for a district and indicator through 2047.
- `POST /api/predictions/compare` — Compares historical and projected trajectories across multiple districts.

---

## Data Sources

- **Census of India** (2001 / 2011 Primary Census Abstract)
- **Open Government Data Platform India** ([data.gov.in](https://data.gov.in))
- **Gujarat District-wise 2026 Estimates** (included in repository CSVs and `src/lib/demo-data.ts`)

---

## Deployment

Deploy directly to **Vercel** or any Node.js hosting platform that supports Next.js 16:

1. Push your repository to GitHub.
2. Import the project in Vercel and add the environment variables from `.env.local`.
3. Deploy.
