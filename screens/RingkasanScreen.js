// screens/RingkasanScreen.js
// Halaman A: Ringkasan Mata Kuliah, dirender menggunakan .map()

import React from 'react';
import { View, Text, ScrollView, StyleSheet } from 'react-native';
import { mataKuliahList } from '../data/data';

export default function RingkasanScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.headerTitle}>Mata Kuliah Semester Ini</Text>
      <ScrollView contentContainerStyle={styles.listContainer}>
        {mataKuliahList.map((mk) => (
          // key unik wajib menggunakan mk.id
          <View key={mk.id} style={styles.card}>
            <Text style={styles.nama}>{mk.nama}</Text>
            <Text style={styles.detail}>
              {mk.kode} • {mk.sks} SKS • {mk.dosen}
            </Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF7F6',
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#B76E79',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 12,
  },

  listContainer: {
    paddingHorizontal: 16,
    paddingBottom: 24,
  },

  card: {
    backgroundColor: '#FFF1F3',
    padding: 16,
    borderRadius: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#EAD7D7',
    elevation: 2,
  },

  nama: {
    fontSize: 16,
    fontWeight: '700',
    color: '#6D4C41',
    marginBottom: 6,
  },

  detail: {
    fontSize: 13,
    color: '#8D7B7B',
  },
});
