"use client";

import React from "react";
import { carRentalFeaturesData } from "../lib/mockData";
import styles from "./CarRentalFeatures.module.css";

export function CarRentalFeatures() {
  return (
    <section className={styles.carRental}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>
          CAR RENTAL IN INDIA – BOOK RELIABLE VEHICLES FOR ALL YOUR NEEDS
        </h2>

        <div className={styles.grid}>
          {carRentalFeaturesData.map((feature) => (
            <div key={feature.id} className={styles.card}>
              <div className={styles.numberCircle}>{feature.number}</div>
              <h3 className={styles.cardTitle}>{feature.title}</h3>
              <p className={styles.cardDescription}>{feature.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.bottomCTA}>
          <p>
            Choosing a chauffeur-driven car rental over a self-driver Car Hire
            option in India offers several benefits with YATRI Car Rental:
          </p>
        </div>
      </div>
    </section>
  );
}
