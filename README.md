<p align="center">
  <h1 align="center">JWT Auth Contacts API</h1>
  <p align="center">A secure RESTful backend for managing personal contacts — built to demonstrate production-style JWT authentication, password security, and per-user data isolation.</p>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Node.js-18%2B-339933?style=flat-square&logo=node.js&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express-5-000000?style=flat-square&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Auth-JWT-000000?style=flat-square&logo=jsonwebtokens&logoColor=white" alt="JWT" />
  <img src="https://img.shields.io/badge/Passwords-bcrypt-blue?style=flat-square" alt="bcrypt" />
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square" alt="License: MIT" />
</p>

---

## Overview

**JWT Auth Contacts API** is a RESTful service built with **Node.js**, **Express 5**, and **MongoDB** for managing personal contacts. It implements a complete authentication layer from scratch — **JWT-based session handling**, **bcrypt password hashing**, and **strict per-user data isolation** — so that every user can only ever see and modify their own data.

This project was built to demonstrate hands-on backend engineering skills: secure authentication design, RESTful API conventions, middleware-based route protection, and clean separation of concerns (routes / controllers / models / middleware).

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js (v18+) |
| Framework | Express 5 |
| Database | MongoDB Atlas (Mongoose ODM) |
| Authentication | JSON Web Tokens (JWT) |
| Password Security | bcrypt hashing |
| Dev Tools | Nodemon, dotenv |

## Features

- **JWT-based authentication** — stateless, token-protected routes
- **bcrypt password hashing** — passwords are never stored in plain text
- **Per-user data isolation** — users can only access and manage their own contacts
- **Ownership validation** — update/delete operations verify the requester owns the resource
- **Full CRUD** for contacts (Create, Read, Update, Delete)
- **Duplicate email detection** on registration
- **Centralized error handling** with consistent, structured JSON responses
- **Environment-aware stack traces** — verbose in development, hidden in production

## API Endpoints

### Users — `/api/users`

| Method | Endpoint    | Access  | Description              |
|--------|-------------|---------|--------------------------|
| POST   | `/Register` | Public  | Register a new user      |
| POST   | `/Login`    | Public  | Login and receive a JWT  |
| GET    | `/current`  | Private | Get current user profile |

### Contacts — `/api/contacts`

All contact endpoints require a valid JWT in the `Authorization: Bearer <token>` header.

| Method | Endpoint | Access  | Description            |
|--------|----------|---------|------------------------|
| GET    | `/`      | Private | Get all user contacts  |
| POST   | `/`      | Private | Create a new contact   |
| GET    | `/:id`   | Private | Get a contact by ID    |
| PUT    | `/:id`   | Private | Update a contact by ID |
| DELETE | `/:id`   | Private | Delete a contact by ID |

## Project Structure

```
jwt-auth-contacts-api/
├── config/
│   └── dbConnection.js          # MongoDB connection setup
├── Controllers/
│   ├── Contact.controller.js    # Contact CRUD logic
│   └── User.controller.js       # Auth logic (register, login, profile)
├── middlewares/
│   ├── errorHandler.js          # Centralized error handling
│   └── validateTokenHandler.js  # JWT verification middleware
├── models/
│   ├── contact.model.js         # Contact schema (name, email, phone)
│   └── user.model.js            # User schema (username, email, password)
├── Routes/
│   ├── Contact.route.js         # Contact endpoints
│   └── user.route.js            # User/auth endpoints
├── Constants.js                 # HTTP status code constants
├── server.js                    # App entry point
├── .env.example                 # Environment variables template
└── package.json
```

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster (or local MongoDB instance)

### Installation

```bash
git clone https://github.com/<your-username>/jwt-auth-contacts-api.git
cd jwt-auth-contacts-api
npm install
```

### Configuration

Create a `.env` file from the template:

```bash
cp .env.example .env
```

Fill in your values:

```env
PORT=5001
ConnectionString=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>?retryWrites=true&w=majority
ACCESS_TOKEN_SECRET=your_jwt_secret_here
```

### Run

```bash
# Production
npm start

# Development (auto-reload with nodemon)
npm run dev
```

## Usage Examples

### Register a user

```bash
curl -X POST http://localhost:5001/api/users/Register \
  -H "Content-Type: application/json" \
  -d '{"username": "john", "email": "john@example.com", "password": "securePass123"}'
```

### Login

```bash
curl -X POST http://localhost:5001/api/users/Login \
  -H "Content-Type: application/json" \
  -d '{"email": "john@example.com", "password": "securePass123"}'
```

### Create a contact (authenticated)

```bash
curl -X POST http://localhost:5001/api/contacts \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <your_token>" \
  -d '{"name": "Jane Doe", "email": "jane@example.com", "phone": "1234567890"}'
```

## Error Handling

The API uses a centralized error handler that returns structured JSON responses:

```json
{
  "title": "Validation failed",
  "message": "All fields are mandatory"
}
```

| Status Code | Title             |
|--------------|-------------------|
| 400          | Validation failed |
| 401          | Unauthorized      |
| 403          | Access denied     |
| 404          | Not found         |
| 500          | Server error      |

## License

This project is licensed under the [MIT License](LICENSE).