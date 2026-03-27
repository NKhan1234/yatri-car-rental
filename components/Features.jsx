"use client";

import React from "react";
import { featuresData } from "../lib/mockData";
import styles from "./Features.module.css";
import Image from "next/image";

export function Features() {
  return (
    <section className={styles.features}>
      <div className={styles.container}>
        <div className={styles.grid}>
          {featuresData.map((feature) => (
            <div key={feature.id} className={styles.card}>
              <Image
                className={styles.icon}
                src={feature.icon}
                alt="imgs"
                width={80}
                height={80}
              />
              <h3 className={styles.title}>{feature.title}</h3>
              <p className={styles.description}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
