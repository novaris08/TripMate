
import { PropsWithChildren } from 'react';
import {
  SafeAreaView,
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { Spacing } from '@/constants/theme';
import { ThemedText } from './themed-text';
import { ThemedView } from './themed-view';

type ScreenLayoutProps = PropsWithChildren<{
  title: string;
  subtitle: string;
}>;

export function ScreenLayout({
  title,
  subtitle,
  children,
}: ScreenLayoutProps) {
  return (
    <ThemedView type="background" style={styles.container}>
      <SafeAreaView style={styles.safeArea}>
        <ScrollView
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.header}>
            <ThemedText type="title">{title}</ThemedText>
            <ThemedText type="default" themeColor="textSecondary">
              {subtitle}
            </ThemedText>
          </View>

          <View style={styles.content}>
            {children}
          </View>
        </ScrollView>
      </SafeAreaView>
    </ThemedView>
  );
}

export function ScreenCard({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <ThemedView type="backgroundElement" style={styles.card}>
      <ThemedText type="subtitle">{title}</ThemedText>

      <ThemedText type="default" themeColor="textSecondary">
        {description}
      </ThemedText>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  safeArea: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    padding: Spacing.four,
    paddingBottom: 120,
  },

  header: {
    gap: Spacing.two,
    marginBottom: Spacing.five,
  },

  content: {
    gap: Spacing.three,
  },

  card: {
    padding: Spacing.four,
    borderRadius: Spacing.three,
    gap: Spacing.two,
  },
});
