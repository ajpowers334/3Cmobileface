import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  SafeAreaView,
  Dimensions,
} from 'react-native';
import { AuthForm } from '@/components/ui/auth-form';

const { width: screenWidth } = Dimensions.get('window');

export default function HomePageContent() {
  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Hero Section */}
        <View style={styles.heroSection}>
          <View style={styles.container}>
            <View style={styles.heroContent}>
              {/* Left Column - Content */}
              <View style={styles.leftColumn}>
                <View style={styles.contentWrapper}>
                  <View style={styles.badgeContainer}>
                    <Text style={styles.badgeText}>Empowering Youth, Inspiring Futures</Text>
                  </View>
                  
                  <Text style={styles.mainTitle}>Carolina Canyon Co.</Text>
                  
                  <Text style={styles.subtitle}>
                    3C's{' '}
                    <Text style={styles.highlightedText}>Daily Goals Tracker</Text>
                    {' '}and{' '}
                    <Text style={styles.highlightedText}>To-Do List</Text>
                  </Text>
                  
                  <Text style={styles.description}>
                    Providing transformative youth programs, workforce development, and financial literacy initiatives to
                    underserved communities in Washington, D.C. We ignite potential, foster lifelong learning, and build
                    pathways to economic mobility and generational success.
                  </Text>

                  {/* Features Grid */}
                  <View style={styles.featuresGrid}>
                    <View style={styles.featureItem}>
                      <View style={styles.featureHeader}>
                        <View style={styles.featureDot} />
                        <Text style={styles.featureTitle}>Youth Programs</Text>
                      </View>
                      <Text style={styles.featureDescription}>
                        Transformative initiatives for young minds
                      </Text>
                    </View>

                    <View style={styles.featureItem}>
                      <View style={styles.featureHeader}>
                        <View style={styles.featureDot} />
                        <Text style={styles.featureTitle}>Workforce Development</Text>
                      </View>
                      <Text style={styles.featureDescription}>
                        Career pathways in high-demand industries
                      </Text>
                    </View>

                    <View style={styles.featureItem}>
                      <View style={styles.featureHeader}>
                        <View style={styles.featureDot} />
                        <Text style={styles.featureTitle}>Financial Literacy</Text>
                      </View>
                      <Text style={styles.featureDescription}>
                        Building economic mobility for all
                      </Text>
                    </View>

                    <View style={styles.featureItem}>
                      <View style={styles.featureHeader}>
                        <View style={styles.featureDot} />
                        <Text style={styles.featureTitle}>Community Impact</Text>
                      </View>
                      <Text style={styles.featureDescription}>
                        Creating generational success in D.C.
                      </Text>
                    </View>
                  </View>
                </View>
              </View>

              {/* Right Column - Form */}
              <View style={styles.rightColumn}>
                <AuthForm />
              </View>
            </View>
          </View>

          {/* Decorative Element */}
          <View style={styles.decorativeElement} />
        </View>

        {/* STEMpact Academy Section */}
        <View style={styles.stemSection}>
          <View style={styles.container}>
            <View style={styles.stemContent}>
              <View style={styles.stemHeader}>
                <View style={styles.stemBadge}>
                  <Text style={styles.stemBadgeText}>Featured Program</Text>
                </View>
                <Text style={styles.stemTitle}>STEMpact Academy</Text>
                <Text style={styles.stemSubtitle}>Launching Futures in Tech</Text>
              </View>

              <View style={styles.stemBody}>
                <Text style={styles.stemDescription}>
                  Envision a future where today's youth become tomorrow's tech leaders, where innovation and creativity
                  drive progress. That's the promise of STEMpact Academy, an intensive program that equips young minds
                  with the skills and knowledge to thrive in the tech-driven world.
                </Text>

                <View style={styles.stemCard}>
                  <Text style={styles.stemCardText}>
                    STEMpact Academy is an intensive program designed to prepare youth and young adults for careers in
                    high-demand STEM industries. Through hands-on training, industry certifications, and real-world
                    experience, participants gain the skills and knowledge to succeed in fields such as AI, robotics,
                    gaming, and cybersecurity.
                  </Text>
                </View>

                {/* STEM Fields Grid */}
                <View style={styles.stemFieldsGrid}>
                  <View style={styles.stemFieldCard}>
                    <Text style={styles.stemFieldTitle}>AI</Text>
                    <Text style={styles.stemFieldSubtitle}>Artificial Intelligence</Text>
                  </View>

                  <View style={styles.stemFieldCard}>
                    <Text style={styles.stemFieldTitle}>Robotics</Text>
                    <Text style={styles.stemFieldSubtitle}>Automation & Design</Text>
                  </View>

                  <View style={styles.stemFieldCard}>
                    <Text style={styles.stemFieldTitle}>Gaming</Text>
                    <Text style={styles.stemFieldSubtitle}>Development & Design</Text>
                  </View>

                  <View style={styles.stemFieldCard}>
                    <Text style={styles.stemFieldTitle}>Security</Text>
                    <Text style={styles.stemFieldSubtitle}>Cybersecurity</Text>
                  </View>
                </View>
              </View>
            </View>
          </View>
        </View>

        {/* Bottom spacing for tab bar */}
        <View style={styles.bottomSpacer} />
      </ScrollView>
    </SafeAreaView>
  );
}

