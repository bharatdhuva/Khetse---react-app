import React, { useState } from 'react';
import { StyleSheet, Text, View, TextInput, ScrollView, Image, TouchableOpacity, FlatList, Dimensions, SafeAreaView } from 'react-native';
import { Feather, MaterialIcons, Ionicons } from '@expo/vector-icons';
import colors from '../constants/colors';
import typography from '../constants/typography';

const { width } = Dimensions.get('window');
const COLUMN_WIDTH = (width - 48) / 2;

const CATEGORIES = [
  { id: '1', name: 'Vegetables', icon: 'leaf-outline', active: true },
  { id: '2', name: 'Fruits', icon: 'nutrition-outline' },
  { id: '3', name: 'Dairy & Eggs', icon: 'egg-outline' },
  { id: '4', name: 'Herbs & Spices', icon: 'flower-outline' },
];

const PRODUCTS = [
  {
    id: '1267ba6277c14eec9accbe2919aa74eb', // Links to Product Detail ID
    title: 'Organic Vine Tomatoes',
    price: '₹80',
    unit: 'kg',
    rating: '4.8',
    image: require('../../assets/images/home_feed_image_2.jpg'),
    description: 'Freshly picked organic vine-ripened tomatoes, sweet and juicy.',
  },
  {
    id: '2',
    title: 'Fresh Spinach (Palak)',
    price: '₹30',
    unit: 'bunch',
    rating: '4.7',
    image: require('../../assets/images/home_feed_image_3.jpg'),
    description: 'Crisp, nutrient-dense organic spinach leaves, perfect for salads or cooking.',
  },
  {
    id: '3',
    title: 'Country Eggs (Free Range)',
    price: '₹90',
    unit: 'dozen',
    rating: '4.9',
    image: require('../../assets/images/home_feed_image_4.jpg'),
    description: 'Nutritious free-range country eggs laid by healthy, grain-fed hens.',
  },
  {
    id: '4',
    title: 'Desi Cow A2 Ghee',
    price: '₹650',
    unit: '500ml',
    rating: '4.95',
    image: require('../../assets/images/home_feed_image_5.jpg'),
    description: 'Traditionally prepared A2 cow ghee, rich in aroma and health benefits.',
  },
  {
    id: '5',
    title: 'Alphonso Mangoes',
    price: '₹450',
    unit: 'dozen',
    rating: '4.85',
    image: require('../../assets/images/home_feed_image_6.jpg'),
    description: 'Sweet, fragrant, premium Alphonso mangoes direct from Devgad farms.',
  },
  {
    id: '6',
    title: 'Pure Cow Milk',
    price: '₹38',
    unit: '500ml',
    rating: '4.75',
    image: require('../../assets/images/home_feed_image_9.jpg'),
    description: 'Raw, unpasteurized pure cow milk, chilled and delivered fresh daily.',
  },
];

