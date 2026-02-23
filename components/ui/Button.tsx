import React from 'react';
import {
  Pressable,
  Text,
  ActivityIndicator,
  StyleSheet,
  ViewStyle,
  TextStyle,
  Animated,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';
import * as Haptics from 'expo-haptics';

type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps {
  title: string;
  onPress?: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  icon?: keyof typeof Ionicons.glyphMap;
  iconPosition?: 'left' | 'right';
  fullWidth?: boolean;
  style?: ViewStyle;
}

export function Button({
  title,
  onPress,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon,
  iconPosition = 'left',
  fullWidth = true,
  style,
}: ButtonProps) {
  const theme = useTheme();
  const scaleAnim = React.useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, { toValue: 0.97, useNativeDriver: true }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, { toValue: 1, friction: 3, useNativeDriver: true }).start();
  };

  const handlePress = () => {
    if (!disabled && !loading) {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
      onPress?.();
    }
  };

  const sizes: Record<ButtonSize, { h: number; px: number; fs: number; iconSize: number }> = {
    sm: { h: 40, px: 16, fs: 14, iconSize: 16 },
    md: { h: 52, px: 24, fs: 16, iconSize: 20 },
    lg: { h: 60, px: 32, fs: 18, iconSize: 22 },
  };

  const getVariantStyle = (): { container: ViewStyle; text: TextStyle } => {
    const isDisabled = disabled || loading;
    switch (variant) {
      case 'primary':
        return {
          container: { backgroundColor: isDisabled ? theme.textTertiary : theme.primary },
          text: { color: '#ffffff', fontWeight: '700' },
        };
      case 'secondary':
        return {
          container: { backgroundColor: isDisabled ? theme.borderLight : theme.secondary },
          text: { color: isDisabled ? theme.textTertiary : theme.text, fontWeight: '600' },
        };
      case 'outline':
        return {
          container: { backgroundColor: 'transparent', borderWidth: 2, borderColor: isDisabled ? theme.border : theme.primary },
          text: { color: isDisabled ? theme.textTertiary : theme.primary, fontWeight: '600' },
        };
      case 'ghost':
        return {
          container: { backgroundColor: 'transparent' },
          text: { color: isDisabled ? theme.textTertiary : theme.primary, fontWeight: '600' },
        };
      case 'destructive':
        return {
          container: { backgroundColor: isDisabled ? theme.textTertiary : theme.error },
          text: { color: '#ffffff', fontWeight: '700' },
        };
    }
  };

  const vs = getVariantStyle();
  const sz = sizes[size];

  return (
    <Animated.View style={[{ transform: [{ scale: scaleAnim }] }, fullWidth && { width: '100%' }, style]}>
      <Pressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        disabled={disabled || loading}
        style={[
          {
            height: sz.h,
            paddingHorizontal: sz.px,
            borderRadius: 16,
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
          },
          vs.container,
        ]}
      >
        {loading ? (
          <ActivityIndicator color={vs.text.color as string} size="small" />
        ) : (
          <>
            {icon && iconPosition === 'left' && (
              <Ionicons name={icon} size={sz.iconSize} color={vs.text.color as string} />
            )}
            <Text style={[{ fontSize: sz.fs }, vs.text]}>{title}</Text>
            {icon && iconPosition === 'right' && (
              <Ionicons name={icon} size={sz.iconSize} color={vs.text.color as string} />
            )}
          </>
        )}
      </Pressable>
    </Animated.View>
  );
}