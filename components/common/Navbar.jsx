import Image from "next/image";
import React from "react";
import logo from "../../public/Logo.png";
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { TbShoppingBagMinus } from "react-icons/tb";
import { HiOutlineUser } from "react-icons/hi2";
import { GoChevronDown } from "react-icons/go";
import HeaderTitles from "../ui/HeaderTitles";
import { MdOutlineMenu } from "react-icons/md";
import element from "../../public/element.png";

const Navbar = () => {
  const pages = ["SHOP", "SKILLS", "STORIES", "ABOUT", "CONTACT US"];
  return (
    <div className="navbar">
      <div className="headerTop">
        <div className="headerTopSection">
          <div className="displayTop">
            <Image src={element} width={16} height={16} alt="element" />
            <p className="topSectionText">Lorem ipsum dolor</p>
          </div>
          <div className="displayTop tillTab">
            <Image src={element} width={16} height={16} alt="element" />
            <p className="topSectionText">Lorem ipsum dolor</p>
          </div>
          <div className="displayTop tillTab">
            <Image src={element} width={16} height={16} alt="element" />
            <p className="topSectionText">Lorem ipsum dolor</p>
          </div>
        </div>
      </div>
      <div className="navbarLayout width">
        <div className="menuBarSection">
          <MdOutlineMenu className="menuBar" />
          <Image src={logo} height={36} width={36} alt="appscrip" />
        </div>

        <h1 className="heading">LOGO</h1>
        <div className="iconsLayout">
          <CiSearch className="icon" />
          <CiHeart className="icon" />
          <TbShoppingBagMinus className="icon" />
          <HiOutlineUser className="icon tillTab" />
          <p className="eng tillTab">
            ENG{" "}
            <span>
              <GoChevronDown />
            </span>
          </p>
        </div>
      </div>
      <div className="pagesLayout width tillTab">
        <div className="pages">
          {pages.map((item) => (
            <HeaderTitles key={item} data={item} />
          ))}
        </div>
      </div>
      <div className="horizontalLine"></div>
    </div>
  );
};

export default Navbar;
