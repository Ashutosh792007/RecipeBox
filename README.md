# RecipeBox

A beginner-friendly React + Vite recipe app built for **Week 1** of the SkillMe Frontend Engineer Virtual Internship (**Components, Props, Lists & Keys**).

## Demo

![RecipeBox Demo](./demo/demo.gif)

- [Download Full-Resolution Demo (MP4)](./demo/screen-recording.mp4)

## Features

- **Reusable Components & Props**: `Header`, `RecipeCard`, `IngredientList`, and `RecipeDashboard` receive all recipe data cleanly through props.
- **Responsive Recipe Grid**: Displays 8 everyday home recipes from `src/data/recipes.js` with photos, cooking time, category pills, `Veg` / `Non-veg` badges, and truncated ingredient previews (`+N more`).
- **Live Search & Combined Filters**: Search by recipe name, category, or ingredient, toggle categories (`Snack`, `Healthy`, `Breakfast`, `Lunch`, `Drink`), filter by **Veg / Non-veg** or **Max Cooking Time** inside the **Filter** menu, and toggle **Showing Favourites**.
- **Real-Time Favorites Counter**: Like or unlike recipes directly on any card or in the detail view with Font Awesome hearts and a live navbar heart count.
- **Full-Page Recipe View**: Clicking any recipe opens a clean recipe page (without the navbar) showing the full photo, stats, all ingredients, and numbered step-by-step cooking instructions.

## Live Demo

- **GitHub Pages:** https://ashutosh792007.github.io/RecipeBox/

## Project Structure

```text
src/
├── assets/               # RecipeBox logo and dish photos
├── components/
│   ├── Header.jsx        # Navbar, live search bar, and hero section
│   ├── RecipeCard.jsx    # Card displaying dish photo, tags, Veg/Non-veg badge & preview
│   ├── IngredientsList.jsx # Renders a <ul> of ingredients with a limit + "+N more"
│   └── RecipeDashboard.jsx # Full-page recipe view with ingredients & steps
├── data/
│   └── recipes.js        # Local array of recipe objects
└── App.jsx               # Main layout, search/diet filtering, and like state
```

## Run Locally

```bash
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```
