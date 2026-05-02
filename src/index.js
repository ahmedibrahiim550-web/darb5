import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ClerkProvider } from '@clerk/clerk-react';
import './index.css';
import App from './App';
import { initAnalytics } from './services/analytics';

// ── Clerk Publishable Key ──────────────────────────────────────
const PUBLISHABLE_KEY = process.env.REACT_APP_CLERK_PUBLISHABLE_KEY;

if (!PUBLISHABLE_KEY) {
  console.error(
    '❌ [Clerk] مفتاح REACT_APP_CLERK_PUBLISHABLE_KEY غير موجود!\n' +
    'أنشئ ملف .env في root المشروع وأضف:\n' +
    'REACT_APP_CLERK_PUBLISHABLE_KEY=pk_test_xxxxxxx\n' +
    'احصل على المفتاح من: https://dashboard.clerk.com'
  );
}

initAnalytics();

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    {/*
      ترتيب الـ Providers مهم جداً:
      BrowserRouter → ClerkProvider → App
      علشان Clerk يقدر يستخدم useNavigate بعد OAuth redirect
    */}
    <BrowserRouter>
      {PUBLISHABLE_KEY ? (
        <ClerkProvider
          publishableKey={PUBLISHABLE_KEY}
          afterSignInUrl="/"
          afterSignUpUrl="/"
          afterSignOutUrl="/"
          appearance={{
            variables: {
              colorPrimary: '#2d5a3d',
              colorBackground: '#0f1a10',
              colorText: '#e8f5e9',
              borderRadius: '10px',
            },
          }}
        >
          <App />
        </ClerkProvider>
      ) : (
        <App />
      )}
    </BrowserRouter>
  </React.StrictMode>
);
