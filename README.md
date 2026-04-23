# 🎓 Student Grievance Management System
**MERN Stack | AI308B - AI Driven Full Stack Development | MSE-2**

---

## 📁 Project Structure

```
grievance-system/
├── backend/
│   ├── models/
│   │   ├── Student.js        ← Mongoose schema (name, email, password hashed)
│   │   └── Grievance.js      ← Mongoose schema (title, desc, category, status, date)
│   ├── routes/
│   │   ├── auth.js           ← POST /api/register, POST /api/login
│   │   └── grievances.js     ← Full CRUD + Search
│   ├── middleware/
│   │   └── auth.js           ← JWT protect middleware
│   ├── server.js             ← Express app entry point
│   ├── .env.example          ← Copy to .env and fill credentials
│   └── package.json
└── frontend/
    ├── public/index.html
    └── src/
        ├── App.js            ← React Router setup + protected routes
        ├── api.js            ← Axios instance with JWT interceptor
        ├── context/AuthContext.js
        ├── pages/
        │   ├── Register.js / Login.js / Dashboard.js
        │   └── *.module.css
        └── components/
            ├── GrievanceForm.js   ← Create + Edit form
            └── GrievanceCard.js   ← Display card with Edit/Delete
```

---

## 🚀 Local Setup

### Backend
```bash
cd backend
cp .env.example .env       # Add your MongoDB URI and JWT secret
npm install
npm run dev                # Runs on http://localhost:5000
```

### Frontend
```bash
cd frontend
npm install
npm start                  # Runs on http://localhost:3000
```

---

## 🔌 API Endpoints

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | /api/register | ❌ | Register student |
| POST | /api/login | ❌ | Login and get JWT |
| POST | /api/grievances | ✅ | Submit grievance |
| GET | /api/grievances | ✅ | Get all grievances |
| GET | /api/grievances/:id | ✅ | Get grievance by ID |
| PUT | /api/grievances/:id | ✅ | Update grievance |
| DELETE | /api/grievances/:id | ✅ | Delete grievance |
| GET | /api/grievances/search?title=xyz | ✅ | Search by title |

Auth header: `Authorization: Bearer <token>`

---

## ☁️ Deployment on Render

### Backend
1. Push backend folder to GitHub
2. Create **Web Service** on [render.com](https://render.com)
   - **Root directory**: `backend`
   - **Build command**: `npm install`
   - **Start command**: `node server.js`
3. Add environment variables:
   - `MONGO_URI` = your Atlas URI
   - `JWT_SECRET` = any secret string

### Frontend
1. Push frontend folder to GitHub
2. Create **Static Site** on Render
   - **Root directory**: `frontend`
   - **Build command**: `npm install && npm run build`
   - **Publish directory**: `build`
3. Add environment variable:
   - `REACT_APP_API_URL` = your Render backend URL + `/api`

---

## 🛠 Tech Stack
- **Frontend**: React 18, React Router v6, Axios, CSS Modules
- **Backend**: Node.js, Express.js, Mongoose
- **Database**: MongoDB Atlas
- **Auth**: JWT + bcryptjs
- **Deployment**: GitHub + Render
