import { useState, useEffect, useMemo } from 'react';
import './App.css';
import LandingPage from './LandingPage';

const API_URL = 'http://127.0.0.1:8000/api/tasks/';

const HomeIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
    <polyline points="9 22 9 12 15 12 15 22" />
  </svg>
);

// SVG Icons as React components for clean layout and zero external dependency footprint
const SunIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1" x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22" x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1" y1="12" x2="3" y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
);

const MoonIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

const PlusIcon = () => (
  <svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <line x1="12" y1="5" x2="12" y2="19" />
    <line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

const EditIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7" />
    <path d="M18.5 2.5a2.121 2.121 0 1 1 3 3L12 15l-4 1 1-4 9.5-9.5z" />
  </svg>
);

const TrashIcon = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 5 6 21 6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
    <line x1="10" y1="11" x2="10" y2="17" />
    <line x1="14" y1="11" x2="14" y2="17" />
  </svg>
);

const SearchIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
  </svg>
);

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" width="12" height="12" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
    <line x1="16" y1="2" x2="16" y2="6" />
    <line x1="8" y1="2" x2="8" y2="6" />
    <line x1="3" y1="10" x2="21" y2="10" />
  </svg>
);

const BoxIcon = () => (
  <svg viewBox="0 0 24 24" width="48" height="48" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="22 12 16 12 14 15 10 15 8 12 2 12" />
    <path d="M5.45 5.11L2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" />
  </svg>
);

