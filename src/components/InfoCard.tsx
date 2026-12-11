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
    width: '46.5%',
    minHeight: 158,
    borderRadius: 8,
    paddingVertical: 18,
    paddingHorizontal: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  icon: {
    width: 58,
    height: 58,
    tintColor: '#FFFFFF',
    marginBottom: 14,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '700',
    textAlign: 'center',
  },
  subtitle: {
    color: '#FFFFFF',
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 3,
  },
});
