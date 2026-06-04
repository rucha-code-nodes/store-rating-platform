# 1. Create a README.md

````md
# Store Rating Platform

A full-stack web application that allows users to submit ratings for stores registered on the platform.

Built as part of a Full Stack Intern Coding Challenge using React.js, Express.js, MySQL, and Sequelize.

---

## Features
### System Administrator

- Add new users (Admin, User, Store Owner)
- Add new stores
- View dashboard statistics
  - Total Users
  - Total Stores
  - Total Ratings
- View all registered users
- View all registered stores
- Search and filter users by:
  - Name
  - Email
  - Address
  - Role
- Search and filter stores
- View store ratings
- Sort table data
- Secure logout

---

### Normal User

- User registration
- Secure login
- Update password
- Browse all stores
- Search stores by name and address
- Submit ratings (1-5)
- Modify submitted ratings
- View:
  - Store Name
  - Store Address
  - Overall Rating
  - Personal Submitted Rating
- Logout

---

### Store Owner

- Secure login
- Update password
- View average store rating
- View users who submitted ratings
- Sort rating records
- Logout

---

## Form Validations

### Name

- Minimum 20 characters
- Maximum 60 characters

### Address

- Maximum 400 characters

### Email

- Standard email validation

### Password

- 8-16 characters
- At least one uppercase letter
- At least one special character

---

## Tech Stack

### Frontend

- React.js
- React Router
- CSS

### Backend

- Node.js
- Express.js
- Sequelize ORM

### Database

- MySQL

### Authentication

- JWT (JSON Web Token)
- bcryptjs Password Hashing

---

## Database Schema

### Users

| Field | Type |
|---------|---------|
| id | INT |
| name | VARCHAR(60) |
| email | VARCHAR(255) |
| password | VARCHAR(255) |
| address | VARCHAR(400) |
| role | Admin / User / StoreOwner |

### Stores

| Field | Type |
|---------|---------|
| id | INT |
| name | VARCHAR(100) |
| email | VARCHAR(255) |
| address | VARCHAR(400) |
| owner_id | INT |

### Ratings

| Field | Type |
|---------|---------|
| id | INT |
| user_id | INT |
| store_id | INT |
| rating | 1-5 |

---

## Installation

### Clone Repository

```bash
git clone <your-repository-url>
````

```bash
cd store-rating-platform
```

### Backend Setup

```bash
cd backend
npm install
```

Create a .env file:

```env
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=store_rating_db

JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm start
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

Frontend runs on:

```text
http://localhost:3000
```

Backend runs on:

```text
http://localhost:5000
```

---

## API Modules

### Authentication

* Login
* Signup
* Password Update

### Admin

* Dashboard Statistics
* User Management
* Store Management

### User

* Store Listing
* Rating Submission
* Rating Update

### Store Owner

* Store Analytics
* Rating Viewer

---

## Security

* Password hashing using bcryptjs
* JWT authentication
* Role-based access control
* Protected routes

---

## Author

Rucha Ahire

Full Stack Intern Coding Challenge Submission

````

---

# 2. Add a .gitignore

Create `.gitignore`

```gitignore
node_modules/
.env
dist/
build/
coverage/

npm-debug.log
yarn-error.log

.DS_Store
````

---

# 3. Folder Structure Section

```text
FULLSTACK-INTERN-CODING-CHALLENGE
│
├── backend
│   ├── config
│   │   ├── db.js
│   │   └── schema.sql
│   │
│   ├── controllers
│   │   ├── adminController.js
│   │   ├── authController.js
│   │   ├── storeController.js
│   │   └── userController.js
│   │
│   ├── middleware
│   │   └── auth.js
│   │
│   ├── models
│   │   └── index.js
│   │
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── frontend
│   ├── public
│   │
│   ├── src
│   │   ├── components
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── StoreOwnerDashboard.jsx
│   │   │   ├── UserDashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── Signup.jsx
│   │   │   ├── Layout.jsx
│   │   │   └── *.css
│   │   │
│   │   └── App.jsx
│   │
│   ├── package.json
│   └── package-lock.json
│
├── README.md
└── .gitignore
```
