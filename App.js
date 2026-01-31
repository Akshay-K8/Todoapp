import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  StatusBar 
} from 'react-native';

// State Management: We use useState to keep track of the application data.
// 1. text: stores the current text in the input box.
// 2. todos: stores the list of todo items (array of objects).

export default function App() {
  const [text, setText] = useState('');
  const [todos, setTodos] = useState([]);

  // Function to add a new todo item
  const addTodo = () => {
    // Check if the input is empty to prevent adding blank todos
    if (text.length > 0) {
      // Create a new todo object with a unique key (using Date for simplicity)
      const newTodo = {
        key: Date.now().toString(),
        value: text
      };

      // Update the todos state by adding the new object to the existing list
      setTodos([...todos, newTodo]);
      
      // Clear the input text
      setText('');
    }
  };

  // Function to delete a todo item
  const deleteTodo = (itemKey) => {
    // Update the list by filtering out the item with the matching key
    setTodos(todos.filter(todo => todo.key !== itemKey));
  };

  // Function to render each item in the FlatList
  const renderItem = ({ item }) => (
    <TouchableOpacity onPress={() => deleteTodo(item.key)}>
      <View style={styles.todoItem}>
        <Text style={styles.todoText}>{item.value}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* StatusBar controls the top status bar appearance */}
      <StatusBar style="auto" />
      
      <Text style={styles.title}>Simple To-Do</Text>

      {/* Input Area: Text Input and Add Button */}
      <View style={styles.inputContainer}>
        <TextInput 
          style={styles.input}
          placeholder="Enter a task..."
          onChangeText={text => setText(text)}
          value={text}
        />
        <TouchableOpacity style={styles.addButton} onPress={addTodo}>
          <Text style={styles.addButtonText}>ADD</Text>
        </TouchableOpacity>
      </View>

      {/* List Area: Displays the list of todos */}
      <FlatList 
        data={todos}
        renderItem={renderItem}
        // keyExtractor tells React which property to use as the unique key
        keyExtractor={item => item.key}
        style={styles.list}
      />
      
      {/* Instructions for the user */}
      {todos.length === 0 && (
        <Text style={styles.hintText}>No tasks! Add one above.</Text>
      )}
      {todos.length > 0 && (
        <Text style={styles.hintText}>Tap a task to delete it.</Text>
      )}
    </View>
  );
}

// Styles: Minimal and clean CSS-in-JS using StyleSheet
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5', // Light grey background
    paddingTop: 60, // Space from top (avoids notch areas)
    paddingHorizontal: 20, // Side padding
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 20,
    color: '#333',
    textAlign: 'center',
  },
  inputContainer: {
    flexDirection: 'row', // Align input and button side-by-side
    marginBottom: 20,
  },
  input: {
    flex: 1, // Take up remaining space
    backgroundColor: '#FFF',
    paddingHorizontal: 15,
    paddingVertical: 10,
    borderRadius: 5,
    borderWidth: 1,
    borderColor: '#DDD',
    fontSize: 16,
  },
  addButton: {
    backgroundColor: '#007AFF', // Standard iOS Blue
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: 10,
    paddingHorizontal: 20,
    borderRadius: 5,
  },
  addButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  list: {
    flex: 1, // Expand to fill remaining space
  },
  todoItem: {
    backgroundColor: '#FFF',
    padding: 15,
    marginBottom: 10,
    borderRadius: 5,
    borderLeftWidth: 5, // Nice colored accent on the left
    borderLeftColor: '#007AFF',
  },
  todoText: {
    fontSize: 16,
    color: '#333',
  },
  hintText: {
    textAlign: 'center',
    color: '#888',
    marginBottom: 20,
    marginTop: 10,
  },
});
