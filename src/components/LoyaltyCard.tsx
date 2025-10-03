import React from 'react';
import styled from 'styled-components/native';

const TOTAL_STAMPS = 9;
const FILLED_STAMPS = 5;

const stampImageFile = require('../../assets/images/damga.png');


const CardContainer = styled.View`
  background-color: ${(props) => props.theme.surface};
  border-radius: 20px;
  padding: 15px;
  margin: 20px;
  border-width: 1px;
  border-color: rgba(255, 255, 255, 0.1);
  align-items: center;
`;

const CardTitle = styled.Text`
  font-family: ${(props) => props.theme.fonts.subheading};
  font-size: ${(props) => props.theme.fontSizes.medium};
  color: ${(props) => props.theme.text};
  margin-bottom: 10px;
  text-align: center;
`;

const StampsGrid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  width: 190px;
  margin-bottom: 10px;
`;

const StampContainer = styled.View`
  /* Boyutunu içindeki resme göre değil, genel yerleşim için ayarlıyoruz */
  width: 55px;
  height: 55px;
  justify-content: center;
  align-items: center;
  /* margin: 5px; // Artık gerek yok, boyutun içinde boşluk var gibi düşünebiliriz */
`;


const StampImage = styled.Image<{ isFilled: boolean }>`
  width: 50px; /* Resmin boyutunu ayarla */
  height: 50px;
  opacity: ${(props) => (props.isFilled ? 1.0 : 0.6)};
`;

const ProgressContainer = styled.View`
  width: 80%;
  margin-bottom: 8px;
`;

const ProgressLabel = styled.Text`
font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.small};  color: ${(props) => props.theme.textSecondary};
  text-align: right;
  margin-bottom: 5px;
  font-weight: 500;
`;

const ProgressBarBackground = styled.View`
  height: 8px;
  background-color: ${(props) => props.theme.secondary};
  border-radius: 4px;
  width: 100%;
`;

const ProgressBarFill = styled.View<{ progress: number }>`
  height: 8px;
  background-color: ${(props) => props.theme.primary};
  border-radius: 4px;
  width: ${(props) => props.progress}%;
`;

const MotivationText = styled.Text`
font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.regular};  color: ${(props) => props.theme.textSecondary};
  text-align: center;
  padding: 0 20px;
  line-height: 22px;
`;


const LoyaltyCard = () => {
  const remainingStamps = TOTAL_STAMPS - FILLED_STAMPS;
  const progressPercentage = (FILLED_STAMPS / TOTAL_STAMPS) * 100;

  const stampItems = Array.from({ length: TOTAL_STAMPS }, (_, index) => {
    const isFilled = index < FILLED_STAMPS;
    return (
      <StampContainer key={index} isFilled={isFilled}>
        <StampImage
          source={stampImageFile}
          isFilled={isFilled}
          resizeMode="contain"
        />
      </StampContainer>
    );
  });

  return (
    <CardContainer>
      <CardTitle>Toplanan Damgalar</CardTitle>
      <StampsGrid>
        {stampItems}
      </StampsGrid>
      
      <ProgressContainer>
        <ProgressLabel>
          {FILLED_STAMPS} / {TOTAL_STAMPS} tamamlandı
        </ProgressLabel>
        <ProgressBarBackground>
          <ProgressBarFill progress={progressPercentage} />
        </ProgressBarBackground>
      </ProgressContainer>
      
      {remainingStamps > 0 ? (
        <MotivationText>
          {remainingStamps} kahve daha iç, hediye kahveni keyifle yudumla!
        </MotivationText>
      ) : (
        <MotivationText>
          Tebrikler! Hediye kahveni alabilirsin!
        </MotivationText>
      )}
    </CardContainer>
  );
};

export default LoyaltyCard;
