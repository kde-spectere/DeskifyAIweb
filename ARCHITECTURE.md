# 🏗️ Deskify Architecture Documentation

## System Architecture Overview

Deskify uses a modern **3-tier client-server architecture** with clear separation of concerns.

---

## 📐 High-Level Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     PRESENTATION TIER                        │
│                  (React Frontend - Port 3000)                │
│                                                              │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │   Auth     │  │  Dashboard │  │   Tickets  │            │
│  └────────────┘  └────────────┘  └────────────┘            │
│  ┌────────────┐  ┌────────────┐  ┌────────────┐            │
│  │ Messaging  │  │  Settings  │  │  ChatGPT   │            │
│  └────────────┘  └────────────┘  └────────────┘            │
│                                                              │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           │ HTTPS/REST API
                           │ (/services/api.ts)
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                      APPLICATION TIER                        │
│                (Express Server - Port 3001)                  │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │                   API Routes                           │ │
│  │  • GET  /api/tickets      • POST /api/messages        │ │
│  │  • POST /api/tickets      • GET  /api/groups          │ │
│  │  • PUT  /api/tickets/:id  • POST /api/groups          │ │
│  │  • GET  /api/messages     • GET  /api/notifications   │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
│  ┌────────────────────────────────────────────────────────┐ │
│  │              Business Logic Layer                      │ │
│  │  • Validation           • Authorization                │ │
│  │  • Data Processing      • Notification Creation        │ │
│  └────────────────────────────────────────────────────────┘ │
│                                                              │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           │ File I/O
                           │ (fs module)
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                       DATA TIER                              │
│                  (JSON File Storage)                         │
│                                                              │
│  /server/data/                                               │
│  ├── tickets.json         - Ticket records                   │
│  ├── messages.json        - Chat messages                    │
│  ├── groups.json          - Group information                │
│  ├── users.json           - User profiles                    │
│  ├── notifications.json   - System notifications             │
│  ├── schoolInfo.json      - School announcements             │
│  └── assignments.json     - Teacher assignments              │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

---

## 🔄 Request Flow Diagram

### Example: User Submits a Ticket

```
┌──────────────┐
│    USER      │
│   Browser    │
└──────┬───────┘
       │ 1. Fills form & clicks Submit
       ▼
┌────────────────────────┐
│   TicketForm.tsx       │
│   handleSubmit()       │
└──────┬─────────────────┘
       │ 2. Calls API service
       ▼
┌────────────────────────┐
│  /services/api.ts      │
│  ticketsApi.create()   │
└──────┬─────────────────┘
       │ 3. HTTP POST Request
       │ URL: http://localhost:3001/api/tickets
       │ Body: { title, description, category, ... }
       ▼
┌──────────────────────────────────────┐
│    Express Server (index.js)         │
│    app.post('/api/tickets', ...)     │
└──────┬───────────────────────────────┘
       │ 4. Process request
       │ - Read existing tickets
       │ - Create new ticket object
       │ - Assign ID and timestamps
       ▼
┌──────────────────────────────────────┐
│    File System Operations            │
│    fs.writeFileSync()                │
└──────┬───────────────────────────────┘
       │ 5. Write to JSON file
       ▼
┌──────────────────────────────────────┐
│    /server/data/tickets.json         │
│    [{ id: "123", title: "...", ... }]│
└──────┬───────────────────────────────┘
       │ 6. Also create notification
       ▼
┌──────────────────────────────────────┐
│  /server/data/notifications.json     │
│  [{ type: "ticket", ... }]           │
└──────┬───────────────────────────────┘
       │ 7. Send success response
       │ Response: { success: true, data: ticket }
       ▼
┌────────────────────────┐
│  /services/api.ts      │
│  Returns ticket data   │
└──────┬─────────────────┘
       │ 8. Update state
       ▼
┌────────────────────────┐
│  App.tsx               │
│  setTickets([...])     │
└──────┬─────────────────┘
       │ 9. Re-render UI
       ▼
┌──────────────┐
│   Browser    │
│ Shows ticket │
└──────────────┘
```

