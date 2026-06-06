import React from 'react';
import { StyleSheet, Text, View, Image, TouchableOpacity, SafeAreaView, Dimensions } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import colors from '../constants/colors';
import typography from '../constants/typography';

const { width } = Dimensions.get('window');

export default function OnboardingScreen({ navigation }) {
  return (
    <SafeAreaView style={styles.container}>
      {/* Background Mandala overlay (simplified via clean vector lines or styles) */}
      <View style={styles.backgroundOverlay} />

      {/* Header */}
      <View style={styles.header}>
        <Text style={[typography.displayLg, styles.logoText]}>Khet se</Text>
      </View>

      {/* Hero Image Container */}
      <View style={styles.heroContainer}>
        <View style={styles.imageCard}>
          <Image
            source={require('../../assets/images/onboarding_large_image_1.jpg')}
            style={styles.heroImage}
            resizeMode="cover"
          />
          <View style={styles.gradientOverlay} />
        </View>

        {/* Floating Interaction Element */}
        <View style={styles.floatingBadge}>
          <View style={styles.iconCircle}>
            <MaterialIcons name="eco" size={20} color={colors.white} />
          </View>
          <View>
            <Text style={[typography.labelMd, styles.badgeTitle]}>100% Organic</Text>
            <Text style={styles.badgeSubtitle}>VERIFIED FARMERS</Text>
          </View>
        </View>
      </View>

      {/* Text Content */}
      <View style={styles.contentContainer}>
        <Text style={[typography.headlineLgMobile, styles.title]}>
          Farm to Home, Freshly Picked.
        </Text>
        <Text style={[typography.bodyMd, styles.description]}>
          Connecting you directly with local farmers for the freshest organic produce delivered to your doorstep.
        </Text>
      </View>

      {/* Action Footer */}
      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.primaryButton}
          activeOpacity={0.8}
          onPress={() => navigation.navigate('MainTabs')}
        >
          <Text style={[typography.labelMd, styles.buttonText]}>Get Started</Text>
          <MaterialIcons name="arrow-forward" size={18} color={colors.white} />
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton}>
          <Text style={[typography.bodyMd, styles.loginText]}>
            Already have an account? <Text style={styles.loginTextBold}>Log In</Text>
          </Text>
        </TouchableOpacity>

        {/* Progress Indicator */}
        <View style={styles.progressContainer}>
          <View style={styles.progressPill} />
          <View style={styles.progressDot} />
          <View style={styles.progressDot} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backgroundOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    opacity: 0.02,
    backgroundColor: colors.secondary,
  },
  header: {
    paddingTop: 32,
    paddingBottom: 16,
  },
  logoText: {
    color: colors.primary,
    textAlign: 'center',
  },
  heroContainer: {
    position: 'relative',
    width: '100%',
    maxWidth: 400,
    paddingHorizontal: 20,
    alignItems: 'center',
    marginVertical: 10,
  },
  imageCard: {
    width: '100%',
    aspectRatio: 4 / 5,
    borderRadius: 24,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.15,
    shadowRadius: 15,
    elevation: 8,
    transform: [{ rotate: '1deg' }],
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  gradientOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(247, 251, 240, 0.15)',
  },
  floatingBadge: {
    position: 'absolute',
    bottom: -15,
    right: 15,
    backgroundColor: colors.surface,
    padding: 12,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
    elevation: 6,
    borderWidth: 1,
    borderColor: colors.surfaceVariant,
  },
  iconCircle: {
    backgroundColor: colors.primary,
    padding: 6,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeTitle: {
    color: colors.onSurface,
  },
  badgeSubtitle: {
    fontSize: 9,
    fontFamily: 'Montserrat_700Bold',
    color: colors.onSurfaceVariant,
    letterSpacing: 1,
  },
  contentContainer: {
    width: '100%',
    paddingHorizontal: 20,
    alignItems: 'center',
    marginVertical: 20,
  },
  title: {
    color: colors.onBackground,
    textAlign: 'center',
    marginBottom: 8,
  },
  description: {
    color: colors.onSurfaceVariant,
    textAlign: 'center',
    lineHeight: 24,
    maxWidth: 320,
  },
  footer: {
    width: '100%',
    paddingHorizontal: 20,
    paddingBottom: 30,
    alignItems: 'center',
    gap: 16,
  },
  primaryButton: {
    width: '100%',
    maxWidth: 340,
    backgroundColor: colors.primary,
    paddingVertical: 16,
    borderRadius: 30,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    shadowColor: colors.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 4,
  },
  buttonText: {
    color: colors.white,
  },
  secondaryButton: {
    paddingVertical: 8,
  },
  loginText: {
    color: colors.onSurfaceVariant,
  },
  loginTextBold: {
    color: colors.primary,
    fontWeight: '700',
  },
  progressContainer: {
    flexDirection: 'row',
    gap: 6,
    marginTop: 10,
    alignItems: 'center',
  },
  progressPill: {
    height: 6,
    width: 32,
    backgroundColor: colors.primary,
    borderRadius: 3,
  },
  progressDot: {
    height: 6,
    width: 6,
    backgroundColor: colors.surfaceVariant,
    borderRadius: 3,
  },
});
