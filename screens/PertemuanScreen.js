// screens/PertemuanScreen.js
// Halaman B: Daftar Pertemuan menggunakan FlatList
// Wajib mengimplementasikan: keyExtractor, ItemSeparatorComponent,
// ListHeaderComponent, ListEmptyComponent

import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { pertemuanList } from '../data/data';

// Jika ingin mengetes ListEmptyComponent, ganti pertemuanList -> []
const DATA = pertemuanList;

export default function PertemuanScreen() {
  const renderItem = ({ item }) => (
    <View style={styles.item}>
      <Text style={styles.matkul}>
        {item.matkul} — Pertemuan {item.pertemuanKe}
      </Text>
      <Text style={styles.topik}>
        {item.topik} • {item.tanggal}
      </Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <FlatList
        data={DATA}
        renderItem={renderItem}
        // 1. keyExtractor: menghasilkan key unik per item pertemuan
        keyExtractor={(item) => item.id}
        // 2. ItemSeparatorComponent: pemisah visual antar item
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        // 3. ListHeaderComponent: judul halaman di atas daftar
        ListHeaderComponent={() => (
          <View style={styles.headerBox}>
            <Text style={styles.headerTitle}>Daftar Pertemuan</Text>
            <Text style={styles.headerSubtitle}>
              Total {DATA.length} pertemuan • Semester Ganjil
            </Text>
          </View>
        )}
        // 4. ListEmptyComponent: tampilan jika data pertemuan kosong
        ListEmptyComponent={() => (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyText}>Belum ada data pertemuan.</Text>
          </View>
        )}
        contentContainerStyle={DATA.length === 0 && styles.emptyContainer}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FDF7F6',
  },

  headerBox: {
    paddingHorizontal: 16,
    paddingVertical: 16,
  },

  headerTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#B76E79',
  },

  headerSubtitle: {
    fontSize: 13,
    color: '#8D7B7B',
    marginTop: 4,
  },

  item: {
    backgroundColor: '#FFF1F3',
    marginHorizontal: 16,
    marginVertical: 6,
    padding: 15,
    borderRadius: 15,
    borderWidth: 1,
    borderColor: '#EAD7D7',
  },

  matkul: {
    fontSize: 15,
    fontWeight: '700',
    color: '#6D4C41',
    marginBottom: 6,
  },

  topik: {
    fontSize: 13,
    color: '#8D7B7B',
  },

  separator: {
    height: 0,
  },

  emptyBox: {
    alignItems: 'center',
    paddingTop: 50,
  },

  emptyText: {
    color: '#8D7B7B',
    fontSize: 14,
  },

  emptyContainer: {
    flexGrow: 1,
  },
});
