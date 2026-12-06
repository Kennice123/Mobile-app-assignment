import React, { useState } from 'react';
import { View, Text, ScrollView, FlatList, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

// Make a list of 1000 items: [{ id: '1', title: 'Item 1' }, ...]
const items = [];
for (let i = 1; i <= 1000; i++) {
  items.push({ id: String(i), title: 'Item ' + i });
}

// One row on the screen
function Row({ title }: { title: string }) {
  return (
    <View style={styles.row}>
      <Text style={styles.rowText}>{title}</Text>
    </View>
  );
}

export default function ListPerformance() {
  // Remembers which list is showing: 'scroll' or 'flat'
  const [mode, setMode] = useState('scroll');

  return (
    <SafeAreaView style={styles.container}>
      {/* Two buttons to switch between the lists */}
      <View style={styles.buttons}>
        <Pressable
          style={[styles.button, mode === 'scroll' && styles.buttonActive]}
          onPress={() => setMode('scroll')}
        >
          <Text style={styles.buttonText}>ScrollView</Text>
        </Pressable>

        <Pressable
          style={[styles.button, mode === 'flat' && styles.buttonActive]}
          onPress={() => setMode('flat')}
        >
          <Text style={styles.buttonText}>FlatList</Text>
        </Pressable>
      </View>

      {/* Show one list depending on the button picked */}
      {mode === 'scroll' ? (
        // ScrollView draws ALL 1000 rows at once
        <ScrollView>
          {items.map((item) => (
            <Row key={item.id} title={item.title} />
          ))}
        </ScrollView>
      ) : (
        // FlatList only draws the rows you can see
        <FlatList
          data={items}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => <Row title={item.title} />}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: 'white' },
  buttons: { flexDirection: 'row', justifyContent: 'center', padding: 12 },
  button: { backgroundColor: '#ddd', paddingVertical: 8, paddingHorizontal: 16, marginHorizontal: 6, borderRadius: 20 },
  buttonActive: { backgroundColor: '#8bc34a' },
  buttonText: { fontSize: 16 },
  row: { height: 60, justifyContent: 'center', paddingHorizontal: 16, borderBottomWidth: 1, borderColor: '#eee' },
  rowText: { fontSize: 16 },
});