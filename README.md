# 🎸 Rehearsal Studio Booking System

🌐 **Languages / Idiomas:**
English | [Español](README.es.md)

Welcome to the **Rehearsal Studio Booking System**! 🎧  
This application allows musicians and bands to register, log in, and book sessions for rehearsal rooms quickly and hassle-free.

The project is structured using a modern **Frontend (React)** and **Backend (Node.js + TypeScript)** architecture to ensure optimal performance, scalability, and an excellent user experience.

---

## 🚀 Key Features

* 🔐 **Secure Authentication:** User registration and login.
* 📅 **Booking Management:** Create reservations with date, time, and status selection.
* ❌ **Booking Cancellation:** Ability to cancel scheduled appointments.
* 📱 **Responsive Design:** Modern, user-friendly interface optimized for mobile devices.

---

## 🛠️ Tech Stack

### Backend (`/back`)
* **Runtime Environment:** [Node.js](https://nodejs.org/)
* **Language:** [TypeScript](https://www.typescriptlang.org/) (Static typing and robustness)
* **Web Framework:** [Express](https://expressjs.com/) (Structured REST API)
* **ORM:** [TypeORM](https://typeorm.io/) (Object-Relational Mapping)
* **Database:** [PostgreSQL](https://www.postgresql.org/)

### Frontend (`/front/AppointmentsFrontM3`)
* **Main Library:** [React](https://react.dev/) (Reactive SPA)
* **Build Tool:** [Vite](https://vite.dev/) (Ultra-fast build/bundling)
* **Routing:** [React Router Dom](https://reactrouter.com/)
* **Styling:** [Styled-components](https://styled-components.com/) (CSS-in-JS)
* **Forms:** [Formik](https://formik.org/) + [Yup](https://github.com/jquense/yup) (Robust validation)
* **HTTP Requests:** [Axios](https://axios-http.com/)
* **Visual Alerts:** [SweetAlert2](https://sweetalert2.github.io/)

---

## 📁 Repository Structure

```text
├── back/                      # Backend (Node.js + TS)
│   ├── src/
│   │   ├── config/            # Database configuration and environment variables
│   │   ├── controllers/       # API route controllers
│   │   ├── entities/          # TypeORM models (User, Appointment, Credentials)
│   │   ├── routes/            # API endpoints definition
│   │   ├── services/          # Business logic and database repository interactions
│   │   └── index.ts           # Server entry point
│   └── .env.example           # Environment configuration template
│
└── front/
    └── AppointmentsFrontM3/   # Frontend (React + Vite)
        ├── src/
        │   ├── components/    # Reusable components (Buttons, Cards, etc.)
        │   ├── views/         # Main views (Login, Register, My Bookings)
        │   └── main.jsx       # React entry point
```

---

## ⚙️ Prerequisites

Before getting started, make sure you have installed:
1. **Node.js** (version 18 or higher recommended).
2. **PostgreSQL** running locally.

---

## 💻 Installation and Setup

Follow these steps to get the project running on your local machine:

### Step 1: Set up the Backend 🖥️

1. Open a terminal and navigate to the backend directory:
   ```bash
   cd back
   ```
2. Install the required dependencies:
   ```bash
   npm install
   ```
3. Set up the environment variables. Copy the `.env.example` file and rename it to `.env`:
   ```bash
   cp .env.example .env
   ```
4. Edit the `.env` file with your local PostgreSQL database credentials:
   ```env
   PORT = 3000
   DB_HOST = localhost
   DB_PORT = 5432
   DB_USERNAME = your_postgres_username
   DB_PASSWORD = your_postgres_password
   DB_DATABASE = your_database_name
   DB_SYNC = true
   DB_DROP = false
   DB_LOGGING = true
   ```
   > ⚠️ **Note:** Make sure you create the database in PostgreSQL before starting the server (e.g., using pgAdmin or running `CREATE DATABASE database_name;` in the terminal).

5. Start the development server:
   ```bash
   npm run start
   ```
   *The backend will run at: `http://localhost:3000`*

---

### Step 2: Set up the Frontend 🎨

1. Open another terminal window and navigate to the frontend directory:
   ```bash
   cd front/AppointmentsFrontM3
   ```
2. Install the dependencies:
   ```bash
   npm install
   ```
3. Start the application in development mode:
   ```bash
   npm run dev
   ```
   *The frontend will be available at: `http://localhost:5173` (or the port specified in your console).*

---

## 🧪 Testing the Application (User Flow)

Once both servers are running:

1. **Open the App:** Navigate to `http://localhost:5173` in your browser.
2. **Register:** Go to the **Register** section and create a new user account.
3. **Log In:** Use the newly created credentials to log in.
4. **View Bookings:** Once logged in, you will see the **My Bookings** section. Since this is a new account, you will not have any reservations yet.
5. **Book a Session:** Click on **New Booking**, select your preferred date and time, and confirm the reservation. You will see it automatically appear in your list!
6. **Cancel a Booking:** If you want to cancel a reservation, click the cancel button on the corresponding booking card. The status will visually change to "Cancelled".
