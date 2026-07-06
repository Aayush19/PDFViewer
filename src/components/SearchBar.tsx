import React from 'react';
import {
  Platform,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { styles } from './styles';
import { strings } from '../utils/strings';
import { colors } from '../utils/colors';

interface SearchBarProps {
  value: string;
  onChangeText: (text: string) => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChangeText,
}) => {
  return (
    <View style={styles.searchBarContainer}>
      <TextInput
        style={styles.searchInput}
        placeholder={strings.SEARCH_PDFS_PLACEHOLDER}
        placeholderTextColor={colors.placeholder}
        value={value}
        onChangeText={onChangeText}
        clearButtonMode="while-editing"
        autoCapitalize="none"
        autoCorrect={false}
      />
      {value.length > 0 && Platform.OS === 'android' && (
        <TouchableOpacity
          style={styles.clearButtonAndroid}
          onPress={() => onChangeText('')}
        >
          <Text style={styles.clearTextAndroid}>✕</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
