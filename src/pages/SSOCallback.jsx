import React from 'react';
import { AuthenticateWithRedirectCallback } from '@clerk/clerk-react';

/**
 * SSOCallback — يُعالج redirect من Google OAuth عبر Clerk
 * الـ URL: /sso-callback
 *
 * Clerk بيعمل redirect لهاد الصفحة بعد تسجيل الدخول بـ Google،
 * و AuthenticateWithRedirectCallback بتكمّل العملية تلقائياً
 * وتوجّه المستخدم لـ redirectUrlComplete = "/"
 */
export default function SSOCallback() {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        minHeight: '100vh',
        background: '#0f1a10',
        color: '#e8f5e9',
        fontFamily: 'sans-serif',
        gap: '16px',
      }}
    >
      {/* دوّار التحميل */}
      <div
        style={{
          width: 48,
          height: 48,
          border: '4px solid #2d5a3d',
          borderTop: '4px solid #4caf50',
          borderRadius: '50%',
          animation: 'spin 0.8s linear infinite',
        }}
      />
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
      <p style={{ margin: 0, fontSize: 16 }}>جارٍ تسجيل الدخول...</p>

      {/*
        هذا المكوّن هو اللي بيكمل عملية OAuth:
        - بيقرأ الـ code من URL params
        - بيتواصل مع Clerk
        - بيوجّه لـ "/" بعد النجاح
      */}
      <AuthenticateWithRedirectCallback />
    </div>
  );
}
