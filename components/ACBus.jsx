"use client";

import React from "react";
import styles from "./ACBus.module.css";
import Image from "next/image";

export function ACBus() {
  return (
    <section className={styles.acBus}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textSection}>
            <h2 className={styles.title}>
              WHY CHOOSE AC BUS OR AC TRAIN FOR YOUR ONE-WAY JOURNEY?
            </h2>

            <p className={styles.intro}>
              Our oneway Car Rental service is cheaper than AC bus and 2-tier AC
              train ticket fares. It reduces your travel time, and you travel in
              your own private space, allowing you to fully enjoy your journey.
              Our one way taxi will come to your doorstep and take you to your
              desired destination. So, book your Cheapest one way cab from
              Lucknow to Gorakhpur or Varanasi to Ayodhya with our reliable
              Oneway car rental service with driver. Experience the convenience
              of our taxi service, where you can rent a car effortlessly and
              enjoy seamless cab booking. Choose our car hire option for a
              hassle-free and comfortable travel experience. We offer outstation
              cab and intercity travel services, ensuring a smooth and enjoyable
              Luxury ride wherever you need to go.
            </p>
          </div>
          <div className={styles.imageSection}>
            <Image
              src="/choose.png"
              alt="choose-img"
              width={500}
              height={400}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
