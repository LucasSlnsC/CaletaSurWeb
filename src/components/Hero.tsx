"use client";

import styles from "@/styles/Hero.module.css";
import Image from "next/image";
import Lottie from "lottie-react";
import terapia from "../../public/lottie/terapia.json";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.heroImage}>
        <Image
          src="/logo/caletasur1.jpeg"
          alt="Caleta Sur"
          width={500}
          height={400}
          style={{ width: "100%", height: "auto" }}
          priority
        />
      </div>

      <p>
        Organización sin fines de lucro dedicada al acompañamiento integral de
        personas y familias vulnerables, promoviendo su bienestar, inclusión y
        desarrollo social.
      </p>

      <div className={styles.animation}>
        <Lottie animationData={terapia} loop />
      </div>
    </section>
  );
}
