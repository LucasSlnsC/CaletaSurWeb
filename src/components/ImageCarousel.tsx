"use client";

import styles from "@/styles/ImageCarousel.module.css";

const images = [
  "/caleta4.jfif",
  "/caleta5.jfif",
  "/caleta6.jfif",
  "/caleta7.jfif",
  "/caleta8.jfif",
  "/caleta9.jfif",
];

export default function ImageCarousel() {
  return (
    <div className={styles.carousel}>
      <div className={styles.track}>
        {images.map((src, index) => (
          <img key={index} src={src} alt="Impacto Caleta Sur" />
        ))}
      </div>
    </div>
  );
}
