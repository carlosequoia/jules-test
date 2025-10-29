import 'react-native-gesture-handler';
import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import HomeScreen from './src/screens/HomeScreen';
import LessonScreen from './src/screens/LessonScreen';
import QuizScreen from './src/screens/QuizScreen';

const Stack = createStackNavigator();

const App = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Mga Aralin' }} />
        <Stack.Screen name="Lesson" component={LessonScreen} options={({ route }) => ({ title: route.params.lesson.title })} />
        <Stack.Screen name="Quiz" component={QuizScreen} options={{ title: 'Pagsusulit' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default App;
