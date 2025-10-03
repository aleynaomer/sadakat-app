
import React, { useState, useEffect } from 'react';
import styled, { useTheme } from 'styled-components/native';
import { FlatList, View } from 'react-native';
import { FontAwesome } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const historyData = [
  { id: '1', date: '20 Şubat 2025 - 09:24', items: 'Cappuccino, Kruvasan', price: '350,00 TL', location: 'Karvon Şubesi' },
  { id: '2', date: '16 Şubat 2025 - 14:47', items: 'Latte', price: '120,00 TL', location: 'Suadiye Şubesi' },
  { id: '3', date: '12 Şubat 2025 - 10:15', items: 'Americano', price: '110,00 TL', location: 'Karvon Şubesi' },
  { id: '4', date: '10 Şubat 2025 - 11:05', items: 'Filtre Kahve', price: '100,00 TL', location: 'Karvon Şubesi' },
  { id: '5', date: '08 Şubat 2025 - 18:30', items: 'Espresso, Cheesecake', price: '250,00 TL', location: 'Suadiye Şubesi' },
];

type HistoryItemProps = typeof historyData[0];

const StyledSafeArea = styled.SafeAreaView`
  flex: 1;
  background-color: transparent;
`;

const Header = styled.View`
  padding: 20px;
  background-color: ${(props) => props.theme.card};
`;

const HeaderTitle = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.heading};
  font-size: ${(props) => props.theme.fontSizes.large};
  
  text-align: center;
  color: ${(props) => props.theme.text};
`;

const SearchContainer = styled.View`
  flex-direction: row;
  padding: 15px 20px;
  background-color: ${(props) => props.theme.card};
  align-items: center;
  border-top-width: 1px;
  border-top-color: ${(props) => props.theme.secondary}30;
`;

const SearchInput = styled.TextInput.attrs((props) => ({
  placeholderTextColor: props.theme.textSecondary,
}))`
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.regular};
  
  flex: 1;
  margin-left: 10px;
  color: ${(props) => props.theme.text};
`;

const ItemContainer = styled.View`
  background-color: ${(props) => props.theme.surface};
  padding: 20px;
  margin-vertical: 8px;
  margin-horizontal: 16px;
  border-radius: 10px;
`;

const ItemRow = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`;

const ItemDate = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.tiny};
  
  color: ${(props) => props.theme.textSecondary};
  margin-bottom: 8px;
`;

const ItemDetails = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.regular};
  
  color: ${(props) => props.theme.text};
`;

const ItemPrice = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.subheading};
  font-size: ${(props) => props.theme.fontSizes.medium};
  
  color: ${(props) => props.theme.primary};
`;

const ItemLocation = styled.Text`
  /* --- FONT DEĞİŞİKLİĞİ --- */
  font-family: ${(props) => props.theme.fonts.body};
  font-size: ${(props) => props.theme.fontSizes.small};
  
  color: ${(props) => props.theme.textSecondary};
  margin-top: 4px;
  text-align: right;
`;

const HistoryItem: React.FC<{ item: HistoryItemProps }> = ({ item }) => (
  <ItemContainer>
    <ItemDate>{item.date}</ItemDate>
    <ItemRow>
      <ItemDetails>{item.items}</ItemDetails>
      <ItemPrice>{item.price}</ItemPrice>
    </ItemRow>
    <ItemRow>
      <View />
      <ItemLocation>{item.location}</ItemLocation>
    </ItemRow>
  </ItemContainer>
);

const HistoryScreen = () => {
  const theme = useTheme();
  const [searchQuery, setSearchQuery] = useState('');
  const [filteredData, setFilteredData] = useState(historyData);

  useEffect(() => {
    if (searchQuery === '') {
      setFilteredData(historyData);
    } else {
      const lowercasedQuery = searchQuery.toLowerCase();
      const newData = historyData.filter(item => 
        item.items.toLowerCase().includes(lowercasedQuery) ||
        item.price.toLowerCase().includes(lowercasedQuery) ||
        item.location.toLowerCase().includes(lowercasedQuery)
      );
      setFilteredData(newData);
    }
  }, [searchQuery]);

  return (
    <LinearGradient colors={theme.backgroundGradient} style={{ flex: 1 }}>
      <StyledSafeArea>
        <Header>
          <HeaderTitle>İşlem Geçmişi</HeaderTitle>
        </Header>
        <SearchContainer>
          <FontAwesome name="search" size={20} color={theme.textSecondary} />
          <SearchInput
            placeholder="Geçmişte Ara (örn: Latte, Suadiye)"
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </SearchContainer>
        <FlatList
          data={filteredData}
          renderItem={({ item }) => <HistoryItem item={item} />}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingVertical: 8 }}
        />
      </StyledSafeArea>
    </LinearGradient>
  );
};

export default HistoryScreen;
