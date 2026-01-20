import React, { useContext, useEffect } from "react";
import { Link } from "react-router-dom";
import DPContext from "../context/DPContext";

function Hero({
  header = "Header here",
  title = "Title here",
  description = "Description here",
}) {
  const context = useContext(DPContext);
  const { webContant, getWebContant, webContantLoading } = context;
  useEffect(() => {
    getWebContant();
    // eslint-disable-next-line
  }, []);

  const imgs = webContant.map((item, i) => {
    return item.bgImg;
  });
  return (
    <>
      <div
        className="bg-dark text-white heroStyle"
        style={{
          borderBottom: "3px solid #dad200ff",
          width: "100%",
          "--bg1": `url(${imgs[0]})`,
          "--bg2": `url(${imgs[1]})`,
          "--bg3": `url(${imgs[2]})`,
          "--bg4": `url(${imgs[3]})`,
        }}
      >
        <div className="heroContainer">
          {/* <h3
            style={{
              fontSize: "3vw",
              marginTop: "10%",
              fontFamily: "Roboto",
              color: "#88cdffff",
            }}
          >
            {header}
          </h3> */}
          <h3
            style={{
              marginTop: "10%",
              fontSize: "8.5vw",
              color: "#ffff",
              fontFamily: "Tiro Bangla",
            }}
          >
            <img
              src="/logo.png"
              alt=""
              srcSet=""
              style={{
                height: "18vw",
                width: "18vw",
                borderRadius: "50%",
                marginRight: "10px",
              }}
            />
            দুবাই প্রপার্টিজ
          </h3>

          <div
            className="d-flex justify-content-between align-items-center"
            style={{ marginTop: "5px" }}
          >
            <div
              style={{
                maxWidth: "70%",
              }}
            >
              <h4
                style={{
                  fontSize: "4.1vw",
                  fontFamily: "Tiro Bangla",
                }}
              >
                {title}
              </h4>

              <p
                style={{
                  color: "#D3D3D3",
                  fontSize: "3.1vw",
                  fontFamily: "Tiro Bangla",
                }}
              >
                {description}
              </p>
            </div>
            {/* <div style={{ maxWidth: "25%" }}>
              <img
                src="/logo.png"
                alt=""
                srcSet=""
                style={{
                  height: "23vw",
                  width: "23vw",
                  borderRadius: "50%",
                }}
              />
            </div> */}
          </div>

          {webContantLoading && (
            <div className="text-center text-primary">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          )}

          <div style={{ margin: "10px 0 40px 0" }}>
            <Link to="/contact">
              <button type="button" className="btn btn-outline-light me-3">
                Contact
              </button>
            </Link>
            {/* <Link to="/">
              <button type="button" className="btn btn-outline-light me-3">
                Project info
              </button>
            </Link> */}
          </div>
        </div>
      </div>
    </>
  );
}

export default Hero;
