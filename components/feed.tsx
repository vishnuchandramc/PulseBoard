import { useCallback } from 'react';
import { StyleSheet } from 'react-native';
import Animated, { LinearTransition } from 'react-native-reanimated';
import { Card } from '@/components/card';
import type { Activity } from '@/types/activity';

interface FeedProps {
  items: Activity[];
}

export function Feed({ items }: FeedProps) {
  const renderItem = useCallback(
    ({ item }: { item: Activity }) => <Card item={item} />,
    [],
  );

  const keyExtractor = useCallback((item: Activity) => item.id, []);

  return (
    <Animated.FlatList
      data={items}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      itemLayoutAnimation={LinearTransition}
      maintainVisibleContentPosition={{ minIndexForVisible: 0 }}
      contentContainerStyle={styles.list}
      windowSize={11}
      maxToRenderPerBatch={10}
    />
  );
}

const styles = StyleSheet.create({
  list: {
    paddingVertical: 8,
  },
});
