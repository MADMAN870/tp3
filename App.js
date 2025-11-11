import React, { useState } from 'react';
import { StyleSheet, View, Text, FlatList, TextInput, Button } from 'react-native';

// NameList Component - Displays the list of names
const NameList = ({ names }) => (
  <FlatList
    data={names}
    keyExtractor={(item, index) => index.toString()}
    renderItem={({ item }) => (
      <View style={styles.nameItem}>
        <Text style={styles.nameText}>{item}</Text>
      </View>
    )}
    contentContainerStyle={styles.listContent}
  />
);

// AddNameForm Component - Handles adding new names
const AddNameForm = ({ onAddName }) => {
  const [inputName, setInputName] = useState('');

  const handleSubmit = () => {
    if (inputName.trim() === '') return;
    onAddName(inputName.trim());
    setInputName('');
  };

  return (
    <View style={styles.inputContainer}>
      <TextInput
        style={styles.input}
        value={inputName}
        onChangeText={setInputName}
        placeholder="Entrez un nom"
        placeholderTextColor="#999"
        onSubmitEditing={handleSubmit}
      />
      <Button 
        title="Ajouter"
        onPress={handleSubmit}
        disabled={!inputName.trim()}
      />
    </View>
  );
};

export default function App() {
  // State for managing the list of names
  const [names, setNames] = useState(['Ahmed', 'khalid', 'ayoub']);

  // Function to add a new name to the list
  const addName = (newName) => {
    setNames(prevNames => [...prevNames, newName]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Liste des Noms</Text>
      
      {/* NameList component with names prop */}
      <NameList names={names} />
      
      {/* AddNameForm component with onAddName callback */}
      <AddNameForm onAddName={addName} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    textAlign: 'center',
    marginVertical: 20,
    color: '#333',
  },
  listContent: {
    padding: 16,
  },
  nameItem: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 8,
    marginBottom: 10,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.2,
    shadowRadius: 1.5,
  },
  nameText: {
    fontSize: 16,
    color: '#333',
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    backgroundColor: '#fff',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    padding: 8,
    marginRight: 8,
  },
  addButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});