export default function HomeScreen({ navigation }) {
  const [selectedCategory, setSelectedCategory] = useState('1');

  const renderProductItem = ({ item }) => (
    <TouchableOpacity
      style={styles.productCard}
      activeOpacity={0.9}
      onPress={() => navigation.navigate('ProductDetail', { item })}
    >
      <View style={styles.productImageContainer}>
        <Image source={item.image} style={styles.productImage} resizeMode="cover" />
        <View style={styles.ratingBadge}>
          <MaterialIcons name="star" size={12} color="#EAA135" />
          <Text style={styles.ratingText}>{item.rating}</Text>
        </View>
      </View>
      
      <View style={styles.productInfo}>
        <Text style={styles.productTitle} numberOfLines={1}>{item.title}</Text>
        <View style={styles.priceRow}>
          <Text style={styles.productPrice}>{item.price}<Text style={styles.productUnit}> / {item.unit}</Text></Text>
          <TouchableOpacity style={styles.addButton} activeOpacity={0.7}>
            <Feather name="plus" size={16} color={colors.white} />
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.container}>
      {/* Top Header */}
      <View style={styles.header}>
        <View>
          <Text style={styles.welcomeText}>Namaste, Friend 👋</Text>
          <View style={styles.locationRow}>
            <Ionicons name="location" size={14} color={colors.primary} />
            <Text style={styles.locationText}>Koramangala, Bengaluru</Text>
          </View>
        </View>
        <Image
          source={require('../../assets/images/home_feed_image_9.jpg')}
          style={styles.avatar}
        />
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Search Bar */}
        <View style={styles.searchContainer}>
          <View style={styles.searchBox}>
            <Feather name="search" size={18} color={colors.outline} />
            <TextInput
              placeholder="Search fresh veggies, fruits..."
              placeholderTextColor={colors.outline}
              style={styles.searchInput}
            />
          </View>
          <TouchableOpacity style={styles.filterButton} activeOpacity={0.8}>
            <Feather name="sliders" size={18} color={colors.white} />
          </TouchableOpacity>
        </View>

        {/* Promotional Banner */}
        <View style={styles.banner}>
          <Image
            source={require('../../assets/images/home_feed_image_1.jpg')}
            style={styles.bannerBg}
          />
          <View style={styles.bannerOverlay} />
          <View style={styles.bannerContent}>
            <Text style={styles.bannerTag}>TODAY'S SPECIAL</Text>
            <Text style={styles.bannerTitle}>The Mango Festival</Text>
            <Text style={styles.bannerDesc}>Sweet Alphonso Mangoes directly from Devgad farms.</Text>
            <TouchableOpacity style={styles.bannerBtn} activeOpacity={0.8}>
              <Text style={styles.bannerBtnText}>Shop Now</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Categories Section */}
        <View style={styles.sectionHeader}>
          <Text style={[typography.headlineMd, styles.sectionTitle]}>Browse Farms</Text>
        </View>
        
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesScroll}
        >
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <TouchableOpacity
                key={cat.id}
                style={[styles.categoryCard, isActive && styles.categoryCardActive]}
                activeOpacity={0.8}
                onPress={() => setSelectedCategory(cat.id)}
              >
                <View style={[styles.categoryIconContainer, isActive && styles.categoryIconContainerActive]}>
                  <Ionicons name={cat.icon} size={20} color={isActive ? colors.white : colors.primary} />
                </View>
                <Text style={[styles.categoryName, isActive && styles.categoryNameActive]}>{cat.name}</Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Fresh Products Grid */}
        <View style={styles.sectionHeader}>
          <Text style={[typography.headlineMd, styles.sectionTitle]}>Fresh For You</Text>
          <TouchableOpacity>
            <Text style={styles.seeAllText}>See All</Text>
          </TouchableOpacity>
        </View>

        <FlatList
          data={PRODUCTS}
          renderItem={renderProductItem}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={styles.gridRow}
          contentContainerStyle={styles.gridContainer}
        />
      </ScrollView>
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
    paddingBottom: 8,
  },
  welcomeText: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
  },
  locationRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
    gap: 4,
  },
  locationText: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.onSurface,
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  searchContainer: {
    flexDirection: 'row',
    paddingHorizontal: 20,
    marginTop: 16,
    gap: 12,
  },
  searchBox: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 16,
    borderRadius: 30,
    height: 48,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    gap: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 14,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurface,
  },
  filterButton: {
    width: 48,
    height: 48,
    backgroundColor: colors.primary,
    borderRadius: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  banner: {
    marginHorizontal: 20,
    marginTop: 20,
    height: 160,
    borderRadius: 20,
    overflow: 'hidden',
    position: 'relative',
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
  },
  bannerBg: {
    width: '100%',
    height: '100%',
  },
  bannerOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(13, 99, 27, 0.45)',
  },
  bannerContent: {
    position: 'absolute',
    left: 20,
    top: 20,
    bottom: 20,
    right: 20,
    justifyContent: 'center',
    alignItems: 'flex-start',
  },
  bannerTag: {
    color: colors.primaryContainer,
    backgroundColor: colors.background,
    fontSize: 9,
    fontFamily: 'Montserrat_700Bold',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 10,
    overflow: 'hidden',
    letterSpacing: 1,
  },
  bannerTitle: {
    color: colors.white,
    fontSize: 22,
    fontFamily: 'Montserrat_700Bold',
    marginTop: 6,
  },
  bannerDesc: {
    color: colors.background,
    fontSize: 11,
    fontFamily: 'BeVietnamPro_400Regular',
    marginTop: 4,
    maxWidth: 200,
  },
  bannerBtn: {
    backgroundColor: colors.white,
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    marginTop: 10,
  },
  bannerBtnText: {
    color: colors.primary,
    fontSize: 11,
    fontFamily: 'BeVietnamPro_600SemiBold',
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    marginTop: 24,
    marginBottom: 12,
  },
  sectionTitle: {
    color: colors.onBackground,
  },
  seeAllText: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.primary,
  },
  categoriesScroll: {
    paddingLeft: 20,
    paddingRight: 8,
    gap: 12,
  },
  categoryCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    gap: 8,
  },
  categoryCardActive: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  categoryIconContainer: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  categoryIconContainerActive: {
    backgroundColor: colors.primaryContainer,
  },
  categoryName: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.onSurfaceVariant,
  },
  categoryNameActive: {
    color: colors.white,
  },
  gridContainer: {
    paddingHorizontal: 20,
  },
  gridRow: {
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  productCard: {
    width: COLUMN_WIDTH,
    backgroundColor: colors.surface,
    borderRadius: 16,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
  },
  productImageContainer: {
    width: '100%',
    aspectRatio: 1.1,
    position: 'relative',
    backgroundColor: colors.background,
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  ratingBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
    gap: 3,
  },
  ratingText: {
    fontSize: 10,
    fontFamily: 'Montserrat_700Bold',
    color: colors.onSurface,
  },
  productInfo: {
    padding: 12,
  },
  productTitle: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.onSurface,
    marginBottom: 4,
  },
  priceRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 2,
  },
  productPrice: {
    fontSize: 16,
    fontFamily: 'Montserrat_700Bold',
    color: colors.primary,
  },
  productUnit: {
    fontSize: 10,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
  },
  addButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