---

## 🧩 Component Architecture

### Frontend Component Hierarchy

```
App.tsx (Root)
├── Auth.tsx (Conditional)
│   ├── Login Form
│   └── Signup Form
│
├── Header.tsx
│   ├── Logo & Title
│   ├── Navigation Buttons
│   ├── Dark Mode Toggle
│   └── User Menu
│
├── Main Content (Conditional Rendering)
│   ├── Dashboard.tsx
│   │   ├── Statistics Cards
│   │   ├── Quick Actions
│   │   └── Recent Tickets
│   │
│   ├── TicketForm.tsx
│   │   ├── Title Input
│   │   ├── Description Textarea
│   │   ├── Category Select
│   │   └── Priority Select
│   │
│   ├── TicketList.tsx
│   │   ├── Tab Navigation (Active/Resolved)
│   │   ├── Filter Panel
│   │   └── Ticket Cards
│   │
│   ├── TicketDetail.tsx
│   │   ├── Ticket Information
│   │   ├── Status Management
│   │   └── Activity Timeline
│   │
│   ├── MessagingSystem.tsx
│   │   ├── Channel Sidebar
│   │   ├── Message List
│   │   ├── Message Input
│   │   └── Group Creation Modal
│   │
│   └── DeskifyChatbotPage.tsx
│       ├── Chat Interface
│       ├── Message History
│       └── Input Field
│
├── Modals (Conditional)
│   ├── ProfileModal.tsx
│   │   ├── Profile Picture Upload
│   │   ├── Bio Editor
│   │   └── Status Selector
│   │
│   └── EnhancedSettingsModal.tsx
│       ├── Tab Navigation
│       ├── Users Tab
│       ├── Notifications Tab
│       ├── School Info Tab
│       └── Assignments Tab
│
└── ChatGPTWidget.tsx (Floating)
    ├── Toggle Button
    ├── Chat Window
    └── API Key Config
```

---

## 🔌 API Service Layer

### Service Architecture

```
/services/api.ts
│
├── API Configuration
│   └── API_BASE_URL = 'http://localhost:3001/api'
│
├── Generic API Call Handler
│   └── apiCall<T>(endpoint, options)
│       ├── Fetch request
│       ├── Error handling
│       └── Response parsing
│
└── Feature-Specific Services
    ├── ticketsApi
    │   ├── getAll()
    │   ├── getById(id)
    │   ├── create(ticket)
    │   ├── update(id, ticket)
    │   └── delete(id)
    │
    ├── messagesApi
    │   ├── getAll()
    │   ├── getByChannel(channelId)
    │   ├── getByGroup(groupId)
    │   ├── send(message)
    │   └── delete(id)
    │
    ├── groupsApi
    │   ├── getAll()
    │   └── create(group)
    │
    ├── usersApi
    │   ├── getAll()
    │   └── update(email, user)
    │
    ├── notificationsApi
    │   ├── getAll()
    │   ├── markAsRead(id)
    │   └── delete(id)
    │
    ├── schoolInfoApi
    │   ├── getAll()
    │   ├── create(info)
    │   └── delete(id)
    │
    └── assignmentsApi
        ├── getAll()
        ├── create(assignment)
        └── delete(id)
```

---

## 🗄️ Data Models

### TypeScript Interfaces

