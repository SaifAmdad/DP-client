import React, { useContext, useEffect } from "react";
import Hero from "./Hero";
import DPContext from "../context/DPContext";
import Achiev from "./Achiev";
import Admins from "./Admins";

function Home() {
  const context = useContext(DPContext);
  const { webContant, webContantLoading, getWebContant, getSummary } = context;
  useEffect(() => {
    getWebContant();
    getSummary();
    // eslint-disable-next-line
  }, []);
  return (
    <div>
      <Hero
        header="Welcome to"
        title={webContantLoading ? "" : webContant[0].homeHeroTitle}
        description={webContantLoading ? "" : webContant[0].homeHeroDescription}
      />
      <Achiev />
      <Admins />
      <div className="section">
        <h3 className="text-center sectionTitle">আমাদের সেবা</h3>
        <hr className="hr" />
        <div className="container my-5">
          {/* ---- Loading --------------------------- */}
          {webContantLoading && (
            <div className="text-center text-primary">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          )}
          {/* ------------------------------------------ */}
          {/* ------sheba cards -------------------------------- */}
          {webContant.map((item, i) => {
            if (item.shebaTitle === "") {
              return null;
            }
            return (
              <div className="card my-4 shebaCard" key={i}>
                <img
                  src={item.shebaImg}
                  className="card-img"
                  alt="..."
                  style={{
                    width: "80px",
                    height: "80px",
                    margin: "10px 20px 0 15px",
                    borderRadius: "50%",
                  }}
                />
                <div className="card-body">
                  <h5 className="card-title">{item.shebaTitle}</h5>
                  <p className="card-text">{item.shebaDescription}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div className="sectionContainer">
        <h4 className="sectionTitle">সংগঠনের দায়িত্ব</h4>
        <hr className="hr" />
        {/* ---- Loading --------------------------- */}
        {webContantLoading && (
          <div className="text-center text-primary">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}
        {/* ------------------------------------------ */}
        {webContant.map((item, i) => {
          if (item.responTitle === "") {
            return null;
          }
          return (
            <div className="card dayittoCard" key={i}>
              <div className="card-body">
                <h5 className="card-title">{item.responTitle}</h5>
                <p className="card-text">{item.responDescription}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Home;
