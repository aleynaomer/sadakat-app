import React from 'react';
import styled, { useTheme } from 'styled-components/native';
import { TouchableOpacity, FlatList, Alert, StatusBar } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const campaignsData = [
  {
    id: '1',
    title: 'Bir kahve kime yeter!',
    description: 'Gün içinde alacağınız ikinci kahvenizde %50 indirim fırsatını kaçırmayın.',
    image: require('../../assets/images/indirim.png'),
  },
  {
    id: '2',
    title: 'Kendi termosunla gel, hem doğayı koru hem indirimi kap!',
    description: 'Kendi termosunu getiren müşterilerimize tüm kahvelerimizde %10 indirim fırsatı.',
    image: require('../../assets/images/termos.png'),
  },
];

const StyledSafeArea = styled(SafeAreaView)`
  flex: 1;
  background-color: transparent;
`;

const Header = styled.View`
  padding-top: ${StatusBar.currentHeight || 0}px;
  height: 64px;
  flex-direction: row;
  align-items: center;
  padding: 0 16px;
`;

const HeaderSide = styled.View`
  width: 40px;
  align-items: center;
  justify-content: center;
`;

const HeaderTitle = styled.Text`
  /* --- DEĞİŞİKLİK BURADA --- */
  font-family: ${(props) => props.theme.fonts.heading};
  font-size: ${(props) => props.theme.fontSizes.large};
  
  color: ${(props) => props.theme.text};
  margin-left: 20px;
`;

const CampaignCard = styled.View`
  background-color: ${(p) => p.theme.surface};
  border-radius: 16px;
  margin: 10px 20px;
  overflow: hidden;
`;

const CardImage = styled.Image.attrs({ resizeMode: 'cover' })`
  width: 100%;
  height: 180px;
`;

const CardContent = styled.View`
  padding: 16px 20px;
  align-items: flex-start;
`;

const CardTitle = styled.Text`
  /* --- DEĞİŞİKLİK BURADA --- */
  font-family: ${(props) => props.theme.fonts.subheading};
  font-size: ${(props) => props.theme.fontSizes.medium};
  
  color: ${(props) => props.theme.text};
  margin-bottom: 8px;
`;

const CardDescription = styled.Text`
  /* --- DEĞİŞİKLİK BURADA --- */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.regular};
  
  color: ${(props) => props.theme.textSecondary};
  margin-bottom: 16px;
`;

const GetCodeButton = styled.TouchableOpacity`
  background-color: ${(p) => p.theme.button};
  padding: 12px;
  border-radius: 10px;
  align-items: center;
`;

const GetCodeButtonText = styled.Text`
  /* --- DEĞİŞİKLİK BURADA --- */
  font-family: ${(props) => props.theme.fonts.subheading}; /* Buton yazıları da vurgulu olabilir */
  font-size: ${(props) => props.theme.fontSizes.regular};
  
  color: ${(props) => props.theme.buttonText};
`;

const CampaignsScreen = () => {
  const theme = useTheme() as any;
  const navigation = useNavigation<any>();

  const renderCampaign = ({ item }: { item: typeof campaignsData[number] }) => (
    <CampaignCard>
      <CardImage source={item.image} />
      <CardContent>
        <CardTitle>{item.title}</CardTitle>
        <CardDescription>{item.description}</CardDescription>
        <GetCodeButton
          onPress={() =>
            Alert.alert('Kod Alındı!', `"${item.title}" kampanyası için kodunuz: KAHVE123`)
          }
        >
          <GetCodeButtonText>Kampanya Kodunu Al</GetCodeButtonText>
        </GetCodeButton>
      </CardContent>
    </CampaignCard>
  );

  return (
    <LinearGradient colors={theme.backgroundGradient} style={{ flex: 1 }}>
      <StyledSafeArea>
        <Header>
          <HeaderSide>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <FontAwesome name="arrow-left" size={24} color={theme.text} />
            </TouchableOpacity>
          </HeaderSide>

          <HeaderTitle>Kampanyalar</HeaderTitle>

          <HeaderSide />
        </Header>

        <FlatList
          data={campaignsData}
          renderItem={renderCampaign}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingTop: 6, paddingBottom: 30 }}
          showsVerticalScrollIndicator={false}
        />
      </StyledSafeArea>
    </LinearGradient>
  );
};

export default CampaignsScreen;
