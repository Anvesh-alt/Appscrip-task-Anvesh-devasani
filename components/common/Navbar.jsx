import Image from "next/image";
import React from "react";
import logo from "../../public/Logo.png";
import { CiSearch } from "react-icons/ci";
import { CiHeart } from "react-icons/ci";
import { TbShoppingBagMinus } from "react-icons/tb";
import { HiOutlineUser } from "react-icons/hi2";
import { GoChevronDown } from "react-icons/go";
import HeaderTitles from "../ui/HeaderTitles";

const Navbar = () => {
  const pages = ["SHOP", "SKILLS", "STORIES", "ABOUT", "CONTACT US"];
  return (
    <div className="navbar">
      <div className="navbarLayout width">
        <Image src={logo} height={36} width={36} alt="appscrip" />
        <h1 className="heading">LOGO</h1>
        <div className="iconsLayout">
          <CiSearch className="icon" />
          <CiHeart className="icon" />
          <TbShoppingBagMinus className="icon" />
          <HiOutlineUser className="icon" />
          <p className="eng">
            ENG{" "}
            <span>
              <GoChevronDown />
            </span>
          </p>
        </div>
      </div>
      <div className="pagesLayout width">
          <div className="pages">
        {pages.map((item) => (
          <HeaderTitles key={item} data={item} />
        ))}
      
      </div>
      </div>
      <div className="horizontalLine">

      </div>
      
          
      
    </div>
  );
};

export default Navbar;
