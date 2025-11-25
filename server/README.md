# Deskify Server

Backend server for the Deskify school helpdesk system.

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Start the server:
```bash
# Production mode
npm start

# Development mode (with auto-reload)
npm run dev
```

The server will start on `http://localhost:3001`

## API Endpoints

### Tickets
- `GET /api/tickets` - Get all tickets
- `GET /api/tickets/:id` - Get single ticket
- `POST /api/tickets` - Create new ticket
- `PUT /api/tickets/:id` - Update ticket
- `DELETE /api/tickets/:id` - Delete ticket

### Messages
- `GET /api/messages` - Get all messages
- `GET /api/messages/filter?channelId=X` - Get messages by channel
- `GET /api/messages/filter?groupId=X` - Get messages by group
- `POST /api/messages` - Send new message
- `DELETE /api/messages/:id` - Delete message

### Groups
- `GET /api/groups` - Get all groups
- `POST /api/groups` - Create new group

### Users
- `GET /api/users` - Get all users
- `PUT /api/users/:email` - Update user

### Notifications
- `GET /api/notifications` - Get all notifications
- `PUT /api/notifications/:id/read` - Mark notification as read
- `DELETE /api/notifications/:id` - Delete notification

### School Info
- `GET /api/school-info` - Get all school information
- `POST /api/school-info` - Create school information (Admin only)
- `DELETE /api/school-info/:id` - Delete school information

### Assignments
- `GET /api/assignments` - Get all assignments
- `POST /api/assignments` - Create assignment (Teacher only)
- `DELETE /api/assignments/:id` - Delete assignment

### Health Check
- `GET /api/health` - Server health check

## Data Storage

Data is stored in JSON files in the `/server/data` directory:
- `tickets.json` - All support tickets
- `messages.json` - Chat messages
- `groups.json` - Chat groups
- `users.json` - User profiles
- `notifications.json` - System notifications
- `schoolInfo.json` - School information posts
- `assignments.json` - Teacher assignments

## CORS

The server is configured to accept requests from any origin. In production, you should restrict this to your client domain.

## Environment Variables

- `PORT` - Server port (default: 3001)

## Notes

- This is a development server using file-based storage
- For production, consider using a proper database (MongoDB, PostgreSQL, etc.)
- Implement authentication middleware for protected routes
- Add rate limiting for API endpoints
- Enable HTTPS in production
