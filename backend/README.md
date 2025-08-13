# Virtual Assistant Backend

A Node.js Express backend server for a Virtual Assistant application with authentication functionality.

## Project Structure

```
backend/
├── config/
│   └── db.js              # MongoDB connection configuration
├── routes/
│   └── authRoutes.js      # Authentication routes
├── controllers/
│   └── authController.js  # Authentication controller logic
├── index.js               # Main server file
├── package.json           # Project dependencies and scripts
├── .env                   # Environment variables
└── README.md              # This file
```

## Features

- Express.js server with middleware support
- MongoDB database connection using Mongoose
- Authentication system with JWT
- CORS enabled for cross-origin requests
- Cookie parsing support
- Environment variable configuration

## Environment Variables

Create a `.env` file in the backend directory with the following variables:

```env
PORT=3000
MONGO_URI=mongodb+srv://admin:Password123@cluster0.fumrw.mongodb.net
```

## Installation

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

The server will start on the port specified in your `.env` file (default: 3000).

## API Documentation

### Base URL
```
http://localhost:3000
```

### Authentication Routes

All authentication routes are prefixed with `/api/auth`

#### 1. User Registration
- **Endpoint:** `POST /api/auth/signup`
- **Description:** Register a new user account
- **Request Body:**
  ```json
  {
    "name": "string",
    "email": "string",
    "password": "string"
  }
  ```
- **Response:** Success message with user data
- **Status Codes:**
  - `201` - User created successfully
  - `400` - Invalid input data or email already exists
  - `500` - Internal server error

#### 2. User Login
- **Endpoint:** `POST /api/auth/signin`
- **Description:** Authenticate user and return access token
- **Request Body:**
  ```json
  {
    "email": "string",
    "password": "string"
  }
  ```
- **Response:** Success message with user data (JWT token set as HTTP-only cookie)
- **Status Codes:**
  - `200` - Login successful
  - `400` - Invalid credentials or user not found
  - `500` - Internal server error

#### 3. User Logout
- **Endpoint:** `GET /api/auth/logout`
- **Description:** Log out user and clear authentication cookie
- **Request Body:** None required
- **Response:** Success message
- **Status Codes:**
  - `200` - Logout successful
  - `500` - Internal server error

### User Routes

All user routes are prefixed with `/api/user` and require authentication

#### 1. Get Current User Profile
- **Endpoint:** `GET /api/user/profile`
- **Description:** Get current authenticated user's profile information
- **Authentication:** Required (JWT token in cookie)
- **Request Body:** None
- **Response:** User profile data (excluding password)
- **Status Codes:**
  - `200` - Profile retrieved successfully
  - `404` - User not found
  - `401` - Unauthorized
  - `500` - Internal server error

#### 2. Update Assistant Settings
- **Endpoint:** `POST /api/user/update`
- **Description:** Update assistant name and image
- **Authentication:** Required (JWT token in cookie)
- **Content-Type:** `multipart/form-data`
- **Request Body:**
  ```json
  {
    "assistantName": "string",
    "imageUrl": "string (optional if file uploaded)"
  }
  ```
- **File Upload:** `assistantImage` (optional image file)
- **Response:** Updated user data
- **Status Codes:**
  - `200` - Assistant updated successfully
  - `404` - User not found
  - `500` - Image upload failed or internal server error

#### 3. Ask Assistant
- **Endpoint:** `POST /api/user/asktoassistant`
- **Description:** Send command to AI assistant and get response
- **Authentication:** Required (JWT token in cookie)
- **Request Body:**
  ```json
  {
    "command": "string"
  }
  ```
- **Response:** AI assistant response with type and data
- **Supported Command Types:**
  - `get_date` - Get current date
  - `get_time` - Get current time
  - `get_day` - Get current day
  - `get_month` - Get current month
  - `general` - General conversation
  - `google_search` - Google search query
  - `youtube_search` - YouTube search query
  - `youtube_play` - Play YouTube video
  - `calculator_open` - Open calculator
  - `instagram_open` - Open Instagram
  - `facebook_open` - Open Facebook
  - `weather_show` - Show weather information
- **Status Codes:**
  - `200` - Command processed successfully
  - `400` - Unknown command type
  - `401` - Unauthorized
  - `500` - Invalid response from assistant or internal server error

### Health Check

#### Root Endpoint
- **Endpoint:** `GET /`
- **Description:** Basic health check endpoint
- **Response:** "Hello, World!"
- **Status Code:** `200`

## Middleware

The application uses the following middleware:

- **express.json()** - Parse JSON request bodies
- **cookie-parser** - Parse cookies from requests
- **cors()** - Enable Cross-Origin Resource Sharing
- **Authentication routes** - Handle user authentication at `/api/auth`

## Database

The application connects to MongoDB using Mongoose. The database name is `VirtualAssistant` and the connection is established when the server starts.

### Database Connection
- Database: MongoDB Atlas
- Collection: VirtualAssistant
- Connection established on server startup

## Scripts

Available npm scripts:

```json
{
  "dev": "nodemon index.js",
  "start": "node index.js"
}
```

- `npm run dev` - Start development server with auto-reload
- `npm start` - Start production server

## Dependencies

### Main Dependencies
- **express** - Web framework for Node.js
- **mongoose** - MongoDB object modeling
- **dotenv** - Environment variable loader
- **cookie-parser** - Cookie parsing middleware
- **cors** - Cross-Origin Resource Sharing
- **bcryptjs** - Password hashing (likely used in authController)
- **jsonwebtoken** - JWT token generation and verification (likely used in authController)

### Development Dependencies
- **nodemon** - Development server with auto-reload

## Error Handling

The application includes error handling for:
- Database connection errors
- Authentication failures
- Invalid request data
- Server errors

## Security Features

- Password hashing using bcrypt
- JWT token-based authentication
- HTTP-only cookies for token storage
- CORS configuration for secure cross-origin requests

## Getting Started

1. Ensure MongoDB is running (or use MongoDB Atlas)
2. Clone the repository
3. Install dependencies: `npm install`
4. Configure environment variables in `.env`
5. Start the server: `npm run dev`
6. Test the API endpoints using a tool like Postman or curl

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.
