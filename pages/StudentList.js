import React, { useState, useEffect } from 'react';
import { View, Text, FlatList, ActivityIndicator } from 'react-native';
import axios from 'axios';
import { styles } from '../Style';

const API_URL = 'http://127.0.0.1:8000/api/students/';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(API_URL)
      .then((response) => {
        setStudents(response.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching data: ", error);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <ActivityIndicator size="large" style={{ flex: 1, justifyContent: 'center' }} />;
  }

  return (
    <View style={styles.listContainer}>
      <Text style={styles.listHeader}>Student List</Text>
      <FlatList
        data={students}
        keyExtractor={(item) => item.student_id}
        renderItem={({ item }) => (
          <View style={styles.studentItem}>
            <Text style={styles.studentId}>Student ID: {item.student_id}</Text>
            <Text style={styles.studentName}>Full Name: {item.full_name}</Text>
            <Text style={styles.studentName}>Course: {item.course}</Text>
            <Text style={styles.studentName}>Year Level: {item.year_level}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default StudentList;
