import React from 'react';
import { Text, TextProps, StyleSheet } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedTextProps extends TextProps {
  variant?: 'default' | 'secondary' | 'tertiary' | 'title' | 'subtitle' | 'caption' | 'label';
}

export function ThemedText({ variant = 'default', style, ...props }: ThemedTextProps) {
  const theme = useTheme();

  const variantStyles = {
    default: { color: theme.text, fontSize: 16 },
    secondary: { color: theme.textSecondary, fontSize: 14 },
    tertiary: { color: theme.textTertiary, fontSize: 13 },
    title: { color: theme.text, fontSize: 28, fontWeight: '700' as const },
    subtitle: { color: theme.text, fontSize: 20, fontWeight: '600' as const },
    caption: { color: theme.textSecondary, fontSize: 12 },
    label: { color: theme.textTertiary, fontSize: 11, fontWeight: '600' as const, textTransform: 'uppercase' as const, letterSpacing: 1 },
  };

  return <Text style={[variantStyles[variant], style]} {...props} />;
}