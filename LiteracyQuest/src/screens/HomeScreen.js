import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { LESSONS } from '../data/lessons';

const HomeScreen = ({ navigation }) => {
  const [unlockedLessons, setUnlockedLessons] = useState(1);
  const [streak, setStreak] = useState(0);

  useEffect(() => {
    const loadData = async () => {
      try {
        // Load unlocked lessons progress
        const storedUnlockedLessons = await AsyncStorage.getItem('unlockedLessons');
        if (storedUnlockedLessons) {
          setUnlockedLessons(parseInt(storedUnlockedLessons, 10));
        }

        // Load and calculate streak
        const storedStreak = await AsyncStorage.getItem('streak');
        const lastVisit = await AsyncStorage.getItem('lastVisit');
        const today = new Date().toDateString();
        let newStreak = 0;

        if (storedStreak) {
          const lastVisitDate = new Date(lastVisit);
          const todayDate = new Date(today);
          const yesterdayDate = new Date(today);
          yesterdayDate.setDate(yesterdayDate.getDate() - 1);

          if (lastVisit === today) { // Same day visit
            newStreak = parseInt(storedStreak, 10);
          } else if (lastVisitDate.toDateString() === yesterdayDate.toDateString()) { // Consecutive day
            newStreak = parseInt(storedStreak, 10) + 1;
          } else { // Broke the streak
            newStreak = 1;
          }
        } else { // First visit
          newStreak = 1;
        }

        setStreak(newStreak);
        await AsyncStorage.setItem('streak', newStreak.toString());
        await AsyncStorage.setItem('lastVisit', today);
      } catch (e) {
        console.error("Failed to load data from storage", e);
      }
    };
    loadData();
  }, []);

  const onLessonComplete = async () => {
    const newUnlockedLessons = unlockedLessons + 1;
    setUnlockedLessons(newUnlockedLessons);
    try {
      await AsyncStorage.setItem('unlockedLessons', newUnlockedLessons.toString());
    } catch (e) {
      console.error("Failed to save progress", e);
    }
  };

  const renderLesson = ({ item }) => {
    const isLocked = parseInt(item.id, 10) > unlockedLessons;
    return (
      <TouchableOpacity
        style={[styles.lessonItem, isLocked ? styles.locked : styles.unlocked]}
        onPress={() => !isLocked && navigation.navigate('Lesson', { lesson: item, onComplete: onLessonComplete })}
        disabled={isLocked}
      >
        <Text style={styles.lessonTitle}>{item.title}</Text>
        {isLocked && <Text style={styles.lockIcon}>🔒</Text>}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <View style={styles.headerContainer}>
        <Text style={styles.header}>Mga Aralin sa Digital Literacy</Text>
        <Text style={styles.streak}>🔥 Sunod-sunod: {streak}</Text>
      </View>
      <FlatList
        data={LESSONS}
        renderItem={renderLesson}
        keyExtractor={item => item.id}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#f0f8ff' },
  headerContainer: { alignItems: 'center', marginBottom: 20 },
  header: { fontSize: 24, fontWeight: 'bold', textAlign: 'center' },
  streak: { fontSize: 20, color: '#ff8c00', marginTop: 5 },
  lessonItem: { padding: 20, marginVertical: 8, borderRadius: 10, flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  unlocked: { backgroundColor: '#4682b4' },
  locked: { backgroundColor: '#a9a9a9' },
  lessonTitle: { fontSize: 18, color: 'white' },
  lockIcon: { fontSize: 20 },
});

export default HomeScreen;
