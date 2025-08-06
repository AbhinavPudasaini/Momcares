import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Image,
  TouchableOpacity,
  Dimensions,
  SafeAreaView,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get('window');

const Cards = ({elements, sub, desc, c1, c2})=>{
  return(
    <View style={styles.cardContainer}>
          <LinearGradient
            colors={[`${c1}`, `${c2}`]}
            style={styles.card}
          >
            <View style={styles.cardContent}>
              <View style={styles.cardTextContainer}>
                <Text style={styles.cardTitle}>{elements}'s Journey</Text>
                <Text style={styles.cardSubtitle}>{sub}</Text>
                <Text style={styles.cardDescription}>
                  {desc}
                </Text>
              </View>
              <TouchableOpacity style={styles.cardButton}>
                <Text style={styles.cardButtonText}>→</Text>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
  )
}

const FirstPage = () => {
  const [currentSlide, setCurrentSlide] = useState(1);

  // Sample pregnancy-related images (using placeholder URLs)
  const swiperImages = [
    'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=250&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=400&h=250&fit=crop&crop=center',
    'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=400&h=250&fit=crop&crop=center',
  ];

  const handleScroll = (event) => {
    const slideIndex = Math.round(event.nativeEvent.contentOffset.x / width);
    setCurrentSlide(slideIndex);
  };

  const renderDots = () => {
    return (
      <View style={styles.dotsContainer}>
        {swiperImages.map((_, index) => (
          <View
            key={index}
            style={[
              styles.dot,
              currentSlide === index ? styles.activeDot : styles.inactiveDot,
            ]}
          />
        ))}
      </View>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        {/* Header Section */}
        <View style={styles.header}>
          <Text style={styles.headerText}>Your journey to</Text>
          <Text style={styles.headerBold}>wellness begins</Text>
          <Text style={styles.headerText}>here</Text>
          <Text style={styles.subtitle}>
            Personalized care for every stage of{'\n'}motherhood and childhood
          </Text>
        </View>

        {/* Swiper Section */}
        <View style={styles.swiperContainer}>
          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            scrollEventThrottle={16}
          >
            {swiperImages.map((imageUrl, index) => (
              <View key={index} style={styles.slide}>
                <LinearGradient
                  colors={['rgba(162, 223, 162, 0.3)', 'rgba(162, 223, 162, 0.8)']}
                  style={styles.slideGradient}
                >
                  <Image source={{ uri: imageUrl }} style={styles.slideImage} />
                  <View style={styles.slideContent}>
                    <View style={styles.playButton}>
                      <Text style={styles.playIcon}>▶</Text>
                    </View>
                    <Text style={styles.slideText}>
                      Family bonding moments with gentle guidance
                    </Text>
                  </View>
                </LinearGradient>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Mother's Journey Card */}
        <Cards 
          elements="Mother's" 
          sub="Your journey to wellness begins here" 
          desc="Personalized care for every stage of motherhood and childhood"
          c1="#FFE8E8"
          c2="#FFF0F0"
        />
        {/* Child Journey */}
        <Cards 
          elements="Child's" 
          sub="Your journey to wellness begins here" 
          desc="Personalized care for every stage of motherhood and childhood"
          c1="#E8F0FF"
          c2="#F0F4FF"
        />
        
      </ScrollView>
    </SafeAreaView>
  );
};
