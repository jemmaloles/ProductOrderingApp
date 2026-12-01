import React, { useState } from 'react';

import {
  Alert,
  SafeAreaView,
  ScrollView,
  StyleSheet,
  Text,
} from 'react-native';

import ProductCard, {
  type Product,
} from './components/ProductCard';

import OrderSummary from './components/OrderSummary';

const products: Product[] = [
  {
    id: 'p1',
    name: 'Bottled Water',
    description: '500 mL drinking water',
    price: 20,
  },
  {
    id: 'p2',
    name: 'Chicken Sandwich',
    description: 'Freshly prepared sandwich',
    price: 65,
  },
  {
    id: 'p3',
    name: 'Iced Coffee',
    description: 'Regular cup',
    price: 55,
  },
  {
    id: 'p4',
    name: 'Chocolate Cookie',
    description: 'One piece',
    price: 25,
  },
  {
    id: 'p5',
    name: 'Fruit Cup',
    description: 'Mixed fresh fruits',
    price: 45,
  },
];

type OrderEntry = {
  quantity: number;
  selected: boolean;
};

export default function App() {
  const [order, setOrder] = useState<
    Record<string, OrderEntry>
  >({});

  const changeQuantity = (id: string, amount: number) => {
    setOrder((current) => {
      const item = current[id] ?? {
        quantity: 0,
        selected: false,
      };

      const next = Math.max(
        0,
        item.quantity + amount
      );

      return {
        ...current,
        [id]: {
          quantity: next,
          selected: next > 0,
        },
      };
    });
  };

  const toggleSelect = (id: string) => {
    setOrder((current) => {
      const item = current[id] ?? {
        quantity: 0,
        selected: false,
      };

      const selected = !item.selected;

      return {
        ...current,
        [id]: {
          quantity: selected
            ? Math.max(1, item.quantity)
            : item.quantity,
          selected,
        },
      };
    });
  };

  const chosen = products.filter(
    (product) =>
      order[product.id]?.selected &&
      (order[product.id]?.quantity ?? 0) > 0
  );

  const totalQuantity = chosen.reduce(
    (sum, product) =>
      sum + order[product.id].quantity,
    0
  );

  const totalAmount = chosen.reduce(
    (sum, product) =>
      sum +
      order[product.id].quantity * product.price,
    0
  );

  const placeOrder = () => {
    if (totalQuantity === 0) return;

    Alert.alert(
      'Order Preview',
      `Quantity: ${totalQuantity}\nTotal: ₱${totalAmount.toFixed(2)}\n` +
        'This is a classroom simulation only.'
    );
  };

  return (
    <SafeAreaView style={styles.screen}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.title}>
          Mobile Ordering App
        </Text>

        <Text style={styles.subtitle}>
          Available Products
        </Text>

        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            quantity={
              order[product.id]?.quantity ?? 0
            }
            selected={
              order[product.id]?.selected ?? false
            }
            onIncrease={() =>
              changeQuantity(product.id, 1)
            }
            onDecrease={() =>
              changeQuantity(product.id, -1)
            }
            onToggleSelect={() =>
              toggleSelect(product.id)
            }
          />
        ))}

        <OrderSummary
          selectedProducts={chosen.length}
          totalQuantity={totalQuantity}
          totalAmount={totalAmount}
          onPlaceOrder={placeOrder}
          onReset={() => setOrder({})}
        />

        <Text style={styles.footer}>
          Activity 4 - React Native
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#f2f5fa',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#173b70',
    textAlign: 'center',
    marginBottom: 5,
  },
  subtitle: {
    color: '#63718a',
    fontSize: 15,
    textAlign: 'center',
    marginBottom: 18,
  },
  footer: {
    textAlign: 'center',
    color: '#7c8798',
    marginTop: 18,
    fontSize: 12,
  },
});