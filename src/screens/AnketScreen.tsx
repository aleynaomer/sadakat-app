import React, { useState } from 'react';
import styled, { useTheme } from 'styled-components/native';
import { TouchableOpacity, StatusBar, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { FontAwesome } from '@expo/vector-icons';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaView } from 'react-native-safe-area-context';

const pollData = {
  question: 'Bir sonraki mevsimsel içeceğimiz ne olsun?',
  options: [
    { id: '1', text: 'Balkabaklı Baharatlı Latte', votes: 68 },
    { id: '2', text: 'Tarçınlı Zencefilli Americano', votes: 45 },
    { id: '3', text: 'Beyaz Çikolatalı Nane Mocha', votes: 92 },
    { id: '4', text: 'Tuzlu Karamelli Soğuk Demleme', votes: 81 },
  ],
};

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


const Container = styled.ScrollView.attrs({
  contentContainerStyle: { padding: 20, paddingTop: 0 },
})``;

const QuestionText = styled.Text`
  /* --- DEĞİŞİKLİK BURADA --- */
  font-family: ${(props) => props.theme.fonts.heading};
  font-size: 28px; /* Bu özel bir boyut, tema'ya 'xlarge' olarak eklenebilir veya böyle kalabilir */
  
  color: ${(props) => props.theme.text};
  margin-bottom: 40px;
  text-align: center;
  line-height: 36px;
`;

const OptionContainer = styled.TouchableOpacity`
  background-color: ${(p) => p.theme.surface};
  border-radius: 15px;
  margin-bottom: 15px;
  flex-direction: row;
  align-items: center;
  padding: 15px;
  min-height: 60px;
  overflow: hidden;
`;

const RadioButton = styled.View<{ selected: boolean }>`
  width: 24px;
  height: 24px;
  border-radius: 12px;
  border-width: 2px;
  border-color: ${(p) =>
    p.selected ? p.theme.primary : p.theme.secondary};
  margin-right: 15px;
  justify-content: center;
  align-items: center;
`;

const RadioButtonInner = styled.View`
  width: 12px;
  height: 12px;
  border-radius: 6px;
  background-color: ${(p) => p.theme.primary};
`;

const OptionText = styled.Text`
  /* --- DEĞİŞİKLİK BURADA --- */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.regular};
  
  color: ${(props) => props.theme.text};
  flex: 1;
`;

const VoteButton = styled.TouchableOpacity<{ disabled?: boolean }>`
  background-color: ${(p) => p.theme.button};
  opacity: ${(p) => (p.disabled ? 0.5 : 1)};
  padding: 15px;
  border-radius: 15px;
  margin: 20px;
  align-items: center;
`;

const VoteButtonText = styled.Text`
  /* --- DEĞİŞİKLİK BURADA --- */
  font-family: ${(props) => props.theme.fonts.subheading};
  font-size: ${(props) => props.theme.fontSizes.medium};
  
  color: ${(props) => props.theme.buttonText};
`;

const ResultBar = styled.View`
  background-color: ${(p) => p.theme.surface};
  border-radius: 15px;
  margin-bottom: 15px;
  min-height: 60px;
  justify-content: center;
  overflow: hidden;
  position: relative;
`;

const ResultFill = styled(LinearGradient)`
  height: 100%;
  position: absolute;
  left: 0;
  top: 0;
  border-radius: 15px;
`;

const ResultTextContainer = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding: 0 15px;
  position: relative;
`;

const ResultOptionText = styled.Text`
  font-size: 16px;
  font-weight: 500;
  color: ${(p) => p.theme.text};
`;

const ResultVoteText = styled.Text`
  font-size: 16px;
  font-weight: bold;
  color: ${(p) => p.theme.text};
`;

const AnketScreen = () => {
  const theme = useTheme() as any;
  const navigation = useNavigation<any>();
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [voted, setVoted] = useState(false);

  const totalVotes = pollData.options.reduce((s, o) => s + o.votes, 0);

  const handleVote = () => {
    if (selectedOption) setVoted(true);
  };

  const headerJSX = (
    <Header>
      <HeaderSide>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <FontAwesome name="arrow-left" size={24} color={theme.text} />
        </TouchableOpacity>
      </HeaderSide>
      <HeaderTitle>Yeni Lezzet Anketi</HeaderTitle>
      <HeaderSide /> {/* sağ spacer */}
    </Header>
  );

  if (voted) {
    return (
      <LinearGradient colors={theme.backgroundGradient} style={{ flex: 1 }}>
        <StyledSafeArea>
          {headerJSX}
          <Container>
            <QuestionText>{pollData.question}</QuestionText>
            {pollData.options.map((option) => {
              const percentage =
                totalVotes ? (option.votes / totalVotes) * 100 : 0;
              return (
                <ResultBar key={option.id}>
                  <ResultFill
                    colors={[theme.button, theme.primary]}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 0 }}
                    style={{ width: `${percentage}%` }}
                  />
                  <ResultTextContainer>
                    <ResultOptionText>{option.text}</ResultOptionText>
                    <ResultVoteText>{Math.round(percentage)}%</ResultVoteText>
                  </ResultTextContainer>
                </ResultBar>
              );
            })}
          </Container>
        </StyledSafeArea>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={theme.backgroundGradient} style={{ flex: 1 }}>
      <StyledSafeArea>
        {headerJSX}

        <Container>
          <QuestionText>{pollData.question}</QuestionText>
          {pollData.options.map((option) => (
            <OptionContainer
              key={option.id}
              onPress={() => setSelectedOption(option.id)}
            >
              <RadioButton selected={selectedOption === option.id}>
                {selectedOption === option.id && <RadioButtonInner />}
              </RadioButton>
              <OptionText>{option.text}</OptionText>
            </OptionContainer>
          ))}
        </Container>

        <VoteButton onPress={handleVote} disabled={!selectedOption}>
          <VoteButtonText>Oy Ver</VoteButtonText>
        </VoteButton>
      </StyledSafeArea>
    </LinearGradient>
  );
};

export default AnketScreen;
