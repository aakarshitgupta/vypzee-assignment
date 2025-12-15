# Shopping List App

Minimal full-stack shopping list built for a hiring assignment. Users can sign up, log in, and manage a personal shopping list with a clean UI.

## Tech Stack
- Frontend: React, TypeScript, Vite
- Backend: Node.js, Express
- Database: MongoDB with Mongoose
- Auth: JWT + bcrypt

## Getting Started

### Prerequisites
- Node.js 20+
- MongoDB instance (local or hosted)

### Backend
1. Install dependencies:
   ```bash
   cd server
   npm install
   ```
2. Create `.env` from the example:
   ```
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/shopping-list
   JWT_SECRET=replace_this_secret
   ```
3. Start the API:
   ```bash
   npm run dev
   ```

### Frontend
1. Install dependencies:
   ```bash
   cd client
   npm install
   ```
2. Create `client/.env` if you need a custom API URL:
   ```
   VITE_API_URL=http://localhost:5000
   ```
3. Run the dev server:
   ```bash
   npm run dev
   ```

## API Endpoints
- `POST /auth/signup` – create account
- `POST /auth/login` – log in, returns JWT
- `GET /items` – list current user's items (JWT)
- `POST /items` – create item (JWT)
- `PUT /items/:id` – update item or toggle completion (JWT)
- `DELETE /items/:id` – delete item (JWT)

## Project Structure
```
server/   Express app, routes, controllers, models, middleware
client/   React app with hooks, services, components, pages
```

## Notes
- CORS is enabled for local development; set `VITE_API_URL` when deploying.
- Items are user-scoped; JWT is required on all `/items` routes.




