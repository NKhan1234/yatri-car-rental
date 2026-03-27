"use client";

import React from "react";
import { carTypesData } from "../lib/mockData";
import styles from "./CarTypes.module.css";

export function CarTypes() {
  const tableHeaders = [
    "CAR TYPE",
    "MODEL INCLUDES",
    "PASSENGERS",
    "IDEAL FOR",
    "FARE",
  ];

  return (
    <section className={styles.carTypes}>
      <div className={styles.container}>
        <h2 className={styles.sectionTitle}>CAR FLEET & PRICING</h2>

        <div className={styles.tableWrapper}>
          <table className={styles.table}>
            <thead>
              <tr>
                {tableHeaders.map((header, index) => (
                  <th key={index} className={styles.th}>
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {carTypesData.map((car, index) => (
                <tr
                  key={car.id}
                  className={index % 2 === 0 ? styles.rowEven : ""}
                >
                  <td className={styles.td}>
                    <span className={styles.badge}>{car.carType}</span>
                  </td>
                  <td className={styles.td}>{car.models}</td>
                  <td className={styles.td}>{car.passengers}</td>
                  <td className={styles.td}>{car.idealFor}</td>
                  <td className={`${styles.td} ${styles.fare}`}>{car.fare}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
