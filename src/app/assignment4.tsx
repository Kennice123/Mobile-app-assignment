import React from 'react';
import { View } from 'react-native';
// To show the BEFORE version, change the file name below to Task4_Before_Hardcoded
import { Badge, Button, Card } from '../components/Task4_ThemedComponents';

// Assignment 4 page: shows the themed components
export default function Assignment4() {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 24, gap: 16, backgroundColor: '#f2f2f2' }}>
      <Card title="Themed card">
        <Badge text="Active" />
      </Card>
      <Button label="Themed button" />
    </View>
  );
}