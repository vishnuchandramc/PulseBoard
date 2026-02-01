import { Feed } from '@/components/feed';
import { ThemedView } from '@/components/themed-view';
import { useActivity } from '@/hooks/use-activity';
import { useThemeColor } from '@/hooks/use-theme-color';
import { Ionicons } from '@expo/vector-icons';
import { StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export function FeedScreen() {
  const { items } = useActivity();
  const insets = useSafeAreaInsets();
  const textColor = useThemeColor({}, 'text');
  const sectionColor = useThemeColor({}, 'sectionHeader');

  return (
    <ThemedView style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <Ionicons name="arrow-back" size={22} color={textColor} />
        <Text style={[styles.headerTitle, { color: textColor }]}>Notifications</Text>
      </View>
      <Feed items={items} />
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 8,
    paddingBottom: 12,
    gap: 12,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
  },
  sectionHeader: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  sectionText: {
    fontSize: 13,
    fontWeight: '500',
    letterSpacing: 0.5,
  },
});
