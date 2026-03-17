import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link, useNavigate, useParams } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import { TaskDashboard } from './components/TaskDashboard';
import { TaskDetails } from './components/TaskDetails';
import { TaskForm } from './components/TaskForm';
import { LoginPage, RegisterPage } from './components/AuthPages';
import './App.css';

const TaskDetailsRoute: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  if (!id) {
    return <Navigate to="/" replace />;
  }

  return <TaskDetails taskId={id} onBack={() => navigate('/')} />;
};

const EditTaskRoute: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  if (!id) {
    return <Navigate to="/" replace />;
  }

  return <TaskForm taskId={id} onSubmit={() => navigate('/')} onCancel={() => navigate('/')} />;
};

const AppContent: React.FC = () => {
  const navigate = useNavigate();

  const handleTaskSaved = (isNewTask: boolean) => {
    if (isNewTask) {
      navigate('/', { state: { successMessage: 'Task has been created!' } });
      return;
    }

    navigate('/');
  };

  return (
    <div className="app">
      <nav className="app-navbar">
        <div className="navbar-content">
          <h1 className="app-title">
            <Link to="/">📋 Task Manager</Link>
          </h1>
          <div className="navbar-links">
            <Link to="/">Dashboard</Link>
            <Link to="/create">New Task</Link>
            <Link to="/login" className="btn-logout">Logout</Link>
          </div>
        </div>
      </nav>

      <main className="app-content">
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/" element={<TaskDashboard />} />
          <Route path="/task/:id" element={<TaskDetailsRoute />} />
          <Route
            path="/create"
            element={<TaskForm onSubmit={handleTaskSaved} onCancel={() => navigate('/')} />}
          />
          <Route path="/edit/:id" element={<EditTaskRoute />} />
        </Routes>
      </main>

      <footer className="app-footer">
        <p>&copy; 2026 Task Management Application. Built with TypeScript & React.</p>
      </footer>
    </div>
  );
};

const App: React.FC = () => {
  return (
    <Router>
      <TaskProvider>
        <AppContent />
      </TaskProvider>
    </Router>
  );
};

export default App;
