"use client";

import styles from "@/styles/ContactForm.module.css";
import Lottie from "lottie-react";
import animationData from "../../public/lottie/Contacto.json";
import PastelCards from "./PastelCards";

export default function ContactForm() {
  return (
    <section className={styles.wrapper}>
      <div className={styles.animationCenter}>
        <Lottie animationData={animationData} loop />
      </div>

      <PastelCards
        cards={[
          {
            title: "¿Quiénes pueden contactarnos?",
            text: "Personas, familias, instituciones y redes que requieran orientación o apoyo.",
            color: "green",
          },
          {
            title: "Derivaciones",
            text: "Recibimos derivaciones desde redes públicas, comunitarias y educativas.",
            color: "blue",
          },
          {
            title: "Trabajo Colaborativo",
            text: "Estamos abiertos a generar alianzas y trabajo conjunto.",
            color: "purple",
          },
        ]}
      />

      {/* FORMULARIO */}
      <div className={styles.formCard}>
        <div className={styles.card}>
          <h2>Contacto</h2>

          <form
            className={styles.form}
            action="mailto:contacto@caletasur.cl"
            method="post"
            encType="text/plain"
          >
            <input
              className={styles.field}
              name="Nombre"
              placeholder="Nombre y Apellido"
              required
            />

            <input
              className={styles.field}
              name="Teléfono"
              placeholder="Teléfono"
              required
            />

            <input
              className={styles.field}
              type="email"
              name="Correo"
              placeholder="Correo electrónico"
              required
            />

            <textarea
              className={`${styles.field} ${styles.textarea}`}
              name="Mensaje"
              placeholder="Escriba su mensaje"
              required
            />

            <button className={styles.button} type="submit">
              Enviar mensaje
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
