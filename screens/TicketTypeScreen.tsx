import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function TicketTypeScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Ticket Type</Text>
      <TouchableOpacity style={styles.option} onPress={() => navigation.navigate('Tickets')}>
        <Text style={styles.optionText}>Adult</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.option} onPress={() => navigation.navigate('Tickets')}>
        <Text style={styles.optionText}>Youth</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#b71c1c', marginBottom: 20 },
  option: { padding: 20, backgroundColor: '#fce4ec', borderRadius: 10, marginVertical: 10, width: '80%' },
  optionText: { fontSize: 20, textAlign: 'center', color: '#b71c1c' },
});
