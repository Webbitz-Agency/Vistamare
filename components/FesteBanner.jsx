import { useEffect, useState } from 'react';
import Link from 'next/link';
import { BsChevronDown } from 'react-icons/bs';
import styles from './FesteBanner.module.css';

// Menu delle Feste: valido dal 25/12/2026 al 01/01/2027.
// Da FESTE_FINE in poi la fascia (e la sezione nella pagina menu) si nascondono da sole.
export const FESTE_FINE = new Date('2027-01-02T00:00:00');
export const FESTE_PERIODO = 'Dal 25 dicembre 2026 al 1° gennaio 2027';

// true finché il periodo delle feste non è finito
export function useFesteAttive() {
  const [attive, setAttive] = useState(true);
  useEffect(() => {
    if (new Date() >= FESTE_FINE) setAttive(false);
  }, []);
  return attive;
}

// Fascia chiara sotto l'header che porta alla sezione Menu delle Feste
export default function FesteBanner() {
  const attive = useFesteAttive();
  if (!attive) return null;

  return (
    <Link href="/menu/#menu-feste" className={styles.banner}>
      <span className={styles.text}>
        <strong>Menu delle Feste</strong>
        <span>{FESTE_PERIODO}</span>
      </span>
      <span className={styles.cta}>
        Scopri il menu <BsChevronDown aria-hidden="true" />
      </span>
    </Link>
  );
}
