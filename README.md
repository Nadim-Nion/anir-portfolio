# Anir Chandra | Personal Portfolio

Anir Chandra is a business analyst and computer science graduate based in Dhaka, Bangladesh. This portfolio brings together his property preservation work and seven academic projects, including a study of public sentiment during COVID-19 and a database for a fantasy cricket league.

Visitors can browse his experience, explore his technical skills, view certificates, download a one-page CV and contact him by email.

## Quick start

With Node.js 24 and pnpm 11 installed, open the directory containing `package.json` and run these commands.

```sh
pnpm install --frozen-lockfile
pnpm dev
```

Open the URL printed by Vite. If you use pnpm 12 on Windows and encounter a staging directory error, follow the [Windows troubleshooting guide](#windows-troubleshooting).

## Features

- **Responsive navigation** with a mobile menu and an active section indicator. Layouts have been checked from 320px through 3840px.
- **Day and night modes** that remember the visitor’s preference in local storage.
- **Profile introduction** with a portrait and an animated SVG landscape that respects reduced-motion preferences.
- **Expandable galleries** that initially show three projects and three certificates.
- **Certificate viewer** with zoom, download controls and left and right arrow key navigation. Press Escape to close the viewer.
- **One-page CV** with a zoomable image preview and a PDF download.

## Technologies

| Technology                               | Role                                               |
| ---------------------------------------- | -------------------------------------------------- |
| React 19 and TypeScript 5.9              | Components and static type checking                |
| Vite 7                                   | Development server and production build            |
| Tailwind CSS 4 and CSS custom properties | Responsive styling and themes                      |
| Lucide React                             | Interface icons                                    |
| Fontsource                               | Locally bundled Manrope and Instrument Serif fonts |
| pnpm 11                                  | Dependency management and project scripts          |
| Prettier                                 | Code formatting                                    |

## First-time setup

The tested setup uses **Node.js 24** and **pnpm 11.25.0**. If you already use Node.js 22.19.0, it meets the version requirements of this project’s Vite and pnpm 11.25.0.

1. Install [Node.js](https://nodejs.org/) if needed. To install the tested pnpm version globally, run the following command. Skip this step if you prefer the temporary version described below.

   ```sh
   npm install --global pnpm@11.25.0
   ```

2. Clone the repository or extract the project ZIP. Open a terminal in the folder containing both `package.json` and `pnpm-lock.yaml`.

3. Check your versions and install the locked dependencies.

   ```sh
   node --version
   pnpm --version
   pnpm install --frozen-lockfile
   ```

4. Once installation succeeds, start the development server.

   ```sh
   pnpm dev
   ```

5. Open the local URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). Press Ctrl+C to stop the server.

### Windows troubleshooting

If pnpm reports `concurrent package import did not settle` while renaming a Tailwind package, installation stopped before the dependency tree was ready. This can also cause VS Code to flag React and CSS imports.

Stop the development server and close any editors using the project. In **Git Bash**, confirm you are in the project root with `pwd` and `ls`. If a partial `node_modules` folder exists, rename it to an unused backup name.

```bash
mv node_modules "node_modules.backup-$(date +%s)"
```

Retry with the tested pnpm version without changing your global installation. You can also use these commands for a fresh installation if you want to keep another global pnpm version.

```bash
npx --yes pnpm@11.25.0 install --frozen-lockfile
npx --yes pnpm@11.25.0 build
npx --yes pnpm@11.25.0 dev
```

Stop at the first failed command and keep its full output for troubleshooting. If the build succeeds but VS Code still shows import errors, open a TypeScript file, choose **TypeScript: Select TypeScript Version** → **Use Workspace Version**, then run **TypeScript: Restart TS Server** from the Command Palette.

## Development and deployment

| Command                  | Purpose                                             |
| ------------------------ | --------------------------------------------------- |
| `pnpm dev`               | Start the development server                        |
| `pnpm exec tsc --noEmit` | Check TypeScript without generating files           |
| `pnpm build`             | Type-check and build the production site in `dist/` |
| `pnpm preview`           | Serve the latest production build locally           |

Run `pnpm build` before `pnpm preview`. Check the preview URL printed by Vite, then deploy the **contents of `dist/`** to a static host over HTTP or HTTPS. Rebuild after changing source files or public assets.

## Editing the portfolio

| File                            | What to edit                                                           |
| ------------------------------- | ---------------------------------------------------------------------- |
| `src/main.tsx`                  | React entry point, fonts and global style imports                      |
| `src/app.tsx`                   | Section order and shared preview state                                 |
| `src/data/profile.ts`           | Navigation, roles, projects, skills, education, certificates and email |
| `src/components/Hero.tsx`       | Introduction, location and profile actions                             |
| `src/components/Highlights.tsx` | Degree and test score highlights                                       |
| `src/components/Landscape.tsx`  | Decorative mathematical SVG artwork                                    |
| `src/components/Preview.tsx`    | Certificate and CV viewer controls                                     |
| `src/style.css`                 | Theme colors, typography and responsive layout                         |
| `public/`                       | Portrait, certificate scans, CV and preview image                      |

### Update the portrait or certificates

Replace `public/anir-chanda.jpg` to update the portrait. To add a certificate, save a WebP file in `public/` and add an entry to the `certificates` array in `src/data/profile.ts`. The first value is the case-sensitive filename without its extension. For example, the existing `public/Python.webp` entry is written as follows.

```ts
["Python", "Python Programming", "PDPM IIITDM Jabalpur · 2022"];
```

### Update the CV

The public CV is a condensed, one-page document. Replace `public/Anir-Chanda.pdf` and regenerate `public/Anir-Chanda.png` together so the preview matches the download. With Poppler’s `pdftoppm` installed, run this command from the project root.

```sh
pdftoppm -scale-to 2200 -singlefile -png public/Anir-Chanda.pdf public/Anir-Chanda
```

This command renders only the first page. If the CV grows beyond one page, update the viewer to support additional pages.

### Before publishing

The site and CV currently use **Anir Chanda**. Confirm the preferred spelling before publishing. Keep the asset filenames unchanged unless you also update their references.

- Review the certificate scans for name variants and student identifiers. Every file in `public/` can be downloaded directly.
- Confirm the O Level year with Anir. The site follows the CV, which lists 2013. The equivalence record lists 2014.
- Check the contact email, CV download and certificate previews on the deployed site.

## Contributing

1. Fork the repository if needed, clone your copy and follow the installation steps above.
2. Create a branch for one focused change.

   ```sh
   git switch -c feature/certificate-filter
   ```

3. Keep section and feature components in `src/components/` and reusable portfolio data in `src/data/`. When adding a navigation item, match its lowercase label to the section ID.
4. Format the files you changed and run the production build. Replace the example path with your own.

   ```sh
   pnpm exec prettier --write src/components/Certificates.tsx
   pnpm build
   pnpm preview
   ```

5. Test the affected features in both themes. For layout changes, check mobile, tablet and desktop widths, including 1536px, 1920px, 2560px and 3840px. Verify keyboard navigation, modal controls and downloads where relevant.
6. Commit only the intended changes. Include `pnpm-lock.yaml` when dependencies change. Keep `node_modules/`, `dist/`, `.env` and private documents out of commits.
7. Push your branch and open a pull request describing the change and the checks you ran. Include desktop and mobile screenshots for visual changes.
