import React, { useContext } from "react";
import DPContext from "../context/DPContext";

function GenQuestion() {
  const context = useContext(DPContext);
  const { webContant, webContantLoading } = context;
  return (
    <div>
      <div className="sectionContainer">
        <div className="sectionTitle">সাধারণ প্রশ্ন</div>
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
          return (
            <div className="card my-3 gQuestionCard" key={i}>
              <div className="card-body">
                <h3 className="card-title">{item.gQuestion}</h3>
                <p className="card-text my-3">{item.gAnswer}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default GenQuestion;
