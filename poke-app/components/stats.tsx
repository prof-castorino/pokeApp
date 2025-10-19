import { View, Text, StyleSheet } from 'react-native';
import { useTheme } from '@react-navigation/native';


interface PokemonStat {
  name: string;
  base_stat: number;
}

export default function PokemonStats({ stats,colorType }: { stats: PokemonStat[] ,colorType: string}) {
 const { colors } = useTheme();
  return (
    <View style={styles.container}>
      {stats.map((s) => (
        <View key={s.name} style={styles.statRow}>
          <Text style={[styles.statName,{color:colors.text}]}>{s.name.toUpperCase()}</Text>
          <View style={[styles.barBackground,{backgroundColor:colors.text}]}>
            <View
              style={[
                styles.barFill,
                { width: `${(s.base_stat / 200) * 100}%`,backgroundColor:colorType }, // normaliza até 200
              ]}
            />
          </View>
          <Text style={[styles.value,{color:colors.text}]}>{s.base_stat}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { width: '90%' },
  statRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  statName: {fontSize: 12, width: 100, fontWeight: '500' },
  barBackground: {
    flex: 1,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 8,
  },
  barFill: {
    height: 10,
    borderRadius: 5,
  },
  value: { width: 40, textAlign: 'right' },
});
