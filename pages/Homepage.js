import React from 'react';
import { View, Text, Button } from 'react-native';
import { styles } from '../Style';

const Homepage = ({ navigation }) => {
  return (
    <View style={styles.homeContainer}>
      <Text style={styles.homeHeader}>Student Management System</Text>
      <View style={styles.homeButtonContainer}>
        <Button
          title="View Students"
          onPress={() => navigation.navigate('StudentList')}
        />
      </View>
      <View style={styles.homeButtonContainer}>
        <Button
          title="Add Student"
          onPress={() => navigation.navigate('AddStudent')}
        />
      </View>
    </View>
  );
};

export default Homepage;
