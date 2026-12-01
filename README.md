# 🌉 SamadhanSetu – From Local Problems to Real Solutions

**SamadhanSetu** is a MERN Stack-based community problem reporting and tracking platform that aims to bridge the gap between citizens facing real-world problems and organizations capable of developing solutions.

The platform allows citizens to report local issues, track their submitted complaints, and monitor their progress through a transparent reporting system.

It envisions collaboration between citizens, universities, student teams, government bodies, and industry partners to transform community challenges into meaningful solutions.

---

## 🚀 Key Features

### 👤 Citizen Portal
- User registration and login.
- Secure authentication using JWT.
- Report local community problems.
- Select problem categories.
- Provide problem descriptions and locations.
- View all submitted reports.
- Track individual report details.
- Monitor report status through a progress timeline.
- Personalized citizen dashboard.

### 📊 Report Management
- Unique report identification.
- Category-based problem reporting.
- Report submission timestamps.
- Individual report tracking.
- Status-based progress monitoring.

### 🔐 Security
- Password hashing using bcrypt.
- JWT-based authentication.
- Protected frontend routes.
- Backend authentication middleware.
- User-specific report access.
- Input validation.

### 🌍 Public Platform
- Home page introducing the platform.
- About Us section.
- How It Works section.
- Contact section.
- Stakeholder information.

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React.js | Frontend development |
| Vite | Frontend build tool |
| JavaScript | Application logic |
| React Router | Client-side routing |
| CSS3 | Styling and responsive UI |
| Node.js | Backend runtime |
| Express.js | REST API development |
| MongoDB Atlas | Database |
| Mongoose | MongoDB object modeling |
| JWT | Authentication |
| bcryptjs | Password hashing |
| dotenv | Environment configuration |
| CORS | Cross-origin resource sharing |

---

## 🏗️ Project Architecture

```text
SamadhanSetu/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   └── ProtectedRoute.jsx
│   │   │
│   │   ├── layouts/
│   │   │   └── PublicLayout.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── public/
│   │   │   │   ├── Home.jsx
│   │   │   │   ├── About.jsx
│   │   │   │   ├── Contact.jsx
│   │   │   │   └── HowItWorks.jsx
│   │   │   │
│   │   │   └── citizen/
│   │   │       ├── Login.jsx
│   │   │       ├── Signup.jsx
│   │   │       ├── CitizenDashboard.jsx
│   │   │       ├── ReportProblem.jsx
│   │   │       ├── MyReports.jsx
│   │   │       └── ReportDetails.jsx
│   │   │
│   │   ├── utils/
│   │   │   ├── api.js
│   │   │   └── reports.js
│   │   │
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   └── package.json
│
├── Backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Report.js
│   │
│   ├── middleware/
│   │   └── auth.js
│   │
│   ├── server.js
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

## ⚙️ Installation and Setup

Follow these steps to run SamadhanSetu locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/SamadhanSetu.git
```

```bash
cd SamadhanSetu
```

### 2. Setup Frontend

Open a terminal:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://localhost:5000
```

Start the frontend:

```bash
npm run dev
```

Frontend will run at:

```text
http://localhost:5173
```

### 3. Setup Backend

Open another terminal from the project root:

```bash
cd Backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the Backend directory.

Add the following configuration:

```env
PORT=5000

MONGODB_URI=your_mongodb_connection_string

JWT_SECRET=your_random_secret_key_at_least_32_characters_long

CLIENT_URL=http://localhost:5173
```

**Important:**
- Create a MongoDB database using MongoDB Atlas or a local MongoDB instance.
- Replace the MongoDB connection string with your actual database URI.
- Use a strong, randomly generated JWT secret of at least 32 characters.
- Never upload your `.env` file or database credentials to GitHub.

Start the backend:

```bash
npm run dev
```

Backend will run at:

```text
http://localhost:5000
```

---

## 🔄 Application Workflow

1. **User Registration:** Citizens create an account using their name, email, and password.
2. **Authentication:** Users log in securely using their credentials.
3. **Problem Reporting:** Citizens submit community problems with a title, category, description, and location.
4. **Report Storage:** Report information is stored in MongoDB.
5. **Report Tracking:** Citizens can view their submitted reports through their dashboard.
6. **Progress Monitoring:** Reports display their current status and a progress timeline.

### Report Status Lifecycle

```text
Reported
   ↓
Under Review
   ↓
Verified
   ↓
Assigned
   ↓
Completed
```

---

## 🔌 REST API Endpoints

Base URL: `http://localhost:5000`

### Authentication APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Authenticate user |
| GET | `/api/auth/me` | Get authenticated user |

### Report APIs

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/reports` | Submit a new report |
| GET | `/api/reports` | Get logged-in user's reports |
| GET | `/api/reports/:id` | Get report details |

### Health Check

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check API availability |
| GET | `/api/health` | Check API and database status |

**Authentication:** Protected endpoints require a JWT token in the Authorization header.

```text
Authorization: Bearer YOUR_JWT_TOKEN
```

---

## 🗄️ Database Models

### User Model

| Field | Description |
|---|---|
| name | User's full name |
| email | Unique email address |
| password | Hashed password |
| role | Citizen or admin |
| timestamps | Created and updated dates |

### Report Model

| Field | Description |
|---|---|
| title | Problem title |
| category | Problem category |
| description | Detailed problem description |
| location | Problem location |
| status | Current report status |
| user | Reference to the reporting user |
| timestamps | Created and updated dates |

---

## 🔮 Future Enhancements

The following features are planned improvements for expanding the platform:

- **Admin Dashboard:** Manage, verify, assign, and update community reports.
- **University Portal:** Allow universities and student teams to discover community challenges.
- **Industry Collaboration:** Connect companies with projects requiring technical expertise and resources.
- **AI-Based Categorization:** Automatically classify submitted problems.
- **Location Mapping:** Display reported problems on an interactive map.
- **Image Upload:** Allow citizens to upload supporting photographs.
- **Notification System:** Notify citizens about report status changes.
- **Analytics Dashboard:** Visualize problem categories, report trends, and resolution statistics.
- **Solution Tracking:** Track projects and their real-world impact.

---

## 🎯 Project Objective

The main objective of SamadhanSetu is to create a collaborative ecosystem where community problems can be reported, monitored, and eventually transformed into practical solutions.

Instead of simply reporting problems, the platform aims to connect the people experiencing challenges with those who have the knowledge, resources, and expertise to solve them.

**"Every problem deserves a solution."**

---

## 👨‍💻 Author

**Project Name:** SamadhanSetu

**Project Type:** Full Stack Web Development Project

**Technology:** MERN Stack

**GitHub:** [Your GitHub Profile](https://github.com/YOUR_USERNAME)

---

⭐ If you find this project interesting, consider giving it a star on GitHub!

