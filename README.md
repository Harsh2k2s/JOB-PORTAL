# Full-Stack Job Portal

A role-based MERN stack job portal connecting job seekers (Students) and employers (Recruiters), featuring authentication, profile/resume management, company and job postings, search/filtering, and application tracking.

## Live Demo
- **Frontend (Vercel):** https://job-portal-eight-kohl.vercel.app
- **Backend API (Render):** https://job-portal-b2fn.onrender.com

> **Note:** The backend is hosted on Render's free tier, so the first request after inactivity may take ~50 seconds to wake up.

## Tech Stack
- **Frontend:** React.js, Redux Toolkit, React Router, Tailwind CSS, Shadcn UI, Axios
- **Backend:** Node.js, Express.js, MongoDB, Mongoose, JWT (Cookie-based Auth), Multer, Cloudinary
- **Deployment:** Vercel (Frontend), Render (Backend), MongoDB Atlas (Database)

## Key Features
### Student
- Register and log in securely with JWT cookie-based session persistence
- Browse, search, and filter available job listings
- Apply to jobs and track application status in real time
- Update profile details, skills, bio, and resume

### Recruiter
- Create and manage company profiles
- Post new job openings with role details, salary, location, and requirements
- View applicants for posted jobs and update application statuses (Accepted / Rejected)

## Local Setup

### 1. Clone the repository
```bash
git clone [https://github.com/Harsh2k2s/JOB-PORTAL.git](https://github.com/Harsh2k2s/JOB-PORTAL.git)
cd JOB-PORTAL