const isLargeScreen = screenWidth >= 768;
const isMediumScreen = screenWidth >= 640;

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  // Hero Section Styles
  heroSection: {
    backgroundColor: '#ffffff',
    overflow: 'hidden',
    position: 'relative',
  },
  container: {
    paddingHorizontal: 16,
    paddingVertical: 48,
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
  },
  heroContent: {
    flexDirection: isLargeScreen ? 'row' : 'column',
    gap: 48,
    alignItems: 'center',
  },
  leftColumn: {
    flex: 1,
    width: '100%',
  },
  rightColumn: {
    flex: 1,
    width: '100%',
    paddingLeft: isLargeScreen ? 32 : 0,
  },
  contentWrapper: {
    gap: 24,
  },
  badgeContainer: {
    backgroundColor: 'rgba(24, 88, 89, 0.1)',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 6,
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#185859',
  },
  mainTitle: {
    fontSize: isLargeScreen ? 48 : 36,
    fontWeight: 'bold',
    color: '#000000',
    lineHeight: isLargeScreen ? 56 : 42,
  },
  subtitle: {
    fontSize: 20,
    color: '#666666',
    lineHeight: 32,
  },
  highlightedText: {
    color: '#185859',
    fontWeight: '600',
  },
  description: {
    fontSize: 18,
    color: '#666666',
    lineHeight: 28,
  },
  featuresGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    marginTop: 16,
  },
  featureItem: {
    width: isMediumScreen ? '47%' : '100%',
    gap: 8,
  },
  featureHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  featureDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#185859',
  },
  featureTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
  },
  featureDescription: {
    fontSize: 14,
    color: '#666666',
    lineHeight: 21,
  },
  decorativeElement: {
    position: 'absolute',
    bottom: -128,
    right: -128,
    width: 256,
    height: 256,
    borderRadius: 128,
    backgroundColor: 'rgba(24, 88, 89, 0.05)',
    opacity: 0.5,
  },
  // STEM Section Styles
  stemSection: {
    backgroundColor: 'rgba(24, 88, 89, 0.1)',
    paddingVertical: 64,
  },
  stemContent: {
    maxWidth: 1024,
    alignSelf: 'center',
    width: '100%',
    gap: 32,
  },
  stemHeader: {
    alignItems: 'center',
    gap: 16,
  },
  stemBadge: {
    backgroundColor: 'rgba(24, 88, 89, 0.1)',
    borderRadius: 999,
    paddingHorizontal: 16,
    paddingVertical: 6,
  },
  stemBadgeText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#185859',
  },
  stemTitle: {
    fontSize: isLargeScreen ? 48 : 36,
    fontWeight: 'bold',
    textAlign: 'center',
    color: '#000000',
    lineHeight: isLargeScreen ? 56 : 42,
  },
  stemSubtitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#185859',
  },
  stemBody: {
    gap: 24,
  },
  stemDescription: {
    fontSize: 18,
    color: 'rgba(0, 0, 0, 0.9)',
    lineHeight: 28,
    textAlign: 'center',
  },
  stemCard: {
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 24,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  stemCardText: {
    fontSize: 16,
    color: 'rgba(0, 0, 0, 0.9)',
    lineHeight: 26,
  },
  stemFieldsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 16,
    justifyContent: 'center',
  },
  stemFieldCard: {
    backgroundColor: '#ffffff',
    borderRadius: 8,
    padding: 16,
    borderWidth: 1,
    borderColor: '#e5e5e5',
    alignItems: 'center',
    minWidth: 140,
    width: isMediumScreen ? '22%' : '47%',
  },
  stemFieldTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#185859',
    marginBottom: 4,
  },
  stemFieldSubtitle: {
    fontSize: 12,
    color: '#666666',
    textAlign: 'center',
  },
  bottomSpacer: {
    height: 32,
  },
});
