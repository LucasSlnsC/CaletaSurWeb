"use client";

import styles from "@/styles/Hero.module.css";
import Image from "next/image";
import Lottie from "lottie-react";
import terapia from "../../public/lottie/terapia.json";

export default function Hero() {
  return (
    <section className={styles.hero}>
      <div className={styles.logoContainer}>
        <Image
          src="/logo/caletasur1v2.jpeg"
          alt="Caleta Sur"
          width={300}
          height={100}
          style={{ width: "auto", height: "100px" }}
          priority
        />
      </div>

      <p>
        Organización sin fines de lucro dedicada al acompañamiento integral de
        personas y familias vulnerables, promoviendo su bienestar, inclusión y
        desarrollo sociall.
      </p>

      <div className={styles.animation}>
        <Lottie animationData={terapia} loop />
      </div>
    </section>
  );
}
