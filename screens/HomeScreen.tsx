import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type Props = {
  navigation: NativeStackNavigationProp<any>;
};

export default function HomeScreen({ navigation }: Props): JSX.Element {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Fare</Text>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Ticket Type')}>
        <Text style={styles.buttonText}>Buy Tickets</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Tickets')}>
        <Text style={styles.buttonText}>Ticket Wallet</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#e53935' },
  title: { fontSize: 28, color: 'white', marginBottom: 30 },
  button: { backgroundColor: 'white', padding: 15, borderRadius: 10, marginVertical: 10, width: '80%' },
  buttonText: { color: '#e53935', fontSize: 18, textAlign: 'center', fontWeight: 'bold' },
});
