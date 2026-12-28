# Full-content CMS setup

This version exposes the homepage and 13 additional pages in Pages CMS.
It preserves the existing design and has fallback HTML if the CMS JSON does not load.

## Setup
1. Back up the existing GitHub repository.
2. Upload ALL ZIP contents to the root of `draminulendo/dr-aminul-website`, preserving paths.
3. Sign in to https://app.pagescms.org with GitHub.
4. Authorize the Pages CMS GitHub app for this repository.
5. Open the repository and its default branch.
6. Edit `Chambers`, `Areas of Expertise`, `Why Patients Trust`, `FAQ`, `Design settings`,
   or any page in the editor. Save/commit and wait for GitHub Pages deployment.

## Important limitations
- This provides editable text, image URLs/paths, links, and selected layout controls,
  not unrestricted drag-and-drop page design.
- Pages CMS may require an app installation or repo permission.
- Page editors show an ordered list of elements; **do not change their IDs or types**.
- Some shared navigation/footer labels and detailed page HTML structures are still fixed.
- Creating an entirely new page or changing structural HTML requires developer work.
- Check both English and Bangla views after edits.
- Upload images into `assets/uploads` before using their paths.
- Do not edit medical guidance without clinical review.


## New sections
Open Pages CMS (https://app.pagescms.org), select draminulendo/dr-aminul-website.
- Design settings: patient count, card sizes and colors.
- Articles, Resources, Academic, and each named health article: edit the listed text fields.
- Chamber details remain in Chambers. Contact page links are retained and should be checked after a chamber change.
- Downloadable resources are in resources/. Replace the existing PDF with the same filename.
- Changes to clinical content should be checked by the doctor before saving.
The website remains static; no passwords, patient records, or health data are stored in the repository.

## December 2026 visual refresh
- Clinical illustrations on the nine condition pages are editable image-path fields in the corresponding page editor.
- The condition page diagrams are educational pictograms, not diagnostic images or algorithms.
- The homepage prioritizes expertise, booking and patient education, while preserving the doctor's biography and research.
- The PMOS (formerly PCOS) page uses the updated 2026 nomenclature; its original pcos.html URL is preserved.
- 12,000+ is the configured patient count. The existing chamber hours, phone numbers and maps are retained; confirm all schedules before deployment.
- No LinkedIn posts have been imported.

## December 28 refresh
- Chamber details and official logo paths: edit `content/chambers.json`. Logo assets live under `assets/brands/`.
- The FAQ search reads the bilingual items from `content/faq.json`. For SEO, keep the static fallback and FAQPage structured data in index.html aligned when editing questions.
- Additional patient articles: blood-sugar-targets.html, low-blood-sugar.html, underactive-thyroid.html, diabetes-care-schedule.html. Their editable text is registered in Pages CMS.
- Bilingual glucose chart: `resources/diabetes-chart.pdf` for A4 print and `resources/diabetes-chart.png` for HD sharing.
- The obsolete educational photo gallery page and styling have been removed at the site owner’s request. Patient articles and resources remain available.
- Chamber schedules are unchanged from the 28 Dec main snapshot. Verify the BRAC schedule directly with the chamber (its public profile currently shows a different time).
