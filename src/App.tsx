import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { TaskProvider } from './context/TaskContext';
import { TaskDashboard } from './components/TaskDashboard';
import { TaskDetails } from './components/TaskDetails';
import { TaskForm } from './components/TaskForm';
import { LoginPage, RegisterPage } from './components/AuthPages';
import './App.css';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<'dashboard' | 'details' | 'create' | 'edit'>('dashboard');
  const [selectedTaskId, setSelectedTaskId] = useState<string | undefined>();

  const handleTaskSelect = (taskId: string) => {
    setSelectedTaskId(taskId);
    setCurrentPage('details');
  };

  const handleCreateTask = () => {
    setCurrentPage('create');
  };

  const handleEditTask = (taskId: string) => {
    setSelectedTaskId(taskId);
    setCurrentPage('edit');
  };

  const handleBackToDashboard = () => {
    setCurrentPage('dashboard');
    setSelectedTaskId(undefined);
  };

  const handleTaskSaved = () => {
    handleBackToDashboard();
  };

  return (
    <Router>
      <TaskProvider>
        <div className="app">
          <nav className="app-navbar">
            <div className="navbar-content">
              <h1 className="app-title">
                <a href="/">📋 Task Manager</a>
              </h1>
              <div className="navbar-links">
                <a href="/">Dashboard</a>
                <a href="/create">New Task</a>
                <a href="/login" className="btn-logout">Logout</a>
              </div>
            </div>
          </nav>

          <main className="app-content">
            <Routes>
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/" element={<TaskDashboard />} />
              <Route
                path="/task/:id"
                element={
                  selectedTaskId ? (
                    <TaskDetails
                      taskId={selectedTaskId}
                      onBack={handleBackToDashboard}
                    />
                  ) : (
                    <Navigate to="/" replace />
                  )
                }
              />
              <Route
                path="/create"
                element={
                  <TaskForm
                    onSubmit={handleTaskSaved}
                    onCancel={handleBackToDashboard}
                  />
                }
              />
              <Route
                path="/edit/:id"
                element={
                  selectedTaskId ? (
                    <TaskForm
                      taskId={selectedTaskId}
                      onSubmit={handleTaskSaved}
                      onCancel={handleBackToDashboard}
                    />
                  ) : (
                    <Navigate to="/" replace />
                  )
                }
              />
            </Routes>
          </main>

          <footer className="app-footer">
            <p>&copy; 2026 Task Management Application. Built with TypeScript & React.</p>
          </footer>
        </div>
      </TaskProvider>
    </Router>
  );
};

export default App;
