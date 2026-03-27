"use client";

import React, { useState, useCallback } from "react";
import { useAppDispatch, useAppSelector } from "../lib/hooks";
import {
  setServiceType,
  setJourneyType,
  setFrom,
  setTo,
  setTrip,
  setPickupDate,
  setReturnDate,
  setPickupTime,
  setFromSuggestions,
  setToSuggestions,
  setTripSuggestions,
  setShowFromSuggestions,
  setShowToSuggestions,
  setShowTripSuggestions,
} from "../lib/slices/bookingSlice";
import { getLocationSuggestions } from "../lib/locationService";
import styles from "./Hero.module.css";

export function Hero() {
  const dispatch = useAppDispatch();
  const booking = useAppSelector((state) => state.booking);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  // Handle FROM input change with location suggestions
  const handleFromChange = useCallback(
    async (value) => {
      dispatch(setFrom(value));
      if (value.length >= 2) {
        setLoadingSuggestions(true);
        const suggestions = await getLocationSuggestions(value);
        dispatch(setFromSuggestions(suggestions));
        dispatch(setShowFromSuggestions(true));
        setLoadingSuggestions(false);
      } else {
        dispatch(setFromSuggestions([]));
        dispatch(setShowFromSuggestions(false));
      }
    },
    [dispatch],
  );

  // Handle TO input change with location suggestions
  const handleToChange = useCallback(
    async (value) => {
      dispatch(setTo(value));
      if (value.length >= 2) {
        setLoadingSuggestions(true);
        const suggestions = await getLocationSuggestions(value);
        dispatch(setToSuggestions(suggestions));
        dispatch(setShowToSuggestions(true));
        setLoadingSuggestions(false);
      } else {
        dispatch(setToSuggestions([]));
        dispatch(setShowToSuggestions(false));
      }
    },
    [dispatch],
  );

  // Handle TRIP input change with location suggestions
  const handleTripChange = useCallback(
    async (value) => {
      dispatch(setTrip(value));
      if (value.length >= 2) {
        setLoadingSuggestions(true);
        const suggestions = await getLocationSuggestions(value);
        dispatch(setTripSuggestions(suggestions));
        dispatch(setShowTripSuggestions(true));
        setLoadingSuggestions(false);
      } else {
        dispatch(setTripSuggestions([]));
        dispatch(setShowTripSuggestions(false));
      }
    },
    [dispatch],
  );

  // Select a suggestion
  const selectSuggestion = (suggestion, field) => {
    if (field === "from") {
      dispatch(setFrom(suggestion.name || suggestion.displayName));
      dispatch(setShowFromSuggestions(false));
      dispatch(setFromSuggestions([]));
    } else if (field === "to") {
      dispatch(setTo(suggestion.name || suggestion.displayName));
      dispatch(setShowToSuggestions(false));
      dispatch(setToSuggestions([]));
    } else if (field === "trip") {
      dispatch(setTrip(suggestion.name || suggestion.displayName));
      dispatch(setShowTripSuggestions(false));
      dispatch(setTripSuggestions([]));
    }
  };

  const handleExplore = (e) => {
    e.preventDefault();
    console.log("Booking form submitted:", booking);
  };

  return (
    <section className={styles.hero}>
      <div className={styles.backgroundOverlay}></div>

      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.textContent}>
            <h1 className={styles.mainTitle}>
              INDIA&apos;S <span className={styles.highlight}>LEADING</span>
              <br />
              <span className={styles.highlight}>ONE WAY INTERCITY</span>
              <br />
              CAB SERVICE PROVIDER
            </h1>
          </div>

          <div className={styles.formCard}>
            <div className={styles.serviceTabs}>
              <button
                className={`${styles.serviceTab} ${
                  booking.serviceType === "outstation" ? styles.active : ""
                }`}
                onClick={() => dispatch(setServiceType("outstation"))}
              >
                Outstation
              </button>
              <button
                className={`${styles.serviceTab} ${
                  booking.serviceType === "local" ? styles.active : ""
                }`}
                onClick={() => dispatch(setServiceType("local"))}
              >
                Local
              </button>
              <button
                className={`${styles.serviceTab} ${
                  booking.serviceType === "airport" ? styles.active : ""
                }`}
                onClick={() => dispatch(setServiceType("airport"))}
              >
                Airport
              </button>
            </div>

            {booking.serviceType === "outstation" && (
              <div className={styles.tabs}>
                <button
                  className={`${styles.tab} ${
                    booking.journeyType === "one-way" ? styles.active : ""
                  }`}
                  onClick={() => dispatch(setJourneyType("one-way"))}
                >
                  One Way
                </button>
                <button
                  className={`${styles.tab} ${
                    booking.journeyType === "round-trip" ? styles.active : ""
                  }`}
                  onClick={() => dispatch(setJourneyType("round-trip"))}
                >
                  Round Trip
                </button>
              </div>
            )}

            {booking.serviceType === "local" && (
              <div className={styles.tabs}>
                <button
                  className={`${styles.tab} ${
                    booking.journeyType === "one-way" ? styles.active : ""
                  }`}
                  onClick={() => dispatch(setJourneyType("one-way"))}
                >
                  One Way
                </button>
                <button
                  className={`${styles.tab} ${
                    booking.journeyType === "round-trip" ? styles.active : ""
                  }`}
                  onClick={() => dispatch(setJourneyType("round-trip"))}
                >
                  Round Trip
                </button>
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleExplore} className={styles.form}>
              {booking.serviceType === "outstation" && (
                <>
                  <div className={styles.formRow}>
                    <div
                      className={`${styles.formGroup} ${styles.autoCompleteGroup}`}
                    >
                      <label htmlFor="from" className={styles.label}>
                        FROM
                      </label>
                      <input
                        id="from"
                        type="text"
                        placeholder="Input Text"
                        value={booking.from}
                        onChange={(e) => handleFromChange(e.target.value)}
                        onFocus={() =>
                          booking.fromSuggestions.length > 0 &&
                          dispatch(setShowFromSuggestions(true))
                        }
                        className={styles.input}
                        autoComplete="off"
                      />
                      {booking.showFromSuggestions &&
                        booking.fromSuggestions.length > 0 && (
                          <div className={styles.suggestionsList}>
                            {booking.fromSuggestions.map((suggestion) => (
                              <div
                                key={suggestion.id}
                                className={styles.suggestionItem}
                                onClick={() =>
                                  selectSuggestion(suggestion, "from")
                                }
                              >
                                <div className={styles.suggestionName}>
                                  {suggestion.name}
                                </div>
                                <div className={styles.suggestionSubtext}>
                                  {suggestion.type}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                    </div>

                    <div
                      className={`${styles.formGroup} ${styles.autoCompleteGroup}`}
                    >
                      <label htmlFor="to" className={styles.label}>
                        TO
                      </label>
                      <input
                        id="to"
                        type="text"
                        placeholder="Input Text"
                        value={booking.to}
                        onChange={(e) => handleToChange(e.target.value)}
                        onFocus={() =>
                          booking.toSuggestions.length > 0 &&
                          dispatch(setShowToSuggestions(true))
                        }
                        className={styles.input}
                        autoComplete="off"
                      />
                      {booking.showToSuggestions &&
                        booking.toSuggestions.length > 0 && (
                          <div className={styles.suggestionsList}>
                            {booking.toSuggestions.map((suggestion) => (
                              <div
                                key={suggestion.id}
                                className={styles.suggestionItem}
                                onClick={() =>
                                  selectSuggestion(suggestion, "to")
                                }
                              >
                                <div className={styles.suggestionName}>
                                  {suggestion.name}
                                </div>
                                <div className={styles.suggestionSubtext}>
                                  {suggestion.type}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>

                  {booking.journeyType === "round-trip" && (
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor="to2" className={styles.label}>
                          TO
                        </label>
                        <input
                          id="to2"
                          type="text"
                          placeholder="Input Text"
                          className={styles.input}
                        />
                      </div>

                      <div className={styles.formGroup}>
                        <label htmlFor="to3" className={styles.label}>
                          TO
                        </label>
                        <input
                          id="to3"
                          type="text"
                          placeholder="Input Text"
                          className={styles.input}
                        />
                      </div>
                    </div>
                  )}

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="pickupDate" className={styles.label}>
                        Pickup Date
                      </label>
                      <input
                        id="pickupDate"
                        type="date"
                        value={booking.pickupDate}
                        onChange={(e) =>
                          dispatch(setPickupDate(e.target.value))
                        }
                        className={styles.input}
                      />
                    </div>

                    {booking.journeyType === "round-trip" && (
                      <div className={styles.formGroup}>
                        <label htmlFor="returnDate" className={styles.label}>
                          Return Date
                        </label>
                        <input
                          id="returnDate"
                          type="date"
                          value={booking.returnDate}
                          onChange={(e) =>
                            dispatch(setReturnDate(e.target.value))
                          }
                          className={styles.input}
                        />
                      </div>
                    )}
                  </div>

                  {booking.journeyType === "round-trip" && (
                    <div className={styles.formRow}>
                      <div className={styles.formGroup}>
                        <label htmlFor="pickupTime" className={styles.label}>
                          Pickup Time
                        </label>
                        <input
                          id="pickupTime"
                          type="time"
                          value={booking.pickupTime}
                          onChange={(e) =>
                            dispatch(setPickupTime(e.target.value))
                          }
                          className={styles.input}
                        />
                      </div>
                    </div>
                  )}
                </>
              )}

              {booking.serviceType === "local" && (
                <>
                  <div className={styles.formRow}>
                    <div
                      className={`${styles.formGroup} ${styles.autoCompleteGroup}`}
                    >
                      <label htmlFor="from" className={styles.label}>
                        FROM
                      </label>
                      <input
                        id="from"
                        type="text"
                        placeholder="Input Text"
                        value={booking.from}
                        onChange={(e) => handleFromChange(e.target.value)}
                        onFocus={() =>
                          booking.fromSuggestions.length > 0 &&
                          dispatch(setShowFromSuggestions(true))
                        }
                        className={styles.input}
                        autoComplete="off"
                      />
                      {booking.showFromSuggestions &&
                        booking.fromSuggestions.length > 0 && (
                          <div className={styles.suggestionsList}>
                            {booking.fromSuggestions.map((suggestion) => (
                              <div
                                key={suggestion.id}
                                className={styles.suggestionItem}
                                onClick={() =>
                                  selectSuggestion(suggestion, "from")
                                }
                              >
                                <div className={styles.suggestionName}>
                                  {suggestion.name}
                                </div>
                                <div className={styles.suggestionSubtext}>
                                  {suggestion.type}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                    </div>

                    <div
                      className={`${styles.formGroup} ${styles.autoCompleteGroup}`}
                    >
                      <label htmlFor="to" className={styles.label}>
                        TO
                      </label>
                      <input
                        id="to"
                        type="text"
                        placeholder="Input Text"
                        value={booking.to}
                        onChange={(e) => handleToChange(e.target.value)}
                        onFocus={() =>
                          booking.toSuggestions.length > 0 &&
                          dispatch(setShowToSuggestions(true))
                        }
                        className={styles.input}
                        autoComplete="off"
                      />
                      {booking.showToSuggestions &&
                        booking.toSuggestions.length > 0 && (
                          <div className={styles.suggestionsList}>
                            {booking.toSuggestions.map((suggestion) => (
                              <div
                                key={suggestion.id}
                                className={styles.suggestionItem}
                                onClick={() =>
                                  selectSuggestion(suggestion, "to")
                                }
                              >
                                <div className={styles.suggestionName}>
                                  {suggestion.name}
                                </div>
                                <div className={styles.suggestionSubtext}>
                                  {suggestion.type}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="pickupDate" className={styles.label}>
                        Pickup Date
                      </label>
                      <input
                        id="pickupDate"
                        type="date"
                        value={booking.pickupDate}
                        onChange={(e) =>
                          dispatch(setPickupDate(e.target.value))
                        }
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="pickupTime" className={styles.label}>
                        Pickup Time
                      </label>
                      <input
                        id="pickupTime"
                        type="time"
                        value={booking.pickupTime}
                        onChange={(e) =>
                          dispatch(setPickupTime(e.target.value))
                        }
                        className={styles.input}
                      />
                    </div>
                  </div>
                </>
              )}

              {booking.serviceType === "airport" && (
                <>
                  <div className={styles.formRow}>
                    <div
                      className={`${styles.formGroup} ${styles.autoCompleteGroup}`}
                    >
                      <label htmlFor="from" className={styles.label}>
                        FROM
                      </label>
                      <input
                        id="from"
                        type="text"
                        placeholder="Input Text"
                        value={booking.from}
                        onChange={(e) => handleFromChange(e.target.value)}
                        onFocus={() =>
                          booking.fromSuggestions.length > 0 &&
                          dispatch(setShowFromSuggestions(true))
                        }
                        className={styles.input}
                        autoComplete="off"
                      />
                      {booking.showFromSuggestions &&
                        booking.fromSuggestions.length > 0 && (
                          <div className={styles.suggestionsList}>
                            {booking.fromSuggestions.map((suggestion) => (
                              <div
                                key={suggestion.id}
                                className={styles.suggestionItem}
                                onClick={() =>
                                  selectSuggestion(suggestion, "from")
                                }
                              >
                                <div className={styles.suggestionName}>
                                  {suggestion.name}
                                </div>
                                <div className={styles.suggestionSubtext}>
                                  {suggestion.type}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                    </div>

                    <div
                      className={`${styles.formGroup} ${styles.autoCompleteGroup}`}
                    >
                      <label htmlFor="trip" className={styles.label}>
                        TRIP
                      </label>
                      <input
                        id="trip"
                        type="text"
                        placeholder="Input Text"
                        value={booking.trip}
                        onChange={(e) => handleTripChange(e.target.value)}
                        onFocus={() =>
                          booking.tripSuggestions.length > 0 &&
                          dispatch(setShowTripSuggestions(true))
                        }
                        className={styles.input}
                        autoComplete="off"
                      />
                      {booking.showTripSuggestions &&
                        booking.tripSuggestions.length > 0 && (
                          <div className={styles.suggestionsList}>
                            {booking.tripSuggestions.map((suggestion) => (
                              <div
                                key={suggestion.id}
                                className={styles.suggestionItem}
                                onClick={() =>
                                  selectSuggestion(suggestion, "trip")
                                }
                              >
                                <div className={styles.suggestionName}>
                                  {suggestion.name}
                                </div>
                                <div className={styles.suggestionSubtext}>
                                  {suggestion.type}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                    </div>
                  </div>

                  <div className={styles.formRow}>
                    <div className={styles.formGroup}>
                      <label htmlFor="pickupDate" className={styles.label}>
                        PICKUP DATE
                      </label>
                      <input
                        id="pickupDate"
                        type="date"
                        value={booking.pickupDate}
                        onChange={(e) =>
                          dispatch(setPickupDate(e.target.value))
                        }
                        className={styles.input}
                      />
                    </div>

                    <div className={styles.formGroup}>
                      <label htmlFor="pickupTime" className={styles.label}>
                        PICKUP TIME
                      </label>
                      <input
                        id="pickupTime"
                        type="time"
                        value={booking.pickupTime}
                        onChange={(e) =>
                          dispatch(setPickupTime(e.target.value))
                        }
                        className={styles.input}
                      />
                    </div>
                  </div>
                </>
              )}

              <button type="submit" className={styles.exploreBtn}>
                EXPLORE CABS
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
