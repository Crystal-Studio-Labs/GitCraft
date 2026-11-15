'use client';

import React, { useState } from 'react';
import { useSession, signIn } from 'next-auth/react';
import { Lock, Github, ArrowRight, X } from 'lucide-react';

interface AuthGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
  action?: string;
}

/**
 * Wraps a click handler — if user is not logged in, shows a sign-in modal.
 * If logged in, executes the original action.
 */
export function useAuthAction() {
  const { data: session } = useSession();
  const isLoggedIn = !!session?.user;

  const requireAuth = (action: () => void) => {
    return () => {
      if (isLoggedIn) {
        action();
      }
      // Return false to indicate auth needed (caller handles modal)
      return isLoggedIn;
    };
  };

  return { isLoggedIn, requireAuth };
}

/**
 * Overlay modal that prompts sign-in when a protected action is triggered
 */
export function AuthModal({ isOpen, onClose, action }: { isOpen: boolean; onClose: () => void; action: string }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.7)' }}>
      <div
        className="w-full max-w-sm relative"
        style={{
          border: 'var(--border-brutal)',
          boxShadow: 'var(--shadow-lg)',
          backgroundColor: 'var(--bg-card)',
        }}
      >
        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1 transition-all"
          style={{ color: 'var(--text-muted)' }}
        >
          <X size={16} />
        </button>

        <div className="p-6 text-center">
          <div
            className="w-12 h-12 flex items-center justify-center mx-auto mb-4"
            style={{ backgroundColor: 'var(--accent)', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-sm)' }}
          >
            <Lock size={20} style={{ color: 'var(--text-inverse)' }} />
          </div>

          <h3 className="text-lg font-black font-archivo uppercase tracking-wider mb-2" style={{ color: 'var(--text-primary)' }}>
            Sign In Required
          </h3>
          <p className="text-sm font-mono mb-6" style={{ color: 'var(--text-muted)' }}>
            {action} requires a GitHub account. Sign in to save your work and export files.
          </p>

          <button
            onClick={() => signIn('github', { callbackUrl: window.location.pathname })}
            className="w-full px-6 py-3 font-black font-archivo text-sm uppercase tracking-wider flex items-center justify-center gap-3 transition-all"
            style={{ backgroundColor: '#24292e', color: '#ffffff', border: '2px solid var(--border-color)', boxShadow: 'var(--shadow-brutal)' }}
          >
            <Github size={18} /> Sign in with GitHub <ArrowRight size={14} />
          </button>

          <button
            onClick={onClose}
            className="w-full mt-3 px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-all"
            style={{ color: 'var(--text-muted)', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-light)' }}
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Auth-gated button — executes action if logged in, shows modal if not
 */
export function AuthButton({
  children,
  onClick,
  action,
  className = '',
  style = {},
}: {
  children: React.ReactNode;
  onClick: () => void;
  action: string;
  className?: string;
  style?: React.CSSProperties;
}) {
  const { isLoggedIn } = useAuthAction();
  const [showModal, setShowModal] = useState(false);

  const handleClick = () => {
    if (isLoggedIn) {
      onClick();
    } else {
      setShowModal(true);
    }
  };

  return (
    <>
      <button onClick={handleClick} className={className} style={style}>
        {children}
      </button>
      <AuthModal isOpen={showModal} onClose={() => setShowModal(false)} action={action} />
    </>
  );
}
