# 🤖 AI-Powered Resume & Job Matcher

An AI-powered full-stack recruitment platform that connects candidates with relevant job opportunities based on their resume skills, experience, and education.

Candidates can upload their resumes, receive AI-powered resume parsing and job-match scores, and apply for jobs. Recruiters can create job postings, view matched candidates, and manage applications.

---

## 🚀 Features

### 👨‍💻 Candidate

- Register and login securely
- JWT-based authentication
- Access and refresh token authentication
- Upload PDF/DOCX resume
- Automatic resume text extraction
- AI-powered resume parsing
- View extracted:
  - Skills
  - Experience
  - Education
  - Summary
- Browse available jobs
- View AI-generated job match scores
- View AI-generated match reasoning
- Apply for jobs
- Track application status

### 🧑‍💼 Recruiter

- Register and login as a recruiter
- JWT-based authentication
- Create job postings
- Define required skills
- Specify experience level
- Edit job postings
- Delete job postings
- View applicants for each job
- View candidates ranked by match score
- View AI-generated matching reasons
- Update application status:
  - Pending
  - Shortlisted
  - Rejected

---

# 🧠 AI Resume Matching

The application uses the **Google Gemini API** for two main tasks:

1. Resume parsing
2. Job-match scoring

All Gemini-related logic is isolated inside:

```text
backend/services/aiService.js
```

This keeps the AI provider separate from the controllers and routes, making it easier to replace Gemini with another AI provider in the future.

---

## 1️⃣ AI Resume Parsing

When a candidate uploads a resume, the backend follows this flow:

```text
Resume PDF/DOCX
       ↓
     Multer
       ↓
Text Extraction
       ↓
PDF/DOCX Parser
       ↓
Gemini API
       ↓
Structured Resume Data
       ↓
MongoDB
```

The application extracts the text from the uploaded document and sends it to Gemini with a structured prompt.

Gemini is instructed to return JSON in the following format:

```json
{
  "skills": [],
  "experience": [],
  "education": [],
  "summary": ""
}
```

The parsed information is then stored in the candidate's resume document.

---

# 2️⃣ AI Job Matching

When a candidate views or applies for a job, the system compares the candidate's resume information with the job requirements.

```text
Candidate Resume
       +
Job Requirements
       ↓
Gemini API
       ↓
Match Score + Reason
       ↓
Application
       ↓
MongoDB
```

Example AI response:

```json
{
  "matchScore": 87,
  "reason": "Strong match based on Java, SQL, REST API and problem-solving skills."
}
```

The match score and reasoning are stored with the application.

This allows recruiters to see candidates ranked according to their job compatibility.

---

# 🛠️ Tech Stack

## Frontend

- React
- Vite
- Tailwind CSS
- Axios

## Backend

- Node.js
- Express.js
- REST API

## Database

- MongoDB
- Mongoose
- MongoDB Atlas

## Authentication

- JWT
- Access Tokens
- Refresh Tokens
- bcrypt

## AI

- Google Gemini API

## File Upload

- Multer
- PDF parsing using `pdf-parse`
- DOCX parsing using `mammoth`

## Validation

- express-validator

## Configuration

- dotenv

---

# 📁 Project Structure

```text
AI-Resume-Job-Matcher/
│
├── backend/
│   │
│   ├── config/
│   │   ├── db.js
│   │   └── env.js
│   │
│   ├── controllers/
│   │   ├── applicationController.js
│   │   ├── authController.js
│   │   ├── jobController.js
│   │   └── resumeController.js
│   │
│   ├── middleware/
│   │   ├── authMiddleware.js
│   │   ├── errorMiddleware.js
│   │   ├── roleMiddleware.js
│   │   └── uploadMiddleware.js
│   │
│   ├── models/
│   │   ├── Application.js
│   │   ├── Job.js
│   │   ├── Resume.js
│   │   └── User.js
│   │
│   ├── routes/
│   │   ├── applicationRoutes.js
│   │   ├── authRoutes.js
│   │   ├── jobRoutes.js
│   │   └── resumeRoutes.js
│   │
│   ├── services/
│   │   └── aiService.js
│   │
│   ├── utils/
│   │   ├── generateToken.js
│   │   └── parseResume.js
│   │
│   ├── uploads/
│   │
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   │
│   ├── src/
│   │   │
│   │   ├── api/
│   │   │   └── client.js
│   │   │
│   │   ├── components/
│   │   │   └── Layout.jsx
│   │   │
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   │
│   │   ├── pages/
│   │   │   ├── AuthPage.jsx
│   │   │   ├── CandidateDashboard.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── HomePage.jsx
│   │   │   └── RecruiterDashboard.jsx
│   │   │
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   └── vite.config.js
│
├── .env.example
├── .gitignore
└── README.md
```

