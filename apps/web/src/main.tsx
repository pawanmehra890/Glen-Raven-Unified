import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { RouterProvider } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { router } from './router';
import './index.css';
import './theme.css';

import { fetchEnvironmentToken, Logger } from '@glen-raven/shared';

// Configure Shared Logger
Logger.setRouteGetter(() => window.location.pathname);

// Create a query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000, // 5 minutes
    },
    mutations: {
      retry: 0,
    },
  },
});

// Initialize app with environment token
async function initializeApp() {
  // Fetch environment token (non-blocking)
  fetchEnvironmentToken()
    .then(() => Logger.info('App', 'Environment token fetched successfully'))
    .catch(error =>
      Logger.error('App', 'Failed to fetch environment token', error)
    );

  // Render app immediately
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <QueryClientProvider client={queryClient}>
        <RouterProvider router={router} />
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10b981',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </QueryClientProvider>
    </StrictMode>
  );
}

// Start initialization
initializeApp();
