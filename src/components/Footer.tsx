import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';

// This footer is used on BOTH pages (Home and Feed).
// "active" tells it which tab to light up in white.
export default function Footer({ active }: { active: 'home' | 'energy' | 'invest' | 'feed' }) {
  const router = useRouter();

  // Colour of a tab: white if it is the active one, grey if not
  const colorOf = (name: string) => (name === active ? 'white' : '#9fb0a8');

  return (
    <View style={styles.footer}>
      {/* HOME: go back to the home page */}
      <Pressable style={styles.tab} onPress={() => router.navigate('/assignment2' as any)}>
        <MaterialCommunityIcons name="view-dashboard-outline" size={26} color={colorOf('home')} />
        <Text style={{ color: colorOf('home') }}>Home</Text>
      </Pressable>

      <Pressable style={styles.tab}>
        <MaterialCommunityIcons name="flash-outline" size={26} color={colorOf('energy')} />
        <Text style={{ color: colorOf('energy') }}>Energy</Text>
      </Pressable>

      <Pressable style={styles.tab}>
        <MaterialCommunityIcons name="pine-tree" size={26} color={colorOf('invest')} />
        <Text style={{ color: colorOf('invest') }}>Invest</Text>
      </Pressable>

      {/* FEED: go to the feed page */}
      <Pressable style={styles.tab} onPress={() => router.navigate('/feed' as any)}>
        <MaterialCommunityIcons name="card-text-outline" size={26} color={colorOf('feed')} />
        <Text style={{ color: colorOf('feed') }}>Feed</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  // Row, 4 tabs spread evenly
  footer: { flexDirection: 'row', justifyContent: 'space-around', backgroundColor: '#16211c', paddingVertical: 14 },
  tab: { alignItems: 'center' },
});