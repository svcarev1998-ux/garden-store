
import { useSelector, useDispatch } from "react-redux";
import {
  removeFromCart,
  changeQuantity,
  clearCart,
} from "../../store/slices/cartSlice";

import OrderForm from "../../components/OrderForm";
import styles from "./CartPage.module.css";

function CartPage() {
  const items = useSelector((state) => state.cart.items);
  const dispatch = useDispatch();

  const total = items.reduce((sum, item) => {
    const price = item.discont_price || item.price;
    return sum + price * item.quantity;
  }, 0);

  return (
    <main className={styles.cart}>
      <h1>Корзина</h1>

      {items.length === 0 ? (
        <p>Ваша корзина пока пуста.</p>
      ) : (
        <>
          {items.map((item) => (
            <div className={styles.cartItem} key={item.id}>
              <h3>{item.title || item.name}</h3>

              <p>
                {item.discont_price ? (
                  <>
                    <strong>{item.discont_price} ₽</strong>{" "}
                    <del>{item.price} ₽</del>
                  </>
                ) : (
                  <strong>{item.price} ₽</strong>
                )}
              </p>

              <button
                onClick={() =>
                  dispatch(
                    changeQuantity({
                      id: item.id,
                      quantity: item.quantity - 1,
                    })
                  )
                }
                disabled={item.quantity <= 1}
              >
                −
              </button>

              <span>{item.quantity}</span>

              <button
                onClick={() =>
                  dispatch(
                    changeQuantity({
                      id: item.id,
                      quantity: item.quantity + 1,
                    })
                  )
                }
              >
                +
              </button>

              <button onClick={() => dispatch(removeFromCart(item.id))}>
                Удалить
              </button>
            </div>
          ))}

          <h2>Итого: {total.toFixed(2)} ₽</h2>

          <button
            className={styles.clearButton}
            onClick={() => dispatch(clearCart())}
          >
            Очистить корзину
          </button>

          <OrderForm />
        </>
      )}
    </main>
  );
}

export default CartPage;
