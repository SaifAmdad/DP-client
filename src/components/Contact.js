import React, { useContext } from "react";
import GenQuestion from "./GenQuestion";
import Hero from "./Hero";

import ContactItem from "./ContactItem";
import DPContext from "../context/DPContext";
import Admins from "./Admins";

function Contact() {
  const context = useContext(DPContext);
  const { webContant } = context;
  let title = "";
  let description = "";
  webContant.forEach((item) => {
    if (item.aboutHeroTitle === "") {
      return null;
    }
    title = item.aboutHeroTitle;
    description = item.aboutHeroDescription;
  });
  return (
    <>
      <Hero header="Contact" title={title} description={description} />
      <div className="section">
        <h3 className="text-center sectionTitle">যোগাযোগ</h3>
        <hr className="hr" />
        <ContactItem />
      </div>
      <Admins />

      <GenQuestion />
    </>
  );
}

export default Contact;
