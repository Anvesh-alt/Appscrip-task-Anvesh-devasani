"use client"
import React, { useState } from "react";
import Titles from "./Titles";
import { GoChevronLeft } from "react-icons/go";
import { GoChevronRight } from "react-icons/go";
import { GoChevronUp } from "react-icons/go";
import { GoChevronDown } from "react-icons/go";



const HomePage = () => {
    const [showFilter, setShowFilter] = useState(false)
    const [itemsCount, setItemsCount] = useState(0)
    const [showRecomandations, setShowRecomandations] = useState(false)

    const handleFilter =  () => {
            setShowFilter(!showFilter)
    }

    const handleRecomandations = () => {
        setShowRecomandations(!showRecomandations)
    }

  return (
    <div className="firstSection">
      <div className="homePageFirstSection">
        <h2 className="productsHeading"> DISCOVER OUR PRODUCTS</h2>
        <p className="productsParagraph">
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
          scelerisque. Dolor integer scelerisque nibh amet mi ut elementum
          dolor.
        </p>
      </div>
      <div className="width">
        <div className="horizontalLine1"></div>
        <div className="filterBar">
            <div className="filterBarSection1">
                <div>
                    <Titles data={itemsCount+" " +"ITEMS"}/>
                </div>
                <button onClick={handleFilter}>
                    {showFilter ? <p><GoChevronRight/>SHOW FILTER</p>   : <p><GoChevronLeft/>HIDE FILTER </p>}
                </button>
                
            </div>
            <div>
                <button onClick={handleRecomandations}>
                    <Titles data={"RECOMMENDED"}/> {showRecomandations ? <GoChevronUp/> : <GoChevronDown/>}
                </button>
            </div>
        </div>
        <div className="horizontalLine1"></div>
      </div>
    </div>
  );
};

export default HomePage;
