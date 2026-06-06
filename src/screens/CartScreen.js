import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, SafeAreaView, Dimensions } from 'react-native';
import { Ionicons, Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import colors from '../constants/colors';
import typography from '../constants/typography';

const { width } = Dimensions.get('window');

export default function CartScreen({ navigation }) {
  const [cartItems, setCartItems] = useState([
    {
      id: '1',
      title: 'Organic Vine Tomatoes',
      price: 80,
      unit: 'kg',
      quantity: 1,
      image: require('../../assets/images/cart_image_1.jpg'),
    },
    {
      id: '2',
      title: 'Pure Cow Milk',
      price: 38,
      unit: '500ml',
      quantity: 2,
      image: require('../../assets/images/cart_image_2.jpg'),
    },
    {
      id: '3',
      title: 'Fresh Mint Leaves',
      price: 15,
      unit: 'bunch',
      quantity: 1,
      image: require('../../assets/images/cart_image_3.jpg'),
    },
  ]);

  const [deliverySlot, setDeliverySlot] = useState('morning');

  const updateQuantity = (id, amount) => {
    setCartItems(prevItems =>
      prevItems
        .map(item => {
          if (item.id === id) {
            const newQty = item.quantity + amount;
            return { ...item, quantity: newQty };
          }
          return item;
        })
        .filter(item => item.quantity > 0)
    );
  };

  // Pricing calculations
  const basketValue = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = basketValue > 200 ? 0 : 30;
  const farmerSupportFee = 10;
  const discount = basketValue > 100 ? 41 : 0; // Coupon discount mock
  const totalPayable = basketValue > 0 ? basketValue + deliveryFee + farmerSupportFee - discount : 0;

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={colors.onSurface} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={[typography.headlineMd, styles.headerTitle]}>Your Harvest Basket</Text>
          <Text style={styles.headerSubtitle}>Review your farm fresh selections</Text>
        </View>
        <View style={{ width: 40 }} /> {/* Spacer */}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Cart Items List */}
        <View style={styles.section}>
          {cartItems.length === 0 ? (
            <View style={styles.emptyContainer}>
              <MaterialCommunityIcons name="basket-outline" size={60} color={colors.outline} />
              <Text style={styles.emptyText}>Your basket is empty!</Text>
              <TouchableOpacity
                style={styles.shopNowBtn}
                onPress={() => navigation.navigate('Home')}
              >
                <Text style={styles.shopNowText}>Shop Now</Text>
              </TouchableOpacity>
            </View>
          ) : (
            cartItems.map(item => (
              <View key={item.id} style={styles.cartItem}>
                <Image source={item.image} style={styles.itemImage} resizeMode="cover" />
                <View style={styles.itemDetails}>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                  <Text style={styles.itemUnit}>{item.unit}</Text>
                  <Text style={styles.itemPrice}>₹{item.price * item.quantity}</Text>
                </View>
                <View style={styles.quantityControls}>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => updateQuantity(item.id, -1)}
                  >
                    <Feather name="minus" size={14} color={colors.primary} />
                  </TouchableOpacity>
                  <Text style={styles.qtyText}>{item.quantity}</Text>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => updateQuantity(item.id, 1)}
                  >
                    <Feather name="plus" size={14} color={colors.primary} />
                  </TouchableOpacity>
                </View>
              </View>
            ))
          )}
        </View>

        {cartItems.length > 0 && (
          <>
            {/* Delivery Slot Selector */}
            <View style={styles.section}>
              <Text style={[typography.labelMd, styles.sectionTitle]}>Delivery Slot</Text>
              <View style={styles.slotRow}>
                <TouchableOpacity
                  style={[styles.slotCard, deliverySlot === 'morning' && styles.slotCardActive]}
                  activeOpacity={0.8}
                  onPress={() => setDeliverySlot('morning')}
                >
                  <MaterialCommunityIcons
                    name="weather-sunny"
                    size={20}
                    color={deliverySlot === 'morning' ? colors.white : colors.primary}
                  />
                  <View>
                    <Text style={[styles.slotTitle, deliverySlot === 'morning' && styles.slotTextActive]}>
                      Morning
                    </Text>
                    <Text style={[styles.slotTime, deliverySlot === 'morning' && styles.slotSubtextActive]}>
                      7 AM - 9 AM
                    </Text>
                  </View>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[styles.slotCard, deliverySlot === 'evening' && styles.slotCardActive]}
                  activeOpacity={0.8}
                  onPress={() => setDeliverySlot('evening')}
                >
                  <MaterialCommunityIcons
                    name="weather-sunset"
                    size={20}
                    color={deliverySlot === 'evening' ? colors.white : colors.primary}
                  />
                  <View>
                    <Text style={[styles.slotTitle, deliverySlot === 'evening' && styles.slotTextActive]}>
                      Evening
                    </Text>
                    <Text style={[styles.slotTime, deliverySlot === 'evening' && styles.slotSubtextActive]}>
                      5 PM - 7 PM
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </View>

            {/* Bill Details */}
            <View style={styles.section}>
              <Text style={[typography.labelMd, styles.sectionTitle]}>Bill Details</Text>
              <View style={styles.billCard}>
                <View style={styles.billRow}>
                  <Text style={styles.billLabel}>Basket Value</Text>
                  <Text style={styles.billValue}>₹{basketValue}</Text>
                </View>
                <View style={styles.billRow}>
                  <Text style={styles.billLabel}>Delivery Fee</Text>
                  <Text style={styles.billValue}>
                    {deliveryFee === 0 ? <Text style={styles.freeText}>FREE</Text> : `₹${deliveryFee}`}
                  </Text>
                </View>
                <View style={styles.billRow}>
                  <Text style={styles.billLabel}>Farmer Support Fee</Text>
                  <Text style={styles.billValue}>₹{farmerSupportFee}</Text>
                </View>
                {discount > 0 && (
                  <View style={styles.billRow}>
                    <Text style={styles.discountLabel}>Coupon (KhetSeFresh)</Text>
                    <Text style={styles.discountValue}>-₹{discount}</Text>
                  </View>
                )}
                <View style={styles.billDivider} />
                <View style={styles.totalRow}>
                  <Text style={styles.totalLabel}>Total Payable</Text>
                  <Text style={styles.totalValue}>₹{totalPayable}</Text>
                </View>
              </View>
            </View>
          </>
        )}
      </ScrollView>

      {/* Action Footer */}
      {cartItems.length > 0 && (
        <View style={styles.footer}>
          <TouchableOpacity
            style={styles.payBtn}
            activeOpacity={0.85}
            onPress={() => navigation.navigate('OrderTracking')}
          >
            <Text style={styles.payBtnText}>Proceed to Pay</Text>
            <View style={styles.payBtnDivider} />
            <Text style={styles.payBtnPrice}>₹{totalPayable}</Text>
            <Feather name="arrow-right" size={16} color={colors.white} />
          </TouchableOpacity>
        </View>
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: colors.background,
    borderBottomWidth: 1,
    borderBottomColor: colors.surfaceVariant,
  },
  backBtn: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
  },
  headerTitleContainer: {
    flex: 1,
    marginLeft: 12,
  },
  headerTitle: {
    color: colors.onBackground,
    fontSize: 18,
  },
  headerSubtitle: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  section: {
    paddingHorizontal: 20,
    marginTop: 20,
  },
  sectionTitle: {
    color: colors.onSurface,
    marginBottom: 12,
  },
  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 60,
    gap: 12,
  },
  emptyText: {
    fontSize: 16,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.onSurfaceVariant,
  },
  shopNowBtn: {
    backgroundColor: colors.primary,
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20,
  },
  shopNowText: {
    color: colors.white,
    fontFamily: 'BeVietnamPro_600SemiBold',
    fontSize: 14,
  },
  cartItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 12,
    borderRadius: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    gap: 12,
  },
  itemImage: {
    width: 60,
    height: 60,
    borderRadius: 12,
    backgroundColor: colors.background,
  },
  itemDetails: {
    flex: 1,
    justifyContent: 'center',
  },
  itemTitle: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.onSurface,
  },
  itemUnit: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  itemPrice: {
    fontSize: 14,
    fontFamily: 'Montserrat_700Bold',
    color: colors.primary,
    marginTop: 4,
  },
  quantityControls: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    borderRadius: 20,
    padding: 4,
    gap: 10,
  },
  qtyBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 14,
    fontFamily: 'Montserrat_700Bold',
    color: colors.onSurface,
    minWidth: 14,
    textAlign: 'center',
  },
  slotRow: {
    flexDirection: 'row',
    gap: 12,
  },
  slotCard: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    padding: 12,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    gap: 10,
  },
  slotCardActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  slotTitle: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.onSurface,
  },
  slotTime: {
    fontSize: 11,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  slotTextActive: {
    color: colors.white,
  },
  slotSubtextActive: {
    color: colors.background,
  },
  billCard: {
    backgroundColor: colors.surface,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    gap: 12,
  },
  billRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  billLabel: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
  },
  billValue: {
    fontSize: 13,
    fontFamily: 'Montserrat_600SemiBold',
    color: colors.onSurface,
  },
  freeText: {
    color: colors.primary,
    fontFamily: 'BeVietnamPro_600SemiBold',
  },
  discountLabel: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.primaryContainer,
  },
  discountValue: {
    fontSize: 13,
    fontFamily: 'Montserrat_600SemiBold',
    color: colors.primaryContainer,
  },
  billDivider: {
    height: 1,
    backgroundColor: colors.surfaceVariant,
    marginVertical: 4,
  },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: {
    fontSize: 15,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.onSurface,
  },
  totalValue: {
    fontSize: 18,
    fontFamily: 'Montserrat_700Bold',
    color: colors.primary,
  },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.background,
    paddingHorizontal: 20,
    paddingVertical: 20,
    borderTopWidth: 1,
    borderTopColor: colors.surfaceVariant,
  },
  payBtn: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 24,
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  payBtnText: {
    color: colors.white,
    fontSize: 15,
    fontFamily: 'BeVietnamPro_600SemiBold',
  },
  payBtnDivider: {
    width: 1,
    height: 16,
    backgroundColor: 'rgba(255, 255, 255, 0.3)',
  },
  payBtnPrice: {
    color: colors.white,
    fontSize: 16,
    fontFamily: 'Montserrat_700Bold',
  },
});
