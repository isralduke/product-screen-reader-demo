![Preview Image](src/images/preview.jpg)

# Product Screen Reader Demo

This repo is an eleventy project intended to help designers and developers plan their work to include screen reader users. It’s simulating a real world project such as a product page in an ecommerce site.

## Development Scripts

**`npm start`**

> Run 11ty with hot reload at localhost:8080, including reload based on Sass
> changes. Local development writes HTML, CSS, and images to `public/`, so it
> cannot overwrite the GitHub Pages build in `docs/`.

**`npm run build`**

> Production build includes expanded, unminified CSS compiled by Sass, without
> the previous Lightning CSS minification and autoprefixing step. HTML, CSS, and images
> are written to `docs/`, with URLs prefixed by `/product-screen-reader-demo/`
> for GitHub Pages.

## GitHub Pages

Run `npm run build`, then commit the updated `docs/` directory. In the
repository's **Settings > Pages**, publish from the `main` branch's `/docs`
folder. Do not publish `public/`: its URLs intentionally omit the repository
prefix.

For local development, use `npm start`, which serves the site at
`http://localhost:8080/` without the GitHub Pages prefix. Restart the
development server after changing `.eleventy.js` or package scripts.
