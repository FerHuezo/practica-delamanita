import React from 'react';
import { View, FlatList, ActivityIndicator, StyleSheet, Text } from 'react-native';
import usePosts from '../hooks/usePosts';
import PostItem from '../components/postItem';

const HomeScreen = ({ navigation }) => {
  const { posts, loading } = usePosts();

  console.log("🧾 posts:", posts);
  console.log("📦 loading:", loading);

  const handlePress = (post) => {
    navigation.navigate('PostDetail', { post });
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // RENDER DE PRUEBA, para asegurar que posts llega
  if (!posts || posts.length === 0) {
    return (
      <View style={styles.centered}>
        <Text>No hay posts para mostrar</Text>
      </View>
    );
  }

  return (
    <FlatList
      data={posts}
      keyExtractor={(item) => item.id.toString()}
      renderItem={({ item }) => (
        <PostItem post={item} onPress={() => handlePress(item)} />
      )}
    />
  );
};

const styles = StyleSheet.create({
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});

export default HomeScreen;
