import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';

import Homepage from './pages/Homepage';
import StudentList from './pages/StudentList';
import AddStudent from './pages/AddStudent';

const Stack = createStackNavigator();

const Dashboard = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Homepage">
        <Stack.Screen name="Homepage" component={Homepage} options={{ title: 'Home' }} />
        <Stack.Screen name="StudentList" component={StudentList} options={{ title: 'View Students' }} />
        <Stack.Screen name="AddStudent" component={AddStudent} options={{ title: 'Add New Student' }} />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default Dashboard;