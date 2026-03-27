"use client";

import React from "react";
import styles from "./OneWayCab.module.css";
import Image from "next/image";
const data1 = [
  "-> Instant Booking & Confirmation",
  "-> Confirmed Booking Immediately",
  "-> No Return Fare for One-Way Trip",
  "-> Clean & Professional Cab Services",
  "-> Transparent Billing with GPS based billing system",
];
const data2 = [
  "-> Pick-up from your house",
  "-> Dedicated Cab just for you",
  "-> Drop to your desired destination",
  "-> Completed more than 20,000+ Oneway Trips",
  "-> Multiple Payment Option including Credit Card.",
];
export function OneWayCab() {
  return (
    <section className={styles.oneWayCab}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>WHY CHOOSE ONE WAY CAB?</h2>

        <div className={styles.content}>
          <div className={styles.benefitsColumn}>
            {data1.map((benefit, idx) => (
              <div key={idx} className={styles.benefitItem}>
                <div className={styles.benefitContent}>
                  <h3 className={styles.benefitTitle}>{benefit}</h3>
                </div>
              </div>
            ))}
          </div>

          <div className={styles.imageSection}>
            <Image src="/one.png" alt="one-img" width={400} height={300} />
          </div>

          <div className={styles.benefitsColumn}>
            {data2.map((benefit, idx) => (
              <div key={idx} className={styles.benefitItem}>
                <div className={styles.benefitContent}>
                  <h3 className={styles.benefitTitle}>{benefit}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.bottomText}>
          <p>
            DISCOVER AFFORDABLE TRAVEL WITH OUR SEAMLESS INTERCITY RENTAL IN
            INDIA – WHERE EXCELLENCE MEETS AFFORDABILITY WITH STANDARDIZED RATES
            IN EVERY CITY. UNLEASH YOUR JOURNEY!
          </p>
        </div>
      </div>
    </section>
  );
}
