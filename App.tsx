import { StatusBar } from 'expo-status-bar';
import { Button, StyleSheet, TextInput, View } from 'react-native';
import React, { useState } from 'react';
import { firestore, collection, addDoc, MESSAGES, serverTimestamp } from './firebase/Config';


export default function App(): React.ReactElement {

  const [newMessage, setNewMessage] = useState<string>('');

  async function handleSend(): Promise<void> {
    if (!newMessage.trim()) return;
    try {
      const colRef = collection(firestore, MESSAGES);
      await addDoc(colRef, {
        text: newMessage,
        createdAt: serverTimestamp(),
      });
      setNewMessage('');
    } catch (err) {
      console.error('Failed to save message', err);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.form}>
        <TextInput
          placeholder='Type here...'
          value={newMessage}
          onChangeText={setNewMessage}
        />
        <Button title='Send' onPress={handleSend} />
      </View>
      <StatusBar style="auto" />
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
  }
});
