import React from 'react';
import { StyleSheet, Text } from 'react-native';

type PriceLabelProps = {
  amount: number;
  large?: boolean;
};

export default function PriceLabel({
  amount,
  large = false,
}: PriceLabelProps) {
  return (
    <Text style={[styles.price, large && styles.large]}>
      {`₱${amount.toFixed(2)}`}
    </Text>
  );
}

const styles = StyleSheet.create({
  price: {
    fontSize: 15,
    color: '#173b70',
    fontWeight: '700',
  },
  large: {
    fontSize: 24,
  },
});