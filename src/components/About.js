import React, { useContext } from "react";
import Hero from "./Hero";
import Project from "./Project";
import DPContext from "../context/DPContext";

function About() {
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
    <div>
      <Hero header="About" title={title} description={description} />

      <div className="section">
        {webContant.map((item, i) => {
          if (item.aboutCardTitle === "") {
            return null;
          }
          return (
            <div className="card my-4 aboutCard" key={i}>
              <div className="card-body">
                <h3 className="card-title">{item.aboutCardTitle}</h3>
                <p className="card-text my-3">{item.aboutCardDescription}</p>
              </div>
            </div>
          );
        })}
      </div>
      <Project />

      <div className="sectionContainer">
        <div className="sectionTitle">আমাদের বৈশিষ্ট</div>
        <hr className="hr" />

        {webContant.map((item, i) => {
          if (item.ourSpacialityTitle === "") {
            return null;
          }
          return (
            <div className="card my-3 boishistoCard" key={i}>
              <div className="card-body">
                <h3 className="card-title">{item.ourSpacialityTitle}</h3>
                <p className="card-text my-3">
                  {item.ourSpacialityDescription}
                </p>
              </div>
            </div>
          );
        })}
      </div>
      {/* <hr />
      <div className="sectionContainerDark">
        <div className="sectionTitleDark">আমাদের অর্জন</div>
        <hr className="hr1" />

        <div className="card my-3 prokolpoCark">
          <div className="card-body">
            <h3 className="card-title">Card title</h3>
            <p className="card-text my-3">
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </p>
          </div>
        </div>
        <div className="card my-3 prokolpoCark">
          <div className="card-body">
            <h3 className="card-title">Card title</h3>
            <p className="card-text my-3">
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </p>
          </div>
        </div>
        <div className="card my-3 prokolpoCark">
          <div className="card-body">
            <h3 className="card-title">Card title</h3>
            <p className="card-text my-3">
              Some quick example text to build on the card title and make up the
              bulk of the card's content.
            </p>
          </div>
        </div>
      </div> */}
    </div>
  );
}

export default About;
