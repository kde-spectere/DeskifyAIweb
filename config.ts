// Configuration file for Deskify
// Note: keep this file free of DOM access except inside guards so it can be
// imported safely in Node/server-side code.

export const config = {
    // API Configuration
    api: {
        // Automatically detect the API URL based on environment
        getBaseUrl: () => {
            // Guard against SSR/Node usage where `window` is not defined
            if (typeof window !== 'undefined') {
                const hostname = window.location.hostname;

                // Development environments
                if (hostname === 'localhost' || hostname === '127.0.0.1') {
                    return 'http://localhost:3001/api';
                }

                // Production - update this when deploying
                // return 'https://api.deskify.com/api';
                return 'http://localhost:3001/api';
            }

            return 'http://localhost:3001/api';
        }
    },

    // App Configuration
    app: {
        name: 'Deskify',
        version: '2.0.0',

        // Feature flags
        features: {
            chatGPT: true,
            messaging: true,
            notifications: true,
            schoolInfo: true,
            assignments: true,
        },

        // Polling intervals (in milliseconds)
        polling: {
            messages: 3000, // 3 seconds
            notifications: 5000, // 5 seconds
        },
    },

    // Access codes for signup
    accessCodes: {
        teacher: ['2000', '6000'],
        admin: ['5000'],
    },

    // localStorage keys
    storage: {
        currentUser: 'helpdesk_current_user',
        users: 'helpdesk_users',
        darkMode: 'helpdesk_dark_mode',
        chatGPTKey: 'deskify_chatgpt_api_key',
        chatGPTHistory: 'deskify_chatgpt_history',
    },
};

export default config;
