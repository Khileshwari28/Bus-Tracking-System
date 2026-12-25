# 🚌 Bus Tracking System (BTS)

A full-stack web application that enables real-time tracking of buses on a dynamic map interface. Built using **React.js**, **Spring Boot**, and **Leaflet**, with real-time bus data fetched through the **Reclaim.city API**, it helps students and staff monitor bus locations and plan commutes effectively.

Bus Tracking System (BTS) is designed specifically for college students, staff, and faculty members. The main goal of the project is to ensure that no one misses their bus and no one arrives late due to uncertainty about bus locations. With real-time bus data, route information, announcements, and administrative management features, users can plan accordingly and stay informed about their transportation.

---

## 📖 Table of Contents

- [📖 Table of Contents](#-table-of-contents)
- [📝 Project Description](#-project-description)
- [📂 Project Structure](#-project-structure)
- [⚙️ Tech Stack](#️-tech-stack)
- [📦 Backend Dependencies](#-backend-dependencies)
- [🚀 Setup Instructions](#-setup-instructions)
- [🌐 API Endpoints](#-api-endpoints)
- [🚀 Deployment](#-deployment)
- [🔌 External API Integration](#-external-api-integration)
- [🔐 Security & Configuration](#-security--configuration)
- [🧑‍💼 Admin Dashboard](#-admin-dashboard)
- [✅ Features](#-features)
- [🔮 Future Enhancements](#-future-enhancements)
- [👨‍💻 Author](#-author)

---

## 🌐 Live Demo

🔗 **Frontend:**  
https://bustracking-system.netlify.app

🔗 **Backend API:**  
https://bus-tracking-system-27vj.onrender.com

The application is deployed using **Netlify for the frontend** and **Render for the Spring Boot backend**. The backend uses **TiDB Cloud**, which provides a MySQL-compatible cloud database.

---
## 🔐 Demo Credentials

### 🎓 Student Login

- **Enrollment Number:** `LNCCBTC11077`
- **Password:** `Khushbu`

### 🧑‍💼 Admin Login

- **Admin ID:** `ADMIN001`
- **Password:** `abhishek`

> These credentials are provided for demonstration and testing purposes.
---

## 📝 Project Description

The **Bus Tracking System (BTS)** is tailored for college students, faculty, and staff to ensure nobody misses their bus or arrives late.

The system provides an interactive map-based interface where users can search for buses, view nearby buses, and display available bus records. Real-time bus information is fetched using the **Reclaim.city API** and displayed on the map using **Leaflet**.

It also includes an administrative dashboard through which authorized administrators can manage important system data such as buses, routes, staff, students, announcements, and audit records.

The project has been developed as a full-stack application with a separate React frontend and Spring Boot REST API backend.

---

## 📸 Project Snapshots
<img width="1917" height="910" alt="Screenshot 2026-12-25 152554" src="https://github.com/user-attachments/assets/f3ea902c-1096-4edf-996e-29b410c74596" />
<img width="1917" height="906" alt="Screenshot 2026-12-25 152639" src="https://github.com/user-attachments/assets/7022d1ec-4380-49eb-be5f-c28b561b8cfa" />
<img width="1917" height="912" alt="Screenshot 2026-12-25 152718" src="https://github.com/user-attachments/assets/c7d344d1-6a47-43db-8cea-b1e55e0dc4d9" />
<img width="1917" height="912" alt="Screenshot 2026-12-25 152735" src="https://github.com/user-attachments/assets/35b107f2-bd6c-4885-aede-340e940a6e61" />
<img width="1917" height="905" alt="Screenshot 2026-12-25 152758" src="https://github.com/user-attachments/assets/f9215eba-0f71-4d42-98c0-faad8607fcf9" />
<img width="1917" height="906" alt="Screenshot 2026-12-25 152808" src="https://github.com/user-attachments/assets/f7dad01a-94bb-4035-8463-1292d05a37d5" />
<img width="1917" height="902" alt="Screenshot 2026-12-25 152822" src="https://github.com/user-attachments/assets/1dca65b5-17f6-4d76-b9b1-18ea1f3aada4" />
<img width="1917" height="902" alt="Screenshot 2026-12-25 152848" src="https://github.com/user-attachments/assets/d71504ed-2c0f-4459-9707-9df923ac0be7" />
<img width="1917" height="912" alt="Screenshot 2026-12-25 152924" src="https://github.com/user-attachments/assets/0a4d14ff-8281-43c6-bae1-3747b017e2bc" />
<img width="1917" height="911" alt="Screenshot 2026-12-25 153257" src="https://github.com/user-attachments/assets/df0cf83b-5438-4bf0-bcbd-8f6ba2673fb4" />

---

## 📂 Project Structure

```text
Bus-Tracking-System/
├── Backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   │   └── com/project/
│   │   │   │       ├── config/
│   │   │   │       ├── controllers/
│   │   │   │       ├── entities/
│   │   │   │       ├── repositories/
│   │   │   │       └── services/
│   │   │   └── resources/
│   │   │       └── application.properties
│   │   └── test/
│   ├── Dockerfile
│   └── pom.xml
│
├── Frontend/
│   ├── src/
│   │   ├── admin/
│   │   ├── components/
│   │   ├── pages/
│   │   └── api.js
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── bus-numbers.txt
├── README.md
└── package.json
```

---

## ⚙️ Tech Stack

### 🔧 Backend (Spring Boot)

- Java 17
- Spring Boot 4.0.2
- Spring Data JPA
- Spring Data JDBC
- Spring Security
- REST APIs
- Maven
- Lombok
- MySQL Connector/J
- Spring Dotenv
- Docker

### 🎨 Frontend (React)

- React.js
- Vite
- Axios
- HTML
- CSS
- JavaScript
- Leaflet

### 🔌 External API

- **Reclaim.city API** – Real-time bus location and transportation data

### 🗄️ Database

- MySQL
- TiDB Cloud (MySQL Compatible)
- JPA/Hibernate

### ☁️ Deployment

- **Frontend:** Netlify
- **Backend:** Render
- **Database:** TiDB Cloud
- **Containerization:** Docker
- **Version Control:** Git & GitHub

---

## 📦 Backend Dependencies (`pom.xml`)

- `spring-boot-starter-webmvc`
- `spring-boot-starter-data-jpa`
- `spring-boot-starter-data-jdbc`
- `spring-boot-starter-security`
- `mysql-connector-j`
- `lombok`
- `spring-dotenv`
- `spring-boot-devtools`

---

## 🚀 Setup Instructions

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Khileshwari28/Bus-Tracking-System.git
cd Bus-Tracking-System
```

---

### 2️⃣ Backend Setup

```bash
cd Backend
```

Configure the database connection in `application.properties`:

```properties
spring.datasource.url=jdbc:mysql://${DB_HOST:localhost}:${DB_PORT:3306}/${DB_NAME}?useSSL=true&requireSSL=true&verifyServerCertificate=false&serverTimezone=UTC
spring.datasource.username=${DB_USERNAME:root}
spring.datasource.password=${DB_PASSWORD}

spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true

server.port=${PORT:8080}
```

For local development, the application can be connected to a local MySQL database.

Run the backend using Maven:

```bash
mvn spring-boot:run
```

The backend runs at:

```text
http://localhost:8080
```

---

### 3️⃣ Frontend Setup

Open another terminal:

```bash
cd Frontend
npm install
npm run dev
```

The frontend runs at:

```text
http://localhost:5173
```

The frontend communicates with the backend through the `VITE_API_URL` environment variable.

Example:

```env
VITE_API_URL=http://localhost:8080
```

For the deployed application:

```env
VITE_API_URL=https://bus-tracking-system-27vj.onrender.com
```

---

## 🌐 API Endpoints

### 🔐 Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/login` | Student login |
| POST | `/api/admin/login` | Admin login |

### 🚌 Bus Management

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/buses` | Get all buses |
| GET | `/api/buses/{busNumber}` | Get bus by number |
| GET | `/api/buses/nearby` | Get nearby buses |
| POST | `/api/buses` | Add new bus information |

### 📢 Announcements

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/announcements` | Get announcements |
| POST | `/api/announcements` | Add announcement |

Additional administrative endpoints are available for managing routes, staff, students, audit records, and other system data.

---

## 🚀 Deployment

The application is deployed using a separate frontend, backend, database, and external API architecture.

```text
                    ┌──────────────────────┐
                    │       Users          │
                    └──────────┬───────────┘
                               │
                               ▼
                    ┌──────────────────────┐
                    │  React + Vite        │
                    │      Netlify         │
                    └──────────┬───────────┘
                               │ REST API
                               ▼
                    ┌──────────────────────┐
                    │   Spring Boot       │
                    │       Render         │
                    └───────┬───────┬──────┘
                            │       │
                            │       ▼
                            │  ┌──────────────────────┐
                            │  │   Reclaim.city API   │
                            │  │ Real-time Bus Data   │
                            │  └──────────────────────┘
                            │
                            ▼
                    ┌──────────────────────┐
                    │     TiDB Cloud      │
                    │  MySQL Compatible   │
                    └──────────────────────┘
```

### 🐳 Docker

The Spring Boot backend is containerized using Docker.

The backend Docker image uses:

- Maven
- Eclipse Temurin JDK 17
- Eclipse Temurin JRE 17

The Docker build packages the Spring Boot application into a runnable JAR and runs it using the Java 17 runtime.

### ☁️ Render

The backend is deployed on Render.

Environment variables are used for database configuration so that database credentials and deployment-specific settings are not hardcoded into the application.

### 🌐 Netlify

The React frontend is deployed on Netlify.

The frontend build is generated using:

```bash
npm run build
```

The generated Vite production build is deployed to Netlify.

### 🗄️ TiDB Cloud

The local MySQL database was migrated to **TiDB Cloud**.

TiDB provides MySQL compatibility, allowing the existing Spring Boot/JPA application to continue using the MySQL driver and MySQL-compatible database structure while running in the cloud.

---

## 🔌 External API Integration

The application integrates with the **Reclaim.city API** to fetch real-time public transportation data.

The API is used to obtain current bus information and location data, which is then processed by the application and displayed through the map interface.

**Leaflet** is used on the frontend to visualize bus locations and provide an interactive map experience.

This integration allows the application to work with live transportation data instead of relying only on static bus coordinates.

---

## 🔐 Security & Configuration

- Spring Security is used for API security.
- CSRF protection is disabled for the REST API architecture.
- Authentication endpoints are configured separately from protected API endpoints.
- CORS is configured to allow requests from the deployed Netlify frontend.
- Database credentials are provided through environment variables.
- Deployment-specific configuration is kept outside the source code.
- The backend and frontend communicate through REST APIs.
- External API configuration is managed separately from application source code.

---

## 🧑‍💼 Admin Dashboard

The project includes an administrative dashboard for managing the system.

### Admin capabilities include:

- 🚌 Bus management
- 🛣️ Route management
- 👨‍🎓 Student management
- 👨‍💼 Staff management
- 📢 Announcement management
- 📋 Audit record management
- 🔐 Admin authentication
- 📊 Dashboard-based management
- ✏️ Create, update and delete operations

The admin side was developed to make the system more practical for real-world college transportation management.

---

## ✅ Features

- 🔍 Search Bus by Number
- 📍 Show Nearby Buses
- 📊 Display All Bus Records
- 🗺️ Interactive map-based bus tracking
- 📡 Real-time bus data using Reclaim.city API
- 📍 Live bus location visualization using Leaflet
- 🔐 Student authentication
- 🧑‍💼 Admin authentication
- 🛡️ Secure REST APIs
- 🚌 Bus management
- 🛣️ Route management
- 👨‍🎓 Student management
- 👨‍💼 Staff management
- 📢 Announcement management
- 📋 Audit records
- ✏️ Admin CRUD operations
- 🌐 Frontend and backend API integration
- 🔄 Environment-based API configuration
- 🐳 Dockerized backend
- ☁️ Cloud database integration
- 🚀 Production deployment
- 🌐 CORS configuration for deployed frontend
- 📱 Responsive and user-friendly interface

---

## 🔮 Future Enhancements

- 🗺️ Google Maps integration
- 📱 Dedicated mobile application
- 🔔 Push notifications for students
- ⏱️ Estimated time of arrival (ETA)
- 🛣️ Advanced route optimization
- 📊 Advanced analytics and reporting
- 👤 Role-based access control
- 📍 Driver-side location sharing
- 🔔 Automated route and bus alerts
- 🚌 Integration with additional public transportation data sources

---

## 👨‍💻 Author

**Khileshwari Deshmukh** – FullStack Developer

📧 khileshwarideshmukh01@gmail.com
