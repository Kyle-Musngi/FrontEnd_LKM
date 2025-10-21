// Style.js
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  // Homepage styles
  homeContainer: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  homeHeader: { fontSize: 24, marginBottom: 20 },
  homeButtonContainer: { width: '80%', marginVertical: 10 },

  // AddStudent styles
  addContainer: { flex: 1, padding: 20 },
  addHeader: { fontSize: 24, fontWeight: 'bold', marginBottom: 20 },
  addInput: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginBottom: 15,
    paddingHorizontal: 10,
  },

  // StudentList styles
  listContainer: { flex: 1, paddingTop: 20, paddingHorizontal: 10 },
  listHeader: { fontSize: 24, fontWeight: 'bold', marginBottom: 15 },
  studentItem: { padding: 10, borderBottomWidth: 1, borderBottomColor: '#ccc' },
  studentId: { fontWeight: 'bold' },
  studentName: { fontSize: 16, marginTop: 5 },
});
