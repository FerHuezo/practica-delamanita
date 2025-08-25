import { useState, useEffect } from 'react';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

export default function usePosts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      console.log("⏳ Ejecutando fetchPosts...");
      const res = await fetch(API_URL);
      console.log("Status de la respuesta:", res.status);
  
      if (!res.ok) {
        throw new Error(`Error HTTP: ${res.status}`);
      }
  
      const data = await res.json();
      console.log("✅ Data obtenida:", data.length);
      setPosts(data);
    } catch (e) {
      console.error("❌ Error en fetchPosts:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  const createPost = async (post) => {
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      });
      const data = await res.json();
      setPosts((prevPosts) => [data, ...prevPosts]);
    } catch (e) {
      console.error("❌ Error en createPost:", e);
    }
  };

  const updatePost = async (id, updated) => {
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updated),
      });
      const data = await res.json();
      setPosts((prevPosts) => prevPosts.map((p) => (p.id === id ? data : p)));
    } catch (e) {
      console.error("❌ Error en updatePost:", e);
    }
  };

  const deletePost = async (id) => {
    try {
      await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      setPosts((prevPosts) => prevPosts.filter((p) => p.id !== id));
    } catch (e) {
      console.error("❌ Error en deletePost:", e);
    }
  };

  return { posts, loading, createPost, updatePost, deletePost };
}
