import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { OrderStatus } from '@/types';

interface BadgeProps {
  status: OrderStatus | string;
  size?: 'sm' | 'md';
}

const statusConfig: Record<string, { label: string; bgKey: string; textKey: string }> = {
  pending_assignment: { label: 'New Order', bgKey: 'warningLight', textKey: 'warning' },
  accepted: { label: 'Accepted', bgKey: 'infoLight', textKey: 'info' },
  en_route_to_pickup: { label: 'En Route', bgKey: 'infoLight', textKey: 'info' },
  at_pickup: { label: 'At Pickup', bgKey: 'warningLight', textKey: 'warning' },
  pickup_confirmed: { label: 'Picked Up', bgKey: 'infoLight', textKey: 'info' },
  in_transit: { label: 'In Transit', bgKey: 'warningLight', textKey: 'primary' },
  at_destination: { label: 'Arriving', bgKey: 'successLight', textKey: 'success' },
  delivery_confirmed: { label: 'Delivered', bgKey: 'successLight', textKey: 'success' },
  completed: { label: 'Completed', bgKey: 'successLight', textKey: 'success' },
  cancelled: { label: 'Cancelled', bgKey: 'errorLight', textKey: 'error' },
  pending: { label: 'Pending', bgKey: 'warningLight', textKey: 'warning' },
  processing: { label: 'Processing', bgKey: 'infoLight', textKey: 'info' },
  paid: { label: 'Paid', bgKey: 'successLight', textKey: 'success' },
};

export function Badge({ status, size = 'sm' }: BadgeProps) {
  const theme = useTheme();
  const config = statusConfig[status] || { label: status, bgKey: 'border', textKey: 'textSecondary' };

  const bg = (theme as any)[config.bgKey] || theme.border;
  const textColor = (theme as any)[config.textKey] || theme.textSecondary;

  return (
    <View
      style={{
        backgroundColor: bg,
        paddingHorizontal: size === 'sm' ? 10 : 14,
        paddingVertical: size === 'sm' ? 4 : 6,
        borderRadius: 20,
        alignSelf: 'flex-start',
      }}
    >
      <Text style={{ color: textColor, fontSize: size === 'sm' ? 11 : 13, fontWeight: '700' }}>{config.label}</Text>
    </View>
  );
}