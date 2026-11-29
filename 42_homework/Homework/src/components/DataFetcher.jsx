
import { useEffect, useState } from 'react';
import axios from 'axios';

function DataFetcher() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [postId, setPostId] = useState(1);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const response = await axios.get(
          `https://jsonplaceholder.typicode.com/posts/${postId}`
        );

        setPosts([response.data]);
      } catch (err) {
        setError('Не вдалося завантажити дані. Спробуйте ще раз.');
        console.error('API request error:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [postId]);

  const handlePrevious = () => {
    setPostId((currentId) => Math.max(1, currentId - 1));
  };

  const handleNext = () => {
    setPostId((currentId) => Math.min(10, currentId + 1));
  };

  return (
    <section className="data-container">
      <h2>Публікації з сервера</h2>

      <div className="controls">
        <button onClick={handlePrevious} disabled={postId === 1}>
          Попередня
        </button>

        <span>Публікація №{postId}</span>

        <button onClick={handleNext} disabled={postId === 10}>
          Наступна
        </button>
      </div>

      {loading && <p className="loading">Завантаження даних...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && posts.length > 0 && (
        <article className="post-card">
          <h3>{posts[0].title}</h3>
          <p>{posts[0].body}</p>
          <span>Автор ID: {posts[0].userId}</span>
        </article>
      )}
    </section>
  );
}

export default DataFetcher;
