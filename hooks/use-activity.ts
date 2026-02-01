import { useAppState } from '@/hooks/use-app-state';
import type { Activity, ActivityType } from '@/types/activity';
import * as Haptics from 'expo-haptics';
import { useCallback, useEffect, useRef, useState } from 'react';

function uid() {
  return Date.now().toString();
}

const ACTIVITIES: Record<ActivityType, { title: string; subtitle: string }[]> = {
  message: [
    { title: 'new message', subtitle: 'Tap to see more' },
    { title: 'message from Policybazaar', subtitle: 'Reniew your car insurance' },
    { title: 'third messge', subtitle: '3 new messages' },
    { title: 'test message', subtitle: 'Test msg' },
    { title: 'received message', subtitle: 'Tap to see' },
  ],
  call: [
    { title: 'Missed call DAD', subtitle: '2 min ago' },
    { title: 'Missed call MOM', subtitle: '3 min ago' },
    { title: 'New miss call', subtitle: 'Tap to call back' },
    { title: 'conference call', subtitle: '5 participants' },
    { title: 'Spam call', subtitle: 'block' },
  ],
  status: [
    { title: 'Download successfully', subtitle: 'resume_vishnu.pdf' },
    { title: 'One recruiter shown interested to you profile', subtitle: 'tap to see more' },
    { title: 'Salary credited', subtitle: 'Tap to open' },
    { title: 'Zomato delivery successfull', subtitle: 'Paid via cred' },
    { title: 'Recommended React native jobs for you', subtitle: 'tap to see more' },
  ],
};

const TYPES = Object.keys(ACTIVITIES) as ActivityType[];

function randomActivity(): Activity {
  const type = TYPES[Math.floor(Math.random() * TYPES.length)];
  const entries = ACTIVITIES[type];
  const entry = entries[Math.floor(Math.random() * entries.length)];
  return {
    id: uid(),
    type,
    title: entry.title,
    subtitle: entry.subtitle,
    timestamp: Date.now(),
  };
}

export function useActivity() {
  const [items, setItems] = useState<Activity[]>([]);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const activeRef = useRef(true);
  const isActive = useAppState();

  useEffect(() => {
    activeRef.current = isActive;
  }, [isActive]);

  const scheduleNext = useCallback(() => {
    timeoutRef.current = setTimeout(() => {
      if (!activeRef.current) return;
      const item = randomActivity();
      setItems((prev) => [item, ...prev].slice(0, 100));
      if (process.env.EXPO_OS === 'ios') {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      }
      scheduleNext();
    }, 3000);
  }, []);

  useEffect(() => {
    if (isActive) {
      scheduleNext();
    }
    return () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    };
  }, [isActive, scheduleNext]);

  return { items };
}
