
import styles from "./ContactsPage.module.css";

function ContactsPage() {
  return (
    <main className={styles.contacts}>
      <section className={styles.hero}>
        <p className={styles.subtitle}>GARDEN STORE</p>
        <h1>Контакты</h1>
        <p>
          Мы всегда рады помочь вам с выбором товаров
          для вашего сада!
        </p>
      </section>

      <section className={styles.content}>
        <h2>Свяжитесь с нами</h2>

        <div className={styles.contactCard}>
          <h3>Телефон</h3>
          <p>+7 (999) 123-45-67</p>
        </div>

        <div className={styles.contactCard}>
          <h3>Электронная почта</h3>
          <p>info@gardenstore.ru</p>
        </div>

        <div className={styles.contactCard}>
          <h3>Время работы</h3>
          <p>Понедельник — пятница: 9:00–18:00</p>
          <p>Суббота — воскресенье: 10:00–16:00</p>
        </div>
      </section>
    </main>
  );
}

export default ContactsPage;
