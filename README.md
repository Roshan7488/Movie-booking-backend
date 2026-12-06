# Movie Booking Backend

A backend application for a movie ticket booking platform, inspired by platforms like BookMyShow. This project focuses on building REST APIs to manage movies, user authentication, bookings, and notifications.

The main goal of this project was to understand how a real-world backend application is structured and how different services communicate with each other.

## Features

- **Movie Management:** Create, retrieve, update, and delete movie details.
- **User Authentication:** Authentication functionality for managing users and securing application APIs.
- **Booking Management:** APIs for handling movie ticket bookings.
- **Notification Service:** A separate notification service to handle notification-related operations.
- **Database Integration:** MongoDB with Mongoose for storing and managing application data.
- **Scheduled Jobs:** Cron jobs for processing pending notifications.
- **REST API Architecture:** Organized routes, controllers, models, and services for better code maintainability.

## Tech Stack

The following technologies are used in this project:

- **Node.js** – JavaScript runtime environment.
- **Express.js** – Backend framework for building REST APIs.
- **MongoDB** – NoSQL database for storing application data.
- **Mongoose** – ODM for interacting with MongoDB.
- **JWT / Authentication tools** – For authentication, as configured in the project.
- **Git & GitHub** – Version control and source code management.
- **PM2** – Process management for running Node.js applications on AWS EC2.
- **AWS EC2** – Cloud infrastructure for deploying backend services.

## Project Architecture

The application is divided into two independent services:

### 1. Movie Booking Backend

This is the main backend service responsible for:

- Managing movie-related operations.
- Handling user authentication.
- Managing movie bookings.
- Communicating with the notification service when notifications are required.

### 2. Notification Service

The notification service runs independently from the main backend.

Its responsibilities include:

- Handling notification requests.
- Managing pending notifications.
- Processing notifications using scheduled background jobs.
- Updating notification status after processing.

The two services communicate through HTTP requests.

## Project Structure

```text
Movie-Booking-Backend-App/
│
├── config/
├── controllers/
├── crons/
├── middlewares/
├── models/
├── routes/
├── services/
│
├── .env
├── .gitignore
├── index.js
├── package.json
└── README.md
```

## Getting Started

Follow these steps to run the project on your local machine.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB or a MongoDB Atlas account
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Roshan7488/Movie-booking-backend.git
```

### 2. Navigate to the project directory

```bash
cd Movie-Booking-Backend-App
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the root directory.

Add the following variables:

```env
PORT=3000
AUTH_KEY=your_auth_secret
NOTI_SERVICE=your_notification_service_url
```

Configure your MongoDB connection string in the database configuration used by the project.

### 5. Start the application

```bash
npm start
```

The backend server will start on the configured port.

## API Endpoints

The main movie API is available under the following base route:

```text
/mba/api/v1/movies
```

## Author

**Roshan Kumar**

- GitHub: [Roshan7488](https://github.com/Roshan7488)
- LinkedIn: [Roshan Kumar](https://www.linkedin.com/in/roshankumar7488/)

---

This project is part of my journey towards becoming a Software Engineer. I built it to gain practical experience in backend development, API design, database management, and cloud deployment.
