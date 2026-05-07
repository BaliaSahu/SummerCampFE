# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.









Summer Camp Sports Enrollment System
 Project Overview

This is a web-based application for managing summer camp sports enrollment.

It allows:

Students to view sports
Students to enroll in sports
Admin to manage sports and users
Secure login using JWT authentication

The system has role-based access:

ADMIN → manages sports & users
USER → enrolls in sports
🛠️ Tech Stack
Backend
Spring Boot
Spring Security
JWT Authentication
MongoDB
BCrypt Password Encryption
Frontend
React (Vite)
JavaScript (JSX)
Bootstrap
Axios


🔐 Authentication

JWT Token-based login system

Passwords are encrypted using BCrypt
Role stored inside token (ADMIN / USER)


📡 API Documentation

👤 User APIs

Method	Endpoint	Description

POST	/api/users/register	Register new user
POST	/api/users/login	Login user
GET	/api/users	Get all users (ADMIN only)
GET	/api/users/{id}	Get user by ID
PUT	/api/users/update/{id}	Update user
DELETE	/api/users/delete/{id}	Delete user


🏀 Sport APIs

Method	Endpoint	Description
POST	/api/sports	Add sport (ADMIN only)
GET	/api/sports	Get all sports
GET	/api/sports/{id}	Get sport by ID
DELETE	/api/sports/{id}	Delete sport (ADMIN only)


📝 Enrollment APIs

Method	Endpoint	Description
POST	/api/enrollments	Enroll in sport (USER only)
GET	/api/enrollments	Get all enrollments (ADMIN only)
GET	/api/enrollments/sport/{sportId}	Get enrollments by sport
PUT	/api/enrollments/{id}	Update enrollment (USER only)
DELETE	/api/enrollments/{id}	Delete enrollment (ADMIN only)

🗄️ Database Schema (MongoDB)
User Collection
{
  "id": "string",
  "name": "string",
  "email": "string",
  "password": "encrypted string",
  "role": "ADMIN / USER"
}
Sport Collection
{
  "id": "string",
  "name": "string",
  "coachName": "string",
  "capacity": number
}
Enrollment Collection
{
  "id": "string",
  "studentName": "string",
  "age": number,
  "sportId": "string"
}

🚀 Steps to Run Project

🔧 Backend Setup

Open Spring Boot project in STS / IntelliJ
Configure MongoDB connection
Run backend:
mvn spring-boot:run

Backend runs on:

http://localhost:8080
🎨 Frontend Setup
Open frontend folder
Install dependencies:
npm install
Start frontend:
npm run dev

Frontend runs on:
http://localhost:5173

🔄 Application Flow
User registers
User logs in
JWT token is generated
Token is used for all API calls
Based on role:USER → can enroll in sports
ADMIN → can manage sports & users


📸 Sample Screenshots


Login Page
Login form with email & password
Register Page
User registration form
Sports Page
List of all sports
Admin Dashboard
Add / delete sports
Enrollment Page
Student enrollment form

🎯 Features Completed

✔ User registration & login
✔ JWT authentication
✔ Role-based authorization (ADMIN / USER)
✔ Sports management
✔ Enrollment system
✔ React frontend with Bootstrap
✔ REST APIs
✔ MongoDB integration

📌 Conclusion

This project demonstrates a full-stack system using:

Spring Boot backend
React frontend
Secure authentication with JWT
Role-based access control








