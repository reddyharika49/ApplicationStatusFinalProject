import React from "react";
import styles from "./SearchCards.module.css";
import DivisionDesign from "../../../Asserts/ApplicationStatus/DivisionDesign.svg";
import Statusbar from "../../../Widgets/StatusBar/Statusbar";

const SearchCards = ({ search, data, maxResults = 5, onCardClick }) => {
  const displayData = data || [];
  const filteredData = search
    ? displayData.filter(
        (item) =>
          item.applicationNo.includes(search) &&
          item.status !== "Damaged"
      )
    : displayData.filter((item) => item.status !== "Damaged");

  const limitedData = filteredData.slice(0, maxResults);

  return (
    <div className={styles.Search_Cards_recent_search}>
      <h3 className={styles.Search_Cards_recent_search__title}>Recent Search</h3>
      <div className={styles.Search_Cards_recent_search__cards}>
        {limitedData.length > 0 ? (
          limitedData.map((item) => (
            <div
              key={item.id}
              className={styles.Search_Cards_recent_search__card}
              onClick={() => onCardClick && onCardClick(item)}
            >
              <figure className={styles.Search_Cards_recent_search__image}></figure>
              <p className={styles.Search_Cards_recent_search__id}>{item.applicationNo}</p>
              <p className={styles.Search_Cards_recent_search__Campus}>{item.campus}</p>
              <p className={styles.Search_Cards_recent_search__Zone}>{item.zone}</p>
              <figure className={styles.Search_Cards_recent_search__division}>
                <img src={DivisionDesign} alt="Division Design Icon" />
              </figure>
              <div className={styles.Search_Cards_recent_search__status}>
                <Statusbar
                  isSold={item.status === "Sold"}
                  isConfirmed={item.status === "Confirmed"}
                />
              </div>
            </div>
          ))
        ) : (
          <p className={styles.Search_Cards_recent_search__no_results}>No results found for ID: {search}</p>
        )}
      </div>
    </div>
  );
};

export default SearchCards;