```typescript
// User Models
interface User {
  email: string;
  password: string;
  name: string;
  role: 'admin' | 'teacher' | 'student';
  class?: string;
  profilePicture?: string;
  status: 'active' | 'idle' | 'unavailable';
  bio?: string;
  createdAt: Date;
  lastActive: Date;
}

interface CurrentUser {
  email: string;
  name: string;
  role: 'admin' | 'teacher' | 'student';
  class?: string;
  profilePicture?: string;
  status: 'active' | 'idle' | 'unavailable';
  bio?: string;
}

// Ticket Model
interface Ticket {
  id: string;
  title: string;
  description: string;
  category: string;
  priority: 'low' | 'medium' | 'high';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  submittedBy: string;
  submittedAt: Date;
  assignedTo?: string;
  updatedAt: Date;
}

// Message Model
interface Message {
  id: string;
  senderId: string;
  senderName: string;
  senderAvatar?: string;
  content: string;
  timestamp: Date;
  channelId?: string;
  groupId?: string;
}

// Group Model
interface ChatGroup {
  id: string;
  name: string;
  description: string;
  members: string[];
  createdBy: string;
  createdAt: Date;
}

// Notification Model
interface Notification {
  id: string;
  type: 'ticket' | 'assignment' | 'announcement';
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  ticketId?: string;
  assignmentId?: string;
}

// School Info Model
interface SchoolInfo {
  id: string;
  title: string;
  content: string;
  category: 'announcement' | 'policy' | 'event' | 'general';
  createdBy: string;
  createdAt: Date;
  updatedAt: Date;
}

// Assignment Model
interface Assignment {
  id: string;
  title: string;
  description: string;
  subject: string;
  dueDate: Date;
  createdBy: string;
  createdByName: string;
  createdAt: Date;
  fileUrl?: string;
  fileName?: string;
  targetClass?: string;
}
```

---

## 🔐 Authentication Flow

```
┌──────────────┐
│   Browser    │
└──────┬───────┘
       │ 1. User enters credentials
       ▼
┌────────────────────┐
│   Auth.tsx         │
│   handleLogin()    │
└──────┬─────────────┘
       │ 2. Check against stored users
       │ (localStorage: helpdesk_users)
       ▼
┌────────────────────┐
│  Validation        │
│  - Email match?    │
│  - Password match? │
└──────┬─────────────┘
       │ 3a. Success
       ▼
┌────────────────────┐
│  Store session     │
│  localStorage:     │
│  helpdesk_current_ │
│  user              │
└──────┬─────────────┘
       │ 4. Update state
       ▼
┌────────────────────┐
│  App.tsx           │
│  setCurrentUser()  │
└──────┬─────────────┘
       │ 5. Render app
       ▼
┌──────────────┐
│  Dashboard   │
└──────────────┘

       │ 3b. Failure
       ▼
┌────────────────────┐
│  Show error        │
│  Stay on login     │
└────────────────────┘
```

---

## 💬 Real-Time Messaging Architecture

### Polling Strategy

```
┌──────────────────────────────────────┐
│    MessagingSystem Component         │
│                                      │
│  useEffect(() => {                   │
│    loadMessages();                   │
│                                      │
│    // Poll every 3 seconds           │
│    const interval = setInterval(() =>│
│      loadMessages()                  │
│    }, 3000);                         │
│                                      │
│    return () =>                      │
│      clearInterval(interval);        │
│  }, []);                             │
└──────────────┬───────────────────────┘
               │
               │ Every 3 seconds
               ▼
┌──────────────────────────────────────┐
│    GET /api/messages                 │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│    Server Returns All Messages       │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│    Filter by Channel/Group           │
│    on Client Side                    │
└──────────────┬───────────────────────┘
               │
               ▼
┌──────────────────────────────────────┐
│    UI Updates with New Messages      │
└──────────────────────────────────────┘
```

### Why Polling Over WebSockets?

**Advantages:**
- ✅ Simpler implementation
- ✅ No connection management
- ✅ Works with standard HTTP
- ✅ Easy to debug
- ✅ No firewall issues

**Trade-offs:**
- ⚠️ 3-second delay for updates
- ⚠️ More server requests
- ⚠️ Not truly "real-time"

