import React, { useContext } from "react";
import DPContext from "../context/DPContext";

function Project() {
  const context = useContext(DPContext);
  const { webContant } = context;
  return (
    <div>
      {/* =================================== */}
      <div className="section">
        <div className="card aboutCard py-4">
          <div className="sectionTitle">সম্পত্তির বিবরণ</div>
          <div className="card-body">
            <p className="card-text">
              <b>প্রকল্পের ধরন : </b>আবাসিক ফ্ল্যাট/বাড়ি নির্মাণ
            </p>
            <p className="card-text">
              <b>প্রতিটি সদস্যের জন্য : </b>একটি স্বাধীন ফ্ল্যাট বা বাড়ি
            </p>
            <p className="card-text">
              <b>মালিকানা : </b>সম্পূর্ণ মালিকানা এবং নিবন্ধিত সম্পত্তি অধিকার
            </p>
            <p className="card-text">
              <b>সুবিধা : </b>আধুনিক নির্মাণ, নিরাপত্তা ব্যবস্থা এবং
              সম্প্রদায়ের সুবিধা।
            </p>
          </div>
        </div>
      </div>

      {/* ============================ */}
      <div className="sectionContainerDark">
        <div className="sectionTitleDark">প্রকল্প বিবরণ</div>
        <hr className="hr1" />

        {webContant.map((item, i) => {
          if (item.projectTitle === "") {
            return null;
          }
          return (
            <div className="card my-3 prokolpoCark" key={i}>
              <div className="card-body">
                <h3 className="card-title">{item.projectTitle}</h3>
                <p className="card-text my-3">{item.projectDescription}</p>
              </div>
            </div>
          );
        })}
      </div>
      {/* ======================== */}
    </div>
  );
}

export default Project;
