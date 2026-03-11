import { StatusBar } from 'expo-status-bar';
import { Button, ScrollView, StyleSheet, TextInput, TouchableOpacity, View, Text } from 'react-native';
import React, { useState, useEffect } from 'react';
import {
  firestore,
  collection,
  addDoc,
  ITEMS,
  serverTimestamp,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  query,
  orderBy,
  onSnapshot
} from './firebase/Config';

type Item = {
  id: string;
  text: string;
  purchased: boolean;
  createdAt: Date | null;
};

export default function App(): React.ReactElement {

  const [items, setItems] = useState<Item[]>([]);
  const [newItem, setNewItem] = useState<string>('');

  async function handleSend(): Promise<void> {
    if (!newItem.trim()) return;
    try {
      const colRef = collection(firestore, ITEMS);
      await addDoc(colRef, {
        text: newItem,
        purchased: false,
        createdAt: serverTimestamp(),
      });
      setNewItem('');
    } catch (err) {
      console.error('Failed to save item', err);
    }
  }

  async function handleDelete(id: string) {
    try {
      await deleteDoc(doc(firestore, ITEMS, id));
    } catch (err) {
      console.error('Failed to delete item', err);
    }
  }

  async function togglePurchased(item: Item) {
    try {
      await updateDoc(doc(firestore, ITEMS, item.id), {
        purchased: !item.purchased
      });
    } catch (err) {
      console.error('Failed to update item', err);
    }
  }

  useEffect(() => {
    const colRef = collection(firestore, ITEMS);
    const q = query(colRef, orderBy('createdAt', 'desc'));
    const unsubscribe = onSnapshot(q, (snap) => {
      const list: Item[] = snap.docs.map(d => {
        const data = d.data() as any;
        return {
          id: d.id,
          text: data.text ?? '',
          purchased: data.purchased ?? false,
          createdAt: data.createdAt?.toDate ? data.createdAt.toDate() : null,
        };
      });
      setItems(list);
    }, (err) => {
      console.error('onSnapshot error', err);
    });

    return () => unsubscribe();
  }, []);


  /*return (
    <View style={styles.container}>
      <View style={styles.form}>
        <TextInput
          placeholder='Type here...'
          value={newItem}
          onChangeText={setNewItem}
        />
        <Button title='Add' onPress={handleSend} />
      </View>
      <StatusBar style="auto" />
      <ScrollView
        style={{ width: '100%', marginTop: 8 }}
        contentContainerStyle={{ paddingBottom: 16 }}
      >
        {items.map((m, i) => (
          <View key={i} style={{ paddingVertical: 4 }}>
            <TextInput editable={false} value={m} />
          </View>
        ))}
      </ScrollView>
    </View>
  );
}*/

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <TextInput
          placeholder="Type here..."
          value={newItem}
          onChangeText={setNewItem}
          style={styles.input}
        />
        <Button title="Add" onPress={handleSend} />
      </View>
      <StatusBar style="auto" />
      <ScrollView style={{ width: '100%', marginTop: 8 }}>
        {items.map((item) => (
          <View key={item.id} style={styles.itemRow}>
            <TouchableOpacity onPress={() => togglePurchased(item)} style={{ flex: 1 }}>
              <Text style={{
                fontSize: 16,
                textDecorationLine: item.purchased ? 'line-through' : 'none'
              }}>
                {item.createdAt ? item.createdAt.toLocaleDateString() : 'unknown'} — {item.text}
              </Text>
            </TouchableOpacity>
            <View style={{ width: 80 }}>
              <Button title="Delete" onPress={() => handleDelete(item.id)} />
            </View>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'flex-start',
    margin: 8,
    marginVertical: 40
  },
  form: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    marginBottom: 16,
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ccc',
    paddingHorizontal: 8,
    marginRight: 8,
    height: 40,
    borderRadius: 4
  },
  itemRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 6
  }
});
