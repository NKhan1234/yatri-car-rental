"use client";

import React, { useState } from "react";
import Image from "next/image";
import styles from "./Header.module.css";

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.logo}>
            <Image src="/logos.png" alt="" width={140} height={60} />
          </div>

          <div className={styles.contactInfo}>
            <div className={styles.phone}>
              <span className={styles.label}>24/7</span>
              <span className={styles.number}>+917860643399</span>
            </div>
          </div>

          <div className={styles.rightNav}>
            <a href="#" className={styles.navLink}>
              Hi, Ravi
            </a>
            <button className={styles.accountBtn}>👤</button>
          </div>
        </div>
      </div>
    </header>
  );
}
