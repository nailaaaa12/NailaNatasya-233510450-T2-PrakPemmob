// screens/JadwalScreen.js
// Halaman C: Jadwal per Hari menggunakan SectionList
// Header tiap seksi (nama hari) dibuat dengan gaya berbeda dari item biasa

import React from 'react';
import { View, Text, SectionList, StyleSheet } from 'react-native';
import { jadwalPerHari } from '../data/data';

export default function JadwalScreen() {
  return (
    <View style={styles.container}>
      <SectionList
        sections={jadwalPerHari}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.item}>
            <Text style={styles.matkul}>{item.matkul}</Text>
            <Text style={styles.detail}>
              Ruang {item.ruangan} • {item.jamMulai} - {item.jamSelesai}
            </Text>
          </View>
        )}
        renderSectionHeader={({ section: { title } }) => (
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionHeaderText}>{title}</Text>
          </View>
        )}
        ListHeaderComponent={() => (
          <Text style={styles.pageTitle}>Jadwal Kuliah Mingguan</Text>
        )}
        stickySectionHeadersEnabled
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF7F6',
  },

  pageTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#B76E79',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
  },

  sectionHeader: {
    backgroundColor: '#DDB6B6',
    marginHorizontal: 12,
    marginTop: 12,
    borderRadius: 10,
    paddingHorizontal: 16,
    paddingVertical: 10,
  },

  sectionHeaderText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#FFFFFF',
    textTransform: 'uppercase',
  },

  item: {
    backgroundColor: '#FFF1F3',
    marginHorizontal: 12,
    marginVertical: 6,
    padding: 14,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#EAD7D7',
  },

  matkul: {
    fontSize: 15,
    fontWeight: '700',
    color: '#6D4C41',
    marginBottom: 4,
  },

  detail: {
    fontSize: 13,
    color: '#8D7B7B',
  },
});
