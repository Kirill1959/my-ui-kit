import { useSearchParams } from 'react-router-dom';
import { API_URL } from '../api/posts';
import type { Post } from '../api/posts';
import { Pagination } from '../components';
import { useFetch } from '../hooks/useFetch';
import { PostCard } from './PostCard';
import styles from './pages.module.css';

const LIMIT = 6;
const TOTAL_FALLBACK = 100; // в jsonplaceholder всего 100 постов

export default function PostsPage() {
  // номер страницы хранится в адресе: /posts?page=3
  const [params, setParams] = useSearchParams();
  const page = Math.max(Number(params.get('page')) || 1, 1);

  const { data, loading, error, total } = useFetch<Post[]>(
    `${API_URL}/posts?_page=${page}&_limit=${LIMIT}`,
  );
  const totalPages = Math.ceil((total ?? TOTAL_FALLBACK) / LIMIT);

  return (
    <div className={styles.stack}>
      <h1 className={styles.heading}>Список из API</h1>

      {loading && <p className={styles.state}>Загрузка…</p>}
      {error && <p className={`${styles.state} ${styles.errorText}`}>{error}</p>}

      {data && (
        <div className={styles.grid}>
          {data.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <div className={styles.center}>
        <Pagination
          page={page}
          total={totalPages}
          onChange={(next) => {
            setParams({ page: String(next) });
            window.scrollTo({ top: 0 });
          }}
        />
      </div>
    </div>
  );
}
