"use client";

import styles from "@/styles/Section.module.css";
import PastelCards from "./PastelCards";
import escuela from "../../public/lottie/escuela.json";
import rehab from "../../public/lottie/Rehab.json";
import jardin from "../../public/lottie/Jardin.json";
import lapintana from "../../public/lottie/lapintana.json";
import albergue from "../../public/lottie/Albergue.json";
import mental from "../../public/lottie/Mental.json";

export default function AcercaDe() {
  return (
    <section className={styles.wrapper}>
      {/* CARD PRINCIPAL */}
      <div className={styles.mainCard}>
        <h2>Acerca de Caleta Sur</h2>

        <p>
          Caleta Sur es una organización sin fines de lucro dedicada al
          tratamiento y acompañamiento integral de personas con consumo
          problemático de alcohol y otras drogas, en coordinación con SENDA.
        </p>

        <p>
          Actualmente ejecutamos seis programas de tratamiento y nos encontramos
          próximos a iniciar un séptimo programa, ampliando nuestra cobertura
          territorial y fortaleciendo el trabajo con las comunidades.
        </p>
      </div>

      {/* PROGRAMAS */}
      <PastelCards
        zigzag
        cards={[
          {
            title: "Escuelita de La Caleta",
            text: "Espacio educativo y comunitario orientado al desarrollo integral de niños, niñas y adolescentes.",
            color: "green",
            animation: escuela,
          },
          {
            title: "Programa Ambulatorio Lo Espejo",
            text: "Tratamiento ambulatorio para personas con consumo problemático, con enfoque terapéutico integral.",
            color: "blue",
            animation: rehab,
          },
          {
            title: "Programa Ambulatorio Santiago",
            text: "Atención ambulatoria especializada, articulada con redes de salud y comunidad.",
            color: "purple",
            animation: mental,
          },
          {
            title: "Programa Ambulatorio La Pintana",
            text: "Intervención terapéutica ambulatoria con fuerte trabajo territorial y familiar.",
            color: "green",
            animation: lapintana,
          },
          {
            title: "ALEN Caleta Sur",
            text: "Espacio de cuidado y desarrollo temprano, promoviendo vínculos seguros y protección.",
            color: "blue",
            animation: jardin,
          },
          {
            title: "Albergue",
            text: "Dispositivo de acogida y acompañamiento para personas en situación de alta vulnerabilidad.",
            color: "purple",
            animation: albergue,
          },
        ]}
      />
    </section>
  );
}
