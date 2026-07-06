# Custom Coding Web

Custom Coding Web is a responsive business website built with HTML, CSS, JavaScript, and Node.js. It showcases the company’s services, portfolio, team, contact information, and a blog section powered by Markdown posts.

## What this project includes

- A modern homepage with service highlights
- Dedicated pages for About, Portfolio, Team, and Contact
- Service-focused pages for data entry, data extraction, lead generation, influencer research, internet research, Python scraping, and WordPress website services
- A blog section using Markdown files stored in the project
- A simple Express server to serve the site locally and expose blog APIs

## Tech stack

- Frontend: HTML, CSS, JavaScript
- Backend: Node.js, Express.js
- Content handling: gray-matter
- Other packages: dotenv, cors, multer, bcryptjs, jsonwebtoken, mysql2

## Project structure

```text
Custom Coding Web/
├── app.js                # Express server and API routes
├── package.json          # Dependencies and scripts
├── index.html            # Homepage
├── about.html            # About page
├── portfolio.html        # Portfolio page
├── team.html             # Team page
├── contact.html          # Contact page
├── public/
│   ├── css/              # Stylesheets
│   ├── js/               # Frontend JavaScript
│   ├── imgs/             # Images and assets
│   ├── posts/            # Blog posts in Markdown format
│   └── uploads/          # Uploads folder
└── README.md             # Project documentation
```

## Prerequisites

Make sure you have the following installed:

- Node.js 18 or higher
- npm 9 or higher

## How to run the project

1. Open the project folder in your terminal.
2. Install dependencies:

```bash
npm install
```

3. Start the server:

```bash
npm start
```

4. Open your browser and visit:

```text
http://localhost:3001
```

## Available pages

Once the server is running, these pages will be available:

- Home: http://localhost:3001/
- About: http://localhost:3001/about
- Portfolio: http://localhost:3001/portfolio
- Team: http://localhost:3001/team
- Contact: http://localhost:3001/contact

## Blog API

The website also includes simple blog endpoints:

- Get all posts: http://localhost:3001/api/posts
- Get one post by slug: http://localhost:3001/api/posts/post-1

## How to update content

- Edit the main pages in the root HTML files
- Change styling in the CSS files inside public/css
- Add new blog posts by creating Markdown files inside public/posts

## Notes

- The site is currently served locally through the Express server in app.js
- If you want to change the port, set a PORT environment variable before starting the app

## Contact

If you want to customize or extend this project, update the existing HTML, CSS, and Markdown files directly.
