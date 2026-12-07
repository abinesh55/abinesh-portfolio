# Abinesh — Personal Portfolio (GitHub Pages)

This is the static GitHub Pages edition of the portfolio. It uses HTML, CSS, and JavaScript only; it does not require Flask, Python, a database, or server-side template processing.

## Deploy on GitHub Pages

1. Extract this ZIP. The `index.html` file must be at the repository root.
2. Upload all files and folders to your GitHub repository (keep the `.github` and `.nojekyll` files).
3. Push the files to the `main` branch.
4. In GitHub, open **Settings → Pages**. Under **Build and deployment**, select **GitHub Actions**.
5. The included workflow deploys the site automatically. Open the Pages URL shown in the repository settings or Actions deployment.

## Features

- Responsive portfolio layout
- Dark and light theme toggle (preference saved in local storage)
- Mobile navigation and project category filters
- Local project images and resume page
- Contact form opens the visitor's configured email application (static hosting cannot receive/store messages without a backend or third-party form service)

## Important

GitHub Pages is static hosting. Database-backed project/skill editing and Flask API endpoints are not included in this Pages build. Update project and skill content directly in `index.html` when needed.
