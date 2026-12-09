# Quora RESTFull API

Ek chhota Express aur EJS app jisme posts list, create, aur alag detail page par view ki ja sakti hain. Har post ko `uuid` package se unique ID milti hai.

## App chalana

Project folder ke andar terminal kholkar:

```bash
npm install
npm start
```

App `http://localhost:3000` par start hota hai. Posts dekhne ke liye `http://localhost:3000/posts` kholen.

## Features

- `/posts` par saari posts cards mein dikhai deti hain.
- Har post ke neeche **View post** button us post ka detail page kholta hai.
- `/posts/new` par nayi post ka form hai.
- `/posts/:id/edit` par post edit form hai; save karne par changes update hote hain.
- Form submit karne par post ko naya UUID milta hai aur post list mein add hoti hai.
- Edit form `method-override` ke zariye `PATCH` request bhejta hai.
- Galat ya na milne wali post ID par `404 Post not found` aata hai.
- EJS templates mein username aur content HTML-escaped render hote hain.
- Posts filhaal memory mein rakhi jaati hain; server restart hone par nayi posts aur runtime mein generate hue IDs reset ho jaate hain.

## Routes

| Method | Path | Kaam |
| --- | --- | --- |
| `GET` | `/posts` | Posts ki list dikhata hai |
| `GET` | `/posts/new` | Nayi post ka form dikhata hai |
| `POST` | `/posts` | Form data se post banata hai |
| `GET` | `/posts/:id` | UUID se ek specific post dikhata hai |
| `GET` | `/posts/:id/edit` | Post edit form dikhata hai |
| `PATCH` | `/posts/:id` | Post ka username aur content update karta hai |
| `DELETE` | `/posts/:id` | UUID ke zariye post delete karta hai |

## Packages aur modules

### `package.json` ke packages

| Package | Use |
| --- | --- |
| `express` | Web server, routes, request/response handling aur middleware |
| `ejs` | Server-side HTML pages render karne ke liye |
| `uuid` | `v4()` se har post ke liye unique ID banane ke liye |
| `method-override` | HTML form ke `?_method=PATCH` ko `PATCH` request mein badalne ke liye |
| `nodemon` | Development mein file changes par server restart karne ke liye; `npm start` script mein use hota hai |

Exact version ranges `package.json` mein hain; poora installed dependency tree `package-lock.json` mein record hai.

### Node.js built-in modules / Express middleware

- `path` (Node.js built-in): `views` aur `public` folders ke absolute paths banata hai.
- `express.json()`: JSON request body parse karta hai.
- `express.urlencoded({ extended: true })`: HTML form ka URL-encoded data `req.body` mein parse karta hai.
- `express.static(...)`: `public` folder ki files, jaise `/style.css`, serve karta hai.

## Project structure

```text
Quora-RESTFull-api/
├── index.js             # Express app, in-memory posts aur routes
├── package.json         # Packages aur npm scripts
├── package-lock.json    # Exact dependency tree
├── public/
│   └── style.css        # Pages ki shared styling
└── views/
    ├── form.ejs         # Nayi post ka form
    ├── index.ejs        # Posts list
    └── post.ejs         # Ek post ka detail page
```

## npm script

- `npm start` — `nodemon index.js` se development server chalata hai.
