import React, { useContext, useEffect, useState } from "react";
import DPContext from "../context/DPContext";
import { Link } from "react-router-dom";
import { profileImg } from "../secret";
import Hero from "./Hero";
import Download from "./Download";

function Deposits() {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const context = useContext(DPContext);
  const { webContant, deposits, getDeposits, depositsLoading } = context;
  useEffect(() => {
    getDeposits();
    // eslint-disable-next-line
  }, []);
  const [year, setYear] = useState(25);
  let title = "";
  let description = "";
  webContant.forEach((item) => {
    if (item.memberHeroTitle === "") {
      return null;
    }

    title = item.memberHeroTitle;
    description = item.memberHeroDescription;
  });
  return (
    <>
      <Hero header="Deposits of " title={title} description={description} />

      {/* ----------------------------------------------------------------- */}

      <div
        className="dropdown py-3 text-center"
        style={{
          margin: "20px auto",
          width: "85%",
          boxShadow: "1px 1px 4px gray",
          borderRadius: "15px",
        }}
      >
        <button
          className="btn dropdown-toggle fs-4"
          type="button"
          id="dropdownMenuButton1"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          Select Year : 20{year}
        </button>
        <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
          <li>
            <button className="btn mx-3 fs-3 px-3" onClick={() => setYear(25)}>
              2025
            </button>
          </li>
          <li>
            <button className="btn  mx-3 fs-3 px-3" onClick={() => setYear(26)}>
              2026
            </button>
          </li>
        </ul>
      </div>
      {/* ----------------------------------------------------------------- */}

      <div className="table-responsive">
        <table className="table table-striped align-middle table-bordered">
          <thead>
            <tr>
              <th scope="col" className="sticky-col text-center">
                #
              </th>
              <th scope="col" className="text-center fs-5">
                ID
              </th>
              <th scope="col" className="text-center fs-5">
                Name
              </th>
              {months.map((month) => {
                return (
                  <th scope="col" className="text-center fs-5" key={month}>
                    {month}
                  </th>
                );
              })}

              {/* 
              <th scope="col" className="text-center fs-5">
                Jan
              </th>
              
              <th scope="col" className="text-center fs-5">
                Feb
              </th>
              <th scope="col" className="text-center fs-5">
                Mar
              </th>
              <th scope="col" className="text-center fs-5">
                Apr
              </th>
              <th scope="col" className="text-center fs-5">
                May
              </th>
              <th scope="col" className="text-center fs-5">
                Jun
              </th>
              <th scope="col" className="text-center fs-5">
                Jul
              </th>
              <th scope="col" className="text-center fs-5">
                Aug
              </th>
              <th scope="col" className="text-center fs-5">
                Sep
              </th>
              <th scope="col" className="text-center fs-5">
                Oct
              </th>
              <th scope="col" className="text-center fs-5">
                Nov
              </th>
              <th scope="col" className="text-center fs-5">
                Dec
              </th> */}
              <th scope="col" className="text-center fs-5 fw-bold">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {deposits.map((member, i) => {
              if (member.name === "") {
                return null;
              }

              let img = member.img;
              let key = Math.random();
              return (
                <tr key={key}>
                  <td className="sticky-col">
                    {member.name !== "Total" ? (
                      <img
                        src={img !== "" ? img : profileImg}
                        alt="img"
                        srcSet=""
                        style={{
                          height: "8.5vw",
                          width: "8.5vw",
                          borderRadius: "50%",
                        }}
                      />
                    ) : (
                      ""
                    )}
                  </td>
                  <th className="px-3">
                    {member.name !== "Total" ? (
                      <span
                        style={{
                          fontFamily: "Roboto",
                          fontSize: "22px",
                          color: "#022f83b2",
                        }}
                      >
                        {" "}
                        {member.sn < 10
                          ? `DP-0${member.sn}`
                          : `DP-${member.sn}`}
                      </span>
                    ) : (
                      ""
                    )}
                  </th>
                  <td
                    style={
                      member.name !== "Total"
                        ? {
                            fontFamily: "Tiro Bangla",
                            fontSize: "4.5vw",
                          }
                        : {
                            fontFamily: "Tiro Bangla",
                            fontSize: "4.5vw",
                            fontWeight: "bold",
                          }
                    }
                  >
                    <Link
                      key={i}
                      to="/deposits/profile"
                      style={{ textDecoration: "none", color: "black" }}
                      className="px-3"
                      state={{ member, i }}
                    >
                      {member.name}
                    </Link>
                  </td>
                  {months.map((month) => {
                    return (
                      <td className="px-3" key={month}>
                        <span
                          style={{ fontFamily: "Roboto", fontSize: "20px" }}
                        >
                          {member[`${month.toLowerCase()}_${year}`]}
                        </span>
                      </td>
                    );
                  })}
                  {/* <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {year === 25 ? member.jan_25 : member.jan_26}
                    </span>
                  </td>
                  <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {" "}
                      {year === 25 ? member.feb_25 : member.feb_26}
                    </span>
                  </td>
                  <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {" "}
                      {year === 25 ? member.mar_25 : member.mar_26}
                    </span>
                  </td>
                  <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {" "}
                      {year === 25 ? member.apr_25 : member.apr_26}
                    </span>
                  </td>
                  <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {" "}
                      {year === 25 ? member.may_25 : member.may_26}
                    </span>
                  </td>
                  <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {" "}
                      {year === 25 ? member.jun_25 : member.jun_26}
                    </span>
                  </td>
                  <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {" "}
                      {year === 25 ? member.jul_25 : member.jul_26}
                    </span>
                  </td>
                  <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {" "}
                      {year === 25 ? member.aug_25 : member.aug_26}
                    </span>
                  </td>
                  <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {" "}
                      {year === 25 ? member.sep_25 : member.sep_26}
                    </span>
                  </td>
                  <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {" "}
                      {year === 25 ? member.oct_25 : member.oct_26}
                    </span>
                  </td>
                  <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {" "}
                      {year === 25 ? member.nov_25 : member.nov_26}
                    </span>
                  </td>
                  <td className="px-3">
                    <span style={{ fontFamily: "Roboto", fontSize: "20px" }}>
                      {" "}
                      {year === 25 ? member.dec_25 : member.dec_26}
                    </span>
                  </td> */}
                  <th className="px-3">
                    <span
                      style={{
                        fontFamily: "Roboto",
                        fontSize: "20px",
                      }}
                    >
                      {" "}
                      {year === 25 ? member.total_25 : member.total_26}
                    </span>
                  </th>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {depositsLoading && (
        <div className="text-center text-primary">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
      {/* -----for Downloading ------------------------------------------------------------ */}
      <Download year={year} deposits={deposits} />
    </>
  );
}

export default Deposits;
