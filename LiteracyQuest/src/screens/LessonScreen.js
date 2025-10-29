import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

const LessonScreen = ({ route, navigation }) => {
  const { lesson, onComplete } = route.params;

  const handleComplete = () => {
    navigation.navigate('Quiz', { quiz: lesson.quiz, onComplete });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{lesson.title}</Text>
      <Text style={styles.content}>{lesson.content}</Text>
      <TouchableOpacity style={styles.button} onPress={handleComplete}>
        <Text style={styles.buttonText}>Pumunta sa Pagsusulit</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f8ff' },
  title: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  content: { fontSize: 18, lineHeight: 26, flex: 1 },
  button: { backgroundColor: '#4682b4', padding: 15, borderRadius: 10, alignItems: 'center' },
  buttonText: { color: 'white', fontSize: 18, fontWeight: 'bold' },
});

export default LessonScreen;
