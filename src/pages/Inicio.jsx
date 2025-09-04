
import styles from "./Inicio.module.css"

export const Inicio = () => {
  return (
    <div className={styles.background}>
      <div className={styles.overlay}>
        <div className={styles.contentFade}>
          <h1 className={styles.title}>🍷 Bienvenido a <span>La Mesa Perfecta</span></h1>
          <p className={styles.subtitle}>
            Donde cada plato es una experiencia, y cada pedido se gestiona con precisión.
          </p>
        </div>
        <footer className={styles.footer}>
          <p>Versión 1.0 — Sistema de pedidos para restaurantes modernos</p>
        </footer>
      </div>
    </div>
  )
}
