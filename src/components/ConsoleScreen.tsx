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
        <Text accessibilityRole="header" style={styles.sectionTitle}>
          {content.historyTitle}
        </Text>
        <View style={styles.consoleImageFrame}>
          <Image
            source={visuals.consoleImage}
            accessibilityLabel={`Foto do console ${content.tabTitle}`}
            style={styles.consoleImage}
            resizeMode="contain"
          />
        </View>
        {content.historyParagraphs.map((paragraph, index) => (
          <Text
            key={`history-${index}`}
            style={[
              styles.paragraph,
              index === content.historyParagraphs.length - 1 &&
                styles.lastParagraph,
            ]}
          >
            {paragraph}
          </Text>
        ))}
      </View>

      <View style={styles.section}>
        <Text accessibilityRole="header" style={styles.sectionTitle}>
          {content.specs.title}
        </Text>
        <Text style={[styles.paragraph, styles.gridIntro]}>
          {content.specs.subtitle}
        </Text>
        <InfoCardGrid items={specCards} cardColor={visuals.themeColor} />
      </View>

      <View style={styles.section}>
        <Text accessibilityRole="header" style={styles.sectionTitle}>
          {content.game.title}
        </Text>
        {content.game.paragraphs.map((paragraph, index) => (
          <Text
            key={`game-${index}`}
            style={[
              styles.paragraph,
              index === content.game.paragraphs.length - 1 && styles.gridIntro,
            ]}
          >
            {paragraph}
          </Text>
        ))}
        <InfoCardGrid items={gameMetricCards} cardColor={visuals.themeColor} />
      </View>

      <View style={styles.lastSection}>
        <Text accessibilityRole="header" style={styles.sectionTitle}>
          {content.conclusion.title}
        </Text>
        <Text style={[styles.paragraph, styles.lastParagraph]}>
          {content.conclusion.text}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#F2F2F2',
  },
  contentContainer: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 32,
  },
  section: {
    marginBottom: 24,
  },
  lastSection: {
    marginBottom: 8,
  },
  sectionTitle: {
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '700',
    color: '#1F1F1F',
    textAlign: 'center',
    marginBottom: 16,
  },
  consoleImageFrame: {
    width: '100%',
    height: 224,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    borderWidth: StyleSheet.hairlineWidth,
    borderColor: '#E5E5E5',
    padding: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  consoleImage: {
    width: '100%',
    height: '100%',
  },
  paragraph: {
    fontSize: 14,
    lineHeight: 22,
    color: '#262626',
    marginBottom: 14,
  },
  gridIntro: {
    marginBottom: 14,
  },
  lastParagraph: {
    marginBottom: 0,
  },
});
