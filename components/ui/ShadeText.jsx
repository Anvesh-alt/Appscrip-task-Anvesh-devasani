import React from "react";

const ShadeText = ({ data = "text" }) => {
  let text = false;
  let firstText = "";
  let secoundText = "";
  if (data.startsWith("Sign")) {
    text = true;
    let textArray = data.split("Sign in");
    firstText = "Sign in ";
    secoundText = textArray[1];
  }

  return (
    <div>
      {text ? (
        <div className="shade">
          <p className="shadeTextUnderline">{firstText}</p>
          
          <p className="shadeText">{secoundText}</p>
        </div>
      ) : (
        <div className="shadeText">{data}</div>
      )}
    </div>
  );
};

export default ShadeText;
