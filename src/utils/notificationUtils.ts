export const requestNotificationPermission = async (): Promise<boolean> => {
  if (!('Notification' in window)) {
    console.log('This browser does not support notifications');
    return false;
  }

  if (Notification.permission === 'granted') {
    return true;
  }

  if (Notification.permission !== 'denied') {
    const permission = await Notification.requestPermission();
    return permission === 'granted';
  }

  return false;
};

export const showNotification = (title: string, options?: NotificationOptions): void => {
  if (Notification.permission === 'granted') {
    new Notification(title, {
      icon: '/calendar-icon.svg',
      badge: '/calendar-icon.svg',
      ...options,
    });
  }
};

export const scheduleTaskReminder = (
  taskTitle: string,
  dueDate: Date,
  reminderMinutes: number
): number => {
  const reminderTime = new Date(dueDate.getTime() - reminderMinutes * 60000);
  const delay = reminderTime.getTime() - Date.now();

  if (delay > 0) {
    return window.setTimeout(() => {
      showNotification('Task Reminder', {
        body: `"${taskTitle}" is due in ${reminderMinutes} minutes`,
        tag: 'task-reminder',
        requireInteraction: true,
      });
    }, delay);
  }

  return -1;
};

export const cancelReminder = (timerId: number): void => {
  if (timerId > 0) {
    clearTimeout(timerId);
  }
};
