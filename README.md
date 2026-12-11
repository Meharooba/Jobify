# JOBIFY – Job Search & Applicant Management Portal

JOBIFY is a React-based job search and applicant management portal designed to help users discover job opportunities, save interesting positions, submit applications, and manage their job-search journey in one place.

The application provides a simple and user-friendly interface with features such as job searching, filtering, user authentication, bookmarking, application tracking, and profile management.

## Features

### 1. Home Page
- Welcoming landing page.
- Search jobs directly using keywords.
- Overview of available opportunities.
- Information about the Jobify experience.

### 2. User Authentication
- User registration and login.
- Form validation.
- Logout functionality.
- Protected routes for authenticated users.

### 3. Job Search
- Fetches job listings using the Remotive API.
- Search jobs by keywords.
- Filter jobs by category and location.
- Displays loading, error, and empty-result states.
- Provides links to original job postings.

### 4. Job Details
- Displays job title, company, location, category, job type, salary, and description.
- Provides access to the original job posting.
- Includes an application submission form.

### 5. Saved Jobs
- Bookmark and remove saved jobs.
- View saved opportunities in one place.
- Saves bookmarked jobs using browser local storage.

### 6. My Applications
- Submit applications for available jobs.
- View previously submitted applications.
- Track application details.

### 7. Dashboard
- Displays job-search statistics.
- Shows saved job and application counts.

### 8. Profile Management
- Displays registered user information.
- Allows users to add and update phone and portfolio details.

## Technologies Used

- **Frontend:** React.js
- **Build Tool:** Vite
- **Routing:** React Router DOM
- **HTTP Requests:** Axios
- **State Management:** React Hooks and Context API
- **Data Storage:** Browser Local Storage
- **Styling:** CSS
- **Job Data API:** Remotive API

## Installation and Setup

Follow these steps to run JOBIFY locally.

### Prerequisites
- Node.js
- npm
- A code editor such as Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the Project Folder

```bash
cd jobify
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open the Application

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## API Integration

JOBIFY uses the Remotive API to retrieve remote job listings.

API Endpoint:

https://remotive.com/api/remote-jobs

The application retrieves job information using Axios and displays the available opportunities.

A sample job dataset is also included as a fallback when live job data cannot be loaded.

## Data Storage

JOBIFY uses browser Local Storage to maintain application data.

The application stores:
- Registered demo user accounts.
- Current login information.
- Saved jobs.
- Submitted applications.
- Profile information.
- Cached job listings.

User-related job data is stored separately using the user's email address.

**Note:** This is a frontend demonstration project. Authentication and Local Storage are not secure enough for production use. Do not enter real passwords or sensitive personal information.

## Project Structure

```text
JOBIFY/
│
├── public/
│
├── src/
│   ├── components/
│   ├── context/
│   ├── data/
│   ├── pages/
│   ├── services/
│   │
│   ├── App.jsx
│   ├── App.css
│   └── main.jsx
│
├── index.html
├── package.json
└── README.md
```

## Future Improvements

- Backend integration.
- Secure user authentication.
- Database integration.
- Advanced job filtering.
- Real-time application status updates.
- Resume upload functionality.

## Project Purpose

JOBIFY was developed as a frontend web development project to demonstrate practical implementation of React, API integration, routing, state management, reusable components, and browser-based data persistence.

---

**JOBIFY – Your Next Chapter Starts Here.**