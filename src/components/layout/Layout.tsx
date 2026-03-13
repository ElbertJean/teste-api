import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Header from './Header';
import clsx from 'clsx';

export default function Layout() {
    const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
        const saved = localStorage.getItem('sidebarCollapsed');
        return saved === 'true';
    });

    const toggleSidebar = () => {
        const newState = !isSidebarCollapsed;
        setIsSidebarCollapsed(newState);
        localStorage.setItem('sidebarCollapsed', String(newState));
    };

    return (
        <div className="flex h-screen bg-gray-50 overflow-hidden">
            <Sidebar isCollapsed={isSidebarCollapsed} onToggle={toggleSidebar} />
            <div
                className={clsx(
                    "flex-1 flex flex-col transition-all duration-300 h-screen overflow-hidden min-w-0",
                    isSidebarCollapsed ? "ml-20" : "ml-64"
                )}
            >
                <Header />
                <main className="flex-1 p-8 overflow-y-auto">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
