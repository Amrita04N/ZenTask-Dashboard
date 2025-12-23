
import React, { useEffect, useMemo } from 'react';
import { Provider, useDispatch, useSelector } from 'react-redux';
import { store, RootState, AppDispatch } from './store';
import { ThemeProvider } from './components/ThemeContext';
import Layout from './components/Layout';
import AddTaskForm from './components/AddTaskForm';
import TaskControls from './components/TaskControls';
import TaskItem from './components/TaskItem';
import { fetchTasks } from './store/taskSlice';
import { TaskFilter } from './types';

const Dashboard: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { tasks, loading, filter, searchQuery } = useSelector((state: RootState) => state.tasks);

  useEffect(() => {
    dispatch(fetchTasks());
  }, [dispatch]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      const matchesFilter = filter === TaskFilter.ALL || task.status === filter;
      const matchesSearch = task.title.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesFilter && matchesSearch;
    }).sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
  }, [tasks, filter, searchQuery]);

  return (
    <Layout>
      <AddTaskForm />
      <TaskControls />

      <div className="space-y-1">
        {loading && tasks.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 animate-pulse">
            <div className="w-12 h-12 bg-slate-200 dark:bg-slate-700 rounded-full mb-4"></div>
            <p className="text-slate-400 font-medium">Loading your tasks...</p>
          </div>
        ) : filteredTasks.length > 0 ? (
          filteredTasks.map(task => (
            <TaskItem key={task.id} task={task} />
          ))
        ) : (
          <div className="text-center py-20 px-6 bg-white dark:bg-slate-800/50 border-2 border-dashed border-slate-200 dark:border-slate-700 rounded-3xl">
            <div className="text-slate-300 dark:text-slate-600 text-6xl mb-4">📝</div>
            <h3 className="text-lg font-bold text-slate-700 dark:text-slate-300 mb-1">
              No tasks found
            </h3>
            <p className="text-slate-500 dark:text-slate-500">
              {searchQuery ? "Try adjusting your search or filters." : "Start by adding your first task above!"}
            </p>
          </div>
        )}
      </div>
      
      {!loading && filteredTasks.length > 0 && (
        <div className="mt-6 flex items-center justify-between px-4 text-xs font-semibold text-slate-400 uppercase tracking-widest">
           <span>{filteredTasks.length} {filteredTasks.length === 1 ? 'Task' : 'Tasks'}</span>
           <span>Filter: {filter}</span>
        </div>
      )}
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <Dashboard />
      </ThemeProvider>
    </Provider>
  );
};

export default App;
