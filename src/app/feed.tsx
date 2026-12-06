import React from 'react';
import { View, Text, ImageBackground, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import Footer from '../components/Footer';

// A random picture from the internet
const picture = { uri: 'https://picsum.photos/seed/feedpage/800/1400' };

export default function FeedScreen() {
  const router = useRouter();

  // Back arrow: go back to the page before (home).
  // If there is no page before, go to home directly.
  const goBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/assignment2' as any);
    }
  };

  return (
    <SafeAreaView style={styles.screen}>
      {/* ImageBackground = a picture with other things placed on top of it */}
      <ImageBackground source={picture} style={styles.card} imageStyle={styles.cardPicture}>
        {/* Dark layer over the picture. It is a ROW: [left column] [line on the right] */}
        <View style={styles.darkLayer}>
          {/* Left column: arrow at the top, title at the bottom */}
          <View style={styles.leftColumn}>
            <Pressable style={styles.backButton} onPress={goBack}>
              <Ionicons name="chevron-back" size={22} color="white" />
            </Pressable>

            <Text style={styles.title}>Creating energy hurricanes in the environment.</Text>
          </View>

          {/* Right column: a faint long line with a short white bar at the top */}
          <View style={styles.track}>
            <View style={styles.thumb} />
          </View>
        </View>
      </ImageBackground>

      <Footer active="feed" />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  // Column: the card on top, the footer at the bottom
  screen: { flex: 1, backgroundColor: '#0b1310' },

  // flex: 1 = take all the space that is left above the footer
  card: { flex: 1, margin: 12, borderRadius: 24, overflow: 'hidden', backgroundColor: '#1c2a24' },
  cardPicture: { borderRadius: 24 },

  // Row: left column takes the free space, the line sits on the right
  darkLayer: { flex: 1, flexDirection: 'row', padding: 16, paddingRight: 8, backgroundColor: 'rgba(0,0,0,0.3)' },

  // Column: space-between pushes the arrow to the top and the title to the bottom
  leftColumn: { flex: 1, justifyContent: 'space-between', alignItems: 'flex-start' },

  backButton: { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(0,0,0,0.5)', alignItems: 'center', justifyContent: 'center' },

  // paddingRight keeps the text narrow so it breaks into lines like the design
  title: { color: 'white', fontSize: 36, fontWeight: 'bold', marginBottom: 12, paddingRight: 62 },

  // The line: marginTop and marginBottom decide where it starts and ends
  track: { width: 3, marginTop: 99, marginBottom: 24, borderRadius: 2, backgroundColor: 'rgba(255,255,255,0.35)' },
  // Short white bar at the top of the line
  thumb: { width: 3, height: 35, borderRadius: 2, backgroundColor: 'white' },
});