import PokedexHeader from '@/components/header';
import PokeLoading from '@/components/pokeloading';
import PokemonStats from '@/components/stats';
import PokedexTypes,{ getTypeColor} from '@/components/tag/types';
import PokemonAbilities from '@/components/tag/abilities'
import FontAwesome5 from '@expo/vector-icons/FontAwesome5';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { useTheme } from '@react-navigation/native';
import axios from 'axios';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';


interface Pokemon {
  id: number;
  name: string;
  abilities: [];
  characteristics: {
    height:number,
    weight:number
  };
  imagens: {
    default:string,
    shiny:string
  };
  stats: [];
  types: string[];
}

export default function DetailScreen() {
  const { colors } = useTheme();
  const { name } = useLocalSearchParams();
  const [option, setOption] = useState<'default' | 'shiny'>('default');
  const updateImage = () => { setOption(prev => prev === 'default' ? 'shiny' : 'default') }
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  useEffect(() => {
    axios.get(`http://127.0.0.1:3000/pokedex/${name}`)
      .then(res => setPokemon(res.data))
      .catch(err => console.error(err));
  }, [name]);

  if (!pokemon) return <PokeLoading />;
  let colorType = getTypeColor(pokemon.types[0])
  return (
    <View style={[styles.container, { backgroundColor: colors.card }]}>
      <PokedexHeader />

      <View style={[styles.line]}>
        <Text style={[styles.title, { color: colors.text }]}>{pokemon.name}</Text>
        <PokedexTypes types={pokemon.types} />
      </View>
      <View style={[styles.container_]}>
        <View style={[styles.body, { backgroundColor: colors.background, boxShadow: '10px 10px 15px '+colors.border }]}>
          <View style={styles.imageLine}>
            <Image source={{ uri: pokemon.imagens[option] }} style={styles.image} />
          </View>
          <Pressable onPress={() => updateImage()} >
            <MaterialCommunityIcons name="progress-star-four-points" size={30} color={ option === 'default' ? colors.border : colors.notification} />
          </Pressable>
        </View>
        <View style={[styles.line, { padding: 10 }]}>
          <MaterialIcons name="height" size={24} color={colors.border} />
          <Text style={[styles.text, { color: colors.text }]}>{pokemon.characteristics.height + '"'}</Text>
          <FontAwesome5 name="weight-hanging" size={24} color={colors.border} />
          <Text style={[styles.text, { color: colors.text }]}>{pokemon.characteristics.weight}</Text>
        </View>
        <PokemonStats stats={pokemon.stats} colorType={colorType} />
        <PokemonAbilities abilities={pokemon.abilities} colorType={colorType} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, width: '100%' },
  container_: { alignItems: 'center', },
  line: { flexDirection: 'row', gap: 25, paddingLeft: 15 },
  title: { fontSize: 20, fontWeight: 'bold' },
  image: { width: 200, height: 200 },
  imageLine: { width: '100%', marginBottom: -40, alignItems: 'center' },
  text: { fontSize: 18 },
  body: {  alignItems: 'flex-end',  width: '90%', margin: 10, borderWidth: 3 },
});
