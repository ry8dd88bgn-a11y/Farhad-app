import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function App() {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>🌍 F.S.Kh</Text>
      <Text style={styles.subtitle}>Your World Language Platform</Text>

      <View style={styles.card}>
        <Text style={styles.title}>بەخێربێیت بۆ F.S.Kh</Text>
        <Text style={styles.text}>پلاتفۆرما زمانێن جیهانێ</Text>
      </View>

      {[
        'وەرگێڕانا زمانان 🌐',
        'وەرگێڕانا دەنگی 🎤',
        'وەرگێڕانا وێنەیی 📷',
        'فێربوونا زمانان 📚',
        'چاتا جیهانی 💬',
        'فەرهەنگا زمانان 📖',
      ].map(item => (
        <View style={styles.button} key={item}>
          <Text style={styles.buttonText}>{item}</Text>
        </View>
      ))}

      <Text style={styles.footer}>F.S.Kh — زمانێن جیهانێ ب یەکڤە گرێ بدە</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#F1F6FF',
    alignItems: 'center',
    padding: 24,
    paddingTop: 65,
  },
  logo: { fontSize: 38, fontWeight: 'bold', color: '#174EA6' },
  subtitle: { fontSize: 14, color: '#52647A', marginBottom: 30 },
  card: {
    backgroundColor: '#174EA6',
    width: '100%',
    padding: 25,
    borderRadius: 18,
    alignItems: 'center',
    marginBottom: 20,
  },
  title: { color: 'white', fontSize: 24, fontWeight: 'bold' },
  text: { color: 'white', fontSize: 17, marginTop: 10 },
  button: {
    backgroundColor: 'white',
    width: '100%',
    padding: 19,
    borderRadius: 14,
    marginVertical: 7,
  },
  buttonText: { fontSize: 18, color: '#174EA6', fontWeight: 'bold', textAlign: 'center' },
  footer: { color: '#52647A', marginTop: 25, textAlign: 'center' },
});
