# Course Selling Backend

A RESTful backend application for a course-selling platform, built to explore backend development, authentication, API design, and database integration.

The project provides user authentication and a foundation for managing course-selling functionality using a modern JavaScript/TypeScript backend stack.

## Tech Stack

- **Runtime:** Bun
- **Backend:** Express.js
- **Language:** TypeScript
- **Database:** MongoDB
- **ODM:** Mongoose
- **Validation:** Zod
- **Authentication:** JSON Web Tokens (JWT)
- **Password Security:** bcrypt

## Features

- User registration and login
- Secure password hashing using bcrypt
- JWT-based authentication
- Input validation using Zod
- MongoDB database integration
- RESTful API architecture
- Modular project structure with routes and controllers

## Project Structure

```text
course-selling/
├── src/
│   ├── controller/
│   ├── routes/
│   ├── db/
│   └── types/
├── index.js
├── package.json
├── tsconfig.json
├── .env
└── .gitignore
```

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/venkatshardul/Course-selling-backend.git
cd Course-selling-backend
```

### 2. Install dependencies

```bash
bun install
```

### 3. Configure environment variables

Create a `.env` file in the project root:

```env
DATABASE_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=3000
```

### 4. Run the application

```bash
bun index.js
```

The server will start on the configured port.

## Learning Objectives

- Understanding REST API development
- Implementing authentication and authorization
- Working with MongoDB and Mongoose
- Validating incoming requests
- Structuring backend applications
- Managing environment variables and secrets

## Future Improvements

- Course creation and management
- Course listing and purchasing workflows
- Role-based access control
- Protected course management endpoints
- Improved error handling and testing

## Author

**Venkat Shardul**

[GitHub](https://github.com/venkatshardul)

---

*Built as a hands-on backend development project to strengthen practical skills in server-side development and API engineering.*
