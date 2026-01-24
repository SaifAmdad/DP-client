import React, { useContext, useEffect, useRef, useState } from "react";
import DPContext from "../context/DPContext";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

function Expences() {
  let count = 0;
  const printRef = useRef(null);
  const hanldePdf = async () => {
    const element = printRef.current;
    const canvas = await html2canvas(element, {
      scale: 2,
    });
    const data = canvas.toDataURL("image/png");
    const pdf = new jsPDF({
      orientation: "portrait",
      unit: "px",
      format: "a4",
    });
    const imgProp = pdf.getImageProperties(data);
    const pdfWidth = pdf.internal.pageSize.getWidth();
    const pdfHeight = (imgProp.height * pdfWidth) / imgProp.width;
    pdf.addImage(data, "PNG", 0, 50, pdfWidth, pdfHeight);
    pdf.save("expences.pdf");
  };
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
      <div
        ref={printRef}
        style={{
          fontFamily: "Tiro Bangla",
          textAlign: "center",
        }}
      >
        <h3 className="py-3">{`20${year} সালের খরচের বিবরণ`}</h3>

        <table
          class="table table-striped table-bordered"
          style={{ width: "500px", margin: "0 auto" }}
        >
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
              if (item[`details_${year}`] === "") {
                console.log("not expence");
                return null;
              } else if (item[`details_${year}`] !== "Total") {
                count = count + 1;
                return (
                  <tr>
                    <th scope="row">{count}</th>
                    <td className="text-start">{item[`details_${year}`]}</td>
                    <td>{item[`date_${year}`]}</td>
                    <td>{item[`amount_${year}`]}</td>
                  </tr>
                );
              } else {
                return (
                  <tr className="bg-dark text-white">
                    <th scope="row">{""}</th>
                    <th>{item[`details_${year}`]}</th>
                    <th>{`20${year}`}</th>
                    <th>{item[`amount_${year}`].toFixed(2)}</th>
                  </tr>
                );
              }
            })}
          </tbody>
        </table>
      </div>

      {expencesLoading && (
        <div className="text-center text-primary">
          <div className="spinner-border" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      )}
      <button className="btn btn-primary" onClick={hanldePdf}>
        Download
      </button>
    </div>
  );
}

export default Expences;
