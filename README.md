# Event Booking

A full-stack Event Booking platform built with the MERN Stack (MongoDB, Express.js, React, and Node.js). The application allows users to discover events, book tickets, and manage their bookings while providing event organizers with tools to create and manage events.

## 🚀 Features

### Authentication & Authorization

* User Registration
* User Login & Logout
* JWT Authentication
* Protected Routes
* Send email verification

### Event Management

* Create Events
* Update Event Details
* Delete Events
* Browse Available Events
* View Event Details

### Booking System

* Book Event Tickets
* View Booking History
* Manage User Bookings
* Send verify booking email
* Send verification booking complete email
* Track Event Participants

### User Dashboard

* Profile Management
* My Events
* My Bookings

---

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router
* Axios
* CSS / Tailwind CSS

### Backend

* Node.js
* Express.js

### Database

* MongoDB
* Mongoose

### Authentication

* JSON Web Token (JWT)
* bcrypt.js

---

## 📁 Project Structure

```bash
Event-Booking/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── hooks/
│   │   ├── context/
│   │   └── App.js
│
├── server/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── config/
│   └── server.js
│
├── package.json
├── README.md
└── .env
```

---

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/SardarHossaini/Event-Booking.git
cd Event-Booking
```

### Install Backend Dependencies

```bash
npm install
```

### Install Frontend Dependencies

```bash
cd client
npm install
```

---

## 🔧 Environment Variables

Create a `.env` file in the server directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_secret_key

NODE_ENV=development
```

---

## ▶️ Running the Project

### Start Backend Server

```bash
npm run server
```

### Start Frontend Application

```bash
cd client
npm start
```

### Run Both Frontend and Backend

```bash
npm run dev
```

---

## 🌐 API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/profile
```

### Events

```http
GET    /api/events
GET    /api/events/:id
POST   /api/events
PUT    /api/events/:id
DELETE /api/events/:id
```

### Bookings

```http
POST /api/bookings
GET  /api/bookings
DELETE /api/bookings/:id
```

---

## 📸 Screenshots

Add screenshots of your application here.

### Home Page

![Home Page](./screenshots/home.png)

### Event Details

![Event Details](./screenshots/event-details.png)

### Booking Dashboard

![Booking Dashboard](./screenshots/dashboard.png)

---

## 🔒 Security Features

* Password Hashing with bcrypt
* JWT Authentication
* Protected API Routes
* Input Validation
* Error Handling Middleware

---

## 🚀 Future Improvements

* Online Payments Integration
* QR Code Tickets
* Email Notifications
* Real-Time Notifications
* Event Reviews and Ratings
* Admin Dashboard
* Event Categories & Search Filters

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to GitHub

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

## 👨‍💻 Author

**Sardar Hussaini**

GitHub: https://github.com/SardarHossaini

---

## ⭐ Support

If you found this project helpful, please consider giving it a star on GitHub.
