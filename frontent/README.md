# 🚀 BridgeMail: Enterprise Email Marketing Engine

> A Full-Stack (MERN) application designed to schedule, manage, and analyze high-volume email campaigns. Built with a focus on decoupled architecture, smooth UX, and robust REST API design.

![React](https://img.shields.io/badge/React_19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

## 📖 Project Overview
BridgeMail is a comprehensive email campaign management dashboard. It allows marketing teams to draft rich-text email templates, segment audiences, and schedule campaigns via a seamless multi-step wizard. 

The application features a decoupled architecture, separating a lightning-fast React frontend from a scalable Node.js/Express backend, utilizing MongoDB for persistent, structured data storage.

---

## ✨ Key Technical Features

* **Full CRUD Functionality:** End-to-end data pipelines allowing users to Create, Read, Update, and Delete campaigns and templates.
* **Database Aggregation Pipelines:** Utilizing MongoDB `$group` and `$sum` aggregations to calculate real-time dashboard statistics dynamically.
* **Rich Text Editing:** Integrated `react-quill-new` for HTML template generation, safely storing and retrieving sanitized markup from the database.
* **Advanced UI/UX Animation:** Implementation of `GSAP` (GreenSock) for high-performance, scroll-triggered DOM animations, elevating the product from "functional" to "premium."
* **RESTful API Design:** A cleanly routed Express.js backend handling Cross-Origin Resource Sharing (CORS) and standardized JSON responses.

---

## 🛠️ The Tech Stack

### Frontend
* **Core:** React 19, Vite
* **Styling:** Tailwind CSS
* **Animations:** GSAP & @gsap/react
* **Components:** Lucide React (Icons), React-Quill-New (Text Editor)

### Backend
* **Core:** Node.js, Express.js
* **Database:** MongoDB, Mongoose (ODM)
* **Middleware:** CORS, Dotenv

---

## 🚀 Getting Started (Local Development)

To run this project locally, you will need two terminal windows to run the frontend and backend concurrently.

### 1. Backend Setup
Navigate to the backend directory, install dependencies, and start the development server.
```bash
cd bridgemail-backend
npm install