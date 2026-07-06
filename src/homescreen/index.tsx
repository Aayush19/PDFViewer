import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  BackHandler,
  FlatList,
  Platform,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import ReactNativeBlobUtil from 'react-native-blob-util';
import DocumentPicker from 'react-native-document-picker';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Header } from '../components/Header';
import { PdfCanvasViewer } from '../components/PdfCanvasViewer';
import { PdfFile, PdfListItem } from '../components/PdfListItem';
import { SearchBar } from '../components/SearchBar';
import { styles } from './styles';
import { strings } from '../utils/strings';

interface HomeScreenProps {
  externalPdfPayload: PdfFile | null;
  clearExternalPayload: () => void;
}

export default function HomeScreen({
  externalPdfPayload,
  clearExternalPayload,
}: HomeScreenProps): React.JSX.Element {
  const [pdfFiles, setPdfFiles] = useState<PdfFile[]>([]);
  const [selectedPdf, setSelectedPdf] = useState<PdfFile | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isExternalLaunch, setIsExternalLaunch] = useState<boolean>(false);

  // 1. Catch the initial intent if App.tsx passes it down on mount
  useEffect(() => {
    if (externalPdfPayload) {
      setIsExternalLaunch(true);
      setSelectedPdf(externalPdfPayload);

      // Keep list history clean by prepending the external file to our active list array
      setPdfFiles(prev => [
        externalPdfPayload,
        ...prev.filter(f => f.path !== externalPdfPayload.path),
      ]);
    } else {
      loadSandboxPdfs();
    }
  }, [externalPdfPayload]);

  // 2. Hardware Back Button Interceptor for Android
  useEffect(() => {
    const onHardwareBackPress = () => {
      if (selectedPdf) {
        handleBackNavigation();
        return true;
      }
      return false;
    };

    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      onHardwareBackPress,
    );
    return () => subscription.remove();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedPdf, isExternalLaunch]);

  const handleBackNavigation = () => {
    if (isExternalLaunch && Platform.OS === 'android') {
      BackHandler.exitApp();
    } else {
      setSelectedPdf(null);
      setIsExternalLaunch(false);
      clearExternalPayload(); // Tells App.tsx this stream is finished
    }
  };

  const loadSandboxPdfs = async () => {
    setLoading(true);
    try {
      const sandboxDir =
        Platform.OS === 'ios'
          ? ReactNativeBlobUtil.fs.dirs.DocumentDir
          : ReactNativeBlobUtil.fs.dirs.CacheDir;

      const files = await ReactNativeBlobUtil.fs.lstat(sandboxDir);
      const cached = files
        .filter(f => f.filename.toLowerCase().endsWith('.pdf'))
        .map(f => ({
          name: f.filename,
          path: f.path,
          size:
            f.size != null
              ? typeof f.size === 'string'
                ? parseInt(f.size, 10)
                : f.size
              : null,
        }));
      if (cached.length > 0) setPdfFiles(cached);
    } catch (e) {
      console.log('Skipping cached storage sync checks:', e);
    } finally {
      setLoading(false);
    }
  };

  const syncSystemDirectory = async () => {
    setLoading(true);
    try {
      if (Platform.OS === 'ios') {
        const files = await ReactNativeBlobUtil.fs.lstat(
          ReactNativeBlobUtil.fs.dirs.DocumentDir,
        );
        const discovered = files
          .filter(f => f.filename.toLowerCase().endsWith('.pdf'))
          .map(f => ({
            name: f.filename,
            path: f.path,
            size:
              f.size != null
                ? typeof f.size === 'string'
                  ? parseInt(f.size, 10)
                  : f.size
                : null,
          }));
        setPdfFiles(discovered);
        return;
      }

      const folderUriResponse = await DocumentPicker.pickDirectory();
      if (folderUriResponse && folderUriResponse.uri) {
        const results = await DocumentPicker.pick({
          type: [DocumentPicker.types.pdf],
          allowMultiSelection: true,
          copyTo: 'cachesDirectory',
        });

        const autoParsedList: PdfFile[] = results.map(file => ({
          name: file.name ?? 'Imported File.pdf',
          path: file.fileCopyUri ?? file.uri,
          size: file.size,
        }));

        setPdfFiles(prev => {
          const combined = [...autoParsedList, ...prev];
          return combined.filter(
            (v, i, a) => a.findIndex(t => t.path === v.path) === i,
          );
        });
      }
    } catch (err) {
      if (!DocumentPicker.isCancel(err)) {
        Alert.alert(
          'Sync Blocked',
          'The engine could not read the chosen folder context.',
        );
      }
    } finally {
      setLoading(false);
    }
  };

  const filteredPdfFiles = useMemo(() => {
    if (!searchQuery.trim()) return pdfFiles;
    return pdfFiles.filter(file =>
      file.name.toLowerCase().includes(searchQuery.toLowerCase()),
    );
  }, [searchQuery, pdfFiles]);

  return (
    <SafeAreaView style={styles.container}>
      {selectedPdf ? (
        <PdfCanvasViewer
          file={selectedPdf}
          onBack={handleBackNavigation}
          isExternalLaunch={isExternalLaunch}
        />
      ) : (
        <View style={styles.flexContainer}>
          <Header
            title={strings.PDF_VIEWER}
            actionLabel="🔄 Fetch"
            onActionPress={syncSystemDirectory}
          />
          <SearchBar value={searchQuery} onChangeText={setSearchQuery} />

          {loading ? (
            <View style={styles.centerContainer}>
              <ActivityIndicator size="large" color="#4F46E5" />
              <Text style={styles.loaderText}>
                {strings.UPDATING_DOCUMENT_INDEX}
              </Text>
            </View>
          ) : filteredPdfFiles.length === 0 ? (
            <View style={styles.centerContainer}>
              <Text style={styles.emptyText}>
                {searchQuery
                  ? strings.NO_DOCUMENTS_MATCH_SEARCH
                  : strings.NO_LOCAL_PDF_DOCUMENTS}
              </Text>
              {!searchQuery && (
                <TouchableOpacity
                  style={styles.refreshButton}
                  onPress={syncSystemDirectory}
                >
                  <Text style={styles.refreshButtonText}>
                    {strings.SYNC_AUTOMATED_ENGINE}
                  </Text>
                </TouchableOpacity>
              )}
            </View>
          ) : (
            <FlatList
              data={filteredPdfFiles}
              keyExtractor={item => item.path}
              contentContainerStyle={styles.listContainer}
              renderItem={({ item }) => (
                <PdfListItem
                  item={item}
                  onPress={() => {
                    setIsExternalLaunch(false); // Flag as false since this is an in-app click
                    setSelectedPdf(item);
                  }}
                />
              )}
              keyboardShouldPersistTaps="handled"
            />
          )}
        </View>
      )}
    </SafeAreaView>
  );
}
