import React from 'react';
import { View, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';
import PokedexLights from '@/components/header/ball';
import { useTheme } from '@react-navigation/native';

export default function PokedexHeader() {
  const { colors } = useTheme();
  return (
    <View style={styles.container}>
      <PokedexLights />
      <Svg height="150" width="100%" color={colors.primary} style={[styles.border]}>
              {/* Linha curva usando Bezier */}
              <Path
                d="M 0 65 C 400 70, 20 0, 500 0" // curva no meio
                stroke={colors.border}
                strokeWidth="3"
                fill="transparent"
              />
            </Svg>
            <Svg height="150" width="100%" color={colors.primary} style={[styles.border,{marginTop:-93,opacity: 0.2}]}>
              {/* Linha curva usando Bezier */}
              <Path
                d="M 0 65 C 400 70, 20 0, 500 0" // curva no meio
                stroke={colors.border}
                strokeWidth="10"
                fill="transparent"
              />
            </Svg>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {  width: '100%', height:100 },
  line: { flex: 1, width: '100%', padding: 15 },
  border: { marginTop: -60 }
});
