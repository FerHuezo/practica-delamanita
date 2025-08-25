import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen from '../screen/HomeScreen';
import PostFormScreen from '../screen/PostFormScreen';

const Stack = createNativeStackNavigator();

export default () => (
  <Stack.Navigator initialRouteName="Home">
    <Stack.Screen name="Home" component={HomeScreen} options={{ title: 'Posts' }} />
    <Stack.Screen
      name="PostForm"
      component={PostFormScreen}
      options={({ route }) => ({
        title: route.params?.post ? 'Editar Post' : 'Crear Post'
      })}
    />
  </Stack.Navigator>
);
