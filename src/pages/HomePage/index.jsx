import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchCategories } from "../../store/slices/productsSlice";
import { useNavigate } from "react-router-dom";
import styles from "./HomePage.module.css";

const categoryNames = {
  Annuals: "Однолетние растения",
  Nursery: "Саженцы",
  "Garden Art": "Садовый декор",
  "Plant Care": "Уход за растениями",
  Seasonal: "Сезонные товары",
};

function HomePage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { categories } = useSelector((state) => state.products);

  useEffect(() => {
    if (categories.length === 0) {
      dispatch(fetchCategories());
    }
  }, [dispatch, categories.length]);

  return (
    <main>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className={styles.subtitle}>ВСЁ ДЛЯ ВАШЕГО САДА</p>

          <h1>
            Создайте сад
            <br />
            своей мечты
          </h1>

          <p className={styles.description}>
            Всё необходимое для ухода за растениями,
            садом и огородом в одном месте.
          </p>

          <button
            className={styles.catalogButton}
            onClick={() => navigate("/catalog")}
          >
            Перейти в каталог
          </button>
        </div>
      </section>

      <section className={styles.categories}>
        <h2>Популярные категории</h2>

        <div className={styles.categoryList}>
          {categories.map((category) => (
            <div className={styles.categoryCard} key={category.id}>
              <img
                src={`http://localhost:3333${category.image}`}
                alt={categoryNames[category.title] || category.title}
              />
              <h3>
                {categoryNames[category.title] || category.title}
              </h3>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

export default HomePage;