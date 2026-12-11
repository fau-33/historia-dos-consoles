import { Image, StyleSheet, Text, View } from 'react-native';
import type { ImageSourcePropType } from 'react-native';

export interface InfoCardProps {
  icon: ImageSourcePropType;
  title: string;
  subtitle: string;
  backgroundColor: string;
}

export function InfoCard({ icon, title, subtitle, backgroundColor }: InfoCardProps) {
  return (
    <View style={[styles.card, { backgroundColor }]}>
      <Image source={icon} style={styles.icon} resizeMode="contain" />
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.subtitle}>{subtitle}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '47%',
    minHeight: 152,
    borderRadius: 8,
    paddingVertical: 18,
    paddingHorizontal: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 56,
    height: 56,
    tintColor: '#FFFFFF',
    marginBottom: 14,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '400',
    textAlign: 'center',
    marginTop: 3,
  },
});
