import { useNavigate } from 'react-router-dom';
import { Button } from '../components';
import styles from './pages.module.css';

export default function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className={styles.stack}>
      <h1 className={styles.heading}>404 — страница не найдена</h1>
      <div className={styles.row}>
        <Button onClick={() => navigate('/')}>На главную</Button>
      </div>
    </div>
  );
}
