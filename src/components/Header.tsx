import Link from "next/link";
import Image from "next/image";
import styles from "@/styles/Header.module.css";

export default function Header() {
  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand}>
        <Image
          src="/logo/CaletaSur.jpeg"
          alt="Logo La Caleta Sur"
          width={100}
          height={80}
        />
      </Link>

      <nav className={styles.nav}>
        <Link href="/">Inicio</Link>
        <Link href="/acerca-de">Acerca de</Link>
        <Link href="/impacto">Impacto</Link>
        <Link href="/contacto">Contacto</Link>
      </nav>
    </header>
  );
}
