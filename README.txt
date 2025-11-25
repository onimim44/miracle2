Miracle Market Place - Fullstack (Node.js + Express + MongoDB)

What's included:
- server/ : Express API with JWT auth, product and order endpoints
- client/ : Simple static frontend (index.html) that talks to API
- .env.example in server/

How to run locally:
1. Install Node.js & npm, Docker (for Mongo) or run a MongoDB server.
2. Start MongoDB:
   docker run --name miracle-mongo -p 27017:27017 -d mongo:6
3. Start server:
   cd server
   npm install
   cp .env.example .env
   # edit .env and set JWT_SECRET (and STRIPE key if using payments)
   npm run dev
4. Open the site in your browser:
   http://localhost:4000/

Seed products:
POST http://localhost:4000/api/products/seed
