# Project Management App

A professional, full-stack Project Management application built with Node.js, Express, MongoDB, and ES2015+ JavaScript.

## Features

- RESTful API design
- Full CRUD operations for Projects and Tasks
- MongoDB database integration
- Modern ES2015+ JavaScript (import/export)
- Async/await for asynchronous operations
- Comprehensive error handling and validation
- Modular, portfolio-ready codebase

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB (with Mongoose ODM)
- **Language**: ES2015+ JavaScript (ES Modules)

## Project Structure

```
project-root/
├── config/
│   └── db.js          # Database connection configuration
├── controllers/       # Request handlers and business logic
├── models/           # Mongoose data models
├── routes/           # API route definitions
├── .env              # Environment variables (not committed)
├── .gitignore        # Git ignore rules
├── package.json      # Project dependencies and scripts
├── server.js         # Main server entry point
└── README.md         # Project documentation
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/merdan033/Project-Management.git
cd Project-Management
```

2. Install dependencies:
```bash
npm install
```

3. Set up environment variables:
   - Create a `.env` file in the root directory
   - Add the following variables:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/project-management
   ```
   - For MongoDB Atlas, use: `mongodb+srv://username:password@cluster.mongodb.net/database-name`

4. Set up MongoDB:
   - **Local MongoDB**: Make sure MongoDB is installed and running on your machine
   - **MongoDB Atlas**: Use your cloud connection string in the `.env` file

5. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

The server will automatically connect to MongoDB before accepting requests. You should see:
- ✅ MongoDB Connected message
- 🚀 Server is running message

## API Endpoints

_Endpoints will be documented as modules are added_

## Environment Variables

- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment mode (development/production)
- `MONGODB_URI`: MongoDB connection string

## Development

This project uses ES2015+ module syntax. Ensure you're using Node.js version 14+ for full ES Module support.

## License

ISC

