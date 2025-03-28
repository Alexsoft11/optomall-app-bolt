import { View, Text, StyleSheet, ScrollView, Image, TouchableOpacity, useWindowDimensions } from 'react-native';
import { useEffect, useState } from 'react';
import { Moon, Sun, Search } from 'lucide-react-native';
import { useTheme } from '@/hooks/useTheme';
import { useLanguage } from '@/hooks/useLanguage';
import type { Category, Product } from '@/lib/api/types';

// Mock data for development
const MOCK_CATEGORIES: Category[] = [
  {
    id: 1,
    name: 'Home Appliances',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=500',
    created_at: '',
    updated_at: '',
  },
  {
    id: 2,
    name: 'PC & Laptop',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500',
    created_at: '',
    updated_at: '',
  },
  // Add more categories...
];

const MOCK_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'VR Headset Pro',
    description: 'Next-gen virtual reality experience',
    price: 599000,
    image: 'https://images.unsplash.com/photo-1622979135225-d2ba269cf1ac?w=500',
    category_id: 1,
    created_at: '',
    updated_at: '',
  },
  {
    id: 2,
    name: 'Wireless Gaming Mouse',
    description: 'Ultra-responsive gaming mouse',
    price: 299000,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=500',
    category_id: 2,
    created_at: '',
    updated_at: '',
  },
  // Add more products...
];

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const { theme, toggleTheme, isDark } = useTheme();
  const { t, language, changeLanguage } = useLanguage();
  const [categories, setCategories] = useState<Category[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      // For development, use mock data
      setCategories(MOCK_CATEGORIES);
      setProducts(MOCK_PRODUCTS);
    } catch (err) {
      setError('Error loading data');
    } finally {
      setLoading(false);
    }
  }

  const styles = createStyles(isDark, width);

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Image
          source={{ uri: 'https://your-logo-url.com/logo.png' }}
          style={styles.logo}
        />
        <View style={styles.headerControls}>
          <TouchableOpacity onPress={toggleTheme} style={styles.iconButton}>
            {isDark ? <Sun size={24} color="#fff" /> : <Moon size={24} color="#000" />}
          </TouchableOpacity>
          <View style={styles.languageSelector}>
            {(['en', 'ru', 'uz'] as const).map((lang) => (
              <TouchableOpacity
                key={lang}
                onPress={() => changeLanguage(lang)}
                style={[
                  styles.langButton,
                  language === lang && styles.langButtonActive,
                ]}
              >
                <Text
                  style={[
                    styles.langButtonText,
                    language === lang && styles.langButtonTextActive,
                  ]}
                >
                  {lang.toUpperCase()}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.hero}>
        <Text style={styles.heroTitle}>{t('home.title')}</Text>
        <Text style={styles.heroSubtitle}>{t('home.subtitle')}</Text>
        <Text style={styles.heroDescription}>{t('home.description')}</Text>
        <View style={styles.heroButtons}>
          <TouchableOpacity style={styles.primaryButton}>
            <Text style={styles.primaryButtonText}>{t('home.shopNow')}</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.secondaryButton}>
            <Text style={styles.secondaryButtonText}>{t('home.learnMore')}</Text>
          </TouchableOpacity>
        </View>
      </View>

      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Search size={20} color={isDark ? '#fff' : '#000'} />
          <Text style={styles.searchPlaceholder}>{t('common.search')}</Text>
        </View>
      </View>

      <View style={styles.categoriesSection}>
        <Text style={styles.sectionTitle}>{t('home.categories')}</Text>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoriesList}
        >
          {categories.map((category) => (
            <TouchableOpacity key={category.id} style={styles.categoryCard}>
              <Image
                source={{ uri: category.image }}
                style={styles.categoryImage}
              />
              <Text style={styles.categoryName}>
                {t(`categories.${category.name.toLowerCase().replace(' & ', '')}`)}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.productsSection}>
        <Text style={styles.sectionTitle}>{t('home.recommended')}</Text>
        <View style={styles.productsGrid}>
          {products.map((product) => (
            <TouchableOpacity key={product.id} style={styles.productCard}>
              <Image
                source={{ uri: product.image }}
                style={styles.productImage}
              />
              <Text style={styles.productName}>{product.name}</Text>
              <Text style={styles.productPrice}>
                {product.price.toLocaleString()} сум
              </Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const createStyles = (isDark: boolean, width: number) =>
  StyleSheet.create({
    container: {
      flex: 1,
      backgroundColor: isDark ? '#1a1a1a' : '#fff',
    },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: 16,
      backgroundColor: isDark ? '#2a2a2a' : '#fff',
      borderBottomWidth: 1,
      borderBottomColor: isDark ? '#333' : '#f1f1f1',
    },
    logo: {
      width: 120,
      height: 40,
      resizeMode: 'contain',
    },
    headerControls: {
      flexDirection: 'row',
      alignItems: 'center',
    },
    iconButton: {
      padding: 8,
      marginRight: 16,
    },
    languageSelector: {
      flexDirection: 'row',
      backgroundColor: isDark ? '#333' : '#f1f1f1',
      borderRadius: 8,
      padding: 4,
    },
    langButton: {
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 6,
    },
    langButtonActive: {
      backgroundColor: isDark ? '#fff' : '#000',
    },
    langButtonText: {
      color: isDark ? '#fff' : '#000',
      fontSize: 14,
      fontWeight: '500',
    },
    langButtonTextActive: {
      color: isDark ? '#000' : '#fff',
    },
    hero: {
      padding: 24,
      alignItems: 'center',
      backgroundColor: isDark ? '#2a2a2a' : '#f8f8f8',
    },
    heroTitle: {
      fontSize: 32,
      fontWeight: 'bold',
      color: isDark ? '#fff' : '#000',
      textAlign: 'center',
    },
    heroSubtitle: {
      fontSize: 24,
      color: isDark ? '#ccc' : '#666',
      marginTop: 8,
      textAlign: 'center',
    },
    heroDescription: {
      fontSize: 16,
      color: isDark ? '#999' : '#666',
      marginTop: 16,
      textAlign: 'center',
      maxWidth: 600,
    },
    heroButtons: {
      flexDirection: 'row',
      marginTop: 24,
    },
    primaryButton: {
      backgroundColor: '#FF4D4D',
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 8,
      marginRight: 12,
    },
    primaryButtonText: {
      color: '#fff',
      fontSize: 16,
      fontWeight: 'bold',
    },
    secondaryButton: {
      backgroundColor: 'transparent',
      paddingHorizontal: 24,
      paddingVertical: 12,
      borderRadius: 8,
      borderWidth: 1,
      borderColor: isDark ? '#fff' : '#000',
    },
    secondaryButtonText: {
      color: isDark ? '#fff' : '#000',
      fontSize: 16,
      fontWeight: 'bold',
    },
    searchSection: {
      padding: 16,
    },
    searchBar: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: isDark ? '#333' : '#f1f1f1',
      borderRadius: 8,
      padding: 12,
    },
    searchPlaceholder: {
      marginLeft: 12,
      color: isDark ? '#999' : '#666',
      fontSize: 16,
    },
    categoriesSection: {
      padding: 16,
    },
    sectionTitle: {
      fontSize: 24,
      fontWeight: 'bold',
      marginBottom: 16,
      color: isDark ? '#fff' : '#000',
    },
    categoriesList: {
      flexDirection: 'row',
    },
    categoryCard: {
      marginRight: 16,
      alignItems: 'center',
      width: 120,
    },
    categoryImage: {
      width: 120,
      height: 120,
      borderRadius: 60,
      backgroundColor: isDark ? '#333' : '#f1f1f1',
    },
    categoryName: {
      marginTop: 8,
      fontSize: 14,
      textAlign: 'center',
      color: isDark ? '#fff' : '#000',
    },
    productsSection: {
      padding: 16,
    },
    productsGrid: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      justifyContent: 'space-between',
    },
    productCard: {
      width: (width - 48) / 2,
      marginBottom: 16,
      backgroundColor: isDark ? '#2a2a2a' : '#f8f8f8',
      borderRadius: 12,
      padding: 12,
    },
    productImage: {
      width: '100%',
      height: 150,
      borderRadius: 8,
      backgroundColor: isDark ? '#333' : '#f1f1f1',
    },
    productName: {
      marginTop: 8,
      fontSize: 16,
      fontWeight: '500',
      color: isDark ? '#fff' : '#000',
    },
    productPrice: {
      marginTop: 4,
      fontSize: 16,
      fontWeight: 'bold',
      color: '#FF4D4D',
    },
  });