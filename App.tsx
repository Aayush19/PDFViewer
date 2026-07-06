import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Linking, Platform, StatusBar } from 'react-native';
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

  // Central Processing Center for external files in App.tsx
  const processIncomingIntent = async (url: string) => {
    setLoading(true);
    let resolvedExactName = 'Document.pdf';
    let cleanAccessiblePath = url;

    try {
      const decodedUrl = decodeURIComponent(url);

      if (Platform.OS === 'android' && url.startsWith('content://')) {
        // 1. First, extract the system's dynamic metadata token using stat on the intent link
        // This queries the ContentProvider display name column immediately!
        try {
          const contentMetadata = await ReactNativeBlobUtil.fs.stat(url);
          if (contentMetadata && contentMetadata.filename) {
            resolvedExactName = contentMetadata.filename;
          }
        } catch {
          console.log('Skipping standard cursor table read, falling back to pattern parsing...');
        }

        // 2. Fallback: Parse string fragments if the system cursor is protected
        if (resolvedExactName === 'Document.pdf' || !resolvedExactName) {
          const chunks = decodedUrl.split('/');
          const finalChunk = chunks[chunks.length - 1].split('?')[0];
          if (finalChunk && finalChunk.toLowerCase().endsWith('.pdf')) {
            resolvedExactName = finalChunk;
          }
        }

        // 3. Ensure the filename extension is clean
        if (!resolvedExactName.toLowerCase().endsWith('.pdf')) {
          resolvedExactName += '.pdf';
        }

        // 4. CRITICAL FIX: Direct target path binding matching the original exact name
        // NO timestamps, NO Date.now(), NO random ID strings!
        const targetStaticPath = `${ReactNativeBlobUtil.fs.dirs.CacheDir}/${resolvedExactName}`;

        // 5. Deduplication & Clean Overwrite
        // If "sample.pdf" already exists in our app cache, we delete it first
        const alreadyExists = await ReactNativeBlobUtil.fs.exists(targetStaticPath);
        if (alreadyExists) {
          await ReactNativeBlobUtil.fs.unlink(targetStaticPath);
        }

        // Copy the newly updated stream directly into that same exact target slot
        await ReactNativeBlobUtil.fs.cp(url, targetStaticPath);
        cleanAccessiblePath = `file://${targetStaticPath}`;

      } else {
        // --- iOS Normal Direct URL Handler ---
        const parts = decodedUrl.split('/');
        const parsedName = parts[parts.length - 1];
        if (parsedName && parsedName.toLowerCase().endsWith('.pdf')) {
          resolvedExactName = parsedName;
        }
      }
    } catch (globalError) {
      console.error('Intent synchronization failure:', globalError);
    }

    // Set the state parameters cleanly
    setInitialPdf({
      name: resolvedExactName, // Always "sample.pdf"
      path: cleanAccessiblePath, // Always "file:///.../CacheDir/sample.pdf"
      size: null,
    });
    setLoading(false);
  };

  return (
    <View style={styles.container}>
    <StatusBar barStyle="dark-content" backgroundColor="#F9FAFB" />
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