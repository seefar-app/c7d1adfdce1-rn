import React from 'react';
import { View, Text } from 'react-native';
import { useTheme } from '@/hooks/useTheme';
import { DailyEarnings } from '@/types';

interface EarningsChartProps {
  data: DailyEarnings[];
}

export function EarningsChart({ data }: EarningsChartProps) {
  const theme = useTheme();
  const maxAmount = Math.max(...data.map((d) => d.amount), 1);
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  return (
    <View style={{ flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', height: 140, paddingTop: 20 }}>
      {data.map((item, index) => {
        const barHeight = Math.max((item.amount / maxAmount) * 100, 4);
        const isToday = index === data.length - 1;
        return (
          <View key={index} style={{ alignItems: 'center', flex: 1 }}>
            {item.amount > 0 && (
              <Text style={{ color: isToday ? theme.primary : theme.textTertiary, fontSize: 10, fontWeight: '700', marginBottom: 4 }}>
                ${item.amount}
              </Text>
            )}
            <View
              style={{
                width: 28,
                height: barHeight,
                borderRadius: 8,
                backgroundColor: isToday ? theme.primary : theme.border,
                opacity: isToday ? 1 : 0.5,
              }}
            />
            <Text style={{ color: isToday ? theme.text : theme.textTertiary, fontSize: 11, fontWeight: isToday ? '700' : '500', marginTop: 6 }}>
              {days[index]}
            </Text>
          </View>
        );
      })}
    </View>
  );
}