import styles from "@/styles/HomeCards.module.css";

export default function HomeCards() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.grid}>
        <div className={`${styles.card} ${styles.green}`}>
          <h3>Tratamiento Integral</h3>
          <p>
            Brindamos atención terapéutica integral a personas con consumo
            problemático de alcohol y otras drogas, considerando dimensiones
            psicológicas, sociales y comunitarias.
          </p>
        </div>

        <div className={`${styles.card} ${styles.blue}`}>
          <h3>Programas en Ejecución</h3>
          <p>
            Actualmente ejecutamos seis programas de tratamiento, con un séptimo
            programa próximo a iniciar, ampliando nuestra cobertura y alcance
            territorial.
          </p>
        </div>

        <div className={`${styles.card} ${styles.orange}`}>
          <h3>Trabajo Comunitario</h3>
          <p>
            Promovemos la reinserción social mediante el fortalecimiento de
            redes familiares, educativas y comunitarias, generando oportunidades
            reales de inclusión.
          </p>
        </div>

        <div className={`${styles.card} ${styles.purple}`}>
          <h3>Enfoque SENDA</h3>
          <p>
            Nuestro trabajo se desarrolla en coordinación con SENDA y otras
            instituciones públicas, cumpliendo estándares técnicos y modelos de
            intervención validados.
          </p>
        </div>
      </div>
    </section>
  );
}
