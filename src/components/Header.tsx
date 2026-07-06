import React from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

interface HeaderProps {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
  leftButtonLabel?: string;
  onLeftButtonPress?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  title,
  actionLabel,
  onActionPress,
  leftButtonLabel,
  onLeftButtonPress,
}) => {
  return (
    <View style={styles.header}>
      {leftButtonLabel && onLeftButtonPress && (
        <TouchableOpacity onPress={onLeftButtonPress} style={styles.backButton}>
          <Text style={styles.backButtonText}>{leftButtonLabel}</Text>
        </TouchableOpacity>
      )}
      <Text style={styles.headerTitle} numberOfLines={1}>
        {title}
      </Text>
      {actionLabel && onActionPress && (
        <TouchableOpacity
          style={styles.actionHeaderBtn}
          onPress={onActionPress}
        >
          <Text style={styles.actionBtnText}>{actionLabel}</Text>
        </TouchableOpacity>
      )}
    </View>
  );
};
