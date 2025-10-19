import React from 'react';
import { View, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
export default function PokedexLights() {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      {/* Bolinha azul grande */}
      <View style={[styles.light, styles.blue,{borderColor: colors.text, boxShadow: '10px 10px 15px'+colors.border}]} />

      {/* Bolinhas menores: vermelho, amarelo, verde */}
      <View style={styles.row}>
        <View style={[styles.smallLight, styles.red,{borderColor: colors.text, boxShadow: '10px 10px 15px'+colors.border}]} />
        <View style={[styles.smallLight, styles.yellow,{borderColor: colors.text, boxShadow: '10px 10px 15px'+colors.border}]} />
        <View style={[styles.smallLight, styles.green,{borderColor: colors.text, boxShadow: '10px 10px 15px'+colors.border}]} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    padding: 16
  },
  row: {
    flexDirection: 'row',
    marginLeft: 16,
  },
  light: {
    width: 50,
    height: 50,
    borderRadius: 25,
    borderWidth: 3,
    
  },
  smallLight: {
    width: 20,
    height: 20,
    borderRadius: 10,
    marginHorizontal: 4,
    borderWidth: 2,
  },
  blue: { backgroundColor: '#2A75BB'  },
  red: { backgroundColor: '#FF0000' },
  yellow: { backgroundColor: '#FFDE00' },
  green: { backgroundColor: '#3CB371' },
});