---

# 🏗️ Application Architecture

The application follows a simple layered architecture.

```text
                    React Frontend
                         │
                         │ Axios / HTTP
                         ▼
                  Express REST API
                         │
                         ▼
                    Middleware
                  /      |       \
                 /       |        \
        Authentication Authorization Validation
                         │
                         ▼
                     Controllers
                  /       |        \
                 /        |         \
              Auth      Resume      Jobs
                           │          │
                           │          │
                           ▼          ▼
                      AI Service   Mongoose
                           │          │
                           ▼          ▼
                      Gemini API   MongoDB
                                      │
                                      ▼
                                 Applications
```

---

# 🔐 Authentication Flow

The application uses JWT-based authentication with access and refresh tokens.

```text
User Registration
       ↓
Password hashed using bcrypt
       ↓
User stored in MongoDB
       ↓
User Login
       ↓
Credentials verified
       ↓
Access Token + Refresh Token
       ↓
Client stores authentication state
       ↓
Protected API Request
       ↓
JWT Authentication Middleware
       ↓
User Authorized
```

Role-based authorization ensures that candidates and recruiters can access only the functionality intended for their role.

### Candidate

Can:

- Manage resume
- View jobs
- View job matches
- Apply for jobs
- View applications

### Recruiter

Can:

- Create jobs
- Update jobs
- Delete jobs
- View applicants
- Update application status

---

# 🗄️ Database Design

The application uses four main MongoDB collections.

---

## User

Stores candidate and recruiter accounts.

```text
User
├── name
├── email
├── password
├── role
└── createdAt
```

Roles:

```text
candidate
recruiter
```

---

## Resume

Stores uploaded resume information and AI-parsed data.

```text
Resume
├── userId
├── rawText
├── parsedSkills[]
├── parsedExperience[]
├── parsedEducation[]
└── fileUrl
```

---

## Job

Stores recruiter-created job postings.

```text
Job
├── recruiterId
├── title
├── description
├── requiredSkills[]
├── experienceLevel
└── createdAt
```

Experience levels:

```text
entry
mid
senior
lead
```

---

## Application

Stores the relationship between a candidate and a job.

```text
Application
├── candidateId
├── jobId
├── matchScore
├── matchReason
├── status
└── appliedAt
```

Application statuses:

```text
pending
shortlisted
rejected
```

---

# 🔌 API Endpoints

## Authentication

### Register

```http
POST /api/auth/register
```

Register a candidate or recruiter.

### Login

```http
POST /api/auth/login
```

Authenticate an existing user.

### Refresh Token

```http
POST /api/auth/refresh
```

Generate a new access token using the refresh token.

### Current User

```http
GET /api/auth/me
```

Returns information about the currently authenticated user.

---

# 📄 Resume API

### Upload Resume

```http
POST /api/resumes
```

Uploads and parses a candidate resume.

Supported formats:

```text
PDF
DOCX
```

Authentication:

```text
Candidate only
```

### Get Current Resume

```http
GET /api/resumes/me
```

Returns the authenticated candidate's parsed resume information.

---

# 💼 Job API

### Get Jobs

```http
GET /api/jobs
```

Returns available jobs.

### Create Job

```http
POST /api/jobs
```

Creates a new job posting.

Authentication:

```text
Recruiter only
```

### Get Job

```http
GET /api/jobs/:id
```

Returns a specific job.

### Update Job

```http
PUT /api/jobs/:id
```

Updates a recruiter-owned job.

### Delete Job

```http
DELETE /api/jobs/:id
```

Deletes a recruiter-owned job.

### Get Candidate Job Matches

```http
GET /api/jobs/matches
```

Returns jobs ranked by the candidate's match score.

Authentication:

```text
Candidate only
```

---

# 📝 Application API

### Apply for a Job

```http
POST /api/applications
```

Allows a candidate to apply for a job.

The system calculates the AI match score and stores the result with the application.

### Candidate Applications

```http
GET /api/applications/my
```

Returns applications submitted by the authenticated candidate.

### Recruiter Applicants

```http
GET /api/applications/job/:jobId
```

Returns applicants for a specific recruiter job.

Applicants are ranked by match score.

### Update Application Status

```http
PATCH /api/applications/:id/status
```

Allows recruiters to update the application status.

Available statuses:

```text
pending
shortlisted
rejected
```

---

# ⚙️ Local Setup

## Prerequisites

Install the following:

- Node.js
- npm
- MongoDB Atlas account
- Google Gemini API key
- Git

---

