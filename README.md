# InfiniTechnologies

A technology services website and enquiry experience built with React, Vite and Tailwind CSS. The site presents digital services, proposed packages, business information, FAQs and quote-request paths.

<figure>
  <img src="src/assets/infinitechnologies-brand-preview.png" alt="InfiniTechnologies brand preview" width="720">
  <figcaption>Brand preview asset included in the repository (not a screenshot of the live website).</figcaption>
</figure>

## What the site contains

- Responsive marketing pages for websites, custom business systems and technology consulting.
- Service information for utility bots, AI assistants and controlled automation.
- Pricing/package presentation and ongoing-care plan information.
- FAQ, contact and quote-request components.
- Privacy and terms pages generated as separate routes during the build.
- An optional EVA chat interface. It requires a separately deployed API endpoint to operate as an AI-backed service.
- A configurable quote form that opens a prefilled WhatsApp message when no form endpoint is configured.

The service descriptions and package prices in the source are editable business proposals, not evidence of completed client projects or guaranteed service delivery.

## Technology

- React 19
- Vite
- Tailwind CSS 3
- JavaScript (ES modules)
- Lucide icons
- Optional EVA proxy worker in `server/eva-proxy`

## Screenshots

The repository includes a brand-preview image but no verified captures of the running website. Add actual browser screenshots to these paths after running the site:

| Page / section | Suggested file |
| --- | --- |
| Homepage | `docs/screenshots/homepage.png` |
| Services | `docs/screenshots/services.png` |
| Pricing | `docs/screenshots/pricing.png` |
| Quote / contact | `docs/screenshots/quote.png` |

## Run locally

### Requirements

- Node.js compatible with the Vite version in `package.json`
- npm

### 1. Clone and install

```bash
git clone https://github.com/Otieno2/InfiniTechnologies.git
cd InfiniTechnologies
npm install
```

### 2. Configure optional integrations

Copy `.env.example` to `.env` and set only the values for services you have configured.

- `VITE_QUOTE_FORM_ENDPOINT`: optional form endpoint. If empty, the quote form hands the enquiry to WhatsApp.
- `VITE_EVA_API_URL`: optional URL for a separately deployed EVA API/proxy. If empty, the site should use its non-AI fallback.

Do not add private API keys to frontend environment variables. Values prefixed with `VITE_` are exposed to the browser bundle.

### 3. Start development

```bash
npm run dev
```

Vite prints the local development URL (usually `http://localhost:5173`).

### 4. Build and preview

```bash
npm run build
npm run preview
npm run lint
```

To generate production URLs and sitemap metadata for a real domain:

```bash
SITE_URL=https://your-domain.example npm run build
```

Replace the example domain with a domain you control before publishing.

## Project configuration

| Purpose | File |
| --- | --- |
| Contact details, hours and form behaviour | `src/config.js` |
| Business location | `src/data/business.js` |
| Service descriptions | `src/data/services.js` |
| Packages and care plans | `src/data/packages.js` |
| FAQs | `src/data/faq.js` |
| Legal-page draft text | `src/data/legal.js` |
| Page content and route data | `src/data/pages.js` |

## Deployment notes

Before launch, verify that enquiry submissions reach an inbox you monitor, confirm WhatsApp contact details, replace example domain metadata, test on a real phone, and review the privacy/terms text against the actual services enabled. If EVA is enabled, review the proxy configuration and the information it is allowed to provide.

## Author

**Otieno Felix Opiyo** — [GitHub](https://github.com/Otieno2)
