import React from 'react';
import { SafeAreaView, ScrollView, StyleSheet, View } from 'react-native';

export default function App() {
  return (
    <SafeAreaView style={styles.pantalla}>
      <ScrollView contentContainerStyle={styles.contenedor}>
        <View style={styles.fila}>
          
          <View style={styles.cajaBase}>
            <View style={styles.figura1Morado} />
            <View style={styles.figura1Naranja} />
            <View style={styles.figura1Celeste} />
          </View>

          
          <View style={styles.cajaBase}>
            <View style={styles.figura2Arriba} />
            <View style={styles.figura2Morado} />
            <View style={styles.figura2Naranja} />
            <View style={styles.figura2Celeste} />

          </View>

          
          <View style={styles.cajaBase}>
            <View style={styles.figura3Morado} />
            <View style={styles.figura3Naranja} />
            <View style={styles.figura3Celeste} />
          </View>
        </View>

        <View style={styles.fila}>
          
          <View style={styles.cajaBase}>
            <View style={styles.figura4Morado} />
            <View style={styles.figura4Naranja} />
            <View style={styles.figura4Celeste} />
          </View>

          
          <View style={[styles.cajaBase, styles.figura5]}>
            <View style={[styles.columna, styles.morado]} />
            <View style={[styles.columna, styles.naranja]} />
            <View style={[styles.columna, styles.celeste]} />
          </View>

          
          <View style={[styles.cajaBase, styles.figura6]}>
            <View style={[styles.bloqueHorizontal, styles.morado]} />
            <View style={[styles.bloqueHorizontal, styles.naranja]} />
            <View style={[styles.bloqueHorizontalGrande, styles.celeste]} />
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  pantalla: {
    flex: 1,
    backgroundColor: '#f4f4f4',
  },
  contenedor: {
    padding: 12,
    gap: 14,
    alignItems: 'center',
  },
  fila: {
    width: '100%',
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 8,
  },
  cajaBase: {
    width: '31.8%',
    aspectRatio: 0.5,
    backgroundColor: '#294861',
    position: 'relative',
    overflow: 'hidden',
  },

  // Colores reutilizados
  morado: {
    backgroundColor: '#5a55d8',
  },
  naranja: {
    backgroundColor: '#f3a435',
  },
  celeste: {
    backgroundColor: '#2eb9cf',
  },

  // Figura 1
  figura1Morado: {
    position: 'absolute',
    top: 5,
    right: 5,
    width: '20%',
    height: '10%',
    backgroundColor: '#5a55d8',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },
  figura1Naranja: {
    position: 'absolute',
    top: '13%',
    right: 5,
    width: '20%',
    height: '68%',
    backgroundColor: '#f3a435',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },
  figura1Celeste: {
    position: 'absolute',
    bottom: 5,
    right: 5,
    width: '20%',
    height: '10%',
    backgroundColor: '#2eb9cf',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },

  // Figura 2
  figura2Arriba: {
    height: '28%',
    backgroundColor: '#294861',
  },
  figura2Morado: {
    position: 'absolute',
    top: '29%',
    left: 5,
    width: '20%',
    height: '10%',
    backgroundColor: '#5a55d8',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },
  figura2Naranja: {
    position: 'absolute',
    top: '40%',
    left: 5,
    width: '20%',
    height: '10%',
    backgroundColor: '#f3a435',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },
  figura2Celeste: {
    position: 'absolute',
    top: '51%',
    left: 5,
    right: 5,
    height: '10%',
    backgroundColor: '#2eb9cf',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },

  // Figura 3
  figura3Morado: {
    position: 'absolute',
    top: '30%',
    right: 5,
    width: '21%',
    height: '11%',
    backgroundColor: '#5a55d8',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },
  figura3Naranja: {
    position: 'absolute',
    top: '42%',
    left: 5,
    width: '21%',
    height: '11%',
    backgroundColor: '#f3a435',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },
  figura3Celeste: {
    position: 'absolute',
    top: '54%',
    left: '39%',
    width: '21%',
    height: '11%',
    backgroundColor: '#2eb9cf',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },

  // Figura 4
  figura4Morado: {
    position: 'absolute',
    top: 5,
    left: 5,
    width: '22%',
    height: '11%',
    backgroundColor: '#5a55d8',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },
  figura4Naranja: {
    position: 'absolute',
    top: '43%',
    left: '39%',
    width: '22%',
    height: '11%',
    backgroundColor: '#f3a435',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },
  figura4Celeste: {
    position: 'absolute',
    right: 5,
    bottom: 5,
    width: '22%',
    height: '11%',
    backgroundColor: '#2eb9cf',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },

  // Figura 5
  figura5: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 5,
    gap: 12,
  },
  columna: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#eeeeee',
  },

  // Figura 6
  figura6: {
    padding: 5,
    gap: 5,
  },
  bloqueHorizontal: {
    height: '24%',
    borderWidth: 2,
    borderColor: '#eeeeee',
  },
  bloqueHorizontalGrande: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#eeeeee',
  },
});
