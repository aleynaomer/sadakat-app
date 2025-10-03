
import React, { useState, useEffect, useRef } from 'react';
import styled, { useTheme } from 'styled-components/native';
import { ImageSourcePropType, Alert, FlatList, View, Dimensions, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/RootNavigator';

import HomeHeader from '../components/HomeHeader';
import LoyaltyCard from '../components/LoyaltyCard';
import FeaturedContentCard from '../components/FeaturedContentCard';

const categories: { id: string; name: string; image: ImageSourcePropType }[] = [
  { id: '1', name: 'Anket', image: require('../../assets/images/yenilezzet.png') },
  { id: '2', name: 'Kampanyalar', image: require('../../assets/images/kampanya.png') },
  { id: '3', name: 'Şubelerimiz', image: require('../../assets/images/sube.png') },
];

const featuredData: { id: string; title: string; subtitle: string; imageSource: ImageSourcePropType }[] = [
  { id: '1', title: 'Matcha Tarifi', subtitle: 'Günün lezzeti', imageSource: require('../../assets/images/matcha.png') },
  { id: '2', title: 'Kahve Demleme Atölyesi', subtitle: 'Etkinliklerimize göz atın', imageSource: require('../../assets/images/kahvedemleme.png') },
  { id: '3', title: 'Arkadaşını Davet Et', subtitle: '1 damga kazan!', imageSource: require('../../assets/images/arkadas.png') },
];

const StyledSafeArea = styled.SafeAreaView`
  flex: 1;
  background-color: transparent;
`;

const CategoriesContainer = styled.View`
  padding: 20px 0px 15px 0px;
  background-color: transparent;
  flex-direction: row;
  justify-content: space-around;
  align-items: center;
  padding-horizontal: 20px;
`;

const CategoryItemContainer = styled.TouchableOpacity`
  align-items: center;
  width: 80px;
`;

const CategoryCircle = styled.View`
  width: 70px;
  height: 70px;
  border-radius: 35px;
  margin-bottom: 8px;
  background-color: ${(props) => props.theme.surface}; /* Temadan rengi alıyoruz */
  justify-content: center;
  align-items: center;
  border-width: 2px;
  border-color: ${(props) => props.theme.secondary};
`;

const CategoryImage = styled.Image`
  width: 40px;
  height: 40px;
  tint-color: ${(props) => props.theme.textSecondary};
`;

const CategoryText = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ BURADA --- */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.tiny}; /* 12px için 'tiny' kullanıyoruz */
  
  color: ${(props) => props.theme.textSecondary};
  text-align: center;
`;

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Main'>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();
  const theme = useTheme();
  const { width: screenWidth } = Dimensions.get('window');
  const CARD_WIDTH = screenWidth;

  const [activeIndex, setActiveIndex] = useState(0);
  const flatListRef = useRef<FlatList<any>>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveIndex(prevIndex => {
        const nextIndex = (prevIndex + 1) % featuredData.length;
        flatListRef.current?.scrollToIndex({
          index: nextIndex,
          animated: true,
        });
        return nextIndex;
      });
    }, 3000); 

    return () => clearInterval(interval);
  }, []); 
  const handleCategoryPress = (categoryName: string) => {
    if (categoryName === 'Anket') navigation.navigate('Anket');
    else if (categoryName === 'Kampanyalar') navigation.navigate('Campaigns');
    else if (categoryName === 'Şubelerimiz') navigation.navigate('Branches');
    else Alert.alert('Kategori Tıklandı', `"${categoryName}" kategorisine tıkladınız.`);
  };

  const renderFeaturedCard = ({ item }: { item: typeof featuredData[0] }) => (
    <View style={{ width: CARD_WIDTH, paddingHorizontal: 20 }}>
      <FeaturedContentCard
        title={item.title}
        subtitle={item.subtitle}
        imageSource={item.imageSource}
      />
    </View>
  );

  return (
    <LinearGradient colors={theme.backgroundGradient} style={{ flex: 1 }}>
      <StyledSafeArea>
        <ScrollView nestedScrollEnabled={true}>
          <HomeHeader />
          <CategoriesContainer>
            {categories.map((item) => (
              <CategoryItemContainer key={item.id} onPress={() => handleCategoryPress(item.name)}>
                <CategoryCircle>
                  <CategoryImage source={item.image} resizeMode="contain" />
                </CategoryCircle>
                <CategoryText>{item.name}</CategoryText>
              </CategoryItemContainer>
            ))}
          </CategoriesContainer>
          <LoyaltyCard />
          <View style={{ height: 250 }}>
            <FlatList
              ref={flatListRef}
              data={featuredData}
              renderItem={renderFeaturedCard}
              keyExtractor={(item) => item.id}
              horizontal={true}
              showsHorizontalScrollIndicator={false}
              snapToInterval={CARD_WIDTH}
              decelerationRate="fast"
              snapToAlignment="center"
              onMomentumScrollEnd={(event) => {
                const index = Math.floor(event.nativeEvent.contentOffset.x / CARD_WIDTH);
                setActiveIndex(index);
              }}
            />
          </View>
        </ScrollView>
      </StyledSafeArea>
    </LinearGradient>
  );
};

export default HomeScreen;
