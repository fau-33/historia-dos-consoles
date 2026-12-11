import { StyleSheet, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

import { InfoCard } from './InfoCard';

export interface InfoCardGridItem {
  key: string;
  icon: ImageSourcePropType;
  title: string;
  subtitle: string;
}

export interface InfoCardGridProps {
  items: InfoCardGridItem[];
  cardColor: string;
}

export function InfoCardGrid({ items, cardColor }: InfoCardGridProps) {
  return (
    <View style={styles.grid}>
      {items.map((item) => (
        <InfoCard
          key={item.key}
          icon={item.icon}
          title={item.title}
          subtitle={item.subtitle}
          backgroundColor={cardColor}
        />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  grid: {
    width: '100%',
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 16,
    marginTop: 4,
    marginBottom: 8,
  },
});
