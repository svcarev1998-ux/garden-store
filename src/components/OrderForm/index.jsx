
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { clearCart } from "../../store/slices/cartSlice";
import styles from "./OrderForm.module.css";

function OrderForm() {
  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    alert(
      `Спасибо за заказ, ${data.name}! Мы свяжемся с вами по телефону ${data.phone}.`
    );

    dispatch(clearCart());
    reset();
  };

  return (
    <form className={styles.orderForm} onSubmit={handleSubmit(onSubmit)}>
      <h2>Оформление заказа</h2>

      <label>Ваше имя</label>
      <input
        type="text"
        placeholder="Введите имя"
        {...register("name", {
          required: "Введите ваше имя",
          minLength: {
            value: 2,
            message: "Минимум 2 символа",
          },
        })}
      />
      {errors.name && <p className={styles.error}>{errors.name.message}</p>}

      <label>Телефон</label>
      <input
        type="tel"
        placeholder="+7 (___) ___-__-__"
        {...register("phone", {
          required: "Введите номер телефона",
          minLength: {
            value: 10,
            message: "Введите корректный номер",
          },
        })}
      />
      {errors.phone && <p className={styles.error}>{errors.phone.message}</p>}

      <label>Электронная почта</label>
      <input
        type="email"
        placeholder="example@mail.com"
        {...register("email", {
          required: "Введите электронную почту",
          pattern: {
            value: /^\S+@\S+\.\S+$/,
            message: "Введите корректную почту",
          },
        })}
      />
      {errors.email && <p className={styles.error}>{errors.email.message}</p>}

      <button type="submit">Подтвердить заказ</button>
    </form>
  );
}

export default OrderForm;
