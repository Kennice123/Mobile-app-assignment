import { Stack } from 'expo-router';
import React from 'react';

export default function RootLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Questions' }} />
      <Stack.Screen name="assignment1" options={{ title: 'Question 1' }} />
      {/* Assignment 2 and Feed have their own design, so no top bar */}
      <Stack.Screen name="assignment2" options={{ headerShown: false }} />
      <Stack.Screen name="assignment3" options={{ title: 'Question 3' }} />
      <Stack.Screen name="assignment4" options={{ title: 'Question 4' }} />
      <Stack.Screen name="feed" options={{ headerShown: false }} />
    </Stack>
  );
}