import React from "react";
// import ContactItem from "./ContactItem";

function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      {/* <ContactItem /> */}
      <p style={{ textAlign: "center" }}>
        Dubai Properties &copy; 2025- {year} reserved <br />
        Developed || SaifAmdad & AhsanHafiz
      </p>
    </footer>
  );
}

export default Footer;
