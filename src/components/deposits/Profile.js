import React, { useState } from "react";
import Deposit25 from "./Deposit25";
import Deposit26 from "./Deposit26";
import { useLocation } from "react-router-dom";
import { profileImg } from "../../secret";

function Profile() {
  const location = useLocation();
  const { member, i } = location.state;
  const [active, setActive] = useState("2025");

  const renderComponent = ({ i, member }) => {
    switch (active) {
      case "2025":
        return <Deposit25 index={i} member={member} />;
      case "2026":
        return <Deposit26 index={i} member={member} />;

      default:
        return <h2>No data found!</h2>;
    }
  };
  return (
    <>
      <div className="profileHeader pt-5">
        <p className="text-center">
          <img
            src={member.img === "" ? profileImg : member.img}
            alt=""
            srcSet=""
            style={{
              width: "33vw",
              height: "33vw",
              border: "2px solid #2d64dbff",
              borderRadius: "10px",
              marginBottom: "5px",
            }}
          />
        </p>
      </div>
      <table className="table my-2 table-striped align-middle">
        <thead>
          <tr>
            <th colSpan="2" className="text-center">
              <h4 className="text-center" style={{ fontFamily: "Tiro Bangla" }}>
                {member.name}
              </h4>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td colSpan="2" className="text-center">
              <div className="dropdown">
                Select a Year <i className="bi bi-arrow-right"></i>
                <button
                  className="btn btn-outline-secondary dropdown-toggle"
                  type="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  {active}
                </button>
                <ul className="dropdown-menu">
                  <li>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => setActive("2025")}
                    >
                      2025
                    </button>
                  </li>
                  <li>
                    <button
                      type="button"
                      className="dropdown-item"
                      onClick={() => setActive("2026")}
                    >
                      2026
                    </button>
                  </li>
                </ul>
              </div>
            </td>
          </tr>

          {/* <tr>
            <td>Phone :</td>
            <td>{member.phone} 971553312854 </td>
          </tr>
          <tr>
            <td>Mark</td>
            <td>Otto</td>
          </tr>
          <tr>
            <td>Mark</td>
            <td>Otto</td>
          </tr> */}
        </tbody>
      </table>
      {renderComponent({ i, member })}
      {/* <button
        type="button"
        className="btn btn-primary mx-3"
        onClick={() => setActive("2025")}
      >
        2025
      </button>
      <button
        type="button"
        className="btn btn-primary mx-3"
        onClick={() => setActive("2026")}
      >
        2026
      </button> */}
    </>
  );
}

export default Profile;
