import React, { useState } from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, SafeAreaView, Dimensions } from 'react-native';
import { Ionicons, MaterialIcons, Feather } from '@expo/vector-icons';
import colors from '../constants/colors';
import typography from '../constants/typography';

const { width } = Dimensions.get('window');

export default function ProductDetailScreen({ route, navigation }) {
  // Default fallback item if none passed (matching the exact Stitch product_detail design)
  const defaultItem = {
    id: '1267ba6277c14eec9accbe2919aa74eb',
    title: 'Organic Vine Tomatoes',
    price: '₹80',
    unit: 'kg',
    rating: '4.8',
    image: require('../../assets/images/product_detail_image_1.jpg'),
    description: 'Naturally grown in farm-fresh soils, these organic vine-ripened tomatoes offer a rich, sweet flavor and high nutritional content. Handpicked at peak ripeness.',
  };

  const item = route.params?.item || defaultItem;
  const [quantity, setQuantity] = useState(1);

  const incrementQty = () => setQuantity(prev => prev + 1);
  const decrementQty = () => setQuantity(prev => (prev > 1 ? prev - 1 : 1));

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Navigation Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.iconButton} onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={20} color={colors.onSurface} />
        </TouchableOpacity>
        <Text style={[typography.headlineMd, styles.headerTitle]}>KhetSe</Text>
        <TouchableOpacity style={styles.iconButton}>
          <Feather name="share-2" size={18} color={colors.onSurface} />
        </TouchableOpacity>
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Product Image Card */}
        <View style={styles.imageContainer}>
          <Image source={item.image} style={styles.productImage} resizeMode="cover" />
          <View style={styles.badgeHarvest}>
            <MaterialIcons name="eco" size={12} color={colors.white} />
            <Text style={styles.badgeHarvestText}>Harvested Today at 5:00 AM</Text>
          </View>
        </View>

        {/* Product Details Section */}
        <View style={styles.detailsContainer}>
          <Text style={[typography.headlineLg, styles.productTitle]}>{item.title}</Text>
          
          <View style={styles.ratingRow}>
            <View style={styles.starsContainer}>
              <MaterialIcons name="star" size={16} color="#EAA135" />
              <Text style={styles.ratingValue}>{item.rating}</Text>
              <Text style={styles.reviewCount}>(120 reviews)</Text>
            </View>
            <View style={styles.originBadge}>
              <Text style={styles.originText}>100% Organic</Text>
            </View>
          </View>

          {/* Price & Quantity Selector */}
          <View style={styles.priceQuantityRow}>
            <View>
              <Text style={styles.priceText}>{item.price}</Text>
              <Text style={styles.unitText}>per {item.unit}</Text>
            </View>
            <View style={styles.quantitySelector}>
              <TouchableOpacity style={styles.qtyBtn} onPress={decrementQty}>
                <Feather name="minus" size={18} color={colors.primary} />
              </TouchableOpacity>
              <Text style={styles.qtyText}>{quantity}</Text>
              <TouchableOpacity style={styles.qtyBtn} onPress={incrementQty}>
                <Feather name="plus" size={18} color={colors.primary} />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.divider} />

          {/* Description */}
          <View style={styles.section}>
            <Text style={[typography.labelMd, styles.sectionTitle]}>Description</Text>
            <Text style={[typography.bodyMd, styles.descriptionText]}>{item.description}</Text>
          </View>

          <View style={styles.divider} />

          {/* Farmer Info */}
          <View style={styles.farmerCard}>
            <Image
              source={require('../../assets/images/product_detail_image_2.jpg')}
              style={styles.farmerAvatar}
            />
            <View style={styles.farmerInfo}>
              <Text style={styles.farmerName}>Koramangala Farmers Collective</Text>
              <View style={styles.farmerSubrow}>
                <MaterialIcons name="star" size={12} color="#EAA135" />
                <Text style={styles.farmerRating}>4.9</Text>
                <Text style={styles.farmerDistance}>• 1.2 km away</Text>
              </View>
            </View>
            <TouchableOpacity style={styles.chatButton}>
              <Ionicons name="chatbubble-ellipses-outline" size={20} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>

      {/* Action Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.addToCartBtn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate('Cart')}
        >
          <View style={styles.cartBtnLeft}>
            <View style={styles.cartCountBadge}>
              <Text style={styles.cartCountText}>{quantity}</Text>
            </View>
            <Text style={styles.cartBtnLabel}>Go to Cart</Text>
          </View>
          <Text style={styles.cartBtnPrice}>₹{parseInt(item.price.replace('₹', '')) * quantity}</Text>
        </TouchableOpacity>
      </View>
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
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingTop: 16,
    paddingBottom: 12,
    backgroundColor: colors.background,
  },
  headerTitle: {
    color: colors.primary,
  },
  iconButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.surface,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
  },
  scrollContent: {
    paddingBottom: 100,
  },
  imageContainer: {
    width: width - 40,
    aspectRatio: 1.1,
    marginHorizontal: 20,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 4,
    backgroundColor: colors.surface,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  badgeHarvest: {
    position: 'absolute',
    top: 16,
    left: 16,
    backgroundColor: colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  badgeHarvestText: {
    color: colors.white,
    fontSize: 10,
    fontFamily: 'BeVietnamPro_600SemiBold',
  },
  detailsContainer: {
    marginTop: 24,
    paddingHorizontal: 20,
  },
  productTitle: {
    color: colors.onBackground,
    marginBottom: 8,
  },
  ratingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  starsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingValue: {
    fontSize: 14,
    fontFamily: 'Montserrat_700Bold',
    color: colors.onSurface,
  },
  reviewCount: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
  },
  originBadge: {
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  originText: {
    color: colors.white,
    fontSize: 10,
    fontFamily: 'BeVietnamPro_600SemiBold',
  },
  priceQuantityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  priceText: {
    fontSize: 26,
    fontFamily: 'Montserrat_700Bold',
    color: colors.primary,
  },
  unitText: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  quantitySelector: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    borderRadius: 25,
    paddingHorizontal: 6,
    paddingVertical: 6,
    gap: 16,
  },
  qtyBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  qtyText: {
    fontSize: 16,
    fontFamily: 'Montserrat_700Bold',
    color: colors.onSurface,
    minWidth: 16,
    textAlign: 'center',
  },
  divider: {
    height: 1,
    backgroundColor: colors.surfaceVariant,
    marginVertical: 20,
  },
  section: {
    gap: 8,
  },
  sectionTitle: {
    color: colors.onSurface,
  },
  descriptionText: {
    color: colors.onSurfaceVariant,
    lineHeight: 24,
  },
  farmerCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    borderRadius: 16,
    padding: 12,
    gap: 12,
  },
  farmerAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  farmerInfo: {
    flex: 1,
    gap: 2,
  },
  farmerName: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.onSurface,
  },
  farmerSubrow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  farmerRating: {
    fontSize: 11,
    fontFamily: 'Montserrat_700Bold',
    color: colors.onSurface,
  },
  farmerDistance: {
    fontSize: 11,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
  },
  chatButton: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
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
  addToCartBtn: {
    flexDirection: 'row',
    backgroundColor: colors.primary,
    borderRadius: 30,
    paddingVertical: 16,
    paddingHorizontal: 24,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  cartBtnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  cartCountBadge: {
    backgroundColor: colors.primaryContainer,
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 12,
  },
  cartCountText: {
    color: colors.white,
    fontSize: 12,
    fontFamily: 'Montserrat_700Bold',
  },
  cartBtnLabel: {
    color: colors.white,
    fontSize: 15,
    fontFamily: 'BeVietnamPro_600SemiBold',
  },
  cartBtnPrice: {
    color: colors.white,
    fontSize: 16,
    fontFamily: 'Montserrat_700Bold',
  },
});
