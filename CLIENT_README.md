# Deskify Client Application

Frontend React application for the Deskify school helpdesk system.

## 🏗️ Architecture Overview

Deskify uses a **client-server architecture**:

```
┌─────────────────────────────────────────┐
│         CLIENT (React + TypeScript)      │
│  ┌──────────────────────────────────┐   │
│  │  Components                       │   │
│  │  - Dashboard                      │   │
│  │  - Tickets (Tabbed View)         │   │
│  │  - Messaging System               │   │
│  │  - Settings & Admin Panel        │   │
│  └──────────────────────────────────┘   │
│              ⬇️ API Service              │
│  ┌──────────────────────────────────┐   │
│  │  /services/api.ts                 │   │
│  │  - REST API calls                 │   │
│  │  - Data fetching                  │   │
│  └──────────────────────────────────┘   │
└─────────────────────────────────────────┘
                ⬇️ HTTP/REST
┌─────────────────────────────────────────┐
│      SERVER (Node.js + Express)         │
│  ┌──────────────────────────────────┐   │
│  │  API Endpoints                    │   │
│  │  - /api/tickets                   │   │
│  │  - /api/messages                  │   │
│  │  - /api/notifications             │   │
│  │  - /api/assignments               │   │
│  └──────────────────────────────────┘   │
│              ⬇️ File System              │
│  ┌──────────────────────────────────┐   │
│  │  /server/data/*.json              │   │
│  └──────────────────────────────────┘   │
└─────────────────────────────────────────┘
```

## ✨ Features

### 📊 Ticket Management
- **Tabbed Interface**: Separate tabs for Active (Open + In Progress) and Resolved tickets
- **Real-time Updates**: Tickets sync with server
- **Priority Levels**: High (red), Medium (yellow), Low (lime)
- **Status Tracking**: Open → In Progress → Resolved → Closed
- **Admin Controls**: Only admins can mark tickets as resolved

### 💬 Messaging System
- **General Channel**: Open communication for all users
- **Private Groups**: Create groups with selected members
- **Real-time Polling**: Messages refresh every 3 seconds
- **User Avatars**: Profile pictures in chat
- **Server-Backed**: All messages stored on server

### 🔔 Notification System
- **Automatic Alerts**: Notified when tickets are submitted
- **Assignment Notifications**: Alerts when teachers post work
- **Read/Unread Tracking**: Mark notifications as read
- **Persistent Storage**: Server-side notification history

### 🎓 School Features
- **School Information** (Admin-only posting, all users can view)
- **Assignment System** (Teachers post, students view filtered by class)
- **User Management** (Active users list, profile management)
- **Role-Based Access**: Admin, Teacher, Student roles

### 🎨 UI Features
- **JetBrains Mono Font**: Professional monospace typography
- **Dark Mode**: Full dark theme support
- **Colorful Borders**: 4px for sections, 3px for items
- **Pastel Colors**: Soft, professional color palette
- **Responsive Design**: Works on desktop and mobile

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- npm or yarn

### Installation

1. **Clone the repository** (if not already done)

2. **Install client dependencies**:
```bash
npm install
```

3. **Start the backend server** (in a separate terminal):
```bash
cd server
npm install
npm start
```

4. **Start the client** (React development server):
```bash
npm start
```

The client will run on `http://localhost:3000` and connect to the server at `http://localhost:3001`

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the root directory:

```env
REACT_APP_API_URL=http://localhost:3001/api
```

For production, update this to your deployed server URL.

### API Service

The client communicates with the server through `/services/api.ts`. This file provides:

- `ticketsApi` - Ticket CRUD operations
- `messagesApi` - Messaging and chat
- `groupsApi` - Group management
- `usersApi` - User profile updates
- `notificationsApi` - Notification management
- `schoolInfoApi` - School information posts
- `assignmentsApi` - Assignment management

## 📁 Project Structure

