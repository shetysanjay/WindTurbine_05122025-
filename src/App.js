import React, { useState, useEffect } from 'react';
import ReminderForm from './components/ReminderForm';
import ReminderList from './components/ReminderList';
import Notification from './components/Notification';
import { getReminders, checkForNotifications } from './services/api';

function App() {
  const [reminders, setReminders] = useState([]);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    // Load reminders on widget load
    const loadReminders = async () => {
      const data = await getReminders();
      setReminders(data);
    };
    loadReminders();

    // Check for due reminders every minute
    const interval = setInterval(async () => {
      const dueReminder = await checkForNotifications();
      if (dueReminder) {
        setNotification(dueReminder);
      }
    }, 60000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="task-reminder-widget">
      <ReminderForm onAdd={newReminder => setReminders([...reminders, newReminder])} />
      <ReminderList reminders={reminders} />
      {notification && <Notification reminder={notification} onClose={() => setNotification(null)} />}
    </div>
  );
}

export default App;