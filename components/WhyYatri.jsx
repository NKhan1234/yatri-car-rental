"use client";

import React from "react";
import { whyYatriData } from "../lib/mockData";
import styles from "./WhyYatri.module.css";
import Image from "next/image";

export function WhyYatri() {
  return (
    <section className={styles.whyYatri}>
      <h2 className={styles.sectionTitle}>WHY YATRI ?</h2>
      <div className={styles.container}>
        <Image src="/why.png" alt="why-img" width={450} height={400} />
        <div className={styles.grid}>
          {whyYatriData.map((item) => (
            <div key={item.id} className={styles.card}>
              <div className={styles.iconWrapper}>
                <Image
                  className={styles.icon}
                  src={item.icon}
                  alt="imgs"
                  width={50}
                  height={50}
                />
              </div>
              <div className="">
                {" "}
                <h3 className={styles.cardTitle}>{item.title}</h3>
                <p className={styles.description}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
