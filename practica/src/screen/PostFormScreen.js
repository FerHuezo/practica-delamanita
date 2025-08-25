import React, { useState, useEffect } from 'react';
import { View, TextInput, Button, StyleSheet } from 'react-native';
import useFetch from '../hooks/usePosts';

const PostFormScreen = ({ navigation, route }) => {
  const { createPost, updatePost } = useFetch();
  const existing = route.params?.post;
  const [title, setTitle] = useState(existing ? existing.title : '');
  const [body, setBody] = useState(existing ? existing.body : '');

  const handleSave = () => {
    const payload = { title, body, userId: 1 };
    if (existing) updatePost(existing.id, payload);
    else createPost(payload);
    navigation.goBack();
  };

  return (
    <View style={styles.container}>
      <TextInput style={styles.input} placeholder="Título" value={title} onChangeText={setTitle} />
      <TextInput
        style={[styles.input, { height: 100 }]}
        placeholder="Cuerpo"
        value={body}
        onChangeText={setBody}
        multiline
      />
      <Button title="Guardar" onPress={handleSave} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: { padding: 20 },
  input: { borderWidth: 1, borderColor: '#ccc', borderRadius: 5, padding: 10, marginBottom: 15 }
});

export default PostFormScreen;
