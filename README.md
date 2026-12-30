# PHOTOTHEORY | Coming Soon

**Your photography workspace.**

PHOTOTHEORY is being built as a connected workspace for photographers. This repository contains the public Coming Soon website while the main product is under development.

## About PHOTOTHEORY

PHOTOTHEORY aims to bring the work around photography into one place, helping photographers manage their studios, projects, galleries, and client collaboration.

The Coming Soon website introduces the product and provides visitors with information and ways to follow its progress.

## Website pages

- **Home** – Coming Soon landing page.
- **About** – An introduction to PHOTOTHEORY.
- **Careers** – Career and opportunity information.
- **Help & Support** – Support information for visitors.
- **Privacy Policy** – Information about privacy.
- **Terms of Service** – Website and service terms.
- **Cookie Policy** – Information about cookies.

## Website features

- Responsive layout for desktop and mobile screens.
- Social links for LinkedIn, X, and Instagram.
- Email contact link.
- Shared footer navigation across the website.
- Automatically updated copyright year.
- Static HTML, CSS, and JavaScript. No npm installation or build step is required for the current website.

## Project structure

```text
.
├── index.html
├── about.html
├── careers.html
├── support.html
├── privacy.html
├── terms.html
├── cookie-policy.html
└── assets/
    └── site.js
```

The repository may contain additional static assets as the website evolves.

## Run locally

You can open `index.html` directly in a browser.

For a local HTTP server, run one of these commands from the project directory:

Using Python:

```bash
python -m http.server 8000
```

Then visit:

```text
http://localhost:8000
```

Or, if you use the VS Code Live Server extension, open `index.html` and choose **Open with Live Server**.

## Deployment

The website is intended to be deployed as a static site on [Vercel](https://vercel.com/).

To deploy:

1. Import this repository into your Vercel account.
2. Select the `main` branch.
3. Keep the project configured as a static site. No framework preset or build command is needed for plain HTML.
4. Deploy the project and configure the desired domain in Vercel.

When Git integration is configured, commits pushed to the connected production branch can trigger a new deployment.

## Contributing

This repository currently contains the public Coming Soon website. Before proposing changes:

1. Keep the existing visual identity and responsive behavior consistent.
2. Check links and navigation on all affected pages.
3. Test the pages at desktop and mobile widths.
4. Avoid adding dependencies when a simple static implementation is sufficient.

## Links

- **Website:** [Add the official PHOTOTHEORY website URL]
- **GitHub:** [phototheory/phototheory-coming-soon](https://github.com/phototheory/phototheory-coming-soon)
- **LinkedIn:** [Add the official PHOTOTHEORY LinkedIn URL]
- **X:** [Add the official PHOTOTHEORY X URL]
- **Instagram:** [Add the official PHOTOTHEORY Instagram URL]

---

**PHOTOTHEORY · Photography, intelligently connected.**
