import { useState } from 'react';
import { Button, Form, Input, Modal, Pagination } from '../components';
import styles from './pages.module.css';

export default function HomePage() {
  const [email, setEmail] = useState('');
  const [page, setPage] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState<Record<string, string> | null>(null);

  const emailError = email && !email.includes('@') ? 'Неверный формат email' : undefined;

  return (
    <div className={styles.stack}>
      <h1 className={styles.heading}>Компоненты</h1>

      <section className={styles.section}>
        <h2>Button</h2>
        <div className={styles.row}>
          <Button>Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="gradient" pill>Gradient pill</Button>
          <Button disabled>Disabled</Button>
        </div>
        <div className={styles.row}>
          <Button size="sm">Small</Button>
          <Button size="md">Medium</Button>
          <Button size="lg">Large</Button>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Input</h2>
        <div className={styles.narrow}>
          <Input
            label="Email"
            placeholder="mail@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            error={emailError}
          />
          <Input label="Отключено" value="Нельзя изменить" disabled readOnly />
        </div>
      </section>

      <section className={styles.section}>
        <h2>Form (Input + Button)</h2>
        <Form onSubmit={setSubmitted} className={styles.narrow}>
          <Input label="Имя" name="name" placeholder="Введите имя" required />
          <Input label="Email" name="email" type="email" placeholder="mail@example.com" required />
          <Button type="submit">Отправить</Button>
        </Form>
        {submitted && <pre className={styles.result}>{JSON.stringify(submitted, null, 2)}</pre>}
      </section>

      <section className={styles.section}>
        <h2>Pagination</h2>
        <Pagination page={page} total={27} onChange={setPage} />
        <Pagination page={2} total={5} onChange={() => {}} />
      </section>

      <section className={styles.section}>
        <h2>Modal</h2>
        <div className={styles.row}>
          <Button variant="outline" onClick={() => setModalOpen(true)}>
            Открыть модальное окно
          </Button>
        </div>
        <Modal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          title="Подтверждение"
          footer={
            <>
              <Button variant="secondary" onClick={() => setModalOpen(false)}>Отмена</Button>
              <Button onClick={() => setModalOpen(false)}>Ок</Button>
            </>
          }
        >
          Закрывается по Esc, по клику на фон и по крестику.
        </Modal>
      </section>
    </div>
  );
}
