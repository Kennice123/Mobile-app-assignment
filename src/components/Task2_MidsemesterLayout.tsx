import React, { useState } from 'react';
import { View, Text, Image, ScrollView, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Footer from './Footer';

// The pictures: random images from the internet (picsum.photos)
const coin = { uri: 'https://picsum.photos/seed/coin/200/200' };
const map = { uri: 'https://picsum.photos/seed/map/800/300' };

// The list of stocks. The first 2 show at the start,
// the other 2 only show after pressing "See all".
const stocks = [
  { id: 1, badge: '0.523', text: '15.8% returns in 3 months', image: { uri: 'https://picsum.photos/seed/stock1/600/400' } },
  { id: 2, badge: '0.267', text: '7.5% returns in 9 months', image: { uri: 'https://picsum.photos/seed/stock2/600/400' } },
  { id: 3, badge: '0.411', text: '9.2% returns in 6 months', image: { uri: 'https://picsum.photos/seed/stock3/600/400' } },
  { id: 4, badge: '0.318', text: '11.4% returns in 12 months', image: { uri: 'https://picsum.photos/seed/stock4/600/400' } },
];

// The list of active investments (same idea: 2 at first, 2 more later)
const active = [
  { id: 1, badge: '0.312', invested: '$1,200 invested', gain: '+12.4% returns so far', image: { uri: 'https://picsum.photos/seed/active1/400/300' } },
  { id: 2, badge: '0.185', invested: '$850 invested', gain: '+6.9% returns so far', image: { uri: 'https://picsum.photos/seed/active2/400/300' } },
  { id: 3, badge: '0.274', invested: '$2,000 invested', gain: '+9.3% returns so far', image: { uri: 'https://picsum.photos/seed/active3/400/300' } },
  { id: 4, badge: '0.096', invested: '$500 invested', gain: '+4.1% returns so far', image: { uri: 'https://picsum.photos/seed/active4/400/300' } },
];

export default function Midsemester() {
  const router = useRouter();

  // true = showing all 4, false = showing only 2
  const [showAllStocks, setShowAllStocks] = useState(false);
  const [showAllActive, setShowAllActive] = useState(false);

  // Cut the lists: show 4 if "See all" was pressed, otherwise only 2
  const visibleStocks = showAllStocks ? stocks : stocks.slice(0, 2);
  const visibleActive = showAllActive ? active : active.slice(0, 2);

  return (
    // The whole screen: header on top, body in the middle, footer at the bottom
    <SafeAreaView style={styles.screen}>
      {/* ---------- HEADER ---------- */}
      <View style={styles.header}>
        {/* Back arrow: goes back to the Questions menu */}
        <Pressable style={styles.backButton} onPress={() => router.navigate('/' as any)}>
          <Ionicons name="chevron-back" size={22} color="white" />
        </Pressable>

        <Ionicons name="settings-outline" size={26} color="white" />
      </View>

      {/* ---------- BODY (scrolls) ---------- */}
      <ScrollView style={styles.body} contentContainerStyle={styles.bodyContent}>
        {/* Total investment card */}
        <View style={styles.totalCard}>
          <View>
            <View style={styles.smallRow}>
              <MaterialCommunityIcons name="chevron-double-up" size={14} color="#4ade80" />
              <Text style={styles.greenText}>5.041% aggregated increase</Text>
            </View>
            <Text style={styles.white}>Total investment</Text>
            <Text style={styles.amount}>$4,251.56</Text>
          </View>
          <Image source={coin} style={styles.coin} />
        </View>

        {/* Map */}
        <Image source={map} style={styles.map} />

        {/* Available Stocks */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Available Stocks</Text>
          <Pressable style={styles.seeAll} onPress={() => setShowAllStocks(!showAllStocks)}>
            <Text style={styles.white}>{showAllStocks ? 'Show less ' : 'See all '}</Text>
            <Ionicons name="chevron-forward" size={16} color="white" />
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {visibleStocks.map((item) => (
            <View key={item.id} style={styles.stockCard}>
              <Image source={item.image} style={styles.stockImage} />
              <View style={styles.stockRow}>
                <Text style={styles.stockName}>Millmando</Text>
                <View style={styles.smallRow}>
                  <MaterialCommunityIcons name="chevron-double-up" size={14} color="#4ade80" />
                  <Text style={styles.greenText}>{item.badge}</Text>
                </View>
              </View>
              <Text style={styles.grey}>{item.text}</Text>
            </View>
          ))}
        </ScrollView>

        {/* Active investments */}
        <View style={styles.sectionRow}>
          <Text style={styles.sectionTitle}>Active investments</Text>
          <Pressable style={styles.seeAll} onPress={() => setShowAllActive(!showAllActive)}>
            <Text style={styles.white}>{showAllActive ? 'Show less ' : 'See all '}</Text>
            <Ionicons name="chevron-forward" size={16} color="white" />
          </Pressable>
        </View>

        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {visibleActive.map((item) => (
            <View key={item.id} style={styles.activeCard}>
              <Image source={item.image} style={styles.activeImage} />
              <View style={styles.stockRow}>
                <Text style={styles.activeName}>Millmando</Text>
                <View style={styles.smallRow}>
                  <MaterialCommunityIcons name="chevron-double-up" size={14} color="#4ade80" />
                  <Text style={styles.greenText}>{item.badge}</Text>
                </View>
              </View>
              <Text style={styles.grey}>{item.invested}</Text>
              <Text style={styles.greenText}>{item.gain}</Text>
            </View>
          ))}
        </ScrollView>
      </ScrollView>

      {/* ---------- FOOTER (same footer is used on the Feed page) ---------- */}
      <Footer active="home" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Screen is a column. Header and footer keep their own height,
  // body has flex: 1 so it takes ALL the space left over.
  screen: { flex: 1, backgroundColor: '#0b1310' },

  // Header: row, back arrow on the left and settings icon on the right
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', padding: 12 },
  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: '#24332c', alignItems: 'center', justifyContent: 'center' },

  // Body
  body: { flex: 1, paddingHorizontal: 16 },
  // Empty space at the very end of the scroll, so you can scroll past the last images
  bodyContent: { paddingBottom: 60 },

  // Total card: row, text on the left, coin on the right
  totalCard: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#16211c', borderRadius: 16, padding: 16 },
  amount: { color: 'white', fontSize: 22, fontWeight: 'bold' },
  coin: { width: 100, height: 90 },

  map: { width: '100%', height: 140, borderRadius: 12, marginVertical: 12 },

  // "Available Stocks ........ See all"
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginVertical: 12 },
  sectionTitle: { color: 'white', fontSize: 16 },
  seeAll: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#24332c', paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20 },

  // Stock cards
  stockCard: { width: 250, backgroundColor: '#16211c', borderRadius: 16, padding: 8, marginRight: 12 },
  stockImage: { width: '100%', height: 120, borderRadius: 12 },
  stockRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 8 },
  stockName: { color: 'white', fontSize: 17, fontWeight: 'bold' },

  // Active cards
  activeCard: { width: 210, backgroundColor: '#16211c', borderRadius: 16, padding: 8, marginRight: 12 },
  activeImage: { width: '100%', height: 100, borderRadius: 12 },
  activeName: { color: 'white', fontSize: 16, fontWeight: 'bold' },


  smallRow: { flexDirection: 'row', alignItems: 'center' },
  white: { color: 'white' },
  grey: { color: '#9fb0a8', marginTop: 4 },
  greenText: { color: '#4ade80', fontSize: 12 },
});