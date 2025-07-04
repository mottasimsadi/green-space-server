# 🌿 Green Space Backend API

This is the backend server for the Gardening Community & Resource Hub. It provides a RESTful API to manage garden tips, including sharing, updating, deleting, liking, and retrieving trending tips. Built with Express.js and MongoDB.

## 🚀 Live API URL

**Base URL:** https://green-space-server.vercel.app/

## 🛠️ Tech Stack

- Node.js
- Express.js
- MongoDB
- CORS & dotenv
- Hosted on: Vercel

## 📦 Installation & Run Locally

### 1. Clone the repository
```bash
git clone https://github.com/Programming-Hero-Web-Course4/b11a10-server-side-mottasimsadi
cd b11a10-server-side-mottasimsadi
```

### 2. Install dependencies
```bash
npm install
```

### 3. Create `.env` file
```env
DB_USER=db_username
DB_PASS=db_password
```
*Make sure your MongoDB user has access to the database and proper permissions.*

### 4. Run server
```bash
nodemon index.js
```
*Server runs at: http://localhost:3000*

## 🌿 API Endpoints
**Base:** `/tips`

| Method | Route                  | Description                           |
|--------|------------------------|---------------------------------------|
| GET    | `/tips?status=Public` | Get all tips (optionally filter status) |
| GET    | `/tips/trending`      | Get top 6 most liked public tips      |
| GET    | `/tips/:id`           | Get a specific tip by ID              |
| POST   | `/tips`               | Add a new tip                         |
| PATCH  | `/tips/:id`           | Update a tip by ID                    |
| DELETE | `/tips/:id`           | Delete a tip by ID                    |
| PATCH  | `/tips/:id/like`      | Increment like count                  |
| GET    | `/tips/user/:email`   | Get tips created by a specific user   |

## 🧪 Sample Environment Setup
```env
DB_USER=db_username
DB_PASS=db_password
```

## 📁 Project Structure
```bash
.
├── index.js           # Entry point
├── .env               # Environment variables
├── package.json
```
*No separate route/controller folder since it's a single-file REST API for simplicity.*

## ✅ Features
- Full CRUD for gardening tips
- Trending tips sorting using `totalLiked`
- Filter tips by availability
- Secure access via environment variables
- JSON-based clean RESTful structure

## 🧹 Notes
- Ensure `totalLiked` is included in inserted tip objects (e.g., `totalLiked: 0`)
- Frontend must send `authorName`, `authorEmail`, and `createdAt` when submitting new tips
- CORS enabled globally for frontend integration

*This API powers the Green Space ReactJS application 🌱*