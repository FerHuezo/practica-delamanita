import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Button } from 'react-native';

export default function PostItem({ post, onPress, onDelete }) {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress}>
      <View>
        <Text style={styles.title}>{post.title}</Text>
        <Text style={styles.body} numberOfLines={2}>{post.body}</Text>
      </View>
      <Button title="Eliminar" onPress={onDelete} color="red" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row', justifyContent: 'space-between',
    padding: 15, backgroundColor: '#fff',
    margin: 8, borderRadius: 8, elevation: 1,
  },
  title: { fontWeight: 'bold' },
  body: { color: '#666' }
});
