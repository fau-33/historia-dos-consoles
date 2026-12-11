import { Image, ScrollView, StyleSheet, Text, View } from 'react-native';

import {
  CONSOLE_VISUALS,
  GAME_METRIC_ICONS,
  SPEC_ICONS,
} from '../data/consoleAssets';
import { CONSOLES_CONTENT } from '../data/consolesContent';
import type { ConsoleId } from '../data/consolesContent';
import { InfoCardGrid } from './InfoCardGrid';

export interface ConsoleScreenProps {
  consoleId: ConsoleId;
}

export function ConsoleScreen({ consoleId }: ConsoleScreenProps) {
  const content = CONSOLES_CONTENT[consoleId];
  const visuals = CONSOLE_VISUALS[consoleId];

  const specCards = content.specs.items.map((spec) => ({
    key: spec.id,
    icon: SPEC_ICONS[spec.id],
    title: spec.title,
    subtitle: spec.subtitle,
  }));

  const gameMetricCards = content.game.metrics.map((metric) => ({
    key: metric.id,
    icon: GAME_METRIC_ICONS[metric.id],
    title: metric.title,
    subtitle: metric.subtitle,
  }));

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{content.historyTitle}</Text>
        <View style={styles.consoleImageFrame}>
          <Image
            source={visuals.consoleImage}
            style={styles.consoleImage}
            resizeMode="contain"
          />
        </View>
        {content.historyParagraphs.map((paragraph, index) => (
          <Text key={`history-${index}`} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{content.specs.title}</Text>
        <Text style={styles.paragraph}>{content.specs.subtitle}</Text>
        <InfoCardGrid items={specCards} cardColor={visuals.themeColor} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{content.game.title}</Text>
        {content.game.paragraphs.map((paragraph, index) => (
          <Text key={`game-${index}`} style={styles.paragraph}>
            {paragraph}
          </Text>
        ))}
        <InfoCardGrid items={gameMetricCards} cardColor={visuals.themeColor} />
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>{content.conclusion.title}</Text>
        <Text style={styles.paragraph}>{content.conclusion.text}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 28,
  },
  section: {
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1A1A1A',
    textAlign: 'center',
    marginBottom: 14,
  },
  consoleImageFrame: {
    width: '100%',
    height: 220,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 16,
  },
  consoleImage: {
    width: '100%',
    height: '100%',
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 21,
    color: '#333333',
    marginBottom: 12,
  },
});
