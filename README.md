Event Management System

A full-stack Event Management Web Application built using:

Frontend: React.js

Backend: Node.js + Express

Database: SQLite

Authentication: JWT

This application allows users to explore events, register for them, and manage their registrations via a personalized dashboard.

🚀 Features
🔐 Authentication

User Registration

User Login

JWT-based authentication

Protected routes

Logout functionality

🎯 Event Discovery

View all events

Search events by name

Filter by category

Filter by location

Pagination support

Responsive event grid layout

📝 Event Registration

Register for events

Prevent duplicate registrations

Capacity validation (cannot register if full)

Input validation for Event ID

Real-time UI update after registration

📊 User Dashboard

View Upcoming Events

View Past Events

Cancel event registration

Auto refresh after cancellation

Protected dashboard route

🎨 UI Enhancements

Modern Navbar

Responsive card layout

Hover effects

Toast notifications (react-toastify)

Clean and professional styling

🛠️ Tech Stack
Frontend

React.js

React Router

Axios

React Toastify

Backend

Node.js

Express.js

SQLite

JWT (JSON Web Token)

Middleware authentication

📂 Project Structure
/client
  /src
    /components
    /pages
    /context
    /api
/server
  /controllers
  /routes
  /middleware
  /database

⚙️ Installation & Setup
1️⃣ Clone Repository
git clone <your-repo-url>
cd project-folder

2️⃣ Backend Setup
cd server
npm install


Create a .env file:

PORT=5000
JWT_SECRET=your_secret_key


Start backend:

npm run dev


Backend runs on:

http://localhost:5000

3️⃣ Frontend Setup
cd client
npm install
npm start


Frontend runs on:

http://localhost:3000

🔑 API Endpoints
Auth Routes
POST   /api/auth/register
POST   /api/auth/login

Event Routes
GET    /api/events


Supports:

search

category

location

page

limit

Registration Routes
POST    /api/registrations/register
DELETE  /api/registrations/cancel/:eventId
GET     /api/registrations/my-registrations

🧠 Business Logic Highlights

Prevent invalid Event ID

Prevent duplicate registrations

Validate numeric input

Capacity check before insert

Dashboard splits events into:

Upcoming

Past

Backend handles date filtering

Protected routes using middleware




🏁 Project Status

✅ Fully Functional
✅ Production-ready logic
✅ Clean UI
✅ Assignment-ready
✅ Portfolio-ready

👨‍💻 Author

Rajkumar
Full Stack Developer

