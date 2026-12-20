# Anir Chanda

Use Node 24 and pnpm 11. Run `pnpm install --frozen-lockfile` and `pnpm dev` from this directory. Run `pnpm build` to type-check and compile, then `pnpm preview` to serve the production site. Deploy the contents of dist over HTTP(S).

Edit the records in src/data/profile.ts and the introduction in src/components/Hero.tsx. Navigation labels match section IDs in lowercase. The decorative surface in Landscape.tsx is mathematical artwork. Theme selection persists in local storage.

The public CV is a condensed one-page version. Replace public/Anir-Chanda.pdf and its matching PNG together. Regenerate the zoomable preview with `pdftoppm -scale-to 2200 -singlefile -png public/Anir-Chanda.pdf public/Anir-Chanda`. Certificates use the supplied WebP images. Review the name variants and student identifiers on the scans before deployment. The CV lists O Level in 2013, whereas the equivalence record lists 2014. The website follows the CV.
