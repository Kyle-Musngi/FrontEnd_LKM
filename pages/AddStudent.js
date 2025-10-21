import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert } from 'react-native';
import axios from 'axios';
import { styles } from '../Style';

const API_URL = 'http://127.0.0.1:8000/api/students/';

const AddStudent = ({ navigation }) => {
  const [studentId, setStudentId] = useState('');
  const [fullName, setFullName] = useState('');
  const [course, setCourse] = useState('');
  const [yearLevel, setYearLevel] = useState('');

  const handleSubmit = () => {
    const newStudent = {
      student_id: studentId,
      full_name: fullName,
      course: course,
      year_level: parseInt(yearLevel),
    };

    axios.post(API_URL, newStudent)
      .then(() => {
        window.alert('Success', 'Student added successfully!', [
          { text: 'OK', onPress: () => navigation.navigate('Homepage') },
        ]);
        setStudentId(''); setFullName(''); setCourse(''); setYearLevel('');
      })
      .catch((error) => {
        console.error("Error adding student: ", error);
        window.alert('Error', 'Failed to add student. Check server status and data format.');
      });
  };

  return (
    <View style={styles.addContainer}>
      <Text style={styles.addHeader}>Add New Student</Text>
      <TextInput
        style={styles.addInput}
        placeholder="Student ID (e.g., 1)"
        value={studentId}
        onChangeText={setStudentId}
      />
      <TextInput
        style={styles.addInput}
        placeholder="Full Name"
        value={fullName}
        onChangeText={setFullName}
      />
      <TextInput
        style={styles.addInput}
        placeholder="Course (e.g., BSIT)"
        value={course}
        onChangeText={setCourse}
      />
      <TextInput
        style={styles.addInput}
        placeholder="Year Level (e.g., 1)"
        keyboardType="numeric"
        value={yearLevel}
        onChangeText={setYearLevel}
      />
      <Button title="Add Student" onPress={handleSubmit} />
    </View>
  );
};

export default AddStudent;
