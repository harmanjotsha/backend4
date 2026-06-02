# Practical File: Feedback Tracker Backend API

## Objective
To develop a robust and scalable Feedback Tracker backend system using Node.js, Express, and MongoDB. The system features a RESTful API architecture providing complete CRUD operations for feedback tracking, and a secure authentication flow using JSON Web Tokens (JWT).

## Tools & Technologies
- **Runtime Environment:** Node.js
- **Framework:** Express.js
- **Database:** MongoDB
- **ODM:** Mongoose
- **Authentication:** JSON Web Tokens (JWT) & bcryptjs
- **API Testing:** Postman
- **Deployment Platform:** Render / Heroku / AWS (Please specify your platform)

## System Architecture
The application follows the Model-View-Controller (MVC) design pattern adapted for a REST API backend:
- **Models:** Define the database schemas using Mongoose.
- **Controllers:** Handle the core business logic.
- **Routes:** Map HTTP requests to their respective controllers.
- **Middleware:** Intercept requests for authentication (JWT validation) and global error handling.

## Project Folder Structure
```
backend4/
│
├── config/
│   └── db.js                 # MongoDB connection setup
│
├── controllers/
│   ├── authController.js     # User registration and login logic
│   └── feedbackController.js # Feedback CRUD logic
│
├── middleware/
│   ├── authMiddleware.js     # JWT token verification
│   └── errorMiddleware.js    # Custom error handling and formatting
│
├── models/
│   ├── User.js               # User schema
│   └── Feedback.js           # Feedback schema
│
├── routes/
│   ├── authRoutes.js         # Authentication endpoints
│   └── feedbackRoutes.js     # Feedback endpoints
│
├── .env                      # Environment variables
├── package.json              # Project metadata & scripts
└── server.js                 # Main application entry point
```

## Database Schema

### User Schema (`models/User.js`)
- `name` (String, required)
- `email` (String, required, unique)
- `password` (String, required, hashed)
- `timestamps` (createdAt, updatedAt)

### Feedback Schema (`models/Feedback.js`)
- `user` (ObjectId, required, reference to User)
- `title` (String, required)
- `description` (String, required)
- `category` (String, enum: ['bug', 'feature', 'improvement', 'other'], default: 'other')
- `status` (String, enum: ['pending', 'reviewed', 'resolved'], default: 'pending')
- `timestamps` (createdAt, updatedAt)

## API Endpoints

### Authentication Routes (`/api/auth`)
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Authenticate a user and get JWT

### Feedback Routes (`/api/feedbacks`)
*(All Feedback routes are protected by JWT authentication)*
- `GET /api/feedbacks` - Get all feedbacks for the logged-in user
- `POST /api/feedbacks` - Create a new feedback entry
- `PUT /api/feedbacks/:id` - Update an existing feedback entry
- `DELETE /api/feedbacks/:id` - Delete a feedback entry

## Authentication Method (JWT)
Authentication is implemented using **JSON Web Tokens (JWT)**.
1. When a user registers or logs in, the server signs a JWT payload (containing the user ID) using a secret key and sends it back to the client.
2. The client must include this token in the `Authorization` header (`Bearer <token>`) for any subsequent requests to protected routes.
3. The custom `authMiddleware` intercepts these requests, verifies the signature, and attaches the authenticated user object to the request.

## Error Handling Approach
A centralized error-handling strategy is implemented using a custom Express middleware (`errorMiddleware.js`). 
- Instead of returning HTML pages or leaking server stack traces in production, all unhandled errors are passed to this middleware via the `next(error)` function.
- It intercepts these errors and responds with a standardized JSON format: `{ "message": "Error description", "stack": "..." }`
- Stack traces are intentionally hidden when the application runs in `production` mode to ensure security.

## Deployment Details
**Platform Used:** [INSERT YOUR PLATFORM HERE e.g., Render]
**Process:**
1. Defined `start` and `dev` scripts in `package.json`.
2. Utilized environment variables using the `dotenv` package.
3. Ensured the server dynamically binds to the port provided by the host environment (`process.env.PORT || 5000`).
4. Pushed code to a GitHub repository.
5. Connected the repository to the deployment platform and added the necessary Environment Variables (`MONGO_URI`, `JWT_SECRET`).

---

## Screenshots

*(Students: Replace the bracketed placeholders below with your actual screenshots)*

### API testing in Postman
- **Screenshot 1:** User Registration / Login showing JWT token in response.
  `[Insert Screenshot Here]`
- **Screenshot 2:** Creating a Feedback (POST request) with Bearer Token in Headers.
  `[Insert Screenshot Here]`
- **Screenshot 3:** Fetching Feedbacks (GET request).
  `[Insert Screenshot Here]`

### Database records
- **Screenshot 4:** MongoDB database showing User and Feedback collections.
  `[Insert Screenshot Here]`

### Deployed API response (important)
- **Screenshot 5:** Browser or Postman request accessing the live deployed URL (e.g., `https://your-app.onrender.com/api/feedbacks` or `https://your-app.onrender.com/`).
  `[Insert Screenshot Here]`

---

## Challenges Faced
- **JWT Verification:** Initially ensuring that the token was properly extracted from the "Bearer" string in the Authorization header.
- **Mongoose References:** Configuring the `ref` properly so that feedbacks are tied directly to the user who created them, ensuring security in CRUD operations.
- **Environment Management:** Managing `.env` variables cleanly between the local development environment and the cloud deployment platform without committing secrets to version control.

## Conclusion
The development of this Feedback Tracker backend successfully achieved its goals of providing a secure and scalable API. Implementing MVC architecture improved code readability and maintainability. Centralized error handling and JWT-based authentication ensured robust application security. The successful deployment of the service demonstrates a full lifecycle understanding of modern backend web development.
