"use client"

import { useState, useEffect, useCallback } from 'react';

export interface Notification {
  id: string;
  type: 'comment' | 'reply' | 'like';
  targetId: string;
  targetType: string;
  fromUser: string;
  createdAt: string;
  read: boolean;
}

export function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);

  // 加载通知
  const loadNotifications = useCallback(() => {
    const stored = localStorage.getItem('notifications');
    if (stored) {
      const parsed = JSON.parse(stored);
      setNotifications(parsed);
      setUnreadCount(parsed.filter((n: Notification) => !n.read).length);
    }
  }, []);

  useEffect(() => {
    loadNotifications();

    // 监听新通知事件
    const handleNewNotification = () => {
      loadNotifications();
    };

    window.addEventListener('newNotification', handleNewNotification);
    
    // 定时检查新通知
    const interval = setInterval(loadNotifications, 5000);

    return () => {
      window.removeEventListener('newNotification', handleNewNotification);
      clearInterval(interval);
    };
  }, [loadNotifications]);

  // 标记通知为已读
  const markAsRead = useCallback((notificationId: string) => {
    const stored = localStorage.getItem('notifications');
    if (stored) {
      const parsed: Notification[] = JSON.parse(stored);
      const updated = parsed.map(n => 
        n.id === notificationId ? { ...n, read: true } : n
      );
      localStorage.setItem('notifications', JSON.stringify(updated));
      setNotifications(updated);
      setUnreadCount(updated.filter(n => !n.read).length);
    }
  }, []);

  // 标记所有通知为已读
  const markAllAsRead = useCallback(() => {
    const stored = localStorage.getItem('notifications');
    if (stored) {
      const parsed: Notification[] = JSON.parse(stored);
      const updated = parsed.map(n => ({ ...n, read: true }));
      localStorage.setItem('notifications', JSON.stringify(updated));
      setNotifications(updated);
      setUnreadCount(0);
    }
  }, []);

  // 删除通知
  const deleteNotification = useCallback((notificationId: string) => {
    const stored = localStorage.getItem('notifications');
    if (stored) {
      const parsed: Notification[] = JSON.parse(stored);
      const updated = parsed.filter(n => n.id !== notificationId);
      localStorage.setItem('notifications', JSON.stringify(updated));
      setNotifications(updated);
      setUnreadCount(updated.filter(n => !n.read).length);
    }
  }, []);

  return {
    notifications,
    unreadCount,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    refresh: loadNotifications
  };
}
