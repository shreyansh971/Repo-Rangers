# 🤠 Repo Rangers — Student Team Management Application

> 21CSS301T – Full Stack Development | CLAT-2 Group Assessment  
> SRM Institute of Science and Technology | Academic Year 2024-25 (Even)

---

## 📌 Project Description

A full-stack web application for managing student team members. Users can add members with profile photos, view all members, and see detailed individual profiles. Built with **React.js** (frontend) and **Node.js + Express + MongoDB** (backend).

---

## 🛠 Tech Stack

| Layer    | Technology            |
|----------|-----------------------|
| Frontend | React.js, React Router v6, Axios |
| Backend  | Node.js, Express.js   |
| Database | MongoDB (via Mongoose)|
| File Upload | Multer             |
| Dev Tools | VS Code, MongoDB Compass, Nodemon |

---

## 📁 Project Structure

```
repo-rangers/
├── backend/
│   ├── models/
│   │   └── Member.js          # Mongoose schema
│   ├── routes/
│   │   └── memberRoutes.js    # API routes
│   ├── uploads/               # Uploaded profile photos
│   ├── .env                   # Environment variables
│   ├── server.js              # Express app entry point
│   └── package.json
├── frontend/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── pages/
│   │   │   ├── HomePage.js
│   │   │   ├── AddMemberPage.js
│   │   │   ├── ViewMembersPage.js
│   │   │   └── MemberDetailsPage.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Installation & Setup

### Prerequisites
- Node.js (v16+)
- MongoDB (running locally or Atlas URI)

### 1. Clone the repository
```bash
git clone https://github.com/<your-username>/Repo-Rangers.git
cd Repo-Rangers
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in `backend/`:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/repo-rangers
```

Start the backend:
```bash
npm run dev      # with nodemon (auto-restart)
# or
npm start        # production
```

### 3. Frontend Setup
```bash
cd ../frontend
npm install
npm start
```

The app will open at **http://localhost:3000**

---

## 🔌 API Endpoints

| Method | Endpoint              | Description                  |
|--------|-----------------------|------------------------------|
| GET    | `/api/members`        | Retrieve all team members    |
| GET    | `/api/members/:id`    | Retrieve a single member     |
| POST   | `/api/members`        | Add a new member (form-data) |
| DELETE | `/api/members/:id`    | Remove a member              |

### Test in Browser
- **GET all members:** http://localhost:5000/api/members  
- **GET single member:** http://localhost:5000/api/members/{id}

### POST request body (multipart/form-data)
```
name     — string (required)
role     — string (required)
email    — string (required, unique)
phone    — string
bio      — string
github   — string
image    — file (jpg/png/webp, max 5MB)
```

---

## 📄 Pages

| Page              | Route            | Description                            |
|-------------------|------------------|----------------------------------------|
| Home Page         | `/`              | Landing page with team intro & nav     |
| Add Member        | `/add`           | Form to add a new team member          |
| View Members      | `/members`       | Grid of all team members               |
| Member Details    | `/members/:id`   | Full profile of a single member        |

---

## 👥 Team — Repo Rangers

| Name | Role |
|------|------|
| _(Add your team members here)_ | |

---

## 📝 Notes

- Profile images are stored in `backend/uploads/` and served statically.
- The `uploads/` folder is excluded from git (via `.gitignore`) except for the `.gitkeep` placeholder.
- MongoDB must be running before starting the backend.

---

*Submitted for 21CSS301T – Full Stack Development, CLAT-2 Assessment*  
*Deadline: 01-05-2025, 12:00 PM*