**Future Enhancement:**
```javascript
// Replace with WebSocket for true real-time
const ws = new WebSocket('ws://localhost:3001');
ws.onmessage = (event) => {
  const message = JSON.parse(event.data);
  setMessages(prev => [...prev, message]);
};
```

---

## 🔔 Notification System Architecture

### Notification Creation Flow

```
┌─────────────────────────────────────┐
│   Trigger Event                     │
│   • Ticket submitted                │
│   • Assignment posted               │
│   • School info added               │
└─────────────┬───────────────────────┘
              │
              ▼
┌─────────────────────────────────────┐
│   Server Route Handler              │
│   • POST /api/tickets               │
│   • POST /api/assignments           │
│   • POST /api/school-info           │
└─────────────┬───────────────────────┘
              │ 1. Create main resource
              ▼
┌─────────────────────────────────────┐
│   Save to Data File                 │
│   • tickets.json                    │
│   • assignments.json                │
└─────────────┬───────────────────────┘
              │ 2. Create notification
              ▼
┌─────────────────────────────────────┐
│   Notification Object               │
│   {                                 │
│     id: string,                     │
│     type: 'ticket'|'assignment',    │
│     title: string,                  │
│     message: string,                │
│     timestamp: Date,                │
│     read: false                     │
│   }                                 │
└─────────────┬───────────────────────┘
              │ 3. Save notification
              ▼
┌─────────────────────────────────────┐
│   /server/data/notifications.json   │
└─────────────┬───────────────────────┘
              │ 4. Return success
              ▼
┌─────────────────────────────────────┐
│   Client Receives Response          │
└─────────────────────────────────────┘
```

### Notification Display

```
Settings Modal → Notifications Tab
                    ↓
              Load Notifications
                    ↓
        GET /api/notifications
                    ↓
              Display List
                    ↓
    ┌───────────────┴───────────────┐
    │                               │
    ▼                               ▼
Unread (Blue)                   Read (Gray)
With badge                      No badge
```

---

## 🎨 Styling Architecture

### Tailwind CSS Structure

```
/styles/globals.css
│
├── @import JetBrains Mono Font
│
├── CSS Variables (:root)
│   ├── --font-size
│   ├── --background
│   ├── --foreground
│   ├── --primary
│   ├── --secondary
│   └── ... (colors)
│
├── Dark Mode Variants (.dark)
│   ├── --background (dark)
│   ├── --foreground (light)
│   └── ... (inverted colors)
│
├── Base Styles (@layer base)
│   ├── * { border, outline }
│   └── body { bg, text, font-family }
│
└── Typography (@layer base)
    ├── h1, h2, h3, h4
    ├── p, label, button
    └── input
```

### Component Styling Pattern

```jsx
// Example: Ticket Card
<Card className={`
  // Border & Layout
  border-4
  ${priorityBorderColor}
  rounded-xl
  
  // Background
  ${priorityBgColor}
  
  // Dark Mode
  dark:${darkBorderColor}
  dark:${darkBgColor}
  
  // Hover Effects
  hover:shadow-lg
  ${hoverBorderColor}
  
  // Transitions
  transition-all
`}>
```

---

## 📊 State Management

### State Flow

```
┌─────────────────────────────────────┐
│   App.tsx (Root State)              │
│                                     │
│   useState:                         │
│   • currentUser                     │
│   • tickets                         │
│   • currentView                     │
│   • selectedTicket                  │
│   • darkMode                        │
│   • showModals                      │
└─────────────┬───────────────────────┘
              │ Props
              ▼
┌─────────────────────────────────────┐
│   Child Components                  │
│                                     │
│   • Header (view, darkMode)         │
│   • Dashboard (tickets)             │
│   • TicketList (tickets)            │
│   • MessagingSystem (currentUser)   │
└─────────────┬───────────────────────┘
              │ Callbacks
              ▼
┌─────────────────────────────────────┐
│   State Updates                     │
│                                     │
│   • onNavigate(view)                │
│   • onSubmitTicket(ticket)          │
│   • onUpdateTicket(ticket)          │
│   • setDarkMode(boolean)            │
└─────────────────────────────────────┘
```

