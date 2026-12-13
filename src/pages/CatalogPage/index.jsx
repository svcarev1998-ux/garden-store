
import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchCategories,
  fetchProducts,
} from "../../store/slices/productsSlice";
import { addToCart } from "../../store/slices/cartSlice";
import { toggleFavorite } from "../../store/slices/favoritesSlice";
import styles from "./CatalogPage.module.css";

const categoryNames = {
  Annuals: "Однолетние растения",
  Nursery: "Саженцы",
  "Garden Art": "Садовый декор",
  "Plant Care": "Уход за растениями",
  Seasonal: "Сезонные товары",
};

const productNames = {
  "Savannah Summer Annual Collection": "Коллекция однолетних цветов «Саванна Саммер»",
  "Angelonia angustifolia Archangel™ White": "Ангелония узколистная Archangel™ White",
  "Angelonia angustifolia Archangel™ Blue Bicolor": "Ангелония узколистная Archangel™ Blue Bicolor",
  "Afternoon Tea Annual Collection": "Коллекция однолетних цветов «Афтернун Ти»",
  "Angelonia Angelissa™ Rose": "Ангелония Angelissa™ Rose",
  "Lantana camara Landmark™ Rose Sunrise": "Лантана камара Landmark™ Rose Sunrise",
  "Salvia `Wendy`s Wish`": "Шалфей «Wendy’s Wish»",
  'Datura metel "Belle Blanche"': 'Датура метельчатая «Belle Blanche»',
  'Amaryllis "Spartacus," one bulb in nursery pot': 'Амариллис «Spartacus», одна луковица в рассадном горшке',
  'Amaryllis "Picotee," one bulb in cachepot': 'Амариллис «Picotee», одна луковица в декоративном кашпо',
  'Amaryllis "Samba," one bulb in ceramic cachepot': 'Амариллис «Samba», одна луковица в керамическом кашпо',
  'Amaryllis "Yellow Star," one bulb in woven basket': 'Амариллис «Yellow Star», одна луковица в плетёной корзине',
  'Amaryllis "King Star," one bulb in linen bag': 'Амариллис «King Star», одна луковица в льняном мешочке',
  'Amaryllis "Lion King," one bulb in resin cachepot': 'Амариллис «Lion King», одна луковица в декоративном кашпо',
  'Amaryllis "Rilona," two nursery pots in woven basket': 'Амариллис «Rilona», два горшка в плетёной корзине',
  "Enchanted Garden Mushroom Trio": "Набор из трёх декоративных грибов «Волшебный сад»",
  "Cast Stone Acorn Trio": "Набор из трёх желудей из литого камня",
  "Entwined Vine Stone Pumpkin": "Каменная тыква с переплетённой лозой",
  "Alpine Birdhouse": "Скворечник «Альпийский»",
  "Artful Apples Quartet": "Набор из четырёх декоративных яблок",
  "Autumn Acorn Quartet": "Набор из четырёх осенних желудей",
  "Blissful Harvest Potpourri": "Ароматическое попурри «Богатый урожай»",
  "Espoma Organic Potting Mix23": "Органический грунт для растений Espoma",
  "Espoma Organic Orchid Mix": "Органический грунт для орхидей Espoma",
  "Espoma Organic Perlite": "Органический перлит Espoma",
  "Fox Farm Happy Frog Potting Soil": "Почвенная смесь Happy Frog от Fox Farm",
  "Ocean Forest Potting Soil": "Почвенная смесь Ocean Forest",
  "Hoffman`s Horticultural Charcoal": "Садовый древесный уголь Hoffman’s",
  "Bonide Diatomaceous Earth": "Диатомовая земля Bonide",
  "Father Christmas with Sack Plant Pot": "Цветочный горшок «Дед Мороз с мешком подарков»",
  "Christmas Pick Up Truck Plant Pot 22cm - Red": "Красный цветочный горшок «Рождественский пикап», 22 см",
  "Ceramic Gold Linen Finish Plant Pot": "Керамический золотистый горшок с текстурой льна",
  "Red & White Ceramic Christmas Pots (Set of 6) 15cm": "Красно-белые керамические рождественские горшки, набор из 6 штук, 15 см",
  "Christmas Double Pine Cone Wreath White-TippedGrey Wreath with Half Pinus Nigra": "Рождественский двойной венок из сосновых шишек с белыми кончиками и ветвями чёрной сосны",
  "Christmas Wreath Flower Pot Picks - 3 Mixed Designs": "Рождественские украшения для цветочных горшков, 3 варианта",
};

