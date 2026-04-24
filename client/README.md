cat > README.md << 'EOF'
# Team Alpha - Student Team Members Management App

A full-stack MERN application for managing student team members.

## Tech Stack
- Frontend: React.js, React Router, Axios
- Backend: Node.js, Express.js, Multer
- Database: MongoDB

## Project Structure
team-management-app/
├── client/   (React frontend)
└── server/   (Express backend)

## Installation & Running

### Step 1 - Backend
cd server
npm install
npm start
Runs on: http://localhost:5000

### Step 2 - Frontend
cd client
npm install
npm start
Runs on: http://localhost:3000

## API Endpoints
| Method | Endpoint          | Description        |
|--------|-------------------|--------------------|
| POST   | /api/members      | Add new member     |
| GET    | /api/members      | Get all members    |
| GET    | /api/members/:id  | Get member by ID   |

## Features
- Add team members with profile photo upload
- View all members in a card layout
- View individual member details
- Responsive and clean UI
EOF
