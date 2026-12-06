import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { theme } from '../theme/theme';

// ---------- Component 1: Button ----------
// BEFORE (hardcoded):
//   backgroundColor: '#2e7d32', padding: 16, borderRadius: 12
// AFTER: the values come from theme
export function Button({ label }: { label: string }) {
  return (
    <Pressable style={styles.button}>
      <Text style={styles.buttonText}>{label}</Text>
    </Pressable>
  );
}

// ---------- Component 2: Card ----------
// BEFORE (hardcoded):
//   backgroundColor: 'white', padding: 16, borderRadius: 12
// AFTER: the values come from theme
export function Card({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <View style={styles.card}>
      <Text style={styles.cardTitle}>{title}</Text>
      {children}
    </View>
  );
}

// ---------- Component 3: Badge ----------
// BEFORE (hardcoded):
//   backgroundColor: '#4caf50', borderRadius: 999, fontSize: 12
// AFTER: the values come from theme
export function Badge({ text }: { text: string }) {
  return (
    <View style={styles.badge}>
      <Text style={styles.badgeText}>{text}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: theme.colors.primary,
    padding: theme.spacing.medium,
    borderRadius: theme.radius.medium,
    alignItems: 'center',
  },
  buttonText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.normal,
  },

  card: {
    backgroundColor: theme.colors.white,
    padding: theme.spacing.medium,
    borderRadius: theme.radius.medium,
  },
  cardTitle: {
    color: theme.colors.text,
    fontSize: theme.fontSize.title,
    marginBottom: theme.spacing.small,
  },

  badge: {
    alignSelf: 'flex-start',
    backgroundColor: theme.colors.success,
    paddingVertical: 4,
    paddingHorizontal: theme.spacing.small,
    borderRadius: theme.radius.round,
  },
  badgeText: {
    color: theme.colors.white,
    fontSize: theme.fontSize.small,
  },
});