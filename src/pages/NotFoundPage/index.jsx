
import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";

function NotFoundPage() {
  return (
    <main className={styles.notFound}>
      <h1>404</h1>
      <h2>Страница не найдена</h2>
      <p>
        Кажется, такой страницы нет. Но в нашем саду
        всегда найдётся что-то интересное!
      </p>

      <Link to="/" className={styles.homeButton}>
        Вернуться на главную
      </Link>
    </main>
  );
}

export default NotFoundPage;
