# CivicConnect – Civic Complaint Management Platform

CivicConnect is a full-stack MERN-based civic complaint management platform that connects citizens with government departments through a transparent digital system. It enables citizens to report public issues, track complaint progress, and stay informed about administrative actions.

The platform provides administrators and department officers with tools to manage complaints, monitor resolution progress, and identify areas requiring attention.

## 1. Key Features

### Citizen Module
- Citizen registration and login.
- Submit complaints related to roads, accidents, water, electricity, cleanliness, and other civic issues.
- Add complaint descriptions and location details.
- View, track, and manage submitted complaints.
- Like and explore public complaints.
- Monitor complaint status and progress updates.
- Receive notifications about complaint updates.
- Switch between English and Hindi.
- Locate complaints using an interactive map.
- Generate, save, and manage RTI application drafts through RTI Assistance.

### Admin Module
- Secure admin authentication and role-based access.
- View and manage submitted complaints.
- Assign complaints to appropriate departments.
- Update complaint statuses.
- Monitor citizen complaints and engagement.
- View complaint locations through an interactive map.
- Track complaint progress and officer updates.
- Manage notifications and escalations.
- Access an analytics dashboard with complaint statistics and visualisations.

### Department Officer Module
- Department-specific officer login.
- View complaints assigned to the officer's department.
- Update complaint statuses.
- Add remarks and progress updates.
- Upload progress photographs as evidence.
- View department complaint locations on a map.
- Receive relevant complaint notifications.

## 2. Technology Stack

| Layer | Technologies |
|---|---|
| Frontend | React.js, Vite, React Router DOM, Context API, CSS |
| Visualisation | Recharts |
| Maps | Leaflet, React Leaflet |
| Icons | Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB Atlas, Mongoose |
| Authentication | JWT, bcryptjs |
| File Handling | Multer, Cloudinary |
| Security | CORS, dotenv, Helmet |

**Deployment:** Vercel (Frontend), Render (Backend), MongoDB Atlas (Database), Cloudinary (Image Storage).

## 3. Advanced Features

### A. File Uploads and Cloud Storage
- Department officers can upload photographs with complaint progress updates.
- Multer handles file uploads, while Cloudinary provides cloud-based image storage.
- Supported formats: JPG, JPEG, PNG, and WEBP.
- Maximum image size: 5 MB.
- Uploaded photographs provide visual evidence of ongoing work and complaint resolution.

### B. Scheduled Tasks and Automatic Complaint Escalation
- The backend performs scheduled checks for overdue unresolved complaints.
- Complaints pending beyond the configured time can trigger reminders and escalation notifications.
- Administrators, officers, and citizens receive relevant notifications.
- Automated follow-ups reduce manual intervention and encourage timely resolution.

### C. Admin Analytics Dashboard
The Admin Dashboard includes three visualisations developed using Recharts. Complaint data is retrieved through the existing `/api/incidents` endpoint and processed on the frontend using JavaScript array methods such as `filter()` and `map()`.

The dashboard provides:

1. **Complaint Status Distribution – Pie Chart:** Displays Pending, In Progress, Resolved, and Rejected complaints.
2. **Department-wise Complaints – Bar Chart:** Displays the number of complaints assigned to each department.
3. **Resolved Complaints by Department – Line Chart:** Displays resolved complaint counts across departments.

These visualisations help administrators understand complaint distribution and evaluate departmental resolution performance.

## 4. Authentication and Security

CivicConnect implements multiple authentication and security mechanisms:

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

The primary data models include:

| Model | Purpose |
|---|---|
| User | Stores user information, credentials, roles, and department details. |
| Incident | Stores complaint details, category, location, assigned department, status, likes, and progress information. |
| RTI Application | Stores RTI application-related information. |
| Notification | Stores notification records for relevant users. |

The schemas implement validation rules and references wherever applicable.

## 6. Project Structure

The following represents the project's general directory structure. Actual filenames and folders may vary.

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

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd CivicConnect
```

### Step 2: Install Frontend Dependencies

Run from the project root:

```bash
npm install
```

### Step 3: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 4: Configure Environment Variables

Create a `.env` file inside the `backend` directory:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Use your own credentials. Never commit `.env` files or expose sensitive configuration publicly.

### Step 5: Start the Backend

From the backend directory:

```bash
npx nodemon server.js
```

### Step 6: Start the Frontend

Open a separate terminal in the project root:

```bash
npm run dev
```

Access the application at the local URL provided by Vite, usually:

`http://localhost:5173`

## 8. API Structure

The backend exposes RESTful API endpoints for the application's different modules.

| Endpoint | Purpose |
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

This approach separates backend data processing from frontend chart rendering.

## 10. Deployment Architecture

CivicConnect uses the following deployment architecture:

| Component | Platform |
|---|---|
| Frontend | Vercel |
| Backend | Render |
| Database | MongoDB Atlas |
| Image Storage | Cloudinary |

Production configuration uses environment variables to manage backend settings, database credentials, JWT secrets, and Cloudinary credentials.

## 11. Future Enhancements

- Real-time complaint notifications using WebSockets.
- More detailed analytics and performance indicators.
- Improved complaint prioritisation.
- Enhanced accessibility and mobile experience.
- Additional monitoring and automated testing.

## 12. Project Deployment 
- **Live Website (Frontend):** https://civic-connect-seven-tau.vercel.app
- **Backend API:** https://civicconnect-backend-9h33.onrender.com
- **GitHub Repository:** https://github.com/rashiloya2803-ai/CivicConnect

## 13. Conclusion
CivicConnect aims to improve communication between citizens and government departments through a transparent and accessible civic complaint management system.
By integrating the MERN stack with cloud image storage, automated complaint escalation, interactive maps, and data visualisation, the platform provides an integrated solution for reporting, tracking, and managing civic complaints.
