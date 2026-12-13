
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../../store/slices/favoritesSlice";
import { addToCart } from "../../store/slices/cartSlice";
import styles from "./FavoritesPage.module.css";

function FavoritesPage() {
  const dispatch = useDispatch();
  const favorites = useSelector((state) => state.favorites.items);

  return (
    <main className={styles.favorites}>
      <h1>Избранное</h1>

      {favorites.length === 0 ? (
        <p>Вы пока не добавили товары в избранное.</p>
      ) : (
        <div className={styles.productsGrid}>
          {favorites.map((product) => (
            <div className={styles.productCard} key={product.id}>
              <button
                className={styles.favoriteButton}
                onClick={() => dispatch(toggleFavorite(product))}
              >
                ♥
              </button>

              <img
                src={`http://localhost:3333${product.image}`}
                alt={product.title}
              />

              <h3>{product.title}</h3>

              <div className={styles.price}>
                {product.discont_price ? (
                  <>
                    <strong>{product.discont_price} ₽</strong>
                    <del>{product.price} ₽</del>
                  </>
                ) : (
                  <strong>{product.price} ₽</strong>
                )}
              </div>

              <button
                className={styles.addButton}
                onClick={() => dispatch(addToCart(product))}
              >
                В корзину
              </button>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}

export default FavoritesPage;
