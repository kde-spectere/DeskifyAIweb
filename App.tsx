import { useState, useEffect } from 'react';
import { Auth } from './components/Auth';
import { Header } from './components/Header';
import { Dashboard } from './components/Dashboard';
import { TicketForm } from './components/TicketForm';
import { TicketList } from './components/TicketList';
import { TicketDetail } from './components/TicketDetail';
import { DeskifyChatbot } from './components/DeskifyChatbot';
import { DeskifyChatbotPage } from './components/DeskifyChatbotPage';
import { AIKnowledgeBase } from './components/AIKnowledgeBase';
import { ProfileModal } from './components/ProfileModal';
import { EnhancedSettingsModal } from './components/EnhancedSettingsModal';
import { MessagingSystem } from './components/MessagingSystem';
import { ChatGPTWidget } from './components/ChatGPTWidget';
import { ServerStatus } from './components/ServerStatus';
import type { CurrentUser, Notification } from './types/users';
import { ticketsApi } from './services/api';

export interface Ticket {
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

function App() {
    const [currentUser, setCurrentUser] = useState<CurrentUser | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [darkMode, setDarkMode] = useState(false);
    const [currentView, setCurrentView] = useState<'dashboard' | 'submit' | 'tickets' | 'detail' | 'chat' | 'ai-knowledge' | 'messages'>('dashboard');
    const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
    const [showProfileModal, setShowProfileModal] = useState(false);
    const [showSettingsModal, setShowSettingsModal] = useState(false);
    const [tickets, setTickets] = useState<Ticket[]>([
        {
            id: '1',
            title: 'Computer lab printer not working',
            description: 'The printer in Computer Lab B is showing an error message and not printing.',
            category: 'IT Support',
            priority: 'high',
            status: 'in-progress',
            submittedBy: 'Sarah Johnson',
            submittedAt: new Date('2025-11-24T09:30:00'),
            assignedTo: 'IT Department',
            updatedAt: new Date('2025-11-24T10:15:00'),
        },
        {
            id: '2',
            title: 'Classroom AC not cooling',
            description: 'The air conditioning in Room 305 is running but not cooling properly.',
            category: 'Facilities',
            priority: 'medium',
            status: 'open',
            submittedBy: 'Michael Chen',
            submittedAt: new Date('2025-11-24T08:15:00'),
            updatedAt: new Date('2025-11-24T08:15:00'),
        },
        {
            id: '3',
            title: 'Student portal login issues',
            description: 'Multiple students reporting they cannot log into the student portal.',
            category: 'IT Support',
            priority: 'high',
            status: 'resolved',
            submittedBy: 'Admin Office',
            submittedAt: new Date('2025-11-23T14:20:00'),
            assignedTo: 'IT Department',
            updatedAt: new Date('2025-11-24T07:45:00'),
        },
        {
            id: '4',
            title: 'Request new textbooks for library',
            description: 'Need to order 25 copies of "Advanced Mathematics" for the new semester.',
            category: 'Library',
            priority: 'low',
            status: 'open',
            submittedBy: 'Library Staff',
            submittedAt: new Date('2025-11-23T11:00:00'),
            updatedAt: new Date('2025-11-23T11:00:00'),
        },
        {
            id: '5',
            title: 'Projector bulb replacement needed',
            description: 'The projector in Lecture Hall A has a dim display and needs bulb replacement.',
            category: 'Facilities',
            priority: 'medium',
            status: 'in-progress',
            submittedBy: 'David Martinez',
            submittedAt: new Date('2025-11-22T16:30:00'),
            assignedTo: 'Maintenance Team',
            updatedAt: new Date('2025-11-23T09:00:00'),
        },
    ]);

    // Check for existing session on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('helpdesk_current_user');
        const storedDarkMode = localStorage.getItem('helpdesk_dark_mode');

        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
        }

        if (storedDarkMode === 'true') {
            setDarkMode(true);
            document.documentElement.classList.add('dark');
        }

