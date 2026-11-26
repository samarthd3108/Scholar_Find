import React, { useState } from 'react';
import { LogOut, Menu, X } from 'lucide-react';
import { UserSession } from '../types';

export interface HeaderProps {
  currentView: string;
  onNavigate?: (view: string) => void;
  setCurrentView?: (view: string) => void;
  user?: UserSession | null;
  savedCount?: number;
  onOpenAuth?: (mode: 'login' | 'register' | 'admin') => void;
  onOpenLogin?: () => void;
  onOpenRegister?: () => void;
  onOpenAdmin?: () => void;
  onLogout?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  onNavigate,
  setCurrentView,
  user = null,
  savedCount = 0,
  onOpenAuth,
  onOpenLogin,
  onOpenRegister,
  onOpenAdmin,
  onLogout
}) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navigateTo = (view: string) => {
    if (onNavigate) {
      onNavigate(view);
    } else if (setCurrentView) {
      setCurrentView(view);
    }
    setIsMobileMenuOpen(false);
  };

  const handleAuth = (mode: 'login' | 'register' | 'admin') => {
    if (mode === 'admin') {
      if (onOpenAdmin) {
        onOpenAdmin();
      } else if (onOpenAuth) {
        onOpenAuth('admin');
      }
    } else if (mode === 'login') {
      if (onOpenLogin) {
        onOpenLogin();
      } else if (onOpenAuth) {
        onOpenAuth('login');
      }
    } else if (mode === 'register') {
      if (onOpenRegister) {
        onOpenRegister();
      } else if (onOpenAuth) {
        onOpenAuth('register');
      }
    }
    setIsMobileMenuOpen(false);
  };

  const handleAdmin = () => {
    if (user && user.role === 'admin') {
      navigateTo('admin');
    } else {
      handleAuth('admin');
    }
  };

  const isEligibilityActive = ['form', 'loading', 'results', 'no-match'].includes(currentView);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F8F5F0]/95 backdrop-blur-md border-b border-[#E5E1DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand Logo */}
          <button
            type="button"
            id="brand-logo"
            onClick={() => navigateTo('home')}
            className="flex items-center gap-3.5 text-left cursor-pointer group bg-transparent border-0 p-0 focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xs bg-[#2D2A26] flex items-center justify-center text-[#FCFAF7] shadow-xs group-hover:bg-[#1A1A1A] transition-colors">
              <span className="font-serif text-lg font-bold italic">SF</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-2xl font-serif font-bold tracking-tight text-[#2D2A26]">
                  ScholarFind
                </span>
              </div>
              <p className="text-[10px] uppercase tracking-widest text-[#8C867E]">
                Academic Excellence & Eligibility
              </p>
            </div>
          </button>

          {/* Desktop Nav Items */}
          <nav className="hidden md:flex items-center gap-1">
            <button
              type="button"
              id="nav-home"
              onClick={() => navigateTo('home')}
              className={`px-3.5 py-2 rounded-xs text-xs uppercase font-bold tracking-wider transition-colors ${
                currentView === 'home'
                  ? 'bg-[#E5E1DA] text-[#1A1A1A]'
                  : 'text-[#5C5751] hover:text-[#1A1A1A] hover:bg-[#EEEBE5]'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              id="nav-find"
              onClick={() => navigateTo('form')}
              className={`px-3.5 py-2 rounded-xs text-xs uppercase font-bold tracking-wider transition-colors ${
                isEligibilityActive
                  ? 'bg-[#E5E1DA] text-[#1A1A1A]'
                  : 'text-[#5C5751] hover:text-[#1A1A1A] hover:bg-[#EEEBE5]'
              }`}
            >
              Eligibility Finder
            </button>
            <button
              type="button"
              id="nav-explore"
              onClick={() => navigateTo('explore')}
              className={`px-3.5 py-2 rounded-xs text-xs uppercase font-bold tracking-wider transition-colors ${
                currentView === 'explore'
                  ? 'bg-[#E5E1DA] text-[#1A1A1A]'
                  : 'text-[#5C5751] hover:text-[#1A1A1A] hover:bg-[#EEEBE5]'
              }`}
            >
              Repository
            </button>
            <button
              type="button"
              id="nav-admin"
              onClick={handleAdmin}
              className={`px-3.5 py-2 rounded-xs text-xs uppercase font-bold tracking-wider transition-colors ${
                currentView === 'admin'
                  ? 'bg-[#E5E1DA] text-[#1A1A1A]'
                  : 'text-[#5C5751] hover:text-[#1A1A1A] hover:bg-[#EEEBE5]'
              }`}
            >
              Admin
            </button>
          </nav>

          {/* Right Action Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* User Profile / Auth State */}
            {user ? (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  id="user-profile-badge"
                  onClick={() => navigateTo(user.role === 'admin' ? 'admin' : 'home')}
                  className="flex items-center gap-2.5 px-3 py-1.5 bg-[#FCFAF7] border border-[#E5E1DA] rounded-xs cursor-pointer hover:bg-[#F2EFE9] transition-colors text-left"
                >
                  <div className="w-7 h-7 rounded-full bg-[#2D2A26] text-white flex items-center justify-center font-serif italic text-xs font-bold">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="text-left hidden sm:block">
                    <p className="text-xs font-bold text-[#1A1A1A] leading-tight">{user.name}</p>
                    <p className="text-[9px] text-[#8C867E] uppercase tracking-widest">{user.role}</p>
                  </div>
                </button>
                {onLogout && (
                  <button
                    type="button"
                    id="btn-logout"
                    onClick={onLogout}
                    title="Logout"
                    className="p-2 text-[#8C867E] hover:text-[#1A1A1A] hover:bg-[#EEEBE5] rounded-xs transition-colors"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  type="button"
                  id="btn-open-login"
                  onClick={() => handleAuth('login')}
                  className="px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#2D2A26] hover:bg-[#EEEBE5] rounded-xs transition-colors"
                >
                  Sign In
                </button>
                <button
                  type="button"
                  id="btn-open-register"
                  onClick={() => handleAuth('register')}
                  className="px-5 py-2 text-xs font-bold uppercase tracking-wider bg-[#1A1A1A] text-white hover:bg-[#2D2A26] rounded-xs transition-colors shadow-xs"
                >
                  Register
                </button>
              </div>
            )}

            {/* Mobile Menu Toggle Button */}
            <button
              type="button"
              id="mobile-menu-button"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-[#2D2A26] hover:bg-[#EEEBE5] rounded-xs transition-colors focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-[#E5E1DA] animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="flex flex-col space-y-1">
              <button
                type="button"
                id="mobile-nav-home"
                onClick={() => navigateTo('home')}
                className={`w-full text-left px-4 py-3 rounded-xs text-xs uppercase font-bold tracking-wider transition-colors ${
                  currentView === 'home'
                    ? 'bg-[#E5E1DA] text-[#1A1A1A]'
                    : 'text-[#5C5751] hover:text-[#1A1A1A] hover:bg-[#EEEBE5]'
                }`}
              >
                Home
              </button>
              <button
                type="button"
                id="mobile-nav-find"
                onClick={() => navigateTo('form')}
                className={`w-full text-left px-4 py-3 rounded-xs text-xs uppercase font-bold tracking-wider transition-colors ${
                  isEligibilityActive
                    ? 'bg-[#E5E1DA] text-[#1A1A1A]'
                    : 'text-[#5C5751] hover:text-[#1A1A1A] hover:bg-[#EEEBE5]'
                }`}
              >
                Eligibility Finder
              </button>
              <button
                type="button"
                id="mobile-nav-explore"
                onClick={() => navigateTo('explore')}
                className={`w-full text-left px-4 py-3 rounded-xs text-xs uppercase font-bold tracking-wider transition-colors ${
                  currentView === 'explore'
                    ? 'bg-[#E5E1DA] text-[#1A1A1A]'
                    : 'text-[#5C5751] hover:text-[#1A1A1A] hover:bg-[#EEEBE5]'
                }`}
              >
                Scholarships Repository
              </button>
              <button
                type="button"
                id="mobile-nav-admin"
                onClick={handleAdmin}
                className={`w-full text-left px-4 py-3 rounded-xs text-xs uppercase font-bold tracking-wider transition-colors ${
                  currentView === 'admin'
                    ? 'bg-[#E5E1DA] text-[#1A1A1A]'
                    : 'text-[#5C5751] hover:text-[#1A1A1A] hover:bg-[#EEEBE5]'
                }`}
              >
                Admin Console
              </button>

              {/* Mobile Auth Actions */}
              {!user && (
                <div className="pt-3 mt-2 border-t border-[#E5E1DA] flex items-center gap-2 px-1">
                  <button
                    type="button"
                    id="mobile-btn-login"
                    onClick={() => handleAuth('login')}
                    className="flex-1 py-2.5 text-center text-xs font-bold uppercase tracking-wider text-[#2D2A26] border border-[#E5E1DA] hover:bg-[#EEEBE5] rounded-xs transition-colors"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    id="mobile-btn-register"
                    onClick={() => handleAuth('register')}
                    className="flex-1 py-2.5 text-center text-xs font-bold uppercase tracking-wider bg-[#1A1A1A] text-white hover:bg-[#2D2A26] rounded-xs transition-colors"
                  >
                    Register
                  </button>
                </div>
              )}

            </div>
          </div>
        )}
      </div>
    </header>
  );
};

