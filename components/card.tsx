import { useThemeColor } from '@/hooks/use-theme-color';
import type { Activity, ActivityType } from '@/types/activity';
import { Ionicons } from '@expo/vector-icons';
import { memo } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Animated, { FadeInRight } from 'react-native-reanimated';

const ICON_MAP: Record<ActivityType, keyof typeof Ionicons.glyphMap> = {
  message: 'chatbubble-ellipses',
  call: 'call',
  status: 'notifications',
};

const ACCENT_MAP: Record<ActivityType, 'messageAccent' | 'callAccent' | 'statusAccent'> = {
  message: 'messageAccent',
  call: 'callAccent',
  status: 'statusAccent',
};

function formatTime(timestamp: number) {
  const date = new Date(timestamp);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}.${minutes}`;
}

export const Card = memo(function Card({ item }: { item: Activity }) {
  const cardBg = useThemeColor({}, 'card');
  const textColor = useThemeColor({}, 'text');
  const subtitleColor = useThemeColor({}, 'subtitleText');
  const accentColor = useThemeColor({}, ACCENT_MAP[item.type]);

  return (
    <Animated.View
      entering={FadeInRight.duration(300)}
      style={[styles.card, { backgroundColor: cardBg }]}
    >
      <View style={[styles.avatar, { backgroundColor: accentColor }]}>
        <Ionicons name={ICON_MAP[item.type]} size={18} color="#FFFFFF" />
      </View>
      <View style={styles.content}>
        <Text style={[styles.title, { color: textColor }]} numberOfLines={1}>
          {item.title}
        </Text>
        <Text style={[styles.subtitle, { color: subtitleColor }]} numberOfLines={1}>
          {item.subtitle}
        </Text>
      </View>
      <Text style={[styles.time, { color: subtitleColor }]}>
        {formatTime(item.timestamp)}
      </Text>
    </Animated.View>
  );
});

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    marginHorizontal: 20,
    paddingLeft: 16,
    paddingRight: 6,
    marginBottom: 10,
    borderRadius: 12
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  content: {
    flex: 1,
    marginRight: 12,
  },
  title: {
    fontSize: 14,
    fontWeight: '700',
    lineHeight: 20,
  },
  subtitle: {
    fontSize: 13,
    lineHeight: 18,
    marginTop: 2,
  },
  time: {
    fontSize: 13,
    marginRight: 8,
  },
});
