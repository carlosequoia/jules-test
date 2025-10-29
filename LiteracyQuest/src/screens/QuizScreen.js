import React, { useState } from 'react';
import { View, Text, StyleSheet, Alert } from 'react-native';
import { DndProvider, Draggable, Droppable } from 'react-native-dnd';

const QuizScreen = ({ route, navigation }) => {
  const { quiz, onComplete } = route.params;
  const [dropped, setDropped] = useState(false);

  const handleDrop = ({ payload }) => {
    if (payload === quiz.answer) {
      Alert.alert('Tama!', 'Magaling! Nasagutan mo nang tama.', [
        { text: 'OK', onPress: () => { onComplete(); navigation.goBack(); } },
      ]);
    } else {
      Alert.alert('Mali!', 'Subukan muli.', [
        { text: 'OK' },
      ]);
    }
    setDropped(true);
  };

  return (
    <DndProvider>
      <View style={styles.container}>
        <Text style={styles.question}>{quiz.question}</Text>
        <Droppable onDrop={handleDrop}>
          {({ active, viewProps }) => (
            <View {...viewProps} style={[styles.dropZone, active && styles.dropZoneActive]}>
              <Text style={styles.dropZoneText}>{dropped ? 'Nalaglag' : 'Ilaglag Dito'}</Text>
            </View>
          )}
        </Droppable>
        <View style={styles.optionsContainer}>
          {quiz.options.map(option => (
            <Draggable key={option} payload={option}>
              {({ viewProps }) => (
                <View {...viewProps} style={styles.draggable}>
                  <Text style={styles.draggableText}>{option}</Text>
                </View>
              )}
            </Draggable>
          ))}
        </View>
      </View>
    </DndProvider>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f8ff', alignItems: 'center' },
  question: { fontSize: 22, fontWeight: 'bold', textAlign: 'center', marginBottom: 40 },
  dropZone: { width: 300, height: 100, backgroundColor: '#b0c4de', justifyContent: 'center', alignItems: 'center', borderRadius: 10, marginBottom: 40 },
  dropZoneActive: { backgroundColor: '#add8e6' },
  dropZoneText: { fontSize: 18, color: '#4682b4' },
  optionsContainer: { flexDirection: 'row', justifyContent: 'space-around', width: '100%' },
  draggable: { backgroundColor: '#4682b4', padding: 20, borderRadius: 10 },
  draggableText: { color: 'white', fontSize: 16, fontWeight: 'bold' },
});

export default QuizScreen;
