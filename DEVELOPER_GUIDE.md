# Developer Guide — EventSphere

Welcome to the EventSphere developer guide. This document provides the necessary information to set up the development environment, understand the project architecture, and start contributing to the EventSphere platform.

## 🗺️ Core Technologies

- **Frontend:** React, Vite, CSS Modules / Inline Styles
- **Backend:** Node.js, Express.js
- **Database:** MongoDB, Mongoose
- **Authentication:** JWT, bcryptjs
- **File Uploads:** Multer, Cloudinary

## 📁 Project Structure

```text
eProject/
├── frontend/          # React Vite application
│   ├── src/
│   │   ├── admin/     # Admin dashboard components
│   │   ├── exhibitor/ # Exhibitor portal components
│   │   ├── user/      # Attendee interface components
│   │   ├── components/# Reusable UI components
│   │   ├── Utils/     # Theme configuration
│   │   └── api.js     # API integration layer
├── controllers/       # Express route controllers
├── models/            # Mongoose schemas (User, Expo, Booth, etc.)
├── routes/            # Express API routes
├── middleware/        # Auth & upload middleware
├── connection/        # DB configuration
└── server.js          # Main Node.js/Express server entry point
```

## 🛠 Setup & Installation

### Prerequisites
- Node.js (v18+)
- MongoDB Atlas account or Local MongoDB
- Cloudinary Account (for image uploads)

### 1. Environment Variables
Create a `.env` file in the root directory:
```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

### 2. Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### 3. Seed Database
Run the seed script to populate realistic data (Admin, Expos, Sessions, Booths):
```bash
node seed_real.js
```

### 4. Run the Application
Start both the backend and frontend servers:

**Terminal 1 (Backend):**
```bash
npm run dev # Starts backend on port 5000
```

**Terminal 2 (Frontend):**
```bash
cd frontend
npm run dev # Starts frontend on port 5173
```

## 🔑 Default Login Credentials (for local testing)
After running the seed script, you can log in with:
- **Admin:** `admin@eventsphere.com` / `admin123`
- **Exhibitor:** `exhibitor@demo.com` / `password123`
- **Attendee:** `john@example.com` / `password123`
