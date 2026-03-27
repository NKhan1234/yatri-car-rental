"use client";

import React from "react";
import styles from "./Footer.module.css";
import Image from "next/image";
const data = ["Home", "About", "Services", "Career", "Contact"];
export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="logo">
        <Image src="/logos.png" alt="logo" width={140} height={60} />
      </div>
      <div className="nav">
        {data.map((item, idx) => (
          <p className="para" key={idx}>
            {item}
          </p>
        ))}
      </div>
      <p className="reserved">All Copyrights are reserved by YATRI CABS</p>
    </footer>
  );
}
