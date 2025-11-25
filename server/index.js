// Deskify Backend Server
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ extended: true, limit: '50mb' }));

// Data directory setup
const DATA_DIR = path.join(__dirname, 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

// Initialize data files
const initDataFile = (filename, defaultData) => {
  const filepath = path.join(DATA_DIR, filename);
  if (!fs.existsSync(filepath)) {
    fs.writeFileSync(filepath, JSON.stringify(defaultData, null, 2));
  }
};

initDataFile('tickets.json', []);
initDataFile('messages.json', []);
initDataFile('groups.json', []);
initDataFile('users.json', []);
initDataFile('notifications.json', []);
initDataFile('schoolInfo.json', []);
initDataFile('assignments.json', []);

// Helper functions
const readData = (filename) => {
  const filepath = path.join(DATA_DIR, filename);
  const data = fs.readFileSync(filepath, 'utf-8');
  return JSON.parse(data);
};

const writeData = (filename, data) => {
  const filepath = path.join(DATA_DIR, filename);
  fs.writeFileSync(filepath, JSON.stringify(data, null, 2));
};

// ==================== TICKETS API ====================

// Get all tickets
app.get('/api/tickets', (req, res) => {
  try {
    const tickets = readData('tickets.json');
    res.json({ success: true, data: tickets });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get single ticket
app.get('/api/tickets/:id', (req, res) => {
  try {
    const tickets = readData('tickets.json');
    const ticket = tickets.find(t => t.id === req.params.id);
    if (!ticket) {
      return res.status(404).json({ success: false, error: 'Ticket not found' });
    }
    res.json({ success: true, data: ticket });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create new ticket
app.post('/api/tickets', (req, res) => {
  try {
    const tickets = readData('tickets.json');
    const newTicket = {
      ...req.body,
      id: Date.now().toString(),
      status: 'open',
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    tickets.unshift(newTicket);
    writeData('tickets.json', tickets);

    // Create notification
    const notifications = readData('notifications.json');
    const notification = {
      id: Date.now().toString(),
      type: 'ticket',
      title: 'New Ticket Submitted',
      message: `${newTicket.submittedBy} submitted: ${newTicket.title}`,
      timestamp: new Date().toISOString(),
      read: false,
      ticketId: newTicket.id
    };
    notifications.unshift(notification);
    writeData('notifications.json', notifications);

    res.json({ success: true, data: newTicket });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update ticket
app.put('/api/tickets/:id', (req, res) => {
  try {
    const tickets = readData('tickets.json');
    const index = tickets.findIndex(t => t.id === req.params.id);
    if (index === -1) {
      return res.status(404).json({ success: false, error: 'Ticket not found' });
    }
    tickets[index] = {
      ...tickets[index],
      ...req.body,
      updatedAt: new Date().toISOString(),
    };
    writeData('tickets.json', tickets);
    res.json({ success: true, data: tickets[index] });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete ticket
app.delete('/api/tickets/:id', (req, res) => {
  try {
    const tickets = readData('tickets.json');
    const filteredTickets = tickets.filter(t => t.id !== req.params.id);
    writeData('tickets.json', filteredTickets);
    res.json({ success: true, message: 'Ticket deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== MESSAGES API ====================

// Get all messages
app.get('/api/messages', (req, res) => {
  try {
    const messages = readData('messages.json');
    res.json({ success: true, data: messages });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Get messages by channel or group
app.get('/api/messages/filter', (req, res) => {
  try {
    const { channelId, groupId } = req.query;
    const messages = readData('messages.json');
    let filtered = messages;
    
    if (channelId) {
      filtered = messages.filter(m => m.channelId === channelId);
    } else if (groupId) {
      filtered = messages.filter(m => m.groupId === groupId);
    }
    
    res.json({ success: true, data: filtered });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Send new message
app.post('/api/messages', (req, res) => {
  try {
    const messages = readData('messages.json');
    const newMessage = {
      ...req.body,
      id: Date.now().toString(),
      timestamp: new Date().toISOString(),
    };
    messages.push(newMessage);
    writeData('messages.json', messages);
    res.json({ success: true, data: newMessage });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete message
app.delete('/api/messages/:id', (req, res) => {
  try {
    const messages = readData('messages.json');
    const filteredMessages = messages.filter(m => m.id !== req.params.id);
    writeData('messages.json', filteredMessages);
    res.json({ success: true, message: 'Message deleted' });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== GROUPS API ====================

// Get all groups
app.get('/api/groups', (req, res) => {
  try {
    const groups = readData('groups.json');
    res.json({ success: true, data: groups });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create new group
app.post('/api/groups', (req, res) => {
  try {
    const groups = readData('groups.json');
    const newGroup = {
      ...req.body,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    groups.push(newGroup);
    writeData('groups.json', groups);
    res.json({ success: true, data: newGroup });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== USERS API ====================

// Get all users
app.get('/api/users', (req, res) => {
  try {
    const users = readData('users.json');
    res.json({ success: true, data: users });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Update user
app.put('/api/users/:email', (req, res) => {
  try {
    const users = readData('users.json');
    const index = users.findIndex(u => u.email === req.params.email);
    if (index === -1) {
      // Create new user
      users.push(req.body);
    } else {
      // Update existing user
      users[index] = { ...users[index], ...req.body };
    }
    writeData('users.json', users);
    res.json({ success: true, data: users[index] || req.body });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== NOTIFICATIONS API ====================

// Get all notifications
app.get('/api/notifications', (req, res) => {
  try {
    const notifications = readData('notifications.json');
    res.json({ success: true, data: notifications });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Mark notification as read
app.put('/api/notifications/:id/read', (req, res) => {
  try {
    const notifications = readData('notifications.json');
    const index = notifications.findIndex(n => n.id === req.params.id);
    if (index !== -1) {
      notifications[index].read = true;
      writeData('notifications.json', notifications);
    }
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete notification
app.delete('/api/notifications/:id', (req, res) => {
  try {
    const notifications = readData('notifications.json');
    const filtered = notifications.filter(n => n.id !== req.params.id);
    writeData('notifications.json', filtered);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== SCHOOL INFO API ====================

// Get all school info
app.get('/api/school-info', (req, res) => {
  try {
    const schoolInfo = readData('schoolInfo.json');
    res.json({ success: true, data: schoolInfo });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create school info
app.post('/api/school-info', (req, res) => {
  try {
    const schoolInfo = readData('schoolInfo.json');
    const newInfo = {
      ...req.body,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    schoolInfo.unshift(newInfo);
    writeData('schoolInfo.json', schoolInfo);
    res.json({ success: true, data: newInfo });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete school info
app.delete('/api/school-info/:id', (req, res) => {
  try {
    const schoolInfo = readData('schoolInfo.json');
    const filtered = schoolInfo.filter(s => s.id !== req.params.id);
    writeData('schoolInfo.json', filtered);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== ASSIGNMENTS API ====================

// Get all assignments
app.get('/api/assignments', (req, res) => {
  try {
    const assignments = readData('assignments.json');
    res.json({ success: true, data: assignments });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Create assignment
app.post('/api/assignments', (req, res) => {
  try {
    const assignments = readData('assignments.json');
    const newAssignment = {
      ...req.body,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    assignments.unshift(newAssignment);
    writeData('assignments.json', assignments);

    // Create notification
    const notifications = readData('notifications.json');
    const notification = {
      id: Date.now().toString(),
      type: 'assignment',
      title: 'New Assignment Posted',
      message: `${newAssignment.createdByName} posted: ${newAssignment.title}`,
      timestamp: new Date().toISOString(),
      read: false,
      assignmentId: newAssignment.id
    };
    notifications.unshift(notification);
    writeData('notifications.json', notifications);

    res.json({ success: true, data: newAssignment });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Delete assignment
app.delete('/api/assignments/:id', (req, res) => {
  try {
    const assignments = readData('assignments.json');
    const filtered = assignments.filter(a => a.id !== req.params.id);
    writeData('assignments.json', filtered);
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// ==================== HEALTH CHECK ====================

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Deskify Server running on http://localhost:${PORT}`);
  console.log(`📊 Data directory: ${DATA_DIR}`);
});
