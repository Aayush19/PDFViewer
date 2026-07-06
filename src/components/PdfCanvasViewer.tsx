import React from 'react';
import { View } from 'react-native';
import Pdf from 'react-native-pdf';
import { Header } from './Header';
import { PdfFile } from './PdfListItem';
import { styles } from './styles';

interface PdfCanvasViewerProps {
  file: PdfFile;
  onBack: () => void;
  isExternalLaunch: boolean;
}

export const PdfCanvasViewer: React.FC<PdfCanvasViewerProps> = ({
  file,
  onBack,
  isExternalLaunch,
}) => {
  const cleanUri =
    file.path.startsWith('file://') || file.path.startsWith('content://')
      ? file.path
      : `file://${file.path}`;

  return (
    <View style={styles.viewerContainer}>
      <Header
        title={file.name}
        leftButtonLabel={isExternalLaunch ? '← Close' : '← Back'}
        onLeftButtonPress={onBack}
      />
      <Pdf
        source={{ uri: cleanUri, cache: true }}
        minScale={1.0}
        maxScale={5.0}
        style={styles.pdfViewer}
        onError={error => console.log('Viewer Canvas Failure:', error)}
      />
    </View>
  );
};
