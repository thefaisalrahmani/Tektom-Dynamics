# Tektom Dynamics – Full Stack Business Website & Recruitment Management System

**Tektom Dynamics** is a full-stack business website and recruitment management platform built using the MERN stack. It provides a professional online presence for the company along with an integrated admin panel to manage job openings, candidate applications, contact enquiries and users.

The platform includes secure authentication, resume uploads, email integration and a centralized dashboard for administrative operations.

## 🌐 Live Demo

- **Live Website:** https://tektom-frontend.vercel.app/

## 🚀 Features

### 1. Public Website
- Professional and responsive company website.
- Home, About Us and Services pages.
- Careers page with job listings.
- Contact page with enquiry submission.
- Responsive user interface.

### 2. Admin Panel
- Secure admin authentication.
- Centralized admin dashboard.
- Candidate application management.
- Contact enquiry management.
- User management.
- Job creation and management.
- Protected admin routes.

### 3. User Authentication
- User registration and login.
- Protected user dashboard.
- Authentication-based route access.

### 4. Recruitment Management
- Display available job openings.
- Accept candidate applications.
- Resume upload functionality.
- Manage candidate information through the admin panel.

### 5. Cloudinary Integration
- Cloud-based resume storage.
- Cloudinary API integration for file management.

### 6. Email Integration
- Nodemailer integration.
- SMTP-based email configuration.
- Email replies to business enquiries through the admin dashboard.

### 7. Backend & Database
- REST API development using Express.js.
- MongoDB Atlas database integration.
- Mongoose for database operations.
- JWT-based authentication.
- Password hashing using bcryptjs.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, HTML5, CSS3 |
| Build Tool | Vite |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Authentication | JWT, bcryptjs |
| API Integration | Axios |
| File Storage | Cloudinary, Multer |
| Email Service | Nodemailer |
| Deployment | Vercel |
| Version Control | Git, GitHub |

## 📁 Project Structure

```text
TektomDynamics/
│
├── tektom-frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── Services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   ├── vite.config.js
│   └── vercel.json
│
├── tektom-backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
```

*Note: The structure shows the main project organization; individual folders may contain additional files.*

## ⚙️ Installation & Setup

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB Atlas account
- Cloudinary account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/thefaisalrahmani/Tektom-Dynamics.git
```

```bash
cd Tektom-Dynamics
```

### 2. Setup Backend

```bash
cd tektom-backend
npm install
```

Create a `.env` file inside the `tektom-backend` folder.

Add the following environment variables:

```env
PORT=5001
MONGO_URI=your_mongodb_connection_string

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

ADMIN_NAME=your_admin_name
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password

JWT_SECRET=your_jwt_secret

EMAIL_HOST=your_smtp_host
EMAIL_PORT=your_smtp_port
EMAIL_SECURE=false
EMAIL_USER=your_email
EMAIL_PASS=your_email_password
EMAIL_FROM=your_sender_email
```

Start the backend:

```bash
npm run dev
```

Backend runs locally at:

`http://localhost:5001`

### 3. Setup Frontend

Open another terminal:

```bash
cd tektom-frontend
npm install
```

Create a `.env` file inside `tektom-frontend`:

```env
VITE_API_URL=http://localhost:5001
```

Start the frontend:

```bash
npm run dev
```

Frontend runs locally at:

`http://localhost:5173`

## 🔗 Frontend Routes

| Route | Description |
|---|---|
| `/` | Home |
| `/about` | About Us |
| `/services` | Services |
| `/careers` | Careers |
| `/contact` | Contact Us |
| `/signup` | User Registration |
| `/login` | User Login |
| `/user/dashboard` | User Dashboard |

### Admin Routes

| Route | Description |
|---|---|
| `/admin/login` | Admin Login |
| `/admin/dashboard` | Admin Dashboard |
| `/admin/candidates` | Candidate Management |
| `/admin/contact-enquiries` | Contact Enquiries |
| `/admin/users` | User Management |
| `/admin/jobs` | Job Management |

## 🔌 Backend API Route Prefixes

| API Route | Description |
|---|---|
| `/api/contact` | Contact Enquiries |
| `/api/candidates` | Candidate Applications |
| `/api/jobs` | Job Operations |
| `/api/admin/jobs` | Admin Job Management |
| `/api/admin` | Admin Operations |
| `/api/admin/dashboard` | Dashboard Data |
| `/api/users` | User Operations |

*Refer to the individual route files for the exact HTTP methods and endpoint paths.*

## ☁️ Deployment

The application is deployed using Vercel.

**Frontend Deployment**
- Platform: Vercel
- Framework: React + Vite
- Build Command: `npm run build`
- Output Directory: `dist`

**Backend Deployment**
- Platform: Vercel
- Framework: Express.js
- Environment Variables configured through Vercel Project Settings.

**Database:** MongoDB Atlas  
**File Storage:** Cloudinary

## 🔐 Security

- JWT-based authentication.
- Password hashing using bcryptjs.
- Protected admin and user routes.
- Environment variables for sensitive credentials.
- Secure cloud-based database configuration.

Never commit `.env` files, passwords, API keys or other secrets to GitHub.

## 👨‍💻 Developer

**Faisal Rahmani**

Full Stack Web Developer

- GitHub: https://github.com/thefaisalrahmani
- Project Repository: https://github.com/thefaisalrahmani/Tektom-Dynamics

## 📄 License

This project is currently maintained by its developer. No open-source license has been specified.
