import React, { useState } from 'react';
import { View, TextInput, Text, Pressable, TextInputProps } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '@/hooks/useTheme';

interface InputProps extends TextInputProps {
  label?: string;
  error?: string;
  leftIcon?: keyof typeof Ionicons.glyphMap;
  rightIcon?: keyof typeof Ionicons.glyphMap;
  onRightIconPress?: () => void;
}

export function Input({ label, error, leftIcon, rightIcon, onRightIconPress, style, ...props }: InputProps) {
  const theme = useTheme();
  const [focused, setFocused] = useState(false);

  const borderColor = error ? theme.error : focused ? theme.primary : theme.border;

  return (
    <View style={{ marginBottom: 16 }}>
      {label && (
        <Text style={{ color: theme.textSecondary, fontSize: 14, fontWeight: '600', marginBottom: 8 }}>{label}</Text>
      )}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: theme.surface,
          borderRadius: 14,
          borderWidth: 2,
          borderColor,
          paddingHorizontal: 14,
          height: 52,
        }}
      >
        {leftIcon && <Ionicons name={leftIcon} size={20} color={focused ? theme.primary : theme.textTertiary} style={{ marginRight: 10 }} />}
        <TextInput
          style={[{ flex: 1, fontSize: 16, color: theme.text }, style]}
          placeholderTextColor={theme.textTertiary}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          {...props}
        />
        {rightIcon && (
          <Pressable onPress={onRightIconPress} hitSlop={8}>
            <Ionicons name={rightIcon} size={20} color={theme.textTertiary} />
          </Pressable>
        )}
      </View>
      {error && (
        <Text style={{ color: theme.error, fontSize: 12, marginTop: 4, marginLeft: 4 }}>{error}</Text>
      )}
    </View>
  );
}