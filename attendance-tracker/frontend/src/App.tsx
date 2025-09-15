import React, { useState } from 'react';
import { MainLayout } from './components/layout/MainLayout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { StudentEnrollment } from './pages/StudentEnrollment';
import { AttendanceLogs } from './pages/AttendanceLogs';
import { CameraPreviews } from './pages/CameraPreviews';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  const handleLogin = () => {
    setIsAuthenticated(true);
  };

  const handleSignOut = () => {
    setIsAuthenticated(false);
    setActiveTab('dashboard'); // Reset to dashboard when signing out
  };

  const handleTabChange = (tab: string) => {
    setActiveTab(tab);
  };

  const renderCurrentPage = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'enrollment':
        return <StudentEnrollment />;
      case 'logs':
        return <AttendanceLogs />;
      case 'camera':
        return <CameraPreviews />;
      default:
        return <Dashboard />;
    }
  };

  if (!isAuthenticated) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter',sans-serif]">
      <MainLayout activeTab={activeTab} onTabChange={handleTabChange} onSignOut={handleSignOut}>
        {renderCurrentPage()}
      </MainLayout>
    </div>
  );
}