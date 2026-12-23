import React, { lazy, Suspense, useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { Login } from './components/Login';
import { Layout } from './components/Layout';

const AdminDashboard = lazy(() =>
  import('./components/AdminDashboard').then((module) => ({ default: module.AdminDashboard }))
);
const EmployeeDashboard = lazy(() =>
  import('./components/EmployeeDashboard').then((module) => ({ default: module.EmployeeDashboard }))
);
const EmployeeManagement = lazy(() =>
  import('./components/EmployeeManagement').then((module) => ({ default: module.EmployeeManagement }))
);
const AttendanceView = lazy(() =>
  import('./components/AttendanceView').then((module) => ({ default: module.AttendanceView }))
);
const LeaveManagement = lazy(() =>
  import('./components/LeaveManagement').then((module) => ({ default: module.LeaveManagement }))
);
const TaskManagement = lazy(() =>
  import('./components/TaskManagement').then((module) => ({ default: module.TaskManagement }))
);

const AppContent: React.FC = () => {
  const { user, loading } = useAuth();
  const [currentPage, setCurrentPage] = useState('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!user) {
    return <Login />;
  }

  const renderPage = () => {
    if (user.role === 'admin') {
      switch (currentPage) {
        case 'dashboard':
          return <AdminDashboard />;
        case 'employees':
          return <EmployeeManagement />;
        case 'attendance':
          return <AttendanceView />;
        case 'leaves':
          return <LeaveManagement />;
        case 'tasks':
          return <TaskManagement />;
        default:
          return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Coming Soon</h2>
              <p className="text-gray-600">This feature is under development</p>
            </div>
          );
      }
    } else {
      switch (currentPage) {
        case 'dashboard':
          return <EmployeeDashboard />;
        case 'attendance':
          return <AttendanceView />;
        case 'leaves':
          return <LeaveManagement />;
        case 'tasks':
          return <TaskManagement />;
        default:
          return (
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Coming Soon</h2>
              <p className="text-gray-600">This feature is under development</p>
            </div>
          );
      }
    }
  };

  return (
    <Layout currentPage={currentPage} onNavigate={setCurrentPage}>
      <Suspense
        fallback={
          <div className="min-h-48 flex items-center justify-center" role="status" aria-live="polite">
            Loading page...
          </div>
        }
      >
        {renderPage()}
      </Suspense>
    </Layout>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
