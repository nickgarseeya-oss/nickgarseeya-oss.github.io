# Nickolas J. Garcia: AI Enablement Portfolio

Live site: **https://nickgarseeya-oss.github.io/**

A static, zero-cost portfolio with three measured AI case studies and working enablement tools:

| Page | Path |
|---|---|
| Home (projects, toolkit, approach, about) | `/` |
| On-Device RAG Help-Desk Assistant | `/work/local-rag/` |
| Multi-Agent Operations & Governance System | `/work/multi-agent/` |
| Manager-Ready AI Enablement Starter Kit | `/work/enablement-kit/` |
| Manager Enablement Playbook (general or litigation-support examples) | `/toolkit/playbook/` |
| Baseline-to-ROI & Adoption Calculator | `/toolkit/roi-calculator/` |
| Tailored page: Planet Depos | `/planet-depos/` |
| Tailored page: Softdocs | `/softdocs/` |
| Tailored page: Continental Properties | `/continental/` |
| Tailored page: Koch Engineered Solutions | `/koch-kes/` |
| Tailored page: Everon | `/everon/` |
| Tailored page: ICM | `/icm/` |
| Resident CX triage case study | `/work/resident-cx-triage/` |

Plain HTML, CSS, and JavaScript. There is no build step and no backend, and hosting on GitHub Pages costs $0.

## How it's organized

- `assets/data.js`: all content, including projects, toolkit examples, and tailored employer pages
- `assets/site.js`: renders every page from `data.js`; also contains the ROI calculator
- `assets/site.css`: styles, including responsive and print layouts
- `assets/diagrams/`: SVG workflow diagrams
- `templates/roi-tracker-template.csv`: KPI tracker with Excel/Sheets formulas

Add `?for=<employer-key>` to any page URL to show that employer's tailored wording (for example, `/work/local-rag/?for=planet-depos`).

## Data and honesty

- No employer, client, or proprietary data appears anywhere in this repo.
- The enablement kit, playbook, and calculator defaults are 100% synthetic sample data.
- All metrics come from my own builds and logs. The 40+ hours/week figure is my own estimate, not a timed study. Response times were measured on a standard laptop CPU, not enterprise hardware.