```
/
├── src/
│   ├── components/          # React components
│   │   ├── Auth.tsx         # Login/Signup
│   │   ├── Dashboard.tsx    # Main dashboard
│   │   ├── TicketList.tsx   # Tabbed ticket view
│   │   ├── MessagingSystem.tsx  # Chat interface
│   │   ├── EnhancedSettingsModal.tsx  # Settings panel
│   │   └── ...
│   ├── services/
│   │   └── api.ts           # API service layer
│   ├── types/
│   │   └── user.ts          # TypeScript interfaces
│   ├── styles/
│   │   └── globals.css      # Global styles + JetBrains Mono
│   └── App.tsx              # Main app component
├── server/                  # Backend server (separate)
│   ├── index.js             # Express server
│   ├── data/                # JSON data storage
│   └── package.json
└── package.json
```

## 🎯 User Roles & Access

### 👨‍💼 Admin
- View and manage all tickets
- Mark tickets as In Progress/Resolved
- Post school information
- View all users and notifications
- Access AI Knowledge Base

### 👨‍🏫 Teacher
- Submit and view tickets
- Post assignments with file uploads
- Chat with students and staff
- View school information
- Create work groups

### 👨‍🎓 Student
- Submit and view tickets
- View assignments (filtered by their class)
- Chat with peers and teachers
- View school information
- Join groups

## 🔐 Authentication

### Signup Codes
- **Teacher**: 2000 or 6000
- **Admin**: 5000
- **Student**: No code required

Users are automatically logged in after signup.

## 💡 Usage Tips

### Tickets
- Use the **Active** tab to see Open and In-Progress tickets
- Use the **Resolved** tab to see completed tickets
- Filter by category and search for specific issues

### Messaging
- Click on **General** for public communication
- Create **Groups** for project teams or classes
- Messages auto-refresh every 3 seconds

### Settings
- Access via the **Settings** icon in header
- View **Notifications** tab for all alerts
- Check **School Info** for announcements
- Browse **Assignments** (students see only their class)

### Ollama Assistant
- Click the floating green bot icon
- Make sure Ollama is running locally (default http://localhost:11434)
- Get AI help for any question

## 🔄 Server Communication

### How It Works

1. **Client makes request** → `/services/api.ts`
2. **API service calls** → `http://localhost:3001/api/...`
3. **Server processes** → Express routes
4. **Data stored** → JSON files in `/server/data/`
5. **Response sent** → Back to client
6. **UI updates** → React state management

### Polling Strategy

The messaging system uses **polling** (every 3 seconds) to check for new messages. This ensures near real-time updates without WebSockets.

## 🎨 Theming

### Colors
- **Tickets**: Red (high), Yellow (medium), Lime (low)
- **Messaging**: Blue/Cyan gradient
- **School Info**: Category-specific colors
- **Assignments**: Purple/Pink gradient
- **Dark Mode**: Full support with automatic toggle

### Typography
- **Font**: JetBrains Mono (monospace)
- **Sizes**: Managed via global CSS
- **Weights**: 400 (normal), 500 (medium)

## 🐛 Troubleshooting

### Server Connection Issues
- Ensure the server is running on port 3001
- Check CORS settings if using different domains
- Verify `REACT_APP_API_URL` in `.env`

### Data Not Loading
- Check browser console for API errors
- Verify `/server/data/` directory exists
- Ensure JSON files have valid syntax

### Dark Mode Issues
- Clear localStorage: `localStorage.clear()`
- Refresh the page
- Check system dark mode preference

## 🚀 Deployment

### Client Deployment
```bash
npm run build
```

Deploy the `build/` folder to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting

### Server Deployment
Deploy the `server/` folder to:
- Heroku
- Railway
- DigitalOcean
- AWS EC2

**Important**: Update `REACT_APP_API_URL` to your deployed server URL.

## 📝 Development

### Running Both Client and Server

**Terminal 1** (Server):
```bash
cd server
npm run dev
```

**Terminal 2** (Client):
```bash
npm start
```

### Making Changes

1. **UI Changes**: Edit components in `/src/components/`
2. **API Changes**: Update `/services/api.ts` and `/server/index.js`
3. **Styling**: Modify `/src/styles/globals.css`

## 🤝 Contributing

1. Create a feature branch
2. Make your changes
3. Test both client and server
4. Submit a pull request

## 📄 License

This project is part of the Deskify school helpdesk system.

---

**Need Help?** Check the server README at `/server/README.md` for backend documentation.
