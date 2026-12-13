
import styles from "./AboutPage.module.css";

function AboutPage() {
  return (
    <main className={styles.about}>
      <section className={styles.hero}>
        <p className={styles.subtitle}>GARDEN STORE</p>
        <h1>О нас</h1>
        <p>
          Помогаем создавать сады, в которых хочется жить,
          отдыхать и наслаждаться природой.
        </p>
      </section>

      <section className={styles.content}>
        <h2>Добро пожаловать в Garden Store!</h2>
        <p>
          Garden Store — это интернет-магазин товаров для сада,
          огорода и ухода за растениями. Мы собрали всё необходимое,
          чтобы забота о вашем саде была простой и приятной.
        </p>

        <h2>Наша цель</h2>
        <p>
          Мы хотим вдохновлять людей создавать красивые зелёные
          пространства и помогать воплощать садовые идеи в жизнь.
        </p>

        <h2>Почему выбирают нас?</h2>
        <ul>
          <li>Большой выбор товаров для сада.</li>
          <li>Удобный каталог и простое оформление заказа.</li>
          <li>Товары для разных сезонов и задач.</li>
          <li>Забота о комфорте каждого покупателя.</li>
        </ul>
      </section>
    </main>
  );
}

export default AboutPage;
