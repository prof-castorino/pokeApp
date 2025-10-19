import PokedexHeader from '@/components/header';
import PokeLoading from '@/components/pokeloading';
import { useTheme } from '@react-navigation/native';
import axios from 'axios';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { FlatList, Pressable, StyleSheet, Text, View, TouchableOpacity } from 'react-native';

interface PokemonPage {
  results: string[];
  count: number;
  previous: number | null;
  next: number | null;
}

export default function App() {
  const { colors } = useTheme();
  const [result, setResult] = useState<PokemonPage>({ results: [], count: 0, previous: null, next: null });
  const [offset, setOffset] = useState(0);
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const fetchPokemons = async (page: number) => {
    setLoading(true);
    try {
      const response = await axios.get(`http://127.0.0.1:3000/pokemons/${page}`);
      setResult(response.data as PokemonPage);
    } catch (error) {
      console.error('Erro ao buscar Pokémon:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    console.log(offset)
    fetchPokemons(offset);
  }, [offset]);

  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <PokedexHeader />
      {loading ? (<PokeLoading />) : (
        <FlatList
          data={result.results}
          style={[styles.list, { backgroundColor: colors.background, boxShadow: '10px 10px 15px ' + colors.border }]}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Pressable onPress={() => router.push(`/details/${item}`)}><Text style={{ color: colors.border }}>{item}</Text></Pressable>
            </View>
          )}
        />

      )}
      <View style={styles.buttons}>
        <View style={styles.row}>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: colors.primary }]}
            disabled={(result.previous === null)}
            onPress={() => result.previous !== null && setOffset(result.previous)}
          >
            <Text style={{ color: colors.text }}>Anterior</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.btn, { backgroundColor: colors.primary }]}
            disabled={(result.next === null)}
            onPress={() => result.next !== null && setOffset(result.next)}
          >
            <Text style={{ color: colors.text }}>Próximo</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, width: '100%' },
  list: { padding: 15, margin: 15, borderWidth: 3 },
  item: { padding: 15, borderBottomWidth: 1 },
  text: { fontSize: 18 },
  row: {
    flexDirection: 'row',          // coloca lado a lado
    justifyContent: 'space-between',
    width: '80%',                  // largura total da linha
  },
  btn: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  buttons: { paddingVertical: 12, paddingHorizontal: 20, borderRadius: 8, marginVertical: 5, alignItems: 'center' },
  title: { fontSize: 20, fontWeight: 'bold' },
});
