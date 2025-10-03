import React from 'react';
import styled, { useTheme } from 'styled-components/native';
import { ImageSourcePropType, Alert } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';


const CardContainer = styled.TouchableOpacity`
  background-color: ${(props) => props.theme.surface};
  border-radius: 16px;
  overflow: hidden;
`;

const CardImage = styled.Image`
  width: 100%;
  height: 150px;
`;

const TextContainer = styled.View`
  padding: 15px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const TitleContainer = styled.View``;

const Title = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ BURADA --- */
  font-family: ${(props) => props.theme.fonts.subheading};
  font-size: ${(props) => props.theme.fontSizes.medium};
  
  color: ${(props) => props.theme.text};
`;

const Subtitle = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ BURADA --- */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.small};
  
  color: ${(props) => props.theme.textSecondary};
  margin-top: 2px;
`;

const ArrowCircle = styled.View`
  width: 40px;
  height: 40px;
  border-radius: 20px;
  background-color: ${(props) => props.theme.card};
  justify-content: center;
  align-items: center;
`;


interface Props {
  title: string;
  subtitle: string;
  imageSource: ImageSourcePropType;
}


const FeaturedContentCard: React.FC<Props> = ({ title, subtitle, imageSource }) => {
  const theme = useTheme();

  const handlePress = () => {
    Alert.alert(title, 'Bu içeriğe tıklandı!');
  };

  return (
    <CardContainer activeOpacity={0.9} onPress={handlePress}>
      <CardImage source={imageSource} />
      <TextContainer>
        <TitleContainer>
          <Title>{title}</Title>
          <Subtitle>{subtitle}</Subtitle>
        </TitleContainer>
        <ArrowCircle>
          <FontAwesome name="arrow-right" size={16} color={theme.textSecondary} />
        </ArrowCircle>
      </TextContainer>
    </CardContainer>
  );
};

export default FeaturedContentCard;