function translateProductName(title) {
  return productNames[title] || title;
}

function CatalogPage() {
  const dispatch = useDispatch();

  const [selectedCategory, setSelectedCategory] = useState("all");
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("default");

  const { categories, products, loading, error } = useSelector(
    (state) => state.products
  );

  const favorites = useSelector((state) => state.favorites.items);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      selectedCategory === "all" ||
      String(product.categoryId) === String(selectedCategory);

    const translatedName = translateProductName(product.title).toLowerCase();
    const originalName = product.title.toLowerCase();
    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      translatedName.includes(searchText) ||
      originalName.includes(searchText);

    return matchesCategory && matchesSearch;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    const priceA = a.discont_price || a.price;
    const priceB = b.discont_price || b.price;

    if (sortType === "price-asc") {
      return priceA - priceB;
    }

    if (sortType === "price-desc") {
      return priceB - priceA;
    }

    if (sortType === "discount") {
      const discountA = a.discont_price
        ? (a.price - a.discont_price) / a.price
        : 0;
      const discountB = b.discont_price
        ? (b.price - b.discont_price) / b.price
        : 0;

      return discountB - discountA;
    }

    return 0;
  });

  return (
    <main>
      <section className={styles.catalog}>
        <h1>Каталог товаров</h1>
        <p>Всё необходимое для вашего сада и огорода.</p>

        {loading && <p>Загрузка...</p>}
        {error && <p>Ошибка: {error}</p>}

        <div className={styles.catalogCategories}>
          {categories.map((category) => (
            <button
              type="button"
              className={styles.catalogCard}
              key={category.id}
              onClick={() => setSelectedCategory(String(category.id))}
            >
              <img
                src={`http://localhost:3333${category.image}`}
                alt={categoryNames[category.title] || category.title}
              />
              <h3>
                {categoryNames[category.title] || category.title}
              </h3>
            </button>
          ))}
        </div>

        <div className={styles.searchBox}>
          <input
            type="text"
            placeholder="Поиск товаров..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
          />
        </div>

        <div className={styles.filterHeader}>
          <h2 className={styles.productsTitle}>
            {selectedCategory === "all"
              ? "Все товары"
              : categoryNames[
                  categories.find(
                    (category) =>
                      String(category.id) === selectedCategory
                  )?.title
                ] || "Товары категории"}
          </h2>

          <button
            type="button"
            onClick={() => {
              setSelectedCategory("all");
              setSearch("");
              setSortType("default");
            }}
          >
            Показать все товары
          </button>
        </div>

        <div className={styles.sortBox}>
          <label htmlFor="product-sort">Сортировка:</label>
          <select
            id="product-sort"
            value={sortType}
            onChange={(event) => setSortType(event.target.value)}
          >
            <option value="default">По умолчанию</option>
            <option value="price-asc">Сначала дешевле</option>
            <option value="price-desc">Сначала дороже</option>
            <option value="discount">Сначала со скидкой</option>
          </select>
        </div>

        <div className={styles.productsGrid}>
          {sortedProducts.map((product) => {
            const isFavorite = favorites.some(
              (item) => item.id === product.id
            );

            return (
              <div className={styles.productCard} key={product.id}>
                <button
                  type="button"
                  onClick={() => dispatch(toggleFavorite(product))}
                  style={{
                    float: "right",
                    border: "none",
                    background: "transparent",
                    color: isFavorite ? "red" : "#426b3e",
                    fontSize: "26px",
                    cursor: "pointer",
                  }}
                  aria-label={
                    isFavorite
                      ? "Удалить из избранного"
                      : "Добавить в избранное"
                  }
                >
                  {isFavorite ? "♥" : "♡"}
                </button>

                <img
                  src={`http://localhost:3333${product.image}`}
                  alt={translateProductName(product.title)}
                />

                <h3>{translateProductName(product.title)}</h3>

                <div className={styles.productPrice}>
                  {product.discont_price ? (
                    <>
                      <span>{product.discont_price} ₽</span>
                      <del>{product.price} ₽</del>
                    </>
                  ) : (
                    <span>{product.price} ₽</span>
                  )}
                </div>

                <button
                  className={styles.addToCartButton}
                  onClick={() => dispatch(addToCart(product))}
                >
                  В корзину
                </button>
              </div>
            );
          })}
        </div>

        {sortedProducts.length === 0 && !loading && (
          <p>По вашему запросу товары не найдены.</p>
        )}
      </section>
    </main>
  );
}

export default CatalogPage;
