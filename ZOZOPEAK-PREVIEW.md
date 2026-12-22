# ZoZoPeak Studio · Chronicle design preview

A draft interface adaptation of [Chronicle](https://github.com/shadcnstore/shadcn-dashboard-landing-template) by ShadcnStore, based on main commit `89c1565641cf0ee75d3ce57592dc863b7bfb541f`. The original MIT license is kept in [LICENSE](LICENSE). The new Z monogram is a preview mark and not a recreation of the ZoZoPeak crest.

- `/` — dashboard with the fully selectable navy/gold **ZoZoPeak · Harbor** preset, an original Chronicle preset, and an English overview. Existing tools, navigation, chart views and report export remain functional.
- `/ar` — an RTL Arabic overview with the same sample metrics. This localizes the overview content, not the full dashboard shell.
- `/landing` — revised entry hero with direct demo links. Other sections still represent the fictional starter template, not paid ZoZoPeak services.
- All dashboard numbers, names and sample accounts are seeded fictional data; no personal records, usernames from the user's account, network credentials or site analytics are used.

Run with Node.js 20.19+ and pnpm:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open `http://localhost:3000`. Use the theme customizer for the original Chronicle preset or the light mode toggle. No paid resources or private API keys are needed. No production deployment is part of this preview.
