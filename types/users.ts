export interface User {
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

export interface CurrentUser {
    email: string;
    name: string;
    role: 'admin' | 'teacher' | 'student';
    class?: string;
    profilePicture?: string;
    status: 'active' | 'idle' | 'unavailable';
    bio?: string;
}

export interface Message {
    id: string;
    senderId: string;
    senderName: string;
    senderAvatar?: string;
    content: string;
    timestamp: Date;
    channelId?: string;
    groupId?: string;
    recipientId?: string;
}

export interface ChatGroup {
    id: string;
    name: string;
    description: string;
    members: string[];
    createdBy: string;
    createdAt: Date;
    avatar?: string;
}

export interface Notification {
    id: string;
    type: 'ticket' | 'assignment' | 'announcement';
    title: string;
    message: string;
    timestamp: Date;
    read: boolean;
    ticketId?: string;
    assignmentId?: string;
}

export interface SchoolInfo {
    id: string;
    title: string;
    content: string;
    category: 'announcement' | 'policy' | 'event' | 'general';
    createdBy: string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Assignment {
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