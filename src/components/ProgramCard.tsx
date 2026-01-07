"use client";

import styles from "@/styles/ProgramCard.module.css";
import Lottie from "lottie-react";

interface Props {
  title: string;
  text: string;
  color: "green" | "blue" | "purple";
  animation: any;
  reverse?: boolean;
}

export default function ProgramCard({
  title,
  text,
  color,
  animation,
  reverse = false,
}: Props) {
  return (
    <section className={`${styles.wrapper} ${reverse ? styles.reverse : ""}`}>
      <div className={`${styles.card} ${styles[color]}`}>
        <h3>{title}</h3>
        <p>{text}</p>
      </div>

      <div className={styles.animation}>
        <Lottie animationData={animation} loop />
      </div>
    </section>
  );
}
