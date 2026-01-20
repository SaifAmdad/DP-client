import React, { useContext, useEffect, useState } from "react";
import DPContext from "../context/DPContext";

function Expences() {
  const context = useContext(DPContext);
  const { expences, getExpences, expencesLoading } = context;
  useEffect(() => {
    getExpences();
    // eslint-disable-next-line
  }, []);
  const [year, setYear] = useState(25);

  return (
    <div>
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
          Expences : 20{year}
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

      <table class="table table-striped" style={{ fontFamily: "Tiro Bangla" }}>
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">বিবরণ</th>
            <th scope="col">তারিখ</th>
            <th scope="col">পরিমাণ</th>
          </tr>
        </thead>
        <tbody>
          {expences.map((item, i) => {
            return (
              <tr>
                <th scope="row">{i + 1}</th>
                <td>{year === 25 ? item.details_25 : item.details_26}</td>
                <td>{year === 25 ? item.date_25 : item.date_26}</td>
                <td>{year === 25 ? item.amount_25 : item.amount_26}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      {expencesLoading && (
        <div className="text-center text-primary">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default Expences;
