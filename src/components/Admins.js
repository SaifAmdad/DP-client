import React from "react";
import Management from "./Management";

function Admins() {
  return (
    <div>
      <p className="text-center">
        <button
          style={{
            marginTop: "30px",
            width: "95%",
            borderRadius: "11px",
            border: "none",
            boxShadow: "1px 1px 4px gray",
          }}
          className="text-center sectionTitle py-3 px-4"
          data-bs-toggle="collapse"
          data-bs-target="#collapseExample"
          aria-expanded="false"
          aria-controls="collapseExample"
        >
          ম্যনেজমেন্ট টীম
          <svg
            xmlns="http://www.w3.org/2000/svg"
            width="6vw"
            height="6vw"
            fill="currentColor"
            className="bi bi-chevron-bar-down ms-5"
            viewBox="0 0 16 16"
          >
            <path
              fillRule="evenodd"
              d="M1.646 6.646a.5.5 0 0 1 .708 0L8 12.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
            />
            <path
              fillRule="evenodd"
              d="M1.646 2.646a.5.5 0 0 1 .708 0L8 8.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"
            />
          </svg>
        </button>
      </p>
      <div className="collapse" id="collapseExample">
        <div className="card card-body">
          <Management />
        </div>
      </div>
    </div>
  );
}

export default Admins;
