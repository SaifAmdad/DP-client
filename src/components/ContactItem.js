import React, { useContext } from "react";
import DPContext from "../context/DPContext";

function ContactItem() {
  const context = useContext(DPContext);
  const { webContant } = context;
  let phone = [];
  let email = [];
  let location = [];
  webContant.forEach((item) => {
    phone.push(item.phone);
    email.push(item.email);
    location.push(item.location);
  });
  return (
    <div>
      <div className="contactCard row">
        <div style={{ flexGrow: "1" }} className="col-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/8748/8748459.png"
            alt=""
          />
        </div>
        <div
          className="col-9"
          style={{
            flexGrow: "4",
            borderLeft: "#0e8ad1ff 3px solid",
            paddingLeft: "10px",
          }}
        >
          {phone.map((item, i) => {
            if (item === "") {
              return null;
            }
            return (
              <p
                style={{
                  padding: "5px 10px",
                  margin: "0",
                  fontFamily: "Roboto",
                }}
                key={i}
              >
                {item}
              </p>
            );
          })}
        </div>
      </div>

      {/* ----------------------------------------- */}
      <div className="contactCard row">
        <div style={{ flexGrow: "1" }} className="col-3">
          <img
            src="https://www.freeiconspng.com/uploads/email-icon-23.png"
            alt=""
          />
        </div>
        <div
          className="col-9"
          style={{
            flexGrow: "4",
            borderLeft: "#0e8ad1ff 3px solid",
            paddingLeft: "10px",
          }}
        >
          {email.map((item, i) => {
            if (item === "") {
              return null;
            }
            return (
              <p
                style={{
                  padding: "5px 10px",
                  margin: "0",
                  fontFamily: "Roboto",
                }}
                key={i}
              >
                {item}
              </p>
            );
          })}
        </div>
      </div>
      {/* ----------------------------------------- */}
      <div className="contactCard row">
        <div style={{ flexGrow: "1" }} className="col-3">
          <img
            src="https://cdn-icons-png.flaticon.com/512/16925/16925251.png"
            alt=""
          />
        </div>
        <div
          className="col-9"
          style={{
            flexGrow: "4",
            borderLeft: "#0e8ad1ff 3px solid",
            paddingLeft: "10px",
          }}
        >
          {location.map((item, i) => {
            if (item === "") {
              return null;
            }
            return (
              <p
                style={{
                  padding: "5px 10px",
                  margin: "0",
                  fontFamily: "Tiro Bangla",
                }}
                key={i}
              >
                {item}
              </p>
            );
          })}
        </div>
      </div>
    </div>
  );
}

export default ContactItem;
