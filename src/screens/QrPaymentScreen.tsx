
import React from 'react';
import styled, { useTheme } from 'styled-components/native';
import { Alert, ImageBackground, TouchableOpacity } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import QRCode from 'react-native-qrcode-svg';
import { useNavigation } from '@react-navigation/native';


const StyledImageBackground = styled(ImageBackground)`
  flex: 1;
`;

const Overlay = styled.View`
  flex: 1;
  background-color: rgba(26, 26, 26, 0.7);
`;

const StyledSafeArea = styled.SafeAreaView`
  flex: 1;
  background-color: transparent; 
`;

const Header = styled.View`
  flex-direction: row;
  padding: 20px;
  align-items: center;
  background-color: ${(props) => props.theme.card};
`;

const HeaderTitle = styled.Text`
  flex: 1;
  text-align: center;
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.heading};
  font-size: ${(props) => props.theme.fontSizes.large};
  
  color: ${(props) => props.theme.text};
`;

const ContentContainer = styled.ScrollView.attrs({
  contentContainerStyle: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
  },
})``;

const InfoText = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.regular};
  
  color: ${(props) => props.theme.text};
  text-align: center;
  margin-bottom: 25px;
`;

const QrCodeContainer = styled.View`
  background-color: #ffffff;
  padding: 20px;
  border-radius: 20px;
  margin-bottom: 40px;
`;

const CouponContainer = styled.View`
  width: 100%;
`;

const CouponInput = styled.TextInput.attrs((props) => ({
  placeholderTextColor: props.theme.textSecondary,
}))`
  background-color: ${(props) => props.theme.surface};
  border-radius: 10px;
  padding: 15px;
  text-align: center;
  margin-bottom: 15px;
  border-width: 1px;
  border-color: ${(props) => props.theme.secondary};
  
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.regular};
  color: ${(props) => props.theme.text};
`;

const ApplyButton = styled.TouchableOpacity`
  background-color: ${(props) => props.theme.button};
  padding: 15px;
  border-radius: 10px;
  align-items: center;
`;

const ButtonText = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.subheading};
  font-size: ${(props) => props.theme.fontSizes.regular};
  
  color: ${(props) => props.theme.buttonText};
`;

const QrPaymentScreen = () => {
  const theme = useTheme();
  const navigation = useNavigation();
  const qrValue = 'user-id-12345-payment-token-xyz';
  const handleApplyCoupon = () => Alert.alert('Kupon Uygulandı', 'Kupon kodunuz başarıyla uygulandı!');

  return (
    <StyledImageBackground source={require('../../assets/images/bg.png')}>
      <Overlay>
        <StyledSafeArea>
          <Header>
            <TouchableOpacity onPress={() => navigation.goBack()} style={{ position: 'absolute', left: 20, zIndex: 1 }}>
              <FontAwesome name="arrow-left" size={24} color={theme.text} />
            </TouchableOpacity>
            <HeaderTitle>QR ile Ödeme</HeaderTitle>
          </Header>
          <ContentContainer>
            <InfoText>Ödeme için bu QR kodu gösterin</InfoText>
            <QrCodeContainer>
              <QRCode value={qrValue} size={220} backgroundColor="#ffffff" color="#000000" />
            </QrCodeContainer>
            <CouponContainer>
              <CouponInput placeholder="Kupon Kodu" />
              <ApplyButton activeOpacity={0.8} onPress={handleApplyCoupon}>
                <ButtonText>Uygula</ButtonText>
              </ApplyButton>
            </CouponContainer>
          </ContentContainer>
        </StyledSafeArea>
      </Overlay>
    </StyledImageBackground>
  );
};

export default QrPaymentScreen;
