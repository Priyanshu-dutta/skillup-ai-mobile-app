import React from 'react';
import { View, StyleSheet } from 'react-native';
import Colors from '../constants/colors';
import { BorderRadius, Spacing } from '../constants/typography';

const Card = ({
  children,
  variant = 'primary', // 'primary', 'secondary'
  style,
  padding = Spacing.base,
}) => {
  return (
    <View
      style={[
        styles.card,
        variant === 'secondary' && styles.secondary,
        { padding },
        style,
      ]}
    >
      {children}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: BorderRadius.lg,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  secondary: {
    backgroundColor: Colors.cardSecondary,
  },
});

export default Card;
