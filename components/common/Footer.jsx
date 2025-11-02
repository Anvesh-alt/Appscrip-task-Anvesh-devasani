import React from "react";
import FooterTitles from "../ui/FooterTitles";
import FooterTextTwo from "../ui/FooterTextTwo";
import FooterText from "../ui/FooterText";
import Image from "next/image";
import uslogo from "../../public/USLOGO.png";
import { MdSquare } from "react-icons/md";
import { PiLinkedinLogoFill } from "react-icons/pi";
import { PiInstagramLogoFill } from "react-icons/pi";
import pay1 from "../../public/pay1.png";
import pay2 from "../../public/pay2.png";
import pay3 from "../../public/pay3.png";
import pay4 from "../../public/pay4.png";
import pay5 from "../../public/pay5.png";
import pay6 from "../../public/pay6.png";
import MobileTitles from "../ui/MobileTitles";
import MobileText from "../ui/MobileText";
import { GoChevronDown } from "react-icons/go";

const Footer = () => {
  const images = [
    { value: pay1, alt: "pay" },
    { value: pay2, alt: "apple pay" },
    { value: pay3, alt: "amex" },
    { value: pay4, alt: "pay pal" },
    { value: pay5, alt: "master card" },
    { value: pay6, alt: "google pay" },
  ];
  return (
    <div>
      <div className="footer tillTab">
        <div className="footerFirstSection width">
          <div className="footerFirstSectionLeft">
            <FooterTitles
              data="Be the first to know"
              className="marginBottom2"
            />
            <FooterText
              data="Sign up for updates from mettā muse."
              className="marginBottom3"
            />
            <div className="inputConatiner">
              <input
                type="text"
                placeholder="Enter your e-mail..."
                className="emailInput"
              />
              <button className="SubscribeButton">SUBSCRIBE</button>
            </div>
          </div>
          <div>
            <FooterTitles data="CONTACT US" className="marginBottom2" />
            <FooterText data="+44 221 133 5360" className="marginBottom2" />
            <FooterText
              data="customercare@mettamuse.com"
              className="marginBottom2"
            />
            <FooterTitles data="CERRENCY" className="marginBottom2" />
            <div className="marginBottom2 footerIconSection">
              <Image src={uslogo} height={24} width={24} alt="US LOGO" />
              <MdSquare className="iconRotate" />
              <p className="USDtext">USD</p>
            </div>
            <p className="footerSmallText">
              Transactions will be completed in Euros and a currency reference
              is available on hover.
            </p>
          </div>
        </div>
        <div className="horizontalLine3"></div>
        <div className="footerSecondSection width">
          <div className="footerSubSectionLeft">
            <div>
              <FooterTitles data="mettā muse" className="marginBottom3" />
              <FooterTextTwo data="About Us" className="marginBottom2" />
              <FooterTextTwo data="Stories" className="marginBottom2" />
              <FooterTextTwo data="Artisans" className="marginBottom2" />
              <FooterTextTwo data="Boutiques" className="marginBottom2" />
              <FooterTextTwo data="Contact US" className="marginBottom2" />
              <FooterTextTwo
                data="EU Compliances Docs"
                className="marginBottom2"
              />
            </div>
            <div>
              <FooterTitles data="Quick Links" className="marginBottom3" />
              <FooterTextTwo
                data="Orders & Shipping"
                className="marginBottom2"
              />
              <FooterTextTwo
                data="Join/Login as a Seller"
                className="marginBottom2"
              />
              <FooterTextTwo
                data="Payment & Pricing"
                className="marginBottom2"
              />
              <FooterTextTwo
                data="Return & Refunds"
                className="marginBottom2"
              />
              <FooterTextTwo data="FAQs" className="marginBottom2" />
              <FooterTextTwo data="Privacy Policy" className="marginBottom2" />
              <FooterTextTwo
                data="Terms & Conditions"
                className="marginBottom2"
              />
            </div>
          </div>
          <div className="footerSubSectionRight">
            <div className="marginBottom5">
              <FooterTitles data="Follow Us" className="marginBottom3" />
              <div className="iconsSection">
                <p className="iconCircle">
                  <PiLinkedinLogoFill />
                </p>
                <p className="iconCircle">
                  <PiInstagramLogoFill />
                </p>
              </div>
            </div>
            <div>
              <FooterTitles
                data="mettā muse Accepts"
                className="marginBottom3"
              />
              {images?.map((img, index) => (
                <Image
                  key={index}
                  src={img?.value}
                  alt={img?.alt}
                  height={35}
                  width={56}
                  className="payImage"
                />
              ))}
            </div>
          </div>
        </div>
        <p className="copyRight">
          Copyright © 2023 mettamuse. All rights reserved.
        </p>
      </div>
      <div className="mobileFooter afterTab">
        <div className="width marginTop">
          <MobileTitles data="Be the first to know" className="marginBottom2" />
          <MobileText data="Lorem Ipsum is simply dummy text of the printing and typesetting industry. this is simply dummy text." className="marginBottom2"/>
          <div className="mobileInputSection">
            <input
              type="text"
              className="mobileInput"
              placeholder="Enter your e-mail..."
            />
            <button className="mobileButton">SUBSCRIBE</button>
          </div>
          <div className="horizontalLine4"></div>
          <MobileTitles data="Call Us" className="marginBottom2"/>
          <div className="mobileMailSection">
            <MobileText data="+44 221 133 5360" />
            <MdSquare className="iconRotate" />
            <MobileText data="customercare@mettamuse.com" />
          </div>
          <div className="horizontalLine4"></div>
          <MobileTitles data="CURRENCY"  className="marginBottom2"/>
          <div className="marginBottom2 footerIconSection">
            <Image src={uslogo} height={24} width={24} alt="US LOGO" />
            <MdSquare className="iconRotate" />
            <p className="USDtext">USD</p>
          </div>
          <div className="horizontalLine4"></div>
          <div className="footerSection">
            <MobileTitles data="mettā muse" />
            <GoChevronDown />
          </div>
          <div className="horizontalLine4"></div>
          <div className="footerSection">
            <MobileTitles data="Quick Links" />
            <GoChevronDown />
          </div>
          <div className="horizontalLine4"></div>
          <div className="footerSection">
            <MobileTitles data="Follow Us" />
            <GoChevronDown />
          </div>
          <div className="horizontalLine4"></div>
          <div>
            <MobileTitles data="mettā muse Accepts" className="marginBottom3" />
            {images?.map((img, index) => (
              <Image
                key={index}
                src={img?.value}
                alt={img?.alt}
                height={30}
                width={50}
                className="payImage"
              />
            ))}
          </div>
             <p className="copyRight">
          Copyright © 2023 mettamuse. All rights reserved.
        </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