        setIsLoading(false);
    }, []);

    // Update dark mode
    useEffect(() => {
        if (darkMode) {
            document.documentElement.classList.add('dark');
            localStorage.setItem('helpdesk_dark_mode', 'true');
        } else {
            document.documentElement.classList.remove('dark');
            localStorage.setItem('helpdesk_dark_mode', 'false');
        }
    }, [darkMode]);

    // Load tickets from backend when app mounts (fallback to seed data on failure)
    useEffect(() => {
        let isMounted = true;

        const loadTickets = async () => {
            try {
                const apiTickets = await ticketsApi.getAll();
                if (!isMounted) return;

                const mappedTickets: Ticket[] = apiTickets.map((t: any) => ({
                    id: String(t.id),
                    title: t.title,
                    description: t.description,
                    category: t.category,
                    priority: t.priority,
                    status: t.status,
                    submittedBy: t.submittedBy,
                    submittedAt: new Date(t.submittedAt),
                    assignedTo: t.assignedTo,
                    updatedAt: new Date(t.updatedAt),
                }));

                setTickets(mappedTickets);
            } catch (error) {
                console.error('Failed to load tickets from server, using seed data instead:', error);
            }
        };

        loadTickets();

        return () => {
            isMounted = false;
        };
    }, []);

    const handleLogin = (user: CurrentUser) => {
        setCurrentUser(user);
    };

    const handleLogout = () => {
        localStorage.removeItem('helpdesk_current_user');
        setCurrentUser(null);
        setCurrentView('dashboard');
    };

    const handleUpdateUser = (updatedUser: CurrentUser) => {
        setCurrentUser(updatedUser);
    };

    const handleSubmitTicket = (ticket: Omit<Ticket, 'id' | 'status' | 'submittedAt' | 'updatedAt'>) => {
        const newTicket: Ticket = {
            ...ticket,
            id: Date.now().toString(),
            status: 'open',
            submittedAt: new Date(),
            updatedAt: new Date(),
        };
        // Use functional update to avoid capturing stale tickets state
        setTickets(prev => [newTicket, ...prev]);

        // Create notification for new ticket
        const notification: Notification = {
            id: Date.now().toString(),
            type: 'ticket',
            title: 'New Ticket Submitted',
            message: `${ticket.submittedBy} submitted: ${ticket.title}`,
            timestamp: new Date(),
            read: false,
            ticketId: newTicket.id
        };

        const existingNotifs = JSON.parse(localStorage.getItem('deskify_notifications') || '[]');
        localStorage.setItem('deskify_notifications', JSON.stringify([notification, ...existingNotifs]));

        setCurrentView('tickets');
    };

    const handleViewTicket = (ticket: Ticket) => {
        setSelectedTicket(ticket);
        setCurrentView('detail');
    };

    const handleUpdateTicket = (updatedTicket: Ticket) => {
        setTickets(tickets.map(t => t.id === updatedTicket.id ? updatedTicket : t));
        setSelectedTicket(updatedTicket);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 dark:from-gray-900 dark:via-purple-900 dark:to-blue-900 flex items-center justify-center">
                <div className="text-gray-600 dark:text-gray-300">Loading...</div>
            </div>
        );
    }

    if (!currentUser) {
        return <Auth onLogin={handleLogin} />;
    }

    // Slack/Discord-style layout: left app rail, middle navigation sidebar, right main content
    return (
        <div className="flex min-h-screen bg-slate-900 text-slate-100">
            {/* Left app rail (like Discord server icons) */}
            <aside className="flex w-16 flex-col items-center gap-4 border-r border-slate-800 bg-slate-950/90 py-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-500 text-xs font-bold shadow-lg">
                    DK
                </div>
                <div className="h-px w-8 bg-slate-700" />
                <button
                    type="button"
                    className="flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-800 text-[11px] hover:rounded-xl hover:bg-emerald-500"
                    onClick={() => setCurrentView('dashboard')}
                >
                    D
                </button>
                <button
                    type="button"
                    className="flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-800 text-[11px] hover:rounded-xl hover:bg-emerald-500"
                    onClick={() => setCurrentView('tickets')}
                >
                    T
                </button>
                <button
                    type="button"
                    className="flex h-9 w-9 items-center justify-center rounded-2xl bg-slate-800 text-[11px] hover:rounded-xl hover:bg-emerald-500"
                    onClick={() => setCurrentView('messages')}
                >
                    M
                </button>
                <button
                    type="button"
                    className="mt-auto flex h-8 w-8 items-center justify-center rounded-full bg-slate-800 text-[11px] hover:bg-rose-500"
                    onClick={handleLogout}
                >
                    ⏻
                </button>
            </aside>

            {/* Channel/sidebar column */}
            <aside className="hidden w-64 flex-col border-r border-slate-800 bg-slate-900/95 px-3 py-4 md:flex">
                <div className="mb-4 text-xs font-semibold text-slate-300">Deskify Workspace</div>
                <nav className="space-y-1 text-xs font-medium">
                    <button
                        type="button"
                        className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left hover:bg-slate-800 ${
                            currentView === 'dashboard' ? 'bg-slate-800 text-emerald-300' : 'text-slate-300'
                        }`}
                        onClick={() => setCurrentView('dashboard')}
                    >
                        <span>🏠 Dashboard</span>
                    </button>
                    <button
                        type="button"
                        className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left hover:bg-slate-800 ${
                            currentView === 'tickets' || currentView === 'detail' || currentView === 'submit'
                                ? 'bg-slate-800 text-emerald-300'
                                : 'text-slate-300'
                        }`}
                        onClick={() => setCurrentView('tickets')}
                    >
                        <span>🎫 Tickets</span>
                        <span className="text-[11px] text-slate-400">{tickets.length}</span>
                    </button>
                    <button
                        type="button"
                        className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left hover:bg-slate-800 ${
                            currentView === 'messages' ? 'bg-slate-800 text-emerald-300' : 'text-slate-300'
                        }`}
                        onClick={() => setCurrentView('messages')}
                    >
                        <span>💬 Messages</span>
                    </button>
                    <button
                        type="button"
                        className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left hover:bg-slate-800 ${
                            currentView === 'ai-knowledge' ? 'bg-slate-800 text-emerald-300' : 'text-slate-300'
                        }`}
                        onClick={() => setCurrentView('ai-knowledge')}
                    >
                        <span>📚 AI Knowledge</span>
                    </button>
                    <button
                        type="button"
                        className={`flex w-full items-center justify-between rounded-md px-2 py-1.5 text-left hover:bg-slate-800 ${
                            currentView === 'chat' ? 'bg-slate-800 text-emerald-300' : 'text-slate-300'
                        }`}
                        onClick={() => setCurrentView('chat')}
                    >
                        <span>🤖 Chatbot</span>
                    </button>
                </nav>
            </aside>

            {/* Main content column */}
            <div className="flex min-h-screen flex-1 flex-col">
                {/* Server banner + top bar */}
                <ServerStatus />

                <Header
                    currentView={currentView}
                    onNavigate={setCurrentView}
                    darkMode={darkMode}
                    setDarkMode={setDarkMode}
                    currentUser={currentUser}
                    onLogout={handleLogout}
                    onOpenProfile={() => setShowProfileModal(true)}
                    onOpenSettings={() => setShowSettingsModal(true)}
                />

                <main className="flex-1 overflow-y-auto bg-slate-900 px-4 py-4">
                    {currentView === 'dashboard' && (
                        <Dashboard tickets={tickets} onNavigate={setCurrentView} onViewTicket={handleViewTicket} />
                    )}

                    {currentView === 'submit' && (
                        <TicketForm onSubmit={handleSubmitTicket} onCancel={() => setCurrentView('dashboard')} />
                    )}

                    {currentView === 'tickets' && (
                        <TicketList tickets={tickets} onViewTicket={handleViewTicket} />
                    )}

                    {currentView === 'detail' && selectedTicket && (
                        <TicketDetail
                            ticket={selectedTicket}
                            currentUser={currentUser}
                            onBack={() => setCurrentView('tickets')}
                            onUpdate={handleUpdateTicket}
                        />
                    )}

                    {currentView === 'chat' && <DeskifyChatbotPage />}

                    {currentView === 'ai-knowledge' && <AIKnowledgeBase />}

                    {currentView === 'messages' && <MessagingSystem currentUser={currentUser} />}
                </main>

                {/* Ollama Assistant Widget - Floating (hidden on chat and messages pages) */}
                {currentView !== 'chat' && currentView !== 'messages' && <ChatGPTWidget />}

                {/* Profile Modal */}
                {showProfileModal && (
                    <ProfileModal
                        isOpen={showProfileModal}
                        currentUser={currentUser}
                        onClose={() => setShowProfileModal(false)}
                        onUpdateUser={handleUpdateUser}
                    />
                )}

                {/* Settings Modal */}
                {showSettingsModal && (
                    <EnhancedSettingsModal
                        isOpen={showSettingsModal}
                        currentUser={currentUser}
                        onClose={() => setShowSettingsModal(false)}
                        onLogout={handleLogout}
                        onOpenProfile={() => {
                            setShowSettingsModal(false);
                            setShowProfileModal(true);
                        }}
                    />
                )}
            </div>
        </div>
    );
}

export default App;