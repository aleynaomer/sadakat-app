import React from 'react';
import styled, { useTheme } from 'styled-components/native';
import { TouchableOpacity, FlatList, Alert, Linking, StatusBar, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const branchesData = [
  {
    id: '1',
    title: 'Karvon Şubesi',
    description:
      'Evden mi çalışıyorsun? Kütüphane üstüne üstüne mi gelmeye başladı? Karvon şubemiz geniş masaları ve ferah çalışma ortamıyla seni bekliyor!',
    image: require('../../assets/images/karvon.png'),
    address: 'Barbaros, Ihlamur Blv. No:1, 34746 Ataşehir/İstanbul',
  },
  {
    id: '2',
    title: 'Suadiye Şubesi',
    description:
      'Lezzetli kahvelerimizden kapıp manzaranın tadını çıkarmak istiyorsan Suadiye şubemize bir uğrayabilirsin!',
    image: require('../../assets/images/suadiye.png'),
    address: 'Suadiye, Bağdat Cd. No:400, 34740 Kadıköy/İstanbul',
  },
];

const StyledSafeArea = styled(SafeAreaView)`
  flex: 1;
  background-color: transparent;
`;

const Header = styled.View`
  flex-direction: row;
  padding: 20px; /* Diğer ekranlarla tutarlı padding */
  align-items: center;
  background-color: transparent;
`;



const HeaderTitle = styled.Text`
  flex: 1;
  text-align: center;
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.heading};
  font-size: ${(props) => props.theme.fontSizes.large}; /* Sayfa başlıkları için large */
  
  color: ${(props) => props.theme.text};
`;

const BranchCard = styled.View`
  background-color: ${(props) => props.theme.surface};
  border-radius: 16px;
  margin: 10px 20px;
  overflow: hidden;
`;

const CardImage = styled.Image`
  width: 100%;
  height: 180px;
  resize-mode: cover;
`;

const CardContent = styled.View`
  padding: 16px 20px;
  align-items: flex-start;
`;

const CardTitle = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.subheading};
  font-size: ${(props) => props.theme.fontSizes.medium};
  
  color: ${(props) => props.theme.text};
  margin-bottom: 6px;
`;

const CardDescription = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.regular};
  
  color: ${(props) => props.theme.textSecondary};
  line-height: 22px;
  margin-bottom: 12px;
`;

const ViewOnMapButton = styled.TouchableOpacity`
  background-color: ${(props) => props.theme.button};
  padding: 12px 14px;
  border-radius: 10px;
  align-items: center;
`;

const ViewOnMapButtonText = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.subheading};
  font-size: ${(props) => props.theme.fontSizes.regular};
  
  color: ${(props) => props.theme.buttonText};
`;

const BranchesScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();

  const openMap = (address: string) => {
    const url = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address )}`;
    Linking.openURL(url).catch(() => Alert.alert('Hata', 'Harita açılamadı.'));
  };

  const renderBranch = ({ item }: any) => (
    <BranchCard>
      <CardImage source={item.image} />
      <CardContent>
        <CardTitle>{item.title}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
        <ViewOnMapButton onPress={() => openMap(item.address)}>
          <ViewOnMapButtonText>Haritada Görüntüle</ViewOnMapButtonText>
        </ViewOnMapButton>
      </CardContent>
    </BranchCard>
  );

  return (
    <LinearGradient colors={theme.backgroundGradient} style={{ flex: 1 }}>
      <StyledSafeArea>
        {/* Header yapısını diğer ekranlarla tutarlı hale getirelim */}
        <Header>
          <TouchableOpacity onPress={() => navigation.goBack()}>
            <FontAwesome name="arrow-left" size={24} color={theme.text} />
          </TouchableOpacity>
          <HeaderTitle>Şubelerimiz</HeaderTitle>
          {/* Sağ tarafa boşluk bırakmak için bir View ekleyebiliriz */}
          <View style={{ width: 24 }} /> 
        </Header>

        <FlatList
          data={branchesData}
          renderItem={renderBranch}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 30, paddingTop: 4 }}
          showsVerticalScrollIndicator={false}
        />
      </StyledSafeArea>
    </LinearGradient>
  );
};

export default BranchesScreen;