# 1. Clone the Repository

```bash
git clone https://github.com/satyamvx/AI-Resume-Job-Matcher.git
```

Enter the project:

```bash
cd AI-Resume-Job-Matcher
```

---

# 2. Backend Setup

Open a terminal:

```bash
cd backend
```

Install dependencies:

```bash
npm install
```

Create a `.env` file inside the `backend` directory.

Example:

```env
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_long_random_secret
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
CLIENT_URL=http://localhost:5173
```

Start the backend:

```bash
npm run dev
```

The backend runs at:

```text
http://localhost:5000
```

---

# 3. Backend Health Check

Open:

```text
http://localhost:5000/
```

Expected response:

```json
{
  "message": "AI-Powered Resume & Job Matcher API is running"
}
```

You can also check:

```text
http://localhost:5000/api/health
```

Expected response:

```json
{
  "status": "ok"
}
```

---

# 4. Frontend Setup

Open another terminal.

From the project root:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the frontend:

```bash
npm run dev
```

Vite normally starts the frontend at:

```text
http://localhost:5173
```

If port `5173` is already being used, Vite may automatically use another port such as:

```text
http://localhost:5174
```

In that case, make sure your backend `CLIENT_URL` matches the actual frontend URL.

---

# 🔑 Environment Variables

The backend uses environment variables for sensitive configuration.

Create:

```text
backend/.env
```

Example:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
CLIENT_URL=http://localhost:5173
```

### Important

Never upload your real `.env` file to GitHub.

The `.env` file may contain:

- MongoDB credentials
- JWT secret
- Gemini API key

Only `.env.example` should be committed.

Example `.env.example`:

```env
MONGO_URI=
JWT_SECRET=
GEMINI_API_KEY=
PORT=5000
CLIENT_URL=http://localhost:5173
```

---

# 🤖 Gemini Fallback

The application can still be demonstrated without a Gemini API key.

If `GEMINI_API_KEY` is not configured, the application uses deterministic local fallback logic for resume parsing and job matching.

When a valid Gemini API key is configured, Gemini is used for the AI functionality.

This design allows the rest of the application to be developed and tested independently from the external AI provider.

---

# 🧩 AI Service Architecture

All Gemini API calls are isolated in:

```text
backend/services/aiService.js
```

Controllers do not directly communicate with Gemini.

Instead:

```text
Controller
     ↓
aiService.js
     ↓
Gemini API
     ↓
Structured Result
     ↓
Controller
     ↓
MongoDB
```

This separation provides several benefits:

- Easier testing
- Cleaner controllers
- Easier debugging
- Provider-independent architecture
- Easier replacement of Gemini with another AI provider

---

# 📤 Resume Upload Architecture

Resume uploads use Multer.

```text
Candidate
    ↓
React file upload
    ↓
Axios
    ↓
Express API
    ↓
Multer
    ↓
backend/uploads/
    ↓
PDF/DOCX text extraction
    ↓
Gemini
    ↓
Parsed Resume
```

Supported file types:

```text
.pdf
.docx
```

Uploaded files are stored locally in:

```text
backend/uploads/
```

For a production deployment, cloud object storage such as Amazon S3 or Cloudinary would be a better approach.

---

# 🛡️ Error Handling

The backend uses centralized error handling middleware.

The general request flow is:

```text
Request
   ↓
Route
   ↓
Middleware
   ↓
Controller
   ↓
Error
   ↓
Central Error Middleware
   ↓
JSON Response
```

The API uses meaningful HTTP status codes such as:

```text
200 OK
201 Created
400 Bad Request
401 Unauthorized
403 Forbidden
404 Not Found
500 Internal Server Error
```

---

# ✅ Validation

Input validation is performed using:

```text
express-validator
```

Validation is applied to relevant POST and PUT/PATCH requests.

Examples include:

- Name validation
- Email validation
- Password validation
- Job title validation
- Job description validation
- Required skills validation
- Experience level validation
- Application status validation

---

# 📊 Application Workflow

The complete candidate workflow is:

```text
Candidate Registration
        ↓
Candidate Login
        ↓
Upload Resume
        ↓
Resume Text Extraction
        ↓
AI Resume Parsing
        ↓
Parsed Resume Stored
        ↓
Browse Jobs
        ↓
AI Match Calculation
        ↓
Ranked Job Matches
        ↓
Apply for Job
        ↓
Match Score Stored
        ↓
Track Application
```

The recruiter workflow is:

```text
Recruiter Registration
        ↓
Recruiter Login
        ↓
Create Job
        ↓
Candidates Apply
        ↓
AI Match Scores Generated
        ↓
Applicants Ranked
        ↓
