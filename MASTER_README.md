# 🎓 Deskify - Complete School Helpdesk System

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![React](https://img.shields.io/badge/React-18-blue)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue)
![Node.js](https://img.shields.io/badge/Node.js-14+-green)
![Express](https://img.shields.io/badge/Express-4-lightgrey)

> **A modern, full-stack school helpdesk application with real-time messaging, ticket management, and educational features**

---

## ⚡ Quick Start (30 Seconds)

### Windows
```cmd
start.bat
```

### Mac/Linux
```bash
chmod +x start.sh
./start.sh
```

**That's it!** Browser opens automatically to `http://localhost:3000`

---

## 📥 Download or Clone

### Clone from GitHub
```bash
git clone https://github.com/YOUR_USERNAME/deskify.git
cd deskify
./start.sh  # or start.bat on Windows
```

### Download ZIP
1. Click "Code" → "Download ZIP"
2. Extract to your computer
3. Run `start.bat` (Windows) or `./start.sh` (Mac/Linux)

**Full instructions:** [DOWNLOAD_INSTRUCTIONS.md](DOWNLOAD_INSTRUCTIONS.md)

---

## ✨ Features

### 🎫 Ticket Management
- **Tabbed interface** - Active and Resolved tickets separated
- **Priority levels** - High, Medium, Low with color coding
- **Status tracking** - Open → In Progress → Resolved → Closed
- **Real-time sync** - Server-backed persistence

### 💬 Messaging System
- **General chat** - School-wide communication
- **Private groups** - Create custom chat rooms
- **Real-time updates** - 3-second polling for new messages
- **User avatars** - Colorful user identification

### 🔔 Smart Notifications
- **Auto-generated** - Ticket submissions trigger notifications
- **Assignment alerts** - Teachers post, students notified
- **School announcements** - Admin broadcasts
- **Read tracking** - Mark as read/unread

### 🎓 Educational Features
- **Assignments** - Teacher posting with file uploads
- **Due dates** - Track assignment deadlines
- **Class filtering** - Students see only their class assignments
- **School info board** - Admin-managed announcements

### 🤖 AI Integration
- **ChatGPT assistant** - Built-in AI help
- **Configurable** - Add your own API key
- **Context-aware** - Remembers conversation history
- **Knowledge base** - School-specific information

### 🎨 Beautiful Design
- **JetBrains Mono font** - Professional monospace typography
- **Colorful borders** - 4px sections, 3px items
- **Pastel palette** - Easy on the eyes
- **Dark mode** - Full theme support
- **Desktop-style** - Taskbar and window management

---

## 👥 User Roles

| Role | Access Code | Permissions |
|------|-------------|-------------|
| **👨‍💼 Admin** | 5000 | All features + manage users + post school info |
| **👨‍🏫 Teacher** | 2000 or 6000 | Submit tickets + post assignments + create groups |
| **👨‍🎓 Student** | (none) | Submit tickets + view assignments + chat |

### Test Accounts

| Email | Password | Role |
|-------|----------|------|
| admin@school.edu | admin123 | Admin |
| teacher@school.edu | teacher123 | Teacher |
| student@school.edu | student123 | Student |

---

## 🏗️ Architecture

```
Frontend (React + TypeScript)     Backend (Express.js)
         ↓                                ↓
   localhost:3000         ←→        localhost:3001
         ↓                                ↓
  Modern UI/UX                     REST API Server
  State Management                  JSON File Storage
  API Client                        Data Persistence
```

**Tech Stack:**
- ⚛️ React 18 with TypeScript
- 🎨 Tailwind CSS v4
- 🚀 Express.js backend
- 💾 JSON file-based storage
- 🔄 Real-time polling
- 🤖 OpenAI ChatGPT integration

---

## 📁 Project Structure

```
deskify/
├── 🚀 Start Scripts
│   ├── start.bat              ← Windows launcher
│   └── start.sh               ← Mac/Linux launcher
│
├── 📱 Frontend
│   ├── App.tsx                ← Main React app
│   ├── config.ts              ← Configuration
│   ├── components/            ← 60+ React components
│   ├── services/api.ts        ← API client
│   └── styles/globals.css     ← Global styles
│
├── 🔧 Backend
│   └── server/
│       ├── index.js           ← Express server (30+ endpoints)
│       ├── package.json       ← Server dependencies
│       └── data/              ← JSON storage (auto-created)
│
└── 📚 Documentation (12 files)
    ├── HOW_TO_START.md        ← Quick start guide
    ├── QUICK_FIX.md           ← Error solutions
    ├── README.md              ← Full documentation
    └── ... (more guides)
```

---

## 🎯 Getting Started

### Prerequisites

- **Node.js** 14+ ([Download](https://nodejs.org))
- **npm** (comes with Node.js)
- **Modern browser** (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# 1. Clone or download
git clone https://github.com/YOUR_USERNAME/deskify.git
cd deskify

# 2. Install dependencies (automated by start script)
# Or manually:
npm install
cd server && npm install && cd ..

# 3. Start the application
./start.sh  # Mac/Linux
start.bat   # Windows
```

**Browser opens automatically to:** `http://localhost:3000`

**Detailed guides:**
- 🪟 Windows: [WINDOWS_START.md](WINDOWS_START.md)
- 🍎 Mac/Linux: [START_HERE.md](START_HERE.md)
- 📚 All docs: [INDEX.md](INDEX.md)

---

## 🆘 Troubleshooting

### ❌ "NetworkError when attempting to fetch"

**Problem:** Server not running

**Quick Fix:**
```bash
# Terminal 1 - Start server
cd server
npm start

# Terminal 2 - Start client
npm start
```

**Keep both terminals open!**

**Full solutions:** [QUICK_FIX.md](QUICK_FIX.md)

### ❌ "Port already in use"

```bash
# Mac/Linux
lsof -i :3001
kill -9 <PID>

# Windows
netstat -ano | findstr :3001
taskkill /PID <PID> /F
```

### ❌ "Node.js not found"

Install Node.js from [nodejs.org](https://nodejs.org)

**More help:** [TROUBLESHOOTING.md](TROUBLESHOOTING.md)

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **[HOW_TO_START.md](HOW_TO_START.md)** | Quick start guide |
| **[QUICK_FIX.md](QUICK_FIX.md)** | Fix common errors |
| [WINDOWS_START.md](WINDOWS_START.md) | Windows-specific guide |
| [START_HERE.md](START_HERE.md) | Mac/Linux guide |
| [FILE_LOCATIONS.md](FILE_LOCATIONS.md) | Where everything is |
| [QUICK_REFERENCE.md](QUICK_REFERENCE.md) | One-page reference |
| [DOWNLOAD_INSTRUCTIONS.md](DOWNLOAD_INSTRUCTIONS.md) | Download guide |
| [GITHUB_SETUP.md](GITHUB_SETUP.md) | Upload to GitHub |
| [README.md](README.md) | Complete documentation |
| [TROUBLESHOOTING.md](TROUBLESHOOTING.md) | Detailed troubleshooting |
| [INDEX.md](INDEX.md) | Documentation index |

---

## 🎨 Screenshots

### Dashboard
![Dashboard](https://via.placeholder.com/800x500/4f46e5/ffffff?text=Deskify+Dashboard)

### Ticket Management
![Tickets](https://via.placeholder.com/800x500/10b981/ffffff?text=Ticket+Management)

### Messaging System
![Messaging](https://via.placeholder.com/800x500/3b82f6/ffffff?text=Real-Time+Messaging)

_Replace with actual screenshots_

---

## 🔌 API Reference

**Server runs on:** `http://localhost:3001`

**Key endpoints:**

| Endpoint | Method | Purpose |
|----------|--------|---------|
| `/api/health` | GET | Check server status |
| `/api/tickets` | GET/POST/PATCH | Manage tickets |
| `/api/messages` | GET/POST | Handle messaging |
| `/api/notifications` | GET/POST | Notifications |
| `/api/school-info` | GET/POST | School announcements |
| `/api/assignments` | GET/POST | Assignments |

**Full API docs:** [server/README.md](server/README.md)

---

## 🎯 Usage Examples

### Submit a Ticket

1. Log in as any user
2. Click "Submit Ticket" button
3. Fill in:
   - Title
   - Description
   - Category (Technical, Academic, Administrative)
   - Priority (High, Medium, Low)
4. Click "Submit"
5. Notification sent to admins automatically

### Post an Assignment (Teacher)

1. Log in as teacher
2. Open Settings (gear icon)
3. Go to "Assignments" tab
4. Click "Post Assignment"
5. Fill in details + upload file (optional)
6. Students in selected class receive notification

### Use ChatGPT Assistant

1. Click ChatGPT widget (bottom right)
2. Enter your OpenAI API key (one time)
3. Ask questions
4. Get AI-powered assistance

---

## 🚀 Deployment

### Frontend (Vercel)

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel

# Production
vercel --prod
```

**Environment variable:**
- `REACT_APP_API_URL` → Your backend URL

### Backend (Railway)

1. Go to [railway.app](https://railway.app)
2. New Project → Deploy from GitHub
3. Select `server` directory
4. Deploy automatically

**Alternative platforms:**
- Heroku
- Render
- DigitalOcean App Platform

**Full deployment guide:** [README.md](README.md#deployment)

---

## 🛠️ Development

### Run in Development Mode

```bash
# Start server with nodemon (auto-reload)
cd server
npm run dev

# Start client with hot reload
npm start
```

### Build for Production

```bash
# Build client
npm run build

# Server needs no build (Node.js)
cd server
npm start
```

### Code Structure

```typescript
// Frontend component example
import { useState, useEffect } from 'react';
import { api } from './services/api';

export function TicketList() {
  const [tickets, setTickets] = useState([]);
  
  useEffect(() => {
    api.getTickets().then(setTickets);
  }, []);
  
  return (
    <div>
      {tickets.map(ticket => (
        <TicketCard key={ticket.id} ticket={ticket} />
      ))}
    </div>
  );
}
```

---

## 🎨 Customization

### Change Colors

Edit `/styles/globals.css`:

```css
/* Change primary color */
--primary: 220 80% 60%;

/* Change accent colors */
--accent-red: 0 70% 65%;
--accent-blue: 210 80% 60%;
```

### Change API URL

Edit `/config.ts`:

```typescript
export const API_URL = 'http://your-server.com/api';
```

### Add Features

1. Create component in `/components/`
2. Add API endpoint in `/server/index.js`
3. Update API client in `/services/api.ts`
4. Import and use in `App.tsx`

---

## 📊 Statistics

```
📝 Lines of Code:      10,000+
📁 Total Files:        200+
🎨 Components:         60+
🔌 API Endpoints:      30+
👥 User Roles:         3
✨ Features:           10+
📚 Documentation:      12 files
```

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m "Add feature"`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

**Guidelines:**
- Follow existing code style
- Add tests for new features
- Update documentation
- Keep commits atomic

---

## 📝 License

This project is licensed under the **MIT License**.

```
MIT License

Copyright (c) 2025 Deskify

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 🌟 Acknowledgments

**Built with:**
- ⚛️ [React](https://reactjs.org/)
- 📘 [TypeScript](https://www.typescriptlang.org/)
- 🎨 [Tailwind CSS](https://tailwindcss.com/)
- 🚀 [Express.js](https://expressjs.com/)
- 🤖 [OpenAI API](https://openai.com/)
- 🎭 [Lucide Icons](https://lucide.dev/)

**Special thanks to:**
- Figma Make for the development environment
- The open-source community

---

## 📞 Support

### Getting Help

1. **Check documentation**: [INDEX.md](INDEX.md)
2. **Common errors**: [QUICK_FIX.md](QUICK_FIX.md)
3. **Troubleshooting**: [TROUBLESHOOTING.md](TROUBLESHOOTING.md)
4. **GitHub Issues**: Report bugs or request features

### Contact

- **GitHub Issues**: [github.com/YOUR_USERNAME/deskify/issues](https://github.com/YOUR_USERNAME/deskify/issues)
- **Discussions**: [github.com/YOUR_USERNAME/deskify/discussions](https://github.com/YOUR_USERNAME/deskify/discussions)

---

## 🗺️ Roadmap

### Current Version (v1.0)
- ✅ Complete ticket management system
- ✅ Real-time messaging
- ✅ User authentication
- ✅ Notification system
- ✅ Assignment management
- ✅ ChatGPT integration
- ✅ Dark mode support

### Future Enhancements (v2.0)
- [ ] WebSocket for true real-time updates
- [ ] PostgreSQL/MongoDB database
- [ ] Email notifications
- [ ] File upload to cloud storage (AWS S3, Cloudinary)
- [ ] Advanced analytics dashboard
- [ ] Calendar integration
- [ ] Mobile app (React Native)
- [ ] Multi-language support
- [ ] SSO authentication
- [ ] Video chat integration

---

## ⭐ Star This Repository

If you find Deskify useful, please give it a star! ⭐

It helps others discover the project and motivates continued development.

---

## 🎉 Ready to Start?

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/deskify.git

# Navigate to directory
cd deskify

# Start the application
./start.sh  # Mac/Linux
start.bat   # Windows
```

**Your browser opens automatically to `http://localhost:3000`**

**Log in with:**
- Email: `student@school.edu`
- Password: `student123`

---

## 💡 Pro Tips

1. **Keep terminals open** - Both server and client must run
2. **Check health endpoint** - `http://localhost:3001/api/health`
3. **Use start scripts** - Easier than manual start
4. **Read error messages** - They usually tell you the fix
5. **Check documentation** - Answer is probably there

---

## 📣 Spread the Word

Share Deskify with your network:

- **Twitter**: Share your experience
- **LinkedIn**: Showcase your project
- **Reddit**: Post in relevant communities
- **Dev.to**: Write about your customizations

---

<div align="center">

**Made with ❤️ for education**

**[Documentation](INDEX.md)** • **[Quick Start](HOW_TO_START.md)** • **[Issues](https://github.com/YOUR_USERNAME/deskify/issues)** • **[Discussions](https://github.com/YOUR_USERNAME/deskify/discussions)**

**⭐ Star this repository to show your support!**

</div>

---

_Deskify - Empowering schools with modern technology_ 🎓✨
