## Start with a layout

This product has its own app shell and page templates, made by its designers.

1. Read `layouts/index.md`. It says what each layout is for.
2. For a new page, pick the template whose purpose fits, and read its file in `layouts/`.
3. Put the page inside the app shell. Do not build the navigation, the top bar, or the frame of a
   page yourself. All pages share one copy of the app shell, which belongs to the product:
   - Look for that copy first, and use it if it is there.
   - If there is none, copy the app shell into its own file in `screens/`. Keep its structure,
     look, and navigation. Replace the example names, numbers, and open pages with real ones, let
     the navigation link to the pages that exist, and mark the page that is open.
   - Add a navigation item for a new page if none fits.
4. Fill the places of the template with the real content. The example data in a layout is not real.
   Replace all of it, and add the behavior, such as searching and changing pages.
5. If no template fits, say so, use the app shell alone, and build the inside from components.
6. If you do not know a real value, such as the name of the person who is signed in, leave a clear
   placeholder, and list it in your answer.

Do not change files in `layouts`. If a page needs another structure than its template, copy the
parts that you need into its own file in `screens/`.
