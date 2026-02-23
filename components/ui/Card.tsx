import React from 'react';
import { Pressable, View, ViewStyle, Animated } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface CardProps {
  children: React.ReactNode;
  onPress?: () => void;
  style?: ViewStyle;
  padding?: number;
  noPadding?: boolean;
  elevated?: boolean;
}

export function Card({ children, onPress, style, padding = 16, noPadding = false, elevated = false }: CardProps) {
  const theme = useTheme();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    if (onPress) Animated.spring(scaleAnim, { toValue: 0.98, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    if (onPress) Animated.spring(scaleAnim, { toValue: 1, friction: 3, useNativeDriver: true }).start();
  };

  const cardStyle: ViewStyle = {
    backgroundColor: theme.surface,
    borderRadius: 20,
    padding: noPadding ? 0 : padding,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: elevated ? 4 : 2 },
    shadowOpacity: elevated ? 0.12 : 0.06,
    shadowRadius: elevated ? 12 : 6,
    elevation: elevated ? 8 : 3,
    overflow: 'hidden',
  };

  if (onPress) {
    return (
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <Pressable onPress={onPress} onPressIn={handlePressIn} onPressOut={handlePressOut} style={[cardStyle, style]}>
          {children}
        </Pressable>
      </Animated.View>
    );
  }

  return <View style={[cardStyle, style]}>{children}</View>;
}