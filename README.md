# Smart Grocery Inventory Manager

A full-stack MERN application designed to help users manage grocery inventory efficiently. The system provides inventory tracking, low-stock monitoring, expiry management, dashboard analytics, secure authentication, and category-based insights.

## Overview

Smart Grocery Inventory Manager is a modern inventory management solution built using the MERN Stack (MongoDB, Express.js, React.js, Node.js). It enables users to manage grocery items, monitor stock levels, receive inventory insights, and visualize data through an interactive dashboard.

## Features

### Authentication & Security

* User Registration
* User Login
* JWT Authentication
* Protected Routes
* Secure Password Hashing using bcrypt

### Inventory Management

* Add Grocery Items
* View Inventory Items
* Edit Inventory Items
* Delete Inventory Items
* Search Inventory Items
* Category Management
* Quantity Tracking

### Inventory Monitoring

* Low Stock Detection
* Expiry Date Tracking
* Stock Status Monitoring
* Category-Based Analytics

### Dashboard Analytics

* Total Items Count
* Low Stock Items Count
* Expiring Soon Count
* Category Statistics
* Interactive Charts using Chart.js

### User Experience

* Responsive Design
* Modern Dashboard Layout
* Professional Navigation Bar
* Clean User Interface
* Real-Time Inventory Updates

## Tech Stack

### Frontend

* React.js
* React Router DOM
* Axios
* Chart.js
* React ChartJS 2
* CSS3

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcryptjs

### Database

* MongoDB
* Mongoose

## Project Structure

```text
Smart-Grocery-Inventory-Manager
│
├── client
│   ├── public
│   └── src
│       ├── components
│       │   ├── Navbar.jsx
│       │   ├── ProtectedRoute.jsx
│       │   └── DashboardChart.jsx
│       │
│       ├── pages
│       │   ├── Login.jsx
│       │   ├── Register.jsx
│       │   ├── Dashboard.jsx
│       │   ├── Inventory.jsx
│       │   ├── AddItem.jsx
│       │   └── EditItem.jsx
│       │
│       ├── services
│       │   └── api.js
│       │
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── server
│   ├── config
│   │   └── db.js
│   │
│   ├── controllers
│   │   ├── authController.js
│   │   ├── groceryController.js
│   │   └── dashboardController.js
│   │
│   ├── middleware
│   │   └── authMiddleware.js
│   │
│   ├── models
│   │   ├── User.js
│   │   └── GroceryItem.js
│   │
│   ├── routes
│   │   ├── authRoutes.js
│   │   ├── groceryRoutes.js
│   │   ├── dashboardRoutes.js
│   │   └── alertRoutes.js
│   │
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/your-username/Smart-Grocery-Inventory-Manager.git

cd Smart-Grocery-Inventory-Manager
```

## Backend Setup

```bash
cd server

npm install
```

Create a `.env` file inside the server directory.

```env
PORT=5000

MONGO_URI=your_mongodb_connection_string

JWT_SECRET=your_jwt_secret_key
```

Start Backend Server

```bash
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

## Frontend Setup

```bash
cd client

npm install
```

Install Chart Packages

```bash
npm install chart.js react-chartjs-2
```

Start Frontend

```bash
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

## API Endpoints

### Authentication

| Method | Endpoint           |
| ------ | ------------------ |
| POST   | /api/auth/register |
| POST   | /api/auth/login    |

### Inventory

| Method | Endpoint       |
| ------ | -------------- |
| GET    | /api/items     |
| POST   | /api/items     |
| GET    | /api/items/:id |
| PUT    | /api/items/:id |
| DELETE | /api/items/:id |

### Dashboard

| Method | Endpoint       |
| ------ | -------------- |
| GET    | /api/dashboard |

## Dashboard Analytics

The dashboard provides:

* Total Inventory Count
* Low Stock Item Count
* Expiring Soon Count
* Category-Based Distribution
* Inventory Visualization using Charts

## Security Features

* JWT Token Authentication
* Route Protection
* Password Encryption using bcrypt
* Secure API Access
* Authorization Middleware

## Future Enhancements

* Email Notifications
* Inventory Export
* User Roles and Permissions
* Advanced Analytics
* Inventory Forecasting
* Mobile Responsive Enhancements
* Dark Mode Support

## Learning Outcomes

This project demonstrates practical implementation of:

* MERN Stack Development
* REST API Development
* JWT Authentication
* MongoDB Database Operations
* State Management
* React Routing
* Dashboard Analytics
* CRUD Operations
* Secure User Authentication
* Full Stack Application Development


## License

This project is developed for educational, learning, portfolio, and demonstration purposes.
