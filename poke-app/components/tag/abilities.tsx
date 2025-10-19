import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';
export default function PokemonAbilities({ abilities,colorType }: { abilities: string[],colorType: string }) {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <View style={styles.abilitiesContainer}>
        {abilities.map((ability) => (
          <View key={ability} style={[styles.tag, {backgroundColor: colorType}]}>
            <Text style={[styles.tagText, {color: colors.text}]}>
              {ability.replace('-', ' ')}
            </Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '90%' },
  abilitiesContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tag: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    margin: 4,
  },
  tagText: {
    textTransform: 'capitalize',
  },
});
