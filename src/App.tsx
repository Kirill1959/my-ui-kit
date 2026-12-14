import { useState } from 'react';
import { Badge, Button, Card, Chip, Input, Pagination, Rating } from './components';
import styles from './App.module.css';

const INTERESTS = ['Кофе', 'Парки', 'Музеи', 'Банкеты', 'Коворкинги', 'Кино'];

const demoImage =
  'data:image/svg+xml,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="640" height="400">
      <defs><linearGradient id="g" x1="0" x2="1">
        <stop offset="0" stop-color="#ec6fb0"/><stop offset="1" stop-color="#7c5cf0"/>
      </linearGradient></defs>
      <rect width="640" height="400" fill="url(#g)"/>
    </svg>`,
  );

export default function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [selected, setSelected] = useState<string[]>(['Кофе']);
  const [page, setPage] = useState(1);
  const [rating, setRating] = useState(3);

  const emailError =
    email && !email.includes('@') ? 'Неверный формат email' : undefined;

  const toggle = (item: string) =>
    setSelected((prev) =>
      prev.includes(item) ? prev.filter((i) => i !== item) : [...prev, item],
    );

  return (
    <div className={styles.page}>
      <h1>UI Kit</h1>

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
        <div className={styles.form}>
          <Input
            label="Имя"
            placeholder="Введите имя"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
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
        <h2>Badge</h2>
        <div className={styles.row}>
          <Badge>Neutral</Badge>
          <Badge variant="primary">Онлайн-показ</Badge>
          <Badge variant="success">Открыто</Badge>
          <Badge variant="danger">Закрыто</Badge>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Chip</h2>
        <div className={styles.row}>
          {INTERESTS.map((item) => (
            <Chip key={item} selected={selected.includes(item)} onClick={() => toggle(item)}>
              {item}
            </Chip>
          ))}
        </div>
        <p className={styles.meta}>Выбрано: {selected.join(', ') || 'ничего'}</p>
      </section>

      <section className={styles.section}>
        <h2>Rating</h2>
        <div className={styles.row}>
          <Rating value={3.5} count={23} />
          <Rating value={5} />
          <Rating value={rating} onChange={setRating} />
          <span className={styles.meta}>← кликабельный: {rating}</span>
        </div>
      </section>

      <section className={styles.section}>
        <h2>Pagination</h2>
        <Pagination page={page} total={27} onChange={setPage} />
        <Pagination page={2} total={5} onChange={() => {}} />
      </section>

      <section className={styles.section}>
        <h2>Card</h2>
        <div className={styles.grid}>
          {['Кофейня «Зерно»', 'Парк «Сокольники»', 'Музей науки'].map((title, i) => (
            <Card
              key={title}
              title={title}
              image={demoImage}
              imageAlt={title}
              footer={
                <>
                  <span className={styles.price}>от {(i + 1) * 500} ₽</span>
                  <Button variant="outline" size="sm" pill>Подробнее</Button>
                </>
              }
            >
              <Rating value={4 - i * 0.5} count={20 + i} />
              <div className={styles.row}>
                <Badge variant="primary">Wi-Fi</Badge>
                <Badge>Парковка</Badge>
              </div>
            </Card>
          ))}
        </div>

        <Card
          direction="horizontal"
          title="Банкетный зал Форест Холл"
          image={demoImage}
          footer={
            <>
              <span className={styles.price}>от 3 000 ₽/час</span>
              <Button variant="gradient" pill>Оставить заявку</Button>
            </>
          }
        >
          <Rating value={3} count={23} />
          <p className={styles.meta}>Вместимость: 35/100/150 · Сокольники (5 минут пешком)</p>
        </Card>
      </section>
    </div>
  );
}
