import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

export interface PdfFile {
  name: string;
  path: string;
  size: number | null;
}

interface PdfListItemProps {
  item: PdfFile;
  onPress: () => void;
}

export const PdfListItem: React.FC<PdfListItemProps> = ({ item, onPress }) => {
  const formatBytes = (bytes: number | null): string => {
    if (!bytes) return 'Size Unknown';
    const mb = bytes / (1024 * 1024);
    return mb.toFixed(2) + ' MB';
  };

  return (
    <TouchableOpacity style={styles.fileItem} onPress={onPress}>
      <View style={styles.iconContainer}><Text style={styles.pdfIcon}>📕</Text></View>
      <View style={styles.fileDetails}>
        <Text style={styles.fileName} numberOfLines={1}>{item.name}</Text>
        <Text style={styles.fileSize}>{formatBytes(item.size)}</Text>
      </View>
    </TouchableOpacity>
  );
};