Recruiter Reviews Candidates
        ↓
Shortlist / Reject
        ↓
Application Status Updated
```

---

# 🏗️ Design Decisions

## Why MongoDB?

MongoDB provides a flexible document model that works well for resume information such as skills, experience and education.

Mongoose provides schema definitions, validation and convenient interaction with MongoDB.

---

## Why Express?

Express provides a lightweight and straightforward framework for building REST APIs.

It also provides a clean middleware and routing model.

---

## Why React?

React allows the frontend to be divided into reusable components and provides a suitable structure for building separate candidate and recruiter dashboards.

---

## Why JWT?

JWT provides stateless authentication between the React frontend and Express backend.

The project uses access and refresh tokens so that short-lived access credentials can be renewed without requiring the user to log in again.

---

## Why bcrypt?

Passwords should never be stored as plain text.

bcrypt hashes passwords before storing them in MongoDB.

During login, the submitted password is compared against the stored hash.

---

## Why Gemini?

Gemini provides the natural-language understanding required to extract structured information from resumes and generate job-match reasoning.

---

## Why isolate Gemini in `aiService.js`?

Keeping AI-related logic in a single service prevents Gemini-specific code from spreading throughout the application.

If the project later switches from Gemini to another AI provider, the main controllers and routes can remain largely unchanged.

---

# 🔒 Security Considerations

The application implements several basic security practices:

- Password hashing using bcrypt
- JWT authentication
- Refresh-token authentication
- Protected API routes
- Role-based authorization
- Environment variables for secrets
- `.env` excluded from Git
- File-type restrictions for resume uploads
- Request validation
- Centralized error handling
- CORS configuration

---

# 🚀 Deployment Architecture

The project can be deployed using:

```text
                    ┌───────────────────┐
                    │      Vercel       │
                    │ React Frontend    │
                    └─────────┬─────────┘
                              │
                              │ HTTPS / Axios
                              ▼
                    ┌───────────────────┐
                    │      Render       │
                    │ Node + Express    │
                    └─────────┬─────────┘
                              │
                ┌─────────────┴─────────────┐
                │                           │
                ▼                           ▼
       ┌─────────────────┐        ┌─────────────────┐
       │ MongoDB Atlas   │        │  Gemini API     │
       │ Database        │        │  AI Services    │
       └─────────────────┘        └─────────────────┘
```

### Frontend

Recommended deployment:

```text
Vercel
```

### Backend

Recommended deployment:

```text
Render
```

### Database

```text
MongoDB Atlas
```

### AI

```text
Google Gemini API
```

---

# 🌐 Production Environment Variables

For the deployed backend, configure:

```env
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_production_jwt_secret
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
CLIENT_URL=https://your-frontend.vercel.app
```

For the deployed frontend, configure the backend API URL according to the frontend's API configuration.

---

# 🧪 Testing the Application

A complete test should cover:

### Authentication

- Candidate registration
- Candidate login
- Recruiter registration
- Recruiter login
- Invalid credentials
- Protected routes
- Role restrictions

### Resume

- PDF upload
- DOCX upload
- Invalid file rejection
- Resume parsing
- Parsed data display

### Jobs

- Recruiter creates job
- Recruiter edits job
- Recruiter deletes job
- Candidate views jobs
- Candidate views matches

### Applications

- Candidate applies
- Duplicate application handling
- Recruiter views applicants
- Match score displayed
- Recruiter shortlists candidate
- Recruiter rejects candidate

---

# 📈 Future Improvements

Possible future improvements include:

- Advanced semantic resume matching
- Skill-gap analysis
- Resume recommendations
- Recruiter analytics dashboard
- Email notifications
- Interview scheduling
- Job search and filtering
- Resume version management
- Cloud-based resume storage
- Automated CI/CD
- Rate limiting
- Advanced security controls
- Admin dashboard
- Application timeline
- Candidate recommendations

---

# 🎓 Learning Outcomes

This project demonstrates practical experience with:

- Full-stack web development
- React
- Node.js
- Express.js
- REST API development
- MongoDB
- Mongoose
- JWT authentication
- Access and refresh tokens
- bcrypt
- Role-based authorization
- Middleware
- File uploads
- PDF/DOCX processing
- Gemini API integration
- AI prompt design
- Structured JSON responses
- API validation
- Error handling
- Environment configuration
- Git
- GitHub
- Vercel
- Render
- MongoDB Atlas

---

AI-Powered Resume & Job Matcher

Built with:

```text
React
Node.js
Express.js
MongoDB
Mongoose
JWT
bcrypt
Gemini AI
Multer
Vite
Tailwind CSS
Axios
```

---
