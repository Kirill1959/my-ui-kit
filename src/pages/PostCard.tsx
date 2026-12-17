import { useNavigate } from 'react-router-dom';
import type { Post } from '../api/posts';
import { Button } from '../components';
import styles from './pages.module.css';

export function PostCard({ post }: { post: Post }) {
  const navigate = useNavigate();

  return (
    <article className={styles.post}>
      <h3 className={styles.postTitle}>{post.title}</h3>
      <p className={styles.text}>{post.body}</p>
      <div className={styles.postFooter}>
        <Button variant="outline" size="sm" pill onClick={() => navigate(`/posts/${post.id}`)}>
          Подробнее
        </Button>
      </div>
    </article>
  );
}
