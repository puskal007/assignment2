import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function TicketListScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Select Ticket</Text>
      <View style={styles.ticket}>
        <Text style={styles.ticketTitle}>Adult Single Ticket</Text>
        <Text style={styles.ticketPrice}>CA$3.80</Text>
      </View>
      <View style={styles.ticket}>
        <Text style={styles.ticketTitle}>Adult Day Pass</Text>
        <Text style={styles.ticketPrice}>CA$11.95</Text>
      </View>
      <View style={styles.ticket}>
        <Text style={styles.ticketTitle}>Adult Monthly Pass</Text>
        <Text style={styles.ticketPrice}>CA$118.00</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#fff' },
  title: { fontSize: 24, fontWeight: 'bold', color: '#b71c1c', marginBottom: 20, textAlign: 'center' },
  ticket: { flexDirection: 'row', justifyContent: 'space-between', padding: 15, borderBottomWidth: 1, borderColor: '#ccc' },
  ticketTitle: { fontSize: 18 },
  ticketPrice: { fontSize: 18, fontWeight: 'bold', color: '#b71c1c' },
});
