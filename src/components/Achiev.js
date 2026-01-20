import React, { useContext, useEffect } from "react";
import DPContext from "../context/DPContext";
import { Link } from "react-router-dom";

function Achiev() {
  const context = useContext(DPContext);
  const { members, getMembers, summary, summaryLoading } = context;
  useEffect(() => {
    getMembers();
    // eslint-disable-next-line
  }, []);
  let memberCount = 0;
  members.map((m) => {
    if (m.name !== "") {
      memberCount++;
    }
    return null;
  });
  return (
    <>
      <div className="section">
        <h3 className="text-center sectionTitle">আমাদের অর্জন</h3>
        <hr className="hr" />
        {/* ---- Loading --------------------------- */}
        {summaryLoading && (
          <div className="text-center text-primary">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        )}
        {/* ------------------------------------------ */}

        {summary.map((summary, i) => {
          return (
            <div className="container my-5" key={i}>
              <div className="row justify-content-center">
                <div className="card my-4 achievCard col-6">
                  <Link style={{ textDecoration: "none" }} to="/members">
                    <img
                      src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoYX8ZfF0c_rYjpCaPavnwC5aORLQbOErhSS9mzR3WLwB-1KK77bUAb7EtPvIHRPUi4oA&usqp=CAU"
                      className="card-img"
                      alt="..."
                    />
                    <div className="card-body">
                      <h5
                        className="card-title"
                        style={{
                          fontFamily: "Roboto",
                          color: "#0034a5ff",
                          fontSize: "35px",
                        }}
                      >
                        {memberCount}
                      </h5>
                      <p className="card-text fs-3 text-dark">সদস্যবৃন্দ</p>
                    </div>
                  </Link>
                </div>

                <div className="card my-4  achievCard col-6">
                  <Link style={{ textDecoration: "none" }} to="/deposits">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/7736/7736824.png"
                      className="card-img"
                      alt="..."
                    />
                    <div className="card-body">
                      <h5
                        className="card-title"
                        style={{
                          fontFamily: "Roboto",
                          color: "#05709bff",
                          fontSize: "35px",
                        }}
                      >
                        <s
                          style={{
                            fontFamily: "Tiro Bangla",
                            fontSize: "20px",
                          }}
                        >
                          D
                        </s>{" "}
                        {summary.totalDeposits}
                      </h5>
                      <p className="card-text fs-3 text-dark">মোট জমা</p>
                    </div>
                  </Link>
                </div>

                <div className="card my-4 achievCard col-6">
                  <Link style={{ textDecoration: "none" }} to="/expences">
                    <img
                      src="https://cdn-icons-png.flaticon.com/512/6997/6997719.png"
                      className="card-img"
                      alt="..."
                    />
                    <div className="card-body">
                      <h5
                        className="card-title"
                        style={{
                          fontFamily: "Roboto",
                          color: "#e0672fff",
                          fontSize: "35px",
                        }}
                      >
                        <s
                          style={{
                            fontFamily: "Tiro Bangla",
                            fontSize: "20px",
                          }}
                        >
                          D
                        </s>{" "}
                        {typeof summary.totalExpences === "number"
                          ? summary.totalExpences.toFixed(2)
                          : ""}
                      </h5>
                      <p className="card-text fs-3 text-dark">মোট খরচ</p>
                    </div>
                  </Link>
                </div>

                <div className="card my-4 achievCard col-6">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/7458/7458486.png"
                    className="card-img"
                    alt="..."
                  />
                  <div className="card-body">
                    <h5
                      className="card-title"
                      style={{
                        fontFamily: "Roboto",
                        color: "#6c149eff",
                        fontSize: "35px",
                      }}
                    >
                      <s
                        style={{ fontFamily: "Tiro Bangla", fontSize: "20px" }}
                      >
                        D
                      </s>{" "}
                      {summary.totalDeposits - summary.totalExpences}
                    </h5>
                    <p className="card-text fs-3">নেট জমা</p>
                  </div>
                </div>
                <div className="card my-4 achievCard col-12">
                  <img
                    src="https://cdn-icons-png.flaticon.com/512/9069/9069921.png"
                    // className="card-img"
                    alt="..."
                  />
                  <div className="card-body">
                    <h5
                      className="card-title"
                      style={{
                        color: "#0c54c2ff",
                        fontSize: "35px",
                      }}
                    >
                      100%
                    </h5>
                    <p className="card-text fs-3">স্বচ্ছতা</p>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default Achiev;
