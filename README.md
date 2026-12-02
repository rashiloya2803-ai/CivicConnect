# CivicConnect – Smart Civic Complaint Management Platform

CivicConnect is a full-stack MERN-based civic complaint management platform designed to connect citizens with government departments. It enables citizens to report public issues, track complaint progress, and interact with the administration through a transparent digital system.

The platform helps administrators and department officers manage complaints efficiently, monitor resolution progress, and identify areas that require attention.

## 1. Key Features

### Citizen Module
- Citizen registration and login.
- Submit complaints related to roads, accidents, water issues, electricity, cleanliness, and other civic problems.
- Add complaint descriptions and location details.
- View and track submitted complaints.
- Like complaints and view public complaints.
- View complaint progress and status updates.
- Receive notifications about complaint updates.
- Switch between English and Hindi.
- Locate complaints through an interactive map.
- Generate, save, and manage RTI application drafts through RTI Assistance.

### Admin Module
- Admin authentication and role-based access.
- View and manage submitted complaints.
- Assign complaints to appropriate departments.
- Update complaint status.
- Monitor citizen complaints and engagement.
- View complaint locations on an interactive map.
- Monitor complaint progress and officer updates.
- Manage notifications and escalations.
- Access an analytics dashboard with visualisations of complaint statistics.

### Department Officer Module
- Department-specific officer login.
- View complaints assigned to the officer's department.
- Update complaint status.
- Add remarks and progress updates.
- Upload progress photographs as evidence.
- View department complaint locations on a map.
- Receive relevant complaint notifications.

## 2. Technology Stack

### Frontend
- React.js
- Vite
- React Router DOM
- Context API
- Recharts
- Leaflet and React Leaflet
- Lucide React
- CSS

### Backend
- Node.js
- Express.js
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- Multer
- Cloudinary
- CORS
- dotenv
- Helmet

### Database and Storage
- MongoDB Atlas
- Cloudinary for image storage

### Deployment
- Frontend: Vercel
- Backend: Render
- Database: MongoDB Atlas

## 3. Advanced Features

The project implements additional features beyond the basic MERN stack requirements.

### A. File Uploads and Cloud Storage
- Department officers can upload photographs while submitting complaint progress updates.
- Multer handles file uploads.
- Cloudinary stores uploaded images in the cloud.
- Image validation supports JPG, JPEG, PNG, and WEBP formats.
- Maximum permitted image size is 5 MB.
- Progress photographs provide visual evidence of complaint work and resolution.

### B. Scheduled Tasks and Automatic Complaint Escalation
- The backend runs scheduled checks for overdue unresolved complaints.
- Complaints that remain pending or unresolved beyond the configured time can trigger reminders and escalation notifications.
- Notifications help administrators, department officers, and citizens stay informed.
- This reduces the need for manual follow-ups and encourages timely complaint resolution.

### C. Data Visualisation Dashboard

The Admin Dashboard includes three analytics visualisations built using Recharts.

The dashboard retrieves complaint records through the existing `/api/incidents` API endpoint. The fetched data is processed on the frontend using JavaScript array methods such as `filter()` and `map()` to calculate complaint statistics.

The three visualisations are:

1. **Complaint Status Distribution – Pie Chart:** Displays the distribution of Pending, In Progress, Resolved, and Rejected complaints.
2. **Department-wise Complaints – Bar Chart:** Displays the number of complaints assigned to each department.
3. **Resolved Complaints by Department – Line Chart:** Displays the number of resolved complaints across different departments.

These charts help administrators understand complaint distribution and monitor departmental complaint resolution.

## 4. Authentication and Security

- User registration and login.
- Password hashing using bcryptjs.
- JWT-based authentication.
- Role-based access control for citizens, administrators, and department officers.
- Protected frontend routes.
- Backend authentication and authorization middleware.
- Environment variables for sensitive configuration.
- CORS configuration.
- Helmet for additional HTTP security headers.

## 5. Database Structure

The application uses MongoDB Atlas with Mongoose schemas.

Important data models include:

- **User:** Stores user information, credentials, roles, and department details.
- **Incident:** Stores complaint details, category, location, assigned department, status, likes, and progress information.
- **RTI Application:** Stores RTI application-related information.
- **Notification:** Stores notification records for relevant users.

The schemas use validation rules and references where applicable.

## 6. Project Structure

The following is a representative overview. Actual filenames and folders may vary depending on the repository.

```text
CivicConnect/
│
├── backend/
│   ├── config/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── src/
│   ├── components/
│   ├── pages/
│   ├── AdminDashboard.jsx
│   ├── AdminDashboard.css
│   ├── DepartmentDashboard.jsx
│   ├── ComplaintMap.jsx
│   ├── LanguageContext.jsx
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── public/
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

## 7. Installation and Setup

### Prerequisites
- Node.js and npm
- MongoDB Atlas account
- Cloudinary account
- Git

### Step 1: Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CivicConnect
```

### Step 2: Install frontend dependencies

From the project root:

```bash
npm install
```

### Step 3: Install backend dependencies

```bash
cd backend
npm install
```

### Step 4: Configure environment variables

Create a `.env` file inside the backend directory and configure the following variables:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Use your own credentials. Never commit `.env` files or expose secrets publicly.

### Step 5: Start the backend

From the backend directory:

```bash
npx nodemon server.js
```

### Step 6: Start the frontend

Open another terminal in the project root:

```bash
npm run dev
```

Open the local URL displayed by Vite, usually:

```text
http://localhost:5173
```

## 8. API Structure

The backend exposes RESTful API endpoints for different application modules.

| Route | Purpose |
|---|---|
| `/api/auth` | User registration and authentication |
| `/api/incidents` | Complaint management |
| `/api/contact` | Contact form |
| `/api/officer` | Department officer operations |
| `/api/rti` | RTI assistance and applications |
| `/api/notifications` | Notification management |
| `/api/analytics` | Admin analytics and complaint statistics |

The analytics endpoint is protected using authentication and admin authorization middleware.

## 9. Analytics Implementation

The analytics API uses MongoDB aggregation pipelines to calculate:

- Complaint counts grouped by status.
- Complaint counts grouped by department.
- Resolved complaint counts grouped by department.

The aggregated results are returned through the Express API and displayed using Recharts in the Admin Dashboard.

This separates data processing in the backend from chart rendering in the frontend.

## 10. Deployment

The application uses the following deployment architecture:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas
- **Image storage:** Cloudinary

Production configuration uses environment variables for backend configuration, database credentials, JWT secrets, and Cloudinary credentials.

## 11. Future Enhancements

- Real-time complaint notifications using WebSockets.
- More detailed analytics and performance indicators.
- Improved complaint prioritisation.
- Enhanced accessibility and mobile experience.
- Additional monitoring and automated testing.

## 12. Conclusion

CivicConnect aims to improve communication between citizens and government departments through a transparent and accessible complaint management system.

By combining React, Node.js, Express, and MongoDB with cloud image storage, scheduled escalation, and data visualisation, the platform provides an integrated solution for reporting, tracking, and managing civic complaints.

## Live Demo and Repository

- **Live Website (Frontend):** https://civic-connect-seven-tau.vercel.app
- **Backend API:** https://civicconnect-backend-9h33.onrender.com
- **GitHub Repository:** https://github.com/rashiloya2803-ai/CivicConnect



---

**Project:** CivicConnect  
**Category:** Full Stack Web Application  
**Technology:** MERN Stack  
**Purpose:** Smart Civic Complaint Management
