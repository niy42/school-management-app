import { useState } from 'react';

export interface Notification {
  id: number;
  title: string;
  text: string;
  read: boolean;
  time: string;
}

export default function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: 1,
      title: 'Late Arrival Alert',
      text: 'Emma Thompson arrived 20 minutes late today.',
      time: 'Today at 7:41 AM',
      read: false,
    },
    {
      id: 2,
      title: 'Payment Overdue',
      text: 'Rodriguez family tuition payment is 5 days overdue.',
      time: 'Today at 7:41 AM',

      read: false,
    },
    {
      id: 3,
      title: 'New Enrollment',
      text: 'Oliver Martinez has been enrolled in Busy Bees Room.',
      time: 'Today at 7:41 AM',

      read: true,
    },
    {
      id: 4,
      title: 'Message from Parent',
      text: 'Lisa Chen sent a message about Sophia’s medication.',
      time: 'Yesterday at 10:12 AM',

      read: true,
    },
    {
      id: 5,
      title: 'New Enrollment',
      text: 'Oliver Martinez has been enrolled in Busy Bees Room.',
      time: 'Yesterday at 10:12 AM',
      read: true,
    },
    {
      id: 6,
      title: 'Message from Parent',
      text: 'Lisa Chen sent a message about Sophia’s medication.',
      time: 'Yesterday at 10:12 AM',
      read: true,
    },
  ]);

  // Remove a notification
  const removeNotification = (id: number) => {
    setNotifications((prev) => prev.filter((n) => n.id !== id));
  };

  // Mark as read
  const markAsRead = (id: number) => {
    setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
  };

  // Mark all as read
  const markAllAsRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return {
    notifications,
    removeNotification,
    markAsRead,
    markAllAsRead,
  };
}
