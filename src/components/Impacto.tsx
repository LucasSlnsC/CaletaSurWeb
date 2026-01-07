"use client";

import styles from "@/styles/Section.module.css";
import PastelCards from "./PastelCards";
import ImageCarousel from "./ImageCarousel";

export default function Impacto() {
  return (
    <>
      <section className={styles.impactoSection}>
        <h2>Impacto Social</h2>

        <p>
          El impacto de Caleta Sur se refleja en procesos de rehabilitación,
          reinserción social y fortalecimiento comunitario, trabajando bajo los
          lineamientos técnicos de SENDA.
        </p>
      </section>

      {/* Cards primero */}
      <PastelCards
        cards={[
          {
            title: "Personas Atendidas",
            text: "Acompañamiento terapéutico continuo a personas en proceso de rehabilitación.",
            color: "green",
          },
          {
            title: "Familias",
            text: "Trabajo directo con familias como parte fundamental del proceso terapéutico.",
            color: "blue",
          },
          {
            title: "Comunidad",
            text: "Fortalecimiento de redes comunitarias y territoriales.",
            color: "purple",
          },
        ]}
      />

      {/* Carrusel después */}
      <ImageCarousel />
    </>
  );
}
