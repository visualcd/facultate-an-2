'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface SidebarProps {
  activeSection?: string;
}

export default function Sidebar({ activeSection }: SidebarProps) {
  const pathname = usePathname();
  const { user } = useAuth();

  // Don't show sidebar if user is not authenticated
  if (!user) {
    return null;
  }

  const isActive = (path: string) => pathname === path || activeSection === path;

  const sections = [
    {
      href: '/',
      label: 'Dashboard',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
    {
      href: '/profile',
      label: 'Profil',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      ),
    },
    {
      href: '/workouts',
      label: 'Antrenamente',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      href: '/meals',
      label: 'Mese',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      ),
    },
    {
      href: '/analytics',
      label: 'Progres',
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      ),
    },
  ];

  return (
    <>
      {/* Desktop Sidebar */}
      <aside 
        className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 lg:pt-16 lg:border-r lg:border-gray-200 lg:bg-white"
        role="complementary"
        aria-label="Navigare secundară"
      >
        <div className="flex-1 flex flex-col min-h-0 pt-5 pb-4 overflow-y-auto">
          <nav className="flex-1 px-4 space-y-1" aria-label="Secțiuni principale">
            {sections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                aria-current={isActive(section.href) ? 'page' : undefined}
                className={`group flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  isActive(section.href)
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <span 
                  className={`mr-3 ${isActive(section.href) ? 'text-blue-700' : 'text-gray-500 group-hover:text-gray-700'}`}
                  aria-hidden="true"
                >
                  {section.icon}
                </span>
                {section.label}
              </Link>
            ))}
          </nav>
        </div>
      </aside>

      {/* Tablet Sidebar (collapsible) */}
      <aside 
        className="hidden md:flex lg:hidden md:flex-col md:w-20 md:fixed md:inset-y-0 md:pt-16 md:border-r md:border-gray-200 md:bg-white"
        role="complementary"
        aria-label="Navigare secundară"
      >
        <div className="flex-1 flex flex-col min-h-0 pt-5 pb-4 overflow-y-auto">
          <nav className="flex-1 px-2 space-y-1" aria-label="Secțiuni principale">
            {sections.map((section) => (
              <Link
                key={section.href}
                href={section.href}
                aria-current={isActive(section.href) ? 'page' : undefined}
                aria-label={section.label}
                className={`group flex flex-col items-center px-2 py-3 text-xs font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                  isActive(section.href)
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
                title={section.label}
              >
                <span 
                  className={`mb-1 ${isActive(section.href) ? 'text-blue-700' : 'text-gray-500 group-hover:text-gray-700'}`}
                  aria-hidden="true"
                >
                  {section.icon}
                </span>
                <span className="text-center">{section.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </aside>
    </>
  );
}
