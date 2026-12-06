import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

// The four buttons: the text and the page each one opens
const buttons = [
  { label: 'Question 1', page: '/assignment1' },
  { label: 'Question 2', page: '/assignment2' },
  { label: 'Question 3', page: '/assignment3' },
  { label: 'Question 4', page: '/assignment4' },
];

export default function Menu() {
  const router = useRouter();

  return (
    <SafeAreaView style={styles.screen}>
      <Text style={styles.heading}>MOBILE APPLICATION ASSIGNMENT</Text>

      {/* One button for each item in the list above */}
      {buttons.map((item) => (
        <Pressable
          key={item.label}
          style={styles.button}
          onPress={() => router.push(item.page as any)}
        >
          <Text style={styles.buttonText}>{item.label}</Text>
        </Pressable>
      ))}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#f5f6fa', padding: 20 },
  heading: { fontSize: 24, fontWeight: 'bold', marginTop: 40, marginBottom: 30 },
  button: { backgroundColor: 'black', height: 70, borderRadius: 24, justifyContent: 'center', paddingHorizontal: 20, marginBottom: 16},
  buttonText: { color: 'white', fontSize: 22},
});