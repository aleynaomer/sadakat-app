// src/constants/theme.ts

// 1. ADIM: Arayüzü (Interface) Genişletme
// Theme interface'ine, font ailelerini ve boyutlarını yönetecek yeni alanlar ekliyoruz.
export interface Theme {
  backgroundGradient: string[];
  card: string;
  surface: string;
  text: string;
  textSecondary: string;
  primary: string;
  secondary: string;
  button: string;
  buttonText: string;
  white: string;
  black: string;
  transparent: string;

  // --- YENİ EKLENEN FONT ARAYÜZLERİ ---
  fonts: {
    heading: string;    // Ana başlıklar için (örn: Hoş Geldin!)
    subheading: string; // Ara başlıklar, kart başlıkları için
    body: string;       // Normal metinler, açıklamalar için
  };
  fontSizes: {
    title: string;      // 32px gibi en büyük boyut
    large: string;      // 22px gibi sayfa başlıkları
    medium: string;     // 18px gibi kart başlıkları
    regular: string;    // 16px gibi standart metinler
    small: string;      // 14px gibi küçük notlar
    tiny: string;       // 12px gibi en küçük etiketler
  };
}

// --- YENİ KAHVE TEMASI (Fontlar Eklenmiş Hali) ---
// 2. ADIM: coffeeTheme Nesnesine Yeni Değerleri Ekleme
export const coffeeTheme: Theme = {
  // 🎨 Arka Plan & Kartlar (Mevcut renklerin)
  backgroundGradient: ['#1A1A1A', '#3B2F2F'],
  card: '#252020',
  surface: '#3A2C2C',

  // 📝 Yazı & İkonlar (Mevcut renklerin)
  text: '#d5c6a7ff',
  textSecondary: '#d5c6a7ff',

  // ⭐ Damga / Progress (Mevcut renklerin)
  primary: '#E2AD59',
  secondary: '#6B5A4A',

  // 🍵 Kart Görseli & Buton (Mevcut renklerin)
  button: '#2F5A4B',
  buttonText: '#c09d9dff',

  // Diğer (Mevcut renklerin)
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',

  // --- YENİ EKLENEN FONT DEĞERLERİ ---
  // App.tsx'te yüklediğimiz fontları mantıksal isimlerle eşleştiriyoruz.
  fonts: {
    heading: 'Montserrat-Bold',
    subheading: 'Montserrat-SemiBold', // Bu fontu da yüklediysen kullanabilirsin, yoksa 'Lato-Bold' yapabiliriz.
    body: 'Lato-Regular',
  },
  // Uygulama genelinde tutarlı font boyutları tanımlıyoruz.
  fontSizes: {
    title: '32px',
    large: '22px',
    medium: '18px',
    regular: '16px',
    small: '14px',
    tiny: '12px',
  },
};

// --- ESKİ PASTEL TEMASI (Referans olarak duruyor, ona dokunmuyoruz) ---
export const pastelTwilightTheme: Theme = {
  // ... (içeriği aynı kalabilir)
  backgroundGradient: ['#414345', '#232526'],
  card: '#3a3d40',
  surface: '#4d4b4f',
  text: '#ffffff',
  textSecondary: '#d3d3d3',
  primary: '#BCA4EC',
  secondary: '#A8D8C9',
  button: '#BCA4EC',
  buttonText: '#ffffff',
  white: '#FFFFFF',
  black: '#000000',
  transparent: 'transparent',
  // Not: Bu temayı da kullanacaksan, font ve font boyutu alanlarını buraya da eklemen gerekir.
  fonts: { heading: '', subheading: '', body: '' },
  fontSizes: { title: '', large: '', medium: '', regular: '', small: '', tiny: '' },
};
