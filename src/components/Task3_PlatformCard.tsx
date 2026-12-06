import React from 'react';
import { View, Text, Platform, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// A card that shows a shadow on both iOS and Android
function Card({ title, message }: { title: string; message: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

export default function PlatformCardScreen() {
  return (
    <SafeAreaView style={styles.screen}>
      <Card title="Shadow Card" message={'Running on: ' + Platform.OS} />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, justifyContent: 'center', padding: 24, backgroundColor: '#f2f2f2' },

  card: {
    backgroundColor: 'white', // the shadow needs a solid background colour
    borderRadius: 12,
    padding: 16,

    // Platform.select picks the styles that match the phone being used
    ...Platform.select({
      // iPhone: uses the four "shadow" properties
      ios: {
        shadowColor: 'black',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.25,
        shadowRadius: 6,
      },
      // Android: only understands "elevation"
      android: {
        elevation: 8,
      },
    }),
  },

  title: { fontSize: 18, fontWeight: 'bold' },
  message: { marginTop: 4, color: 'grey' },
});