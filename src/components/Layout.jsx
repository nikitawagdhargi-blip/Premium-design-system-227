import React from 'react';
import { Outlet, useLocation, Link } from 'react-router-dom';
import { LayoutDashboard, Code, FileText, BookOpen, User } from 'lucide-react';

const Layout = () => {
  const location = useLocation();

  const navItems = [
    { path: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/results', label: 'Results', icon: FileText },
    { path: '/history', label: 'History', icon: BookOpen },
    { path: '/prp/07-test', label: 'Tests', icon: Code },
    { path: '/profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Top Bar */}
      <div className="top-bar">
        <div className="text-xl font-bold">Placement Prep</div>
        <div className="text-sm text-gray-500">
          {location.pathname === '/dashboard' && 'Step 2 / 4'}
          {location.pathname === '/results' && 'Step 3 / 4'}
          {location.pathname === '/history' && 'Step 4 / 4'}
          {location.pathname === '/prp/07-test' && 'Step 4 / 4'}
        </div>
        <div className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">In Progress</div>
      </div>

      <div className="flex flex-1">
        {/* Sidebar */}
        <aside className="w-64 bg-white border-r border-gray-200 min-h-screen">
          <nav className="p-4">
            <ul className="space-y-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname === item.path;
                return (
                  <li key={item.path}>
                    <Link
                      to={item.path}
                      className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                        isActive 
                          ? 'bg-accent text-white' 
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;