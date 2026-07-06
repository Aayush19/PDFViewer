import React from 'react';
import { Platform, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ value, onChangeText }) => {
  return (
    <View style={styles.searchBarContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search PDFs by file name..."
        placeholderTextColor="#94A3B8"
        value={value}
        onChangeText={onChangeText}
        clearButtonMode="while-editing"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && Platform.OS === 'android' && (
        <TouchableOpacity style={styles.clearButtonAndroid} onPress={() => onChangeText('')}>
          <Text style={styles.clearTextAndroid}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
