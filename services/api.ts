// API Service for Deskify Client-Server Communication

import { config } from '../config';

const API_BASE_URL = config.api.getBaseUrl();

// Track whether the server appears reachable to avoid spamming the console
let serverAvailable = true;

// Generic API call handler with better error handling
async function apiCall<T>(endpoint: string, options?: RequestInit): Promise<T> {
    try {
        // Avoid noisy logs in production-like environments
        if (process.env.NODE_ENV !== 'production') {
            // eslint-disable-next-line no-console
            console.log(`API call to: ${API_BASE_URL}${endpoint}`);
        }

        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                ...options?.headers,
            },
        });

        if (!response.ok) {
            const data: { error?: string } = await response
                .json()
                .catch(() => ({ error: 'Unknown error' }));
            throw new Error(data.error || `HTTP ${response.status}: ${response.statusText}`);
        }

        const data = (await response.json()) as { data: T };

        // Mark server as available on successful response
        if (!serverAvailable) {
            console.log('✅ Server connection restored!');
            serverAvailable = true;
        }

        return data.data;
    } catch (error: unknown) {
        const message =
            error instanceof Error ? error.message : 'Unknown error during API call';

        // Check if it's a network error
        if (
            error instanceof TypeError ||
            message.includes('NetworkError') ||
            message.includes('Failed to fetch')
        ) {
            if (serverAvailable) {
                // eslint-disable-next-line no-console
                console.error('❌ Cannot connect to server. Please make sure the server is running!');
                // eslint-disable-next-line no-console
                console.error('💡 Run "cd server && npm start" in a separate terminal');
                serverAvailable = false;
            }

            // Throw a more helpful error
            throw new Error(
                'Server is not running. Please start the server with: cd server && npm start',
            );
        }

        // eslint-disable-next-line no-console
        console.error('API Error:', error);
        throw error;
    }
}

// ==================== TICKETS API ====================

export const ticketsApi = {
    getAll: () => apiCall<any[]>('/tickets'),

    getById: (id: string) => apiCall<any>(`/tickets/${id}`),

    create: (ticket: any) => apiCall<any>('/tickets', {
        method: 'POST',
        body: JSON.stringify(ticket),
    }),

    update: (id: string, ticket: any) => apiCall<any>(`/tickets/${id}`, {
        method: 'PUT',
        body: JSON.stringify(ticket),
    }),

    delete: (id: string) => apiCall<void>(`/tickets/${id}`, {
        method: 'DELETE',
    }),
};

// ==================== MESSAGES API ====================

export const messagesApi = {
    getAll: () => apiCall<any[]>('/messages'),

    getByChannel: (channelId: string) =>
        apiCall<any[]>(`/messages/filter?channelId=${channelId}`),

    getByGroup: (groupId: string) =>
        apiCall<any[]>(`/messages/filter?groupId=${groupId}`),

    send: (message: any) => apiCall<any>('/messages', {
        method: 'POST',
        body: JSON.stringify(message),
    }),

    delete: (id: string) => apiCall<void>(`/messages/${id}`, {
        method: 'DELETE',
    }),
};

// ==================== GROUPS API ====================

export const groupsApi = {
    getAll: () => apiCall<any[]>('/groups'),

    create: (group: any) => apiCall<any>('/groups', {
        method: 'POST',
        body: JSON.stringify(group),
    }),
};

// ==================== USERS API ====================

export const usersApi = {
    getAll: () => apiCall<any[]>('/users'),

    update: (email: string, user: any) => apiCall<any>(`/users/${email}`, {
        method: 'PUT',
        body: JSON.stringify(user),
    }),
};

// ==================== NOTIFICATIONS API ====================

export const notificationsApi = {
    getAll: () => apiCall<any[]>('/notifications'),

    markAsRead: (id: string) => apiCall<void>(`/notifications/${id}/read`, {
        method: 'PUT',
    }),

    delete: (id: string) => apiCall<void>(`/notifications/${id}`, {
        method: 'DELETE',
    }),
};

// ==================== SCHOOL INFO API ====================

export const schoolInfoApi = {
    getAll: () => apiCall<any[]>('/school-info'),

    create: (info: any) => apiCall<any>('/school-info', {
        method: 'POST',
        body: JSON.stringify(info),
    }),

    delete: (id: string) => apiCall<void>(`/school-info/${id}`, {
        method: 'DELETE',
    }),
};

// ==================== ASSIGNMENTS API ====================

export const assignmentsApi = {
    getAll: () => apiCall<any[]>('/assignments'),

    create: (assignment: any) => apiCall<any>('/assignments', {
        method: 'POST',
        body: JSON.stringify(assignment),
    }),

    delete: (id: string) => apiCall<void>(`/assignments/${id}`, {
        method: 'DELETE',
    }),
};

// ==================== HEALTH CHECK ====================

export const healthCheck = () => apiCall<{ status: string; timestamp: string }>('/health');

// Export a unified API object
export const api = {
    tickets: ticketsApi,
    messages: messagesApi,
    groups: groupsApi,
    users: usersApi,
    notifications: notificationsApi,
    schoolInfo: schoolInfoApi,
    assignments: assignmentsApi,
    health: healthCheck,
};

export default api;