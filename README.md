# Full Stack E-Commerce Store (MERN)

**Live demo:** https://kavya-ecommerce.up.railway.app

On the login page, press **Try as a shopper** or **Try as an admin** to look around without signing up.
(Demo accounts: `user@demo.com` and `admin@demo.com`, password `demo1234`.)

## What it is

An online clothing store where you can browse products, filter them by category and brand,
search, add items to a cart and manage delivery addresses. There's also an admin side where
a store owner can add, edit and delete products, upload homepage banners and update order status.

## Why I built it

I wanted to build a complete shopping app on my own, the kind every online store needs:
user accounts, a product catalogue, a cart that remembers you and an admin panel. It was a
way to learn how a React front end, an Express API and a MongoDB database fit together in
one real product.

## How it works

- **Front end:** React with Vite, Redux Toolkit for app state, Tailwind CSS and shadcn/ui for the design.
- **Back end:** Node.js and Express, with a REST API under `/api`.
- **Database:** MongoDB through Mongoose (products, users, carts, addresses, orders, reviews).
- **Login:** passwords are hashed with bcrypt, and the session is a JWT in an httpOnly cookie.
  Shopper and admin pages are protected by role.
- **Images:** product images upload to Cloudinary.
- **Payments:** PayPal checkout (turned off in the live demo, so nobody is charged).

In the live demo the server runs MongoDB in memory and fills it with sample products and the
two demo accounts, so it works without any setup. Demo data resets when the server restarts.

## Run it on your computer

```bash
npm install --prefix client && npm install --prefix server
cp server/.env.example server/.env   # add your MongoDB URL, or leave it empty for the demo database
npm --prefix server run dev          # API on http://localhost:5000
npm --prefix client run dev          # app on http://localhost:5173
```

## What I'd add next

Order history emails, product reviews with photos and a proper payment provider for India such as Razorpay.

## Design decisions

- **One server for the app and the API:** Express serves the built React app, so the live demo needs one free service and has no cross-site cookie issues.
- **JWT in an httpOnly cookie:** the token can't be read by page scripts, which protects it from XSS.
- **Redux Toolkit slices per feature:** auth, cart, products, orders and admin each own their state, which keeps components simple.
- **Server-side checks:** sign-up, login and search inputs are validated on the server, and search text is escaped so it can't break the query.
- **Demo mode:** without a database URL the server starts an in-memory MongoDB with sample data, so anyone can try it with no setup.

---
Built by [Kavya Soni](https://github.com/Kavya67s)
