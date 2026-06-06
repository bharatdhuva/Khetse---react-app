import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, ScrollView, SafeAreaView, Dimensions, Linking } from 'react-native';
import { Ionicons, Feather, FontAwesome5, MaterialIcons } from '@expo/vector-icons';
import colors from '../constants/colors';
import typography from '../constants/typography';

const { width } = Dimensions.get('window');

export default function OrderTrackingScreen({ navigation }) {
  const orderItems = [
    {
      id: '1',
      title: 'Organic Vine Tomatoes',
      qty: '1 kg',
      image: require('../../assets/images/order_tracking_image_3.jpg'),
    },
    {
      id: '2',
      title: 'Pure Cow Milk',
      qty: '1 L',
      image: require('../../assets/images/order_tracking_image_4.jpg'),
    },
  ];

  const handleCall = () => {
    Linking.openURL('tel:+919876543210').catch(() => {
      alert('Could not launch phone app.');
    });
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => navigation.navigate('Home')}>
          <Ionicons name="close" size={20} color={colors.onSurface} />
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Text style={[typography.headlineMd, styles.headerTitle]}>Order Tracking</Text>
          <Text style={styles.headerSubtitle}>Order ID: #O4857-190</Text>
        </View>
        <View style={{ width: 40 }} /> {/* Spacer */}
      </View>

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={styles.scrollContent}>
        {/* Mock Map View */}
        <View style={styles.mapContainer}>
          <Image
            source={require('../../assets/images/order_tracking_image_1.jpg')}
            style={styles.mapImage}
            resizeMode="cover"
          />
          <View style={styles.mapOverlay}>
            <View style={styles.etaCard}>
              <Text style={styles.etaLabel}>Arriving in</Text>
              <Text style={styles.etaTime}>15 mins</Text>
            </View>
          </View>
        </View>

        {/* Status Card */}
        <View style={styles.card}>
          <Text style={[typography.labelMd, styles.cardTitle]}>Delivery Timeline</Text>
          
          <View style={styles.timeline}>
            {/* Step 1: Placed */}
            <View style={styles.timelineItem}>
              <View style={styles.timelineLineActive} />
              <View style={styles.iconCircleActive}>
                <Ionicons name="checkmark" size={14} color={colors.white} />
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.statusTitle}>Order Placed</Text>
                <Text style={styles.statusTime}>Today, 10:00 AM</Text>
              </View>
            </View>

            {/* Step 2: Packed */}
            <View style={styles.timelineItem}>
              <View style={styles.timelineLineActive} />
              <View style={styles.iconCircleActive}>
                <Ionicons name="checkmark" size={14} color={colors.white} />
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.statusTitle}>Freshly Packed</Text>
                <Text style={styles.statusTime}>Today, 10:15 AM</Text>
              </View>
            </View>

            {/* Step 3: Out for Delivery */}
            <View style={styles.timelineItem}>
              <View style={styles.timelineLineInactive} />
              <View style={styles.iconCirclePulse}>
                <View style={styles.pulseInner} />
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.statusTitleActive}>Out for Delivery</Text>
                <Text style={styles.statusTimeActive}>Today, 10:30 AM</Text>
              </View>
            </View>

            {/* Step 4: Arrived */}
            <View style={styles.timelineItem}>
              <View style={[styles.iconCircleInactive, { marginTop: 4 }]}>
                <View style={styles.dotInner} />
              </View>
              <View style={styles.timelineContent}>
                <Text style={styles.statusTitleInactive}>Arrived at Doorstep</Text>
                <Text style={styles.statusTimeInactive}>Pending ETA 10:45 AM</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Driver Contact Card */}
        <View style={styles.driverCard}>
          <Image
            source={require('../../assets/images/order_tracking_image_2.jpg')}
            style={styles.driverAvatar}
          />
          <View style={styles.driverInfo}>
            <Text style={styles.driverName}>Santhosh Kumar</Text>
            <View style={styles.driverTag}>
              <MaterialIcons name="verified" size={12} color={colors.primary} />
              <Text style={styles.driverTagText}>Verified Delivery Partner</Text>
            </View>
          </View>
          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.actionBtnCall} onPress={handleCall}>
              <Feather name="phone" size={16} color={colors.white} />
              <Text style={styles.actionBtnCallText}>Call</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionBtnChat}>
              <Ionicons name="chatbubble-ellipses-outline" size={18} color={colors.primary} />
            </TouchableOpacity>
          </View>
        </View>

        {/* Order Items Preview */}
        <View style={styles.card}>
          <Text style={[typography.labelMd, styles.cardTitle]}>Items in Order</Text>
          {orderItems.map((item, index) => (
            <View key={item.id}>
              <View style={styles.itemRow}>
                <Image source={item.image} style={styles.itemPreviewImage} />
                <View style={styles.itemInfo}>
                  <Text style={styles.itemTitle}>{item.title}</Text>
                  <Text style={styles.itemQty}>Quantity: {item.qty}</Text>
                </View>
              </View>
              {index < orderItems.length - 1 && <View style={styles.itemDivider} />}
            </View>
          ))}
        </View>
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
    paddingBottom: 40,
  },
  mapContainer: {
    width: width - 40,
    height: 220,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 24,
    overflow: 'hidden',
    position: 'relative',
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
  },
  mapImage: {
    width: '100%',
    height: '100%',
  },
  mapOverlay: {
    position: 'absolute',
    top: 16,
    left: 16,
  },
  etaCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3,
  },
  etaLabel: {
    fontSize: 10,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
  },
  etaTime: {
    fontSize: 18,
    fontFamily: 'Montserrat_700Bold',
    color: colors.primary,
    marginTop: 2,
  },
  card: {
    backgroundColor: colors.surface,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
  },
  cardTitle: {
    color: colors.onSurface,
    marginBottom: 16,
  },
  timeline: {
    paddingLeft: 8,
  },
  timelineItem: {
    flexDirection: 'row',
    position: 'relative',
    paddingBottom: 24,
  },
  timelineLineActive: {
    position: 'absolute',
    left: 11,
    top: 24,
    width: 2,
    height: '100%',
    backgroundColor: colors.primary,
  },
  timelineLineInactive: {
    position: 'absolute',
    left: 11,
    top: 24,
    width: 2,
    height: '100%',
    backgroundColor: colors.surfaceVariant,
  },
  iconCircleActive: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  iconCirclePulse: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(13, 99, 27, 0.2)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  pulseInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: colors.primary,
  },
  iconCircleInactive: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.surfaceVariant,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  dotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.outline,
  },
  timelineContent: {
    marginLeft: 16,
    justifyContent: 'center',
  },
  statusTitle: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.onSurface,
  },
  statusTime: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
    marginTop: 2,
  },
  statusTitleActive: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.primary,
  },
  statusTimeActive: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.primaryContainer,
    marginTop: 2,
  },
  statusTitleInactive: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.outline,
  },
  statusTimeInactive: {
    fontSize: 12,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.outline,
    marginTop: 2,
  },
  driverCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.surface,
    marginHorizontal: 20,
    marginTop: 20,
    borderRadius: 20,
    padding: 16,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
    gap: 12,
  },
  driverAvatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
  },
  driverInfo: {
    flex: 1,
    gap: 4,
  },
  driverName: {
    fontSize: 14,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.onSurface,
  },
  driverTag: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  driverTagText: {
    fontSize: 10,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.primary,
  },
  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  actionBtnCall: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.primary,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    gap: 4,
  },
  actionBtnCallText: {
    color: colors.white,
    fontSize: 12,
    fontFamily: 'BeVietnamPro_600SemiBold',
  },
  actionBtnChat: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  itemPreviewImage: {
    width: 44,
    height: 44,
    borderRadius: 8,
    backgroundColor: colors.background,
  },
  itemInfo: {
    gap: 2,
  },
  itemTitle: {
    fontSize: 13,
    fontFamily: 'BeVietnamPro_600SemiBold',
    color: colors.onSurface,
  },
  itemQty: {
    fontSize: 11,
    fontFamily: 'BeVietnamPro_400Regular',
    color: colors.onSurfaceVariant,
  },
  itemDivider: {
    height: 1,
    backgroundColor: colors.surfaceVariant,
    marginVertical: 12,
  },
});