### LocalStorage Usage

```
Client Side (Browser):
├── helpdesk_current_user    - Current session
├── helpdesk_users           - All user accounts
├── helpdesk_dark_mode       - Dark mode preference
└── deskify_chatgpt_api_key  - OpenAI API key

Server Side (JSON Files):
├── tickets.json             - All tickets
├── messages.json            - All messages
├── groups.json              - All groups
├── users.json               - User sync data
├── notifications.json       - All notifications
├── schoolInfo.json          - School posts
└── assignments.json         - All assignments
```

---

## 🚀 Deployment Architecture

### Production Setup

```
┌─────────────────────────────────────┐
│   CDN / Static Hosting              │
│   (Vercel / Netlify)                │
│                                     │
│   React Build (Static Files)        │
│   • HTML, CSS, JS bundles           │
│   • Optimized assets                │
└─────────────┬───────────────────────┘
              │ API Calls
              ▼
┌─────────────────────────────────────┐
│   Backend Server                    │
│   (Heroku / Railway / DigitalOcean) │
│                                     │
│   Express.js + Node.js              │
│   • API endpoints                   │
│   • Business logic                  │
└─────────────┬───────────────────────┘
              │ Database Calls
              ▼
┌─────────────────────────────────────┐
│   Database                          │
│   (PostgreSQL / MongoDB)            │
│                                     │
│   Replace JSON files with DB        │
│   • Better performance              │
│   • ACID compliance                 │
│   • Concurrent access               │
└─────────────────────────────────────┘
```

---

## 🔒 Security Architecture

### Current Security Layers

```
1. Client-Side Validation
   ├── Form input validation
   ├── Role-based UI hiding
   └── XSS prevention (React escapes)

2. Server-Side Validation (Recommended)
   ├── Input sanitization
   ├── Request validation
   └── Rate limiting

3. Authentication (Current)
   ├── localStorage sessions
   ├── Password comparison
   └── Role-based access

4. Transport Security (Recommended)
   ├── HTTPS in production
   ├── Secure headers
   └── CORS restrictions
```

---

## 📈 Scalability Considerations

### Current Limitations

```
JSON File Storage:
├── ❌ No concurrent writes
├── ❌ File locking issues
├── ❌ Limited to single server
├── ❌ No transactions
└── ✅ Simple & fast for small scale
```

### Migration Path

```
Phase 1: Current (JSON Files)
    ↓
Phase 2: SQLite (Single-file DB)
    ↓
Phase 3: PostgreSQL (Proper DB)
    ↓
Phase 4: Microservices (Scale horizontally)
    ├── Ticket Service
    ├── Message Service
    ├── Notification Service
    └── User Service
```

---

## 🧪 Testing Architecture

### Test Pyramid

```
        ┌─────────────┐
        │   E2E Tests │
        │  (Cypress)  │
        └─────────────┘
       ┌───────────────┐
       │Integration Tests│
       │    (Jest)      │
       └───────────────┘
      ┌─────────────────┐
      │  Unit Tests      │
      │  (Jest + RTL)    │
      └─────────────────┘
```

### Recommended Test Coverage

```
Frontend:
├── Unit Tests
│   ├── Components (React Testing Library)
│   ├── Utils functions
│   └── API service layer
│
└── E2E Tests
    ├── User flows (Cypress)
    ├── Authentication
    ├── Ticket submission
    └── Messaging

Backend:
├── Unit Tests
│   ├── Route handlers
│   ├── Business logic
│   └── Data operations
│
└── Integration Tests
    ├── API endpoints (Supertest)
    ├── Database operations
    └── Error handling
```

---

**Deskify Architecture** - Built for scale, designed for simplicity! 🚀
