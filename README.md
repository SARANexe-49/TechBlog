# TechBlog - MERN Stack Technology Blog

Technology blog website with a public site and an admin panel (CMS).
Stack: MongoDB, Express, React (Vite), Node.js.

## Folder structure

```
techblog/
├── server/
│   ├── config/db.js            MongoDB connection
│   ├── models/                 User, Post, Category, Tag, Author
│   ├── routes/                 auth, posts, categories, tags, authors, upload, seo
│   ├── middleware/auth.js      JWT login check + admin check
│   ├── utils/                  slugify, scheduler (cron), seed, seedData (45 articles)
│   ├── uploads/                uploaded images
│   └── server.js
└── client/
    ├── index.html              Google Analytics + Search Console tags
    ├── public/images/          put your own images here (optional)
    └── src/
        ├── components/         Header, SearchBar, Footer, PostCard, CategoryBar, Pagination, ProtectedRoute
        ├── pages/              Home, BlogList, BlogDetail
        ├── admin/              Login, AdminLayout, PostsAdmin, PostForm, ManageList
        ├── styles/             common.css, home.css, blog.css, admin.css, login.css
        ├── api.js              axios setup
        ├── utils.js            date format, image url, SEO meta helper
        └── App.jsx             all routes
```

## How to run

You need Node.js 18+ and MongoDB (local with Compass, or Atlas).

### 1. Backend
```
cd server
npm install
copy .env.example .env      (Windows)   |   cp .env.example .env   (Mac/Linux)
npm run seed                creates admin, 7 categories, 4 authors, 45 articles
npm run dev                 runs on http://localhost:5000
```
`npm run seed` can be run again safely, it only adds what is missing.
`npm run seed:reset` deletes ALL posts first and adds the 45 sample articles again.

### 2. Frontend (new terminal)
```
cd client
npm install
npm run dev                 runs on http://localhost:5173
```

### 3. Open
- Website: http://localhost:5173
- Admin: http://localhost:5173/admin
- Default admin (from .env): admin@techblog.com / admin123  (change it!)

## Search

- Type 2 or more letters in the header search box and matching article titles appear as suggestions.
- Enter (or "See all results") opens /blog?search=word.
- Search looks in title, short description, full content and tag names.
- If nothing is found, the page shows tips, trending topics and popular articles.

## Trending topics

Home page shows trending topics (tags of the most viewed articles). Clicking one opens /blog?tag=slug.
Add your own tags from Admin, Tags page, and tick them inside the post form.

## Adding images (2 ways)

**Way 1 - admin upload (no developer needed):** use the upload button in the post form.
The server resizes it, converts it to webp and saves it in `server/uploads/`.

**Way 2 - VS Code way:** copy the image into `client/public/images/` and type `/images/file-name.jpg`
in the box "Or type image path / link". Inside the content use the "Image Path" button.

Sample articles use images from picsum.photos (random demo photos). Replace them with your own.

## Main API endpoints

| Method | URL | Who | Purpose |
|--------|-----|-----|---------|
| POST | /api/auth/login | public | login, returns JWT |
| GET | /api/posts | public | list (page, limit, category, tag, search, featured, sort) |
| GET | /api/posts/suggest?q= | public | search suggestions |
| GET | /api/posts/slug/:slug | public | one article + related + prev/next |
| GET | /api/tags/trending | public | trending topics |
| GET | /api/posts/admin/all | login | all posts including drafts |
| POST / PUT | /api/posts, /api/posts/:id | login | create / update |
| DELETE | /api/posts/:id | admin | delete |
| CRUD | /api/categories, /api/tags, /api/authors | login | manage (delete = admin only) |
| POST | /api/upload | login | upload and optimise image |
| GET | /sitemap.xml, /robots.txt | public | SEO |

## Before deploying

1. Replace `G-XXXXXXXXXX` and `YOUR_VERIFICATION_CODE` in `client/index.html`.
2. Set `SITE_URL` and `CLIENT_URL` in server `.env` to the real domain.
3. Use a long random `JWT_SECRET` and change the admin password.
4. Build frontend with `npm run build` (output in `client/dist`).
5. If the API is on another domain, set `VITE_API_URL` and `VITE_FILE_URL` in client.
6. Route `/sitemap.xml` and `/robots.txt` of the website domain to the server.
7. Render/Railway free plans delete `server/uploads` on restart. Use Cloudinary or S3 for real use.
