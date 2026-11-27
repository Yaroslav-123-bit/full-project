import { useEffect, useState } from 'react';

function PostsList() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    const fetchPosts = async () => {
      try {
        const response = await fetch(
          'https://jsonplaceholder.typicode.com/posts?_limit=5',
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error(`Помилка сервера: ${response.status}`);
        }

        const data = await response.json();
        setPosts(data);
      } catch (err) {
        if (err.name !== 'AbortError') {
          setError(err.message || 'Не вдалося завантажити дописи');
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchPosts();

    return () => {
      controller.abort();
    };
  }, []);

  if (loading) {
    return (
      <section className="posts-section">
        <h2>Завантаження дописів...</h2>
      </section>
    );
  }

  if (error) {
    return (
      <section className="posts-section">
        <h2>Помилка завантаження</h2>
        <p className="error">{error}</p>
      </section>
    );
  }

  return (
    <section className="posts-section">
      <h2>Дані із сервера</h2>
      <p>Отримано дописів: {posts.length}</p>

      <div className="posts-grid">
        {posts.map((post) => (
          <article className="post-card" key={post.id}>
            <h3>{post.title}</h3>
            <p>{post.body}</p>
            <span>Post ID: {post.id}</span>
          </article>
        ))}
      </div>
    </section>
  );
}

export default PostsList;