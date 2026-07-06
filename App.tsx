import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Linking, Platform } from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';

import SplashScreen from './src/splash/index';
import HomeScreen from './src/homescreen/index';
import { PdfFile } from './src/components/PdfListItem';

export default function App(): React.JSX.Element {
  const [initialPdf, setInitialPdf] = useState<PdfFile | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [showSplash, setShowSplash] = useState<boolean>(true);

  useEffect(() => {
    // 1. Check if the application was woke from an entirely cold state via a PDF intent
    const checkInitialIntent = async () => {
      try {
        const url = await Linking.getInitialURL();
        if (url) {
          await processIncomingIntent(url);
          return;
        }
      } catch (err) {
        console.error('Failed to resolve early launch intent payload:', err);
      } finally {
        setLoading(false);
      }
    };

    checkInitialIntent();

    // 2. Listen for deep-linked file streams if the app was warm-cached in the background
    const subscription = Linking.addEventListener('url', ({ url }) => {
      if (url) processIncomingIntent(url);
    });

    return () => subscription.remove();
  }, []);

  // 3. Central Processing Center for external files
  const processIncomingIntent = async (url: string) => {
    setLoading(true);
    let fileName = 'Shared Document.pdf';
    let accessiblePath = url;

    try {
      const decodedUrl = decodeURIComponent(url);
      const parts = decodedUrl.split('/');
      const parsedName = parts[parts.length - 1];
      if (parsedName && parsedName.toLowerCase().endsWith('.pdf')) {
        fileName = parsedName;
      }

      // Android Sandbox bypass copy operation
      if (Platform.OS === 'android' && url.startsWith('content://')) {
        const destPath = `${ReactNativeBlobUtil.fs.dirs.CacheDir}/${Date.now()}_${fileName}`;
        await ReactNativeBlobUtil.fs.cp(url, destPath);
        accessiblePath = `file://${destPath}`;
      }
    } catch (e) {
      console.error('Failed caching raw deep link stream:', e);
    }

    setInitialPdf({
      name: fileName,
      path: accessiblePath,
      size: null,
    });
    setLoading(false);
  };

  return (
    <View style={styles.container}>
      {showSplash && (
        <SplashScreen 
          isLoading={loading} 
          onAnimationComplete={() => setShowSplash(false)} 
        />
      )}

      {!showSplash && (
        <HomeScreen 
          externalPdfPayload={initialPdf} 
          clearExternalPayload={() => setInitialPdf(null)}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F9FAFB' },
});