const CheckmarkIcon = () => (
  <svg viewBox="0 0 24 24">
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

// Initial setup dummy tasks to avoid plain empty state on load
const defaultTasks = [
  {
    id: '1',
    title: '✨ Design stunning glassmorphic UI',
    completed: true,
    category: 'work',
    priority: 'high',
    dueDate: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString()
  },
  {
    id: '2',
    title: '🚀 Implement React CRUD functions',
    completed: false,
    category: 'work',
    priority: 'high',
    dueDate: new Date().toISOString().split('T')[0],
    createdAt: new Date().toISOString()
  },
  {
    id: '3',
    title: '🧠 Brainstorm new project ideas',
    completed: false,
    category: 'ideas',
    priority: 'medium',
    dueDate: '',
    createdAt: new Date().toISOString()
  },
  {
    id: '4',
    title: '🛒 Restock weekly grocery list',
    completed: false,
    category: 'shopping',
    priority: 'low',
    dueDate: '',
    createdAt: new Date().toISOString()
  }
];

function App() {
  // --- States ---
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('aero_theme');
    if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    return systemDark ? 'dark' : 'light';
  });

  const [view, setView] = useState(() => {
    try {
      const stored = localStorage.getItem('aero_view');
      return stored === 'app' ? 'app' : 'landing';
    } catch {
      return 'landing';
    }
  });

  useEffect(() => {
    localStorage.setItem('aero_view', view);
  }, [view]);

  // Task creation inputs
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('work');
  const [newPriority, setNewPriority] = useState('medium');
  const [newDueDate, setNewDueDate] = useState('');

  // Task search/filters
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');

  // Editing state
  const [editingTask, setEditingTask] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editCategory, setEditCategory] = useState('work');
  const [editPriority, setEditPriority] = useState('medium');
  const [editDueDate, setEditDueDate] = useState('');

  // --- Effects ---
  // Apply theme to document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('aero_theme', theme);
  }, [theme]);

  // Fetch tasks from API on mount
  const fetchTasks = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch tasks from server');
      }
      const data = await response.json();
      setTasks(data);
    } catch (err) {
      setError(err.message || 'An error occurred while fetching tasks');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // --- Math/Stats Calculations ---
  const stats = useMemo(() => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.completed).length;
    const pending = total - completed;
    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
    return { total, completed, pending, percent };
  }, [tasks]);

  // --- Operations ---
  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const handleAddTask = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const taskData = {
      title: newTitle.trim(),
      completed: false,
      category: newCategory,
      priority: newPriority,
      dueDate: newDueDate || null
    };

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(taskData)
      });
      if (!response.ok) {
        throw new Error('Failed to add task');
      }
      const createdTask = await response.json();
      setTasks((prev) => [createdTask, ...prev]);

      // Reset inputs
      setNewTitle('');
      setNewDueDate('');
      setNewCategory('work');
      setNewPriority('medium');
    } catch (err) {
      alert(err.message);
    }
  };

  const handleDeleteTask = async (id) => {
    try {
      const response = await fetch(`${API_URL}${id}/`, {
        method: 'DELETE'
      });
      if (!response.ok) {
        throw new Error('Failed to delete task');
      }
      setTasks((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      alert(err.message);
    }
  };

  const handleToggleTaskStatus = async (id) => {
    const taskToToggle = tasks.find((t) => t.id === id);
    if (!taskToToggle) return;

    try {
      const response = await fetch(`${API_URL}${id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          completed: !taskToToggle.completed
        })
      });
      if (!response.ok) {
        throw new Error('Failed to update task status');
      }
      const updatedTask = await response.json();
      setTasks((prev) =>
        prev.map((t) => (t.id === id ? updatedTask : t))
      );
    } catch (err) {
      alert(err.message);
    }
  };

  const handleStartEdit = (task) => {
    setEditingTask(task);
    setEditTitle(task.title);
    setEditCategory(task.category);
    setEditPriority(task.priority);
    setEditDueDate(task.dueDate || '');
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editTitle.trim() || !editingTask) return;

    const taskData = {
      title: editTitle.trim(),
      category: editCategory,
      priority: editPriority,
      dueDate: editDueDate || null
    };

    try {
      const response = await fetch(`${API_URL}${editingTask.id}/`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(taskData)
      });
      if (!response.ok) {
        throw new Error('Failed to save task edits');
      }
      const updatedTask = await response.json();
      setTasks((prev) =>
        prev.map((t) => (t.id === editingTask.id ? updatedTask : t))
      );
      setEditingTask(null);
    } catch (err) {
      alert(err.message);
    }
  };

  const handleClearCompleted = async () => {
    try {
      const response = await fetch(`${API_URL}clear_completed/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        }
      });
      if (!response.ok) {
        throw new Error('Failed to clear completed tasks');
      }
      setTasks((prev) => prev.filter((t) => !t.completed));
    } catch (err) {
      alert(err.message);
    }
  };

  // --- Filtering tasks logic ---
  const filteredTasks = useMemo(() => {
    return tasks.filter((task) => {
      // Search text match
      const matchesSearch = task.title
        .toLowerCase()
        .includes(searchQuery.toLowerCase());

      // Status match
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'completed' && task.completed) ||
        (statusFilter === 'active' && !task.completed);

      // Category match
      const matchesCategory =
        categoryFilter === 'all' || task.category === categoryFilter;

      // Priority match
      const matchesPriority =
        priorityFilter === 'all' || task.priority === priorityFilter;

      return matchesSearch && matchesStatus && matchesCategory && matchesPriority;
    });
  }, [tasks, searchQuery, statusFilter, categoryFilter, priorityFilter]);

  // Helper date utility for warning badge
  const isOverdue = (dueDate, completed) => {
    if (!dueDate || completed) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate + 'T00:00:00');
    return due < today;
  };

  const formatDueDate = (dateStr) => {
    if (!dateStr) return '';
    const date = new Date(dateStr + 'T00:00:00');
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };
  if (view === 'landing') {
    return (
      <LandingPage
        onLaunchApp={() => setView('app')}
        theme={theme}
        onToggleTheme={handleToggleTheme}
      />
    );
  }

  return (
    <>
      {/* Background Animated Blobs for Glassmorphism depth */}
      <div className="bg-blobs" aria-hidden="true">
        <div className="blob blob-1"></div>
        <div className="blob blob-2"></div>
        <div className="blob blob-3"></div>
      </div>

      <div className="app-container">
        {/* Header Section */}
        <header className="app-header">
          <div className="app-title-group" style={{ cursor: 'pointer' }} onClick={() => setView('landing')}>
            <h1>
              <span>⚡</span> AeroTodo
            </h1>
            <p className="app-tagline">Elegant Glassmorphic Task Architect</p>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button
              className="icon-btn"
              onClick={() => setView('landing')}
              aria-label="Back to Landing Page"
              title="Back to Landing Page"
            >
              <HomeIcon />
            </button>
            <button
              className="icon-btn"
              onClick={handleToggleTheme}
              aria-label="Toggle Light/Dark Theme"
              title="Toggle theme"
            >
              {theme === 'light' ? <MoonIcon /> : <SunIcon />}
            </button>
          </div>
        </header>

        {/* Stats & Dashboard Metrics Panel */}
        <section className="glass-panel" aria-label="Task metrics dashboard">
          <div className="stats-grid">
            <div className="stat-card" style={{ borderLeft: '3px solid var(--accent-light)' }}>
              <span className="stat-val">{stats.total}</span>
              <span className="stat-lbl">Total Tasks</span>
            </div>
            <div className="stat-card" style={{ borderLeft: '3px solid var(--warning-color)' }}>
              <span className="stat-val">{stats.pending}</span>
              <span className="stat-lbl">Pending</span>
            </div>
            <div className="stat-card" style={{ borderLeft: '3px solid var(--success-color)' }}>
              <span className="stat-val">{stats.completed}</span>
              <span className="stat-lbl">Completed</span>
            </div>
          </div>
          <div className="progress-section">
            <div className="progress-info">
              <span>Overall Completion</span>
              <span>{stats.percent}%</span>
            </div>
            <div className="progress-track">
              <div
                className="progress-bar"
                style={{ width: `${stats.percent}%` }}
              ></div>
            </div>
          </div>
        </section>

        {/* Create Task Panel */}
        <section className="glass-panel">
          <form className="add-task-form" onSubmit={handleAddTask}>
            <div className="form-row-main">
              <input
                type="text"
                className="glass-input"
                placeholder="What needs to be done?..."
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                maxLength={100}
                required
                aria-label="Task description"
              />
              <button type="submit" className="submit-btn" aria-label="Add Task">
                <PlusIcon />
                <span>Add</span>
              </button>
            </div>

            <div className="form-row-meta">
              <div>
                <select
                  className="glass-select"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  aria-label="Select Task Category"
                >
                  <option value="work">💼 Work</option>
                  <option value="personal">🌸 Personal</option>
                  <option value="shopping">🛒 Shopping</option>
                  <option value="ideas">🧠 Ideas</option>
                  <option value="others">✨ Others</option>
                </select>
              </div>

              <div>
                <select
                  className="glass-select"
                  value={newPriority}
                  onChange={(e) => setNewPriority(e.target.value)}
                  aria-label="Select Task Priority"
                >
                  <option value="high">🔥 High</option>
                  <option value="medium">⚡ Medium</option>
                  <option value="low">💤 Low</option>
                </select>
              </div>

              <div>
                <input
                  type="date"
                  className="glass-input"
                  value={newDueDate}
                  onChange={(e) => setNewDueDate(e.target.value)}
                  aria-label="Set Due Date"
                />
              </div>
            </div>
          </form>
        </section>

        {/* Task Filtering & Searching Panel */}
        <section className="glass-panel" aria-label="Search and filter tasks">
          <div className="filter-search-container">
            <div className="search-wrapper">
              <span className="search-icon">
                <SearchIcon />
              </span>
              <input
                type="text"
                className="glass-input search-input"
                placeholder="Search tasks by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                aria-label="Search tasks"
              />
            </div>

            <div className="filters-row">
              <div className="filter-tabs">
                <button
                  className={`filter-tab ${statusFilter === 'all' ? 'active' : ''}`}
                  onClick={() => setStatusFilter('all')}
                >
                  All
                </button>
                <button
                  className={`filter-tab ${statusFilter === 'active' ? 'active' : ''}`}
                  onClick={() => setStatusFilter('active')}
                >
                  Active
                </button>
                <button
                  className={`filter-tab ${statusFilter === 'completed' ? 'active' : ''}`}
                  onClick={() => setStatusFilter('completed')}
                >
                  Completed
                </button>
              </div>

              <div className="filter-selects">
                <select
                  className="glass-select filter-select"
                  value={categoryFilter}
                  onChange={(e) => setCategoryFilter(e.target.value)}
                  aria-label="Filter by Category"
                >
                  <option value="all">📁 All Categories</option>
                  <option value="work">💼 Work</option>
                  <option value="personal">🌸 Personal</option>
                  <option value="shopping">🛒 Shopping</option>
                  <option value="ideas">🧠 Ideas</option>
                  <option value="others">✨ Others</option>
                </select>

                <select
                  className="glass-select filter-select"
                  value={priorityFilter}
                  onChange={(e) => setPriorityFilter(e.target.value)}
                  aria-label="Filter by Priority"
                >
                  <option value="all">📶 All Priorities</option>
                  <option value="high">🔥 High</option>
                  <option value="medium">⚡ Medium</option>
                  <option value="low">💤 Low</option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Task List Section */}
        <main className="glass-panel" style={{ minHeight: '300px' }}>
          <div className="modal-header" style={{ marginBottom: '16px' }}>
            <h2 style={{ fontSize: '18px' }}>Tasks ({filteredTasks.length})</h2>
            {stats.completed > 0 && (
              <button
                onClick={handleClearCompleted}
                className="cancel-btn"
                style={{ padding: '6px 14px', borderRadius: '10px', fontSize: '12px' }}
              >
                Clear Completed
              </button>
            )}
          </div>

          <div className="task-list">
            {loading ? (
              <div className="empty-state">
                <div className="loading-spinner" style={{
                  border: '4px solid rgba(255,255,255,0.1)',
                  borderTop: '4px solid var(--accent-light)',
                  borderRadius: '50%',
                  width: '40px',
                  height: '40px',
                  animation: 'spin 1s linear infinite',
                  margin: '20px auto'
                }}></div>
                <style>{`
                  @keyframes spin {
                    0% { transform: rotate(0deg); }
                    100% { transform: rotate(360deg); }
                  }
                `}</style>
                <h3>Loading tasks...</h3>
                <p>Connecting to secure backend server.</p>
              </div>
            ) : error ? (
              <div className="empty-state">
                <span className="empty-icon" style={{ color: 'var(--warning-color)' }}>
                  ⚠️
                </span>
                <h3>Connection Error</h3>
                <p>{error}</p>
                <button
                  onClick={fetchTasks}
                  className="submit-btn"
                  style={{ marginTop: '12px', padding: '8px 16px' }}
                >
                  Retry Connection
                </button>
              </div>
            ) : filteredTasks.length === 0 ? (
              <div className="empty-state">
                <span className="empty-icon">
                  <BoxIcon />
                </span>
                <h3>No tasks match your criteria</h3>
                <p>Add a new task or adjust your search filters above.</p>
              </div>
            ) : (
              filteredTasks.map((task) => {
                const overdue = isOverdue(task.dueDate, task.completed);
                return (
                  <div
                    key={task.id}
                    className={`task-card glass-panel ${task.completed ? 'completed' : ''}`}
                    style={{
                      padding: '12px 16px',
                      marginBottom: '0',
                      background: 'rgba(255, 255, 255, 0.02)'
                    }}
                  >
                    {/* Status Checkbox */}
                    <label className="checkbox-container" aria-label="Toggle Complete">
                      <input
                        type="checkbox"
                        checked={task.completed}
                        onChange={() => handleToggleTaskStatus(task.id)}
                      />
                      <span className="checkmark">
                        <CheckmarkIcon />
                      </span>
                    </label>

                    {/* Task Title & Details */}
                    <div className="task-content">
                      <span className="task-title" title={task.title}>
                        {task.title}
                      </span>
                      <div className="task-meta">
                        <span className={`badge badge-cat-${task.category}`}>
                          {task.category === 'work' && '💼 '}
                          {task.category === 'personal' && '🌸 '}
                          {task.category === 'shopping' && '🛒 '}
                          {task.category === 'ideas' && '🧠 '}
                          {task.category === 'others' && '✨ '}
                          {task.category}
                        </span>

                        <span className={`badge badge-pri-${task.priority}`}>
                          {task.priority === 'high' && '🔥 '}
                          {task.priority === 'medium' && '⚡ '}
                          {task.priority === 'low' && '💤 '}
                          {task.priority}
                        </span>

                        {task.dueDate && (
                          <span className={`badge badge-date ${overdue ? 'overdue' : ''}`}>
                            <CalendarIcon />
                            <span style={{ marginLeft: '4px' }}>
                              {formatDueDate(task.dueDate)}
                              {overdue ? ' (overdue)' : ''}
                            </span>
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Actions */}
                    <div className="task-actions">
                      <button
                        className="action-btn edit-btn"
                        onClick={() => handleStartEdit(task)}
                        title="Edit Task"
                        aria-label="Edit Task"
                      >
                        <EditIcon />
                      </button>
                      <button
                        className="action-btn delete-btn"
                        onClick={() => handleDeleteTask(task.id)}
                        title="Delete Task"
                        aria-label="Delete Task"
                      >
                        <TrashIcon />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </main>
      </div>

      {/* Edit Overlay Modal */}
      {editingTask && (
        <div className="modal-overlay">
          <div className="modal-content glass-panel">
            <header className="modal-header">
              <h2>Edit Task Details</h2>
              <button
                className="action-btn"
                onClick={() => setEditingTask(null)}
                title="Cancel Edit"
                aria-label="Close details"
              >
                &times;
              </button>
            </header>

            <form onSubmit={handleSaveEdit} className="add-task-form">
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Task Name</label>
                <input
                  type="text"
                  className="glass-input"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  maxLength={100}
                  required
                />
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Category</label>
                <select
                  className="glass-select"
                  value={editCategory}
                  onChange={(e) => setEditCategory(e.target.value)}
                >
                  <option value="work">💼 Work</option>
                  <option value="personal">🌸 Personal</option>
                  <option value="shopping">🛒 Shopping</option>
                  <option value="ideas">🧠 Ideas</option>
                  <option value="others">✨ Others</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Priority</label>
                <select
                  className="glass-select"
                  value={editPriority}
                  onChange={(e) => setEditPriority(e.target.value)}
                >
                  <option value="high">🔥 High</option>
                  <option value="medium">⚡ Medium</option>
                  <option value="low">💤 Low</option>
                </select>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                <label style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Due Date</label>
                <input
                  type="date"
                  className="glass-input"
                  value={editDueDate}
                  onChange={(e) => setEditDueDate(e.target.value)}
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="cancel-btn"
                  onClick={() => setEditingTask(null)}
                >
                  Cancel
                </button>
                <button type="submit" className="submit-btn">
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}

export default App;
