import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

type QuantityControlProps = {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
};

export default function QuantityControl({
  quantity,
  onIncrease,
  onDecrease,
}: QuantityControlProps) {
  return (
    <View style={styles.row}>
      <Pressable
        onPress={onDecrease}
        disabled={quantity === 0}
        style={[
          styles.control,
          quantity === 0 && styles.disabled,
        ]}
        accessibilityRole="button"
        accessibilityLabel="Decrease quantity"
      >
        <Text style={styles.symbol}>-</Text>
      </Pressable>

      <Text style={styles.quantity}>{quantity}</Text>

      <Pressable
        onPress={onIncrease}
        style={styles.control}
        accessibilityRole="button"
        accessibilityLabel="Increase quantity"
      >
        <Text style={styles.symbol}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  control: {
    backgroundColor: '#173b70',
    borderRadius: 8,
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    backgroundColor: '#bdc6d4',
  },
  symbol: {
    color: '#ffffff',
    fontSize: 20,
    fontWeight: '700',
  },
  quantity: {
    minWidth: 20,
    textAlign: 'center',
    fontSize: 17,
    color: '#233041',
    fontWeight: '700',
  },
});