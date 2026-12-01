import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import PriceLabel from './PriceLabel';
import QuantityControl from './QuantityControl';

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
};

type ProductCardProps = {
  product: Product;
  quantity: number;
  selected: boolean;
  onIncrease: () => void;
  onDecrease: () => void;
  onToggleSelect: () => void;
};

export default function ProductCard({
  product,
  quantity,
  selected,
  onIncrease,
  onDecrease,
  onToggleSelect,
}: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.name}>{product.name}</Text>

      <Text style={styles.description}>
        {product.description}
      </Text>

      <PriceLabel amount={product.price} />

      <View style={styles.actions}>
        <QuantityControl
          quantity={quantity}
          onIncrease={onIncrease}
          onDecrease={onDecrease}
        />

        <Pressable
          onPress={onToggleSelect}
          style={[
            styles.selectButton,
            selected && styles.selectedButton,
          ]}
          accessibilityRole="button"
        >
          <Text style={styles.selectText}>
            {selected ? 'Remove' : 'Select item'}
          </Text>
        </Pressable>
      </View>

      {selected && (
        <Text style={styles.notice}>
          Included in your order
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#ffffff',
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e1e7ef',
  },
  name: {
    fontSize: 17,
    color: '#173b70',
    fontWeight: '700',
  },
  description: {
    fontSize: 13,
    color: '#627087',
    marginVertical: 5,
  },
  actions: {
    marginTop: 13,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  selectButton: {
    backgroundColor: '#1d5eae',
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 8,
  },
  selectedButton: {
    backgroundColor: '#607086',
  },
  selectText: {
    color: '#ffffff',
    fontWeight: '700',
  },
  notice: {
    marginTop: 10,
    fontSize: 12,
    color: '#18804a',
  },
});