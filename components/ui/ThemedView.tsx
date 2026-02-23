import React from 'react';
import { View, ViewProps } from 'react-native';
import { useTheme } from '@/hooks/useTheme';

interface ThemedViewProps extends ViewProps {
  variant?: 'default' | 'surface' | 'elevated';
}

export function ThemedView({ variant = 'default', style, ...props }: ThemedViewProps) {
  const theme = useTheme();

  const bg = variant === 'default' ? theme.background
    : variant === 'surface' ? theme.surface
    : theme.surfaceElevated;

  return <View style={[{ backgroundColor: bg }, style]} {...props} />;
}