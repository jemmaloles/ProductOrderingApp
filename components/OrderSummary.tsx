import React from 'react';
import { Button, StyleSheet, Text, View } from 'react-native';
import PriceLabel from './PriceLabel';

type OrderSummaryProps = {
  selectedProducts: number;
  totalQuantity: number;
  totalAmount: number;
  onPlaceOrder: () => void;
  onReset: () => void;
};

export default function OrderSummary({
  selectedProducts,
  totalQuantity,
  totalAmount,
  onPlaceOrder,
  onReset,
}: OrderSummaryProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.heading}>Order Summary</Text>

      <Text style={styles.line}>
        Selected products: {selectedProducts}
      </Text>

      <Text style={styles.line}>
        Total quantity: {totalQuantity}
      </Text>

      <Text style={styles.totalLabel}>Total amount</Text>

      <PriceLabel amount={totalAmount} large />

      {totalQuantity === 0 ? (
        <Text style={styles.message}>
          No selected items yet.
        </Text>
      ) : (
        <Text style={styles.message}>
          Ready to preview your order.
        </Text>
      )}

      <View style={styles.buttonGap}>
        <Button
          title="Place Order"
          onPress={onPlaceOrder}
          disabled={totalQuantity === 0}
        />
      </View>

      <View style={styles.buttonGap}>
        <Button
          title="Reset Order"
          onPress={onReset}
          color="#607086"
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#e9f1ff',
    padding: 18,
    borderRadius: 14,
    marginTop: 7,
  },
  heading: {
    fontSize: 19,
    fontWeight: '700',
    color: '#173b70',
    marginBottom: 10,
  },
  line: {
    fontSize: 15,
    color: '#233041',
    marginBottom: 6,
  },
  totalLabel: {
    color: '#63718a',
    marginTop: 8,
  },
  message: {
    color: '#43546d',
    marginTop: 10,
    marginBottom: 6,
  },
  buttonGap: {
    marginTop: 10,
  },
});