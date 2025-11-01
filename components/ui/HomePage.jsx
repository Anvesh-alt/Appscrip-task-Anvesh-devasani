"use client";
import React, { useMemo, useState } from "react";
import Titles from "./Titles";
import { GoChevronLeft } from "react-icons/go";
import { GoChevronRight } from "react-icons/go";
import { GoChevronUp } from "react-icons/go";
import { GoChevronDown } from "react-icons/go";
import Image from "next/image";
import ShadeText from "./ShadeText";
import CardTitle from "./CardTitle";
import { CiHeart } from "react-icons/ci";

const HomePage = ({ data }) => {
  console.log("hcgdsgfhsd", data);

  const [showFilter, setShowFilter] = useState(false);

  const [showRecomandations, setShowRecomandations] = useState(false);
  const [search, setSearch] = useState("");
  const [selectedSort, setSelectedSort] = useState("RECOMMENDED");

  const filteredData = useMemo(() => {
    return data?.filter((item) =>
      item.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search, data]);

  const handleFilter = () => {
    setShowFilter(!showFilter);
  };

  const handleRecomandations = () => {
    setShowRecomandations(!showRecomandations);
  };

  const [expanded, setExpanded] = useState({
    idealFor: true,
    occasion: false,
    work: false,
    fabric: false,
    segment: false,
    suitableFor: false,
    rawMaterials: false,
    pattern: false,
  });

  const toggleSection = (key) => {
    setExpanded((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const itemsCount = filteredData?.length || 0;

  return (
    <div className="firstSection marginBottom2">
      <div className="navigations tillTab">
        <p className="navigationHome">HOME |</p>

        <p className="navigationShop">SHOP</p>
      </div>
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
        <div className="filterBar tillTab">
          <div className="filterBarSection1">
            <div>
              <Titles data={itemsCount + " " + "ITEMS"} />
            </div>
            <button onClick={handleFilter} className="filterButton">
              {showFilter ? (
                <p className="filterText">
                  <GoChevronRight />
                  SHOW FILTER
                </p>
              ) : (
                <p className="filterText">
                  <GoChevronLeft />
                  HIDE FILTER{" "}
                </p>
              )}
            </button>
          </div>
          <div className="recommendationWrapper">
            <button
              onClick={handleRecomandations}
              className="filterText filterButton"
            >
              <Titles data={selectedSort} />{" "}
              {showRecomandations ? <GoChevronUp /> : <GoChevronDown />}
            </button>

            {showRecomandations && (
              <div className="recommendationDropdown">
                {[
                  "RECOMMENDED",
                  "NEWEST FIRST",
                  "POPULAR",
                  "PRICE : HIGH TO LOW",
                  "PRICE : LOW TO HIGH",
                ].map((option) => (
                  <div
                    key={option}
                    className={`dropdownItem ${
                      selectedSort === option ? "active" : ""
                    }`}
                    onClick={() => {
                      setSelectedSort(option);
                      setShowRecomandations(false);
                    }}
                  >
                    {selectedSort === option && <span>✔</span>} {option}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="mobileFilterBar afterTab">
          <Titles data="Titles" />
          <p className="navigationHome">|</p>
          <div className="recommendationWrapper">
            <button
              onClick={handleRecomandations}
              className="filterText filterButton"
            >
              <Titles data={selectedSort} />{" "}
              {showRecomandations ? <GoChevronUp /> : <GoChevronDown />}
            </button>

            {showRecomandations && (
              <div className="recommendationDropdown">
                {[
                  "RECOMMENDED",
                  "NEWEST FIRST",
                  "POPULAR",
                  "PRICE : HIGH TO LOW",
                  "PRICE : LOW TO HIGH",
                ].map((option) => (
                  <div
                    key={option}
                    className={`dropdownItem ${
                      selectedSort === option ? "active" : ""
                    }`}
                    onClick={() => {
                      setSelectedSort(option);
                      setShowRecomandations(false);
                    }}
                  >
                    {selectedSort === option && <span>✔</span>} {option}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        <div className="horizontalLine2"></div>
      </div>
      <div className="mainSection">
        {showFilter && (
          <aside className="filterSidebar">
            <label className="filterItem">
              <input type="checkbox" /> <Titles data="Customizable" />
            </label>

            {/* Ideal For */}
            <div className="filterGroup">
              <div
                className="filterHeader"
                onClick={() => toggleSection("idealFor")}
              >
                <Titles data="IDEAL FOR" />

                <span>
                  {expanded.idealFor ? <GoChevronUp /> : <GoChevronDown />}
                </span>
              </div>
              {expanded.idealFor && (
                <div className="filterOptions">
                  <label>
                    <input type="checkbox" /> Men
                  </label>
                  <label>
                    <input type="checkbox" /> Women
                  </label>
                  <label>
                    <input type="checkbox" /> Baby & Kids
                  </label>
                </div>
              )}
            </div>

            {/* Occasion */}
            <div className="filterGroup">
              <div
                className="filterHeader"
                onClick={() => toggleSection("occasion")}
              >
                <Titles data="OCCASION" />

                <span>
                  {expanded.occasion ? <GoChevronUp /> : <GoChevronDown />}
                </span>
              </div>
              {expanded.occasion && (
                <div className="filterOptions">
                  <label>
                    <input type="checkbox" /> Men
                  </label>
                  <label>
                    <input type="checkbox" /> Women
                  </label>
                  <label>
                    <input type="checkbox" /> Baby & Kids
                  </label>
                </div>
              )}
            </div>

            <div className="filterGroup">
              <div
                className="filterHeader"
                onClick={() => toggleSection("work")}
              >
                <Titles data="WORK" />

                <span>
                  {expanded.work ? <GoChevronUp /> : <GoChevronDown />}
                </span>
              </div>
              {expanded.work && (
                <div className="filterOptions">
                  <label>
                    <input type="checkbox" /> Men
                  </label>
                  <label>
                    <input type="checkbox" /> Women
                  </label>
                  <label>
                    <input type="checkbox" /> Baby & Kids
                  </label>
                </div>
              )}
            </div>

            <div className="filterGroup">
              <div
                className="filterHeader"
                onClick={() => toggleSection("fabric")}
              >
                <Titles data="FABRIC" />

                <span>
                  {expanded.fabric ? <GoChevronUp /> : <GoChevronDown />}
                </span>
              </div>
              {expanded.fabric && (
                <div className="filterOptions">
                  <label>
                    <input type="checkbox" /> Men
                  </label>
                  <label>
                    <input type="checkbox" /> Women
                  </label>
                  <label>
                    <input type="checkbox" /> Baby & Kids
                  </label>
                </div>
              )}
            </div>

            <div className="filterGroup">
              <div
                className="filterHeader"
                onClick={() => toggleSection("segment")}
              >
                <Titles data="SEGMENT" />

                <span>
                  {expanded.segment ? <GoChevronUp /> : <GoChevronDown />}
                </span>
              </div>
              {expanded.segment && (
                <div className="filterOptions">
                  <label>
                    <input type="checkbox" /> Men
                  </label>
                  <label>
                    <input type="checkbox" /> Women
                  </label>
                  <label>
                    <input type="checkbox" /> Baby & Kids
                  </label>
                </div>
              )}
            </div>

            <div className="filterGroup">
              <div
                className="filterHeader"
                onClick={() => toggleSection("suitableFor")}
              >
                <Titles data="SUITABLE FOR" />

                <span>
                  {expanded.suitableFor ? <GoChevronUp /> : <GoChevronDown />}
                </span>
              </div>
              {expanded.suitableFor && (
                <div className="filterOptions">
                  <label>
                    <input type="checkbox" /> Men
                  </label>
                  <label>
                    <input type="checkbox" /> Women
                  </label>
                  <label>
                    <input type="checkbox" /> Baby & Kids
                  </label>
                </div>
              )}
            </div>

            <div className="filterGroup">
              <div
                className="filterHeader"
                onClick={() => toggleSection("rawMaterials")}
              >
                <Titles data="RAW MATERIAL" />

                <span>
                  {expanded.rawMaterials ? <GoChevronUp /> : <GoChevronDown />}
                </span>
              </div>
              {expanded.rawMaterials && (
                <div className="filterOptions">
                  <label>
                    <input type="checkbox" /> Men
                  </label>
                  <label>
                    <input type="checkbox" /> Women
                  </label>
                  <label>
                    <input type="checkbox" /> Baby & Kids
                  </label>
                </div>
              )}
            </div>

            <div className="filterGroup">
              <div
                className="filterHeader"
                onClick={() => toggleSection("pattern")}
              >
                <Titles data="PATTERN" />

                <span>
                  {expanded.pattern ? <GoChevronUp /> : <GoChevronDown />}
                </span>
              </div>
              {expanded.pattern && (
                <div className="filterOptions">
                  <label>
                    <input type="checkbox" /> Men
                  </label>
                  <label>
                    <input type="checkbox" /> Women
                  </label>
                  <label>
                    <input type="checkbox" /> Baby & Kids
                  </label>
                </div>
              )}
            </div>

            {/* Add more sections below (Work, Fabric, Segment, etc.) */}
          </aside>
        )}
        <div
          className={`cardsSection ${showFilter ? "withFilter" : "noFilter"}`}
        >
          <input
            type="text"
            placeholder="Search products..."
            className="searchBar"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="gridContainer">
            {filteredData.map((item) => (
              <div key={item.id} className="card">
                <Image
                  src={item.image}
                  alt={item.title}
                  width={100}
                  height={100}
                  unoptimized
                />
                <div className="cradTitleSection">
                  <div>
                    <CardTitle data={item.title} />
                    <ShadeText data="Sign in or Create an account to see pricing" />
                  </div>
                  <div>
                    <CiHeart className="icon2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
