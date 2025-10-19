import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { useTheme } from '@react-navigation/native';

export default function PokedexTypes({ types }: { types: string[] }) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      {types.map((t) => (
        <View key={t} style={[styles.tag, { backgroundColor: getTypeColor(t) }]}>
          <Text style={[styles.tagText, {color: colors.text}]}>{t}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', gap: 8 },
  tag: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  tagText: { fontWeight: 'bold', textTransform: 'capitalize' },
});

export function getTypeColor(type: string): string {
  switch (type) {
    case 'fire': return '#EE8130';
    case 'water': return '#6390F0';
    case 'grass': return '#7AC74C';
    case 'electric': return '#F7D02C';
    case 'psychic': return '#F95587';
    case 'ice': return '#96D9D6';
    case 'dragon': return '#6F35FC';
    case 'dark': return '#705746';
    case 'fairy': return '#D685AD';
    case 'fighting': return '#C22E28';
    case 'flying': return '#A98FF3';
    case 'poison': return '#A33EA1';
    case 'ground': return '#E2BF65';
    case 'rock': return '#B6A136';
    case 'bug': return '#A6B91A';
    case 'ghost': return '#735797';
    case 'steel': return '#B7B7CE';
    default: return '#A8A77A'; 
  }
}