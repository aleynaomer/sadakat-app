
import React from 'react';
import styled, { useTheme } from 'styled-components/native';
import { ImageBackground } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';

const headerImage = require('../../assets/images/header-background.png');


const HeaderContainer = styled(ImageBackground)`
  /* --- DEĞİŞİKLİK 1: Genişliği %100 yap veya hiç belirtme --- */
  /* width: 130%; // Bu satır geçişi bozuyordu, kaldırıyoruz. */
  width: 120%; /* Veya bu satırı tamamen silebilirsin, varsayılanı zaten %100'dür. */
  
  height: 180px; /* Yüksekliği biraz daha artırarak resme ve geçişe daha fazla alan tanıyalım. */
  justify-content: flex-end; 
  padding: 20px;
`;

const GradientOverlay = styled(LinearGradient)`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
`;


const HeaderTitle = styled.Text`
  /* 
    font-family ve font-size değerlerini artık tema dosyasından alıyoruz.
    'font-weight: bold' satırına artık gerek yok, çünkü 'Montserrat-Bold' 
    font ailesi zaten kendiliğinden kalın.
  */
  font-family: ${(props) => props.theme.fonts.heading};
  font-size: ${(props) => props.theme.fontSizes.title};
  
  /* Renk ve margin gibi diğer stiller aynı kalabilir. */
  color: ${(props) => props.theme.text}; 
  margin-bottom: -40px;
`;

const HeaderSubtitle = styled.Text`
  /* 
    Burada da font-family ve font-size değerlerini temadan alıyoruz.
    Bu, uygulama genelinde tutarlılık sağlar.
  */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.medium};
  
  color: ${(props) => props.theme.textSecondary}; 
`;


const HomeHeader = () => {
  const theme = useTheme();

  return (
    <HeaderContainer source={headerImage}>
      <GradientOverlay
        /* --- DEĞİŞİKLİK 2: Geçişi daha yumuşak ve doğal yap --- */
        colors={[
          'transparent', 
          'rgba(0,0,0,0.2)', // Hafif bir karartma ekle
          theme.backgroundGradient[1] // Ana arka plan rengiyle birleş
        ]}
        locations={[0.3, 0.6, 1.0]} // Geçişin nerede başlayıp nerede biteceğini ayarla
      />
      
      <HeaderTitle>Hoş Geldin Aleyna!</HeaderTitle>
      <HeaderSubtitle></HeaderSubtitle>
    </HeaderContainer>
  );
};

export default HomeHeader;
