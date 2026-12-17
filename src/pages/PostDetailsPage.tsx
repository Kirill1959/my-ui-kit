import { useNavigate, useParams } from 'react-router-dom';
import { API_URL } from '../api/posts';
import type { Post } from '../api/posts';
import { Button } from '../components';
import { useFetch } from '../hooks/useFetch';
import styles from './pages.module.css';

export default function PostDetailsPage() {
  const { id } = useParams<{ id: string }>(); // параметр из адреса /posts/:id
  const navigate = useNavigate();
  const { data: post, loading, error } = useFetch<Post>(`${API_URL}/posts/${id}`);

  return (
    <div className={styles.stack}>
      <div className={styles.row}>
        <Button variant="secondary" size="sm" onClick={() => navigate(-1)}>← Назад</Button>
      </div>

      {loading && <p className={styles.state}>Загрузка…</p>}
      {error && <p className={`${styles.state} ${styles.errorText}`}>{error}</p>}

      {post && (
        <article className={styles.post}>
          <h1 className={styles.postTitle}>{post.title}</h1>
          <p className={styles.text}>{post.body}</p>
          <p className={styles.meta}>Пост №{post.id}, автор №{post.userId}</p>
        </article>
      )}
    </div>
  );
}
