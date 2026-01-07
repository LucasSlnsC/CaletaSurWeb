"use client";

import styles from "@/styles/PastelCards.module.css";
import Lottie from "lottie-react";

interface CardItem {
  title: string;
  text: string;
  color: string;
  image?: string;
  animation?: any;
}

interface Props {
  cards: CardItem[];
  zigzag?: boolean;
}

export default function PastelCards({ cards, zigzag = false }: Props) {
  /* =========================
     🔹 MODO NORMAL (DEFAULT)
     ========================= */
  if (!zigzag) {
    return (
      <div className={styles.container}>
        {cards.map((card, index) => (
          <div key={index} className={`${styles.card} ${styles[card.color]}`}>
            <h3>{card.title}</h3>
            <p>{card.text}</p>

            {card.image && (
              <img src={card.image} alt={card.title} className={styles.image} />
            )}
          </div>
        ))}
      </div>
    );
  }

  /* =========================
     🔹 MODO ZIGZAG (AcercaDe)
     ========================= */
  return (
    <div className={styles.zigzagWrapper}>
      {cards.map((card, index) => {
        const reverse = index % 2 !== 0;

        return (
          <div
            key={index}
            className={`${styles.zigzagRow} ${reverse ? styles.reverse : ""}`}
          >
            {/* CARD */}
            <div className={`${styles.card} ${styles[card.color]}`}>
              <h3>{card.title}</h3>
              <p>{card.text}</p>

              {card.image && (
                <img
                  src={card.image}
                  alt={card.title}
                  className={styles.image}
                />
              )}
            </div>

            {/* ANIMACIÓN */}
            {card.animation && (
              <div className={styles.animation}>
                <Lottie animationData={card.animation} loop />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
