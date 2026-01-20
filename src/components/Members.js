import React, { useContext, useEffect } from "react";
import Hero from "./Hero";
import DPContext from "../context/DPContext";
// eslint-disable-next-line
import { Link } from "react-router-dom";

function Members() {
  const context = useContext(DPContext);
  // eslint-disable-next-line
  const { webContant, members, membersLoading, getMembers } = context;
  useEffect(() => {
    getMembers();
    // eslint-disable-next-line
  }, []);
  let title = "";
  let description = "";
  webContant.forEach((item) => {
    if (item.memberHeroTitle === "") {
      return null;
    }

    title = item.memberHeroTitle;
    description = item.memberHeroDescription;
  });
  const imgs =
    "https://www.clipartmax.com/png/small/58-585733_jimmy-camera-my-profile-icon-png.png";

  // const [memberCount, setmemberCount] = useState(members.length);

  let memberCount = 0;
  members.map((m) => {
    if (m.name !== "") {
      memberCount++;
    }
    return null;
  });
  return (
    <div>
      <Hero header="Members of " title={title} description={description} />
      <div className="section">
        <div className="container">
          <p
            className="text-center my-3 sectionTitle"
            style={{ fontFamily: "Tiro Bangla", fontSize: "6vw" }}
          >
            [{memberCount} দুবাই প্রপার্টিজের সদস্যবৃন্দ ]
          </p>
          <hr className="hr" />
          <table className="table table-striped align-middle">
            <thead>
              <tr>
                <th scope="col">#</th>
                <th scope="col">Name</th>
                <th scope="col">Total</th>
              </tr>
            </thead>
            <tbody>
              {members.map((member, i) => {
                if (member.name === "") {
                  console.log("Not found!");
                  return null;
                }

                let key = Math.random();

                return (
                  <tr key={key}>
                    <td
                      style={{
                        fontFamily: "Times New Roman",
                        fontSize: "20px",
                      }}
                    >
                      {i + 1}
                    </td>
                    <td>
                      <img
                        src={member.img !== "" ? member.img : imgs}
                        alt="img"
                        srcSet=""
                        style={{
                          height: "8vw",
                          width: "8vw",
                          borderRadius: "50%",
                        }}
                      />
                    </td>
                    <td
                      style={{
                        fontFamily: "Tiro Bangla",
                        fontSize: "4.5vw",
                      }}
                    >
                      <Link
                        style={{ textDecoration: "none", color: "black" }}
                        to="/members/profile"
                        state={{ member }}
                      >
                        {member.name}
                      </Link>
                    </td>
                    <td>
                      <span>
                        <s
                          style={{
                            fontFamily: "UnifrakturMaguntia",
                            fontSize: "15px",
                          }}
                        >
                          D
                        </s>{" "}
                        <span
                          style={{ fontFamily: "Roboto", fontSize: "20px" }}
                        >
                          {" "}
                          {member.total}
                        </span>
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {membersLoading && (
            <div className="text-center text-primary">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          )}
          {/* <ol>
            <li>
              <p
                style={{
                  display: "flex",
                  alignItems: "center",
                  backgroundColor: "red",
                }}
              >
                <img
                  src={imgs !== "" ? imgs : "logo.png"}
                  alt="Image"
                  srcSet=""
                  style={{ height: "30px" }}
                />{" "}
                SaifAmdad
                <span>
                  {" "}
                  <s style={{ fontFamily: "UnifrakturMaguntia" }}>D</s>3500
                </span>
              </p>
            </li>
          </ol> */}
        </div>
      </div>
    </div>
  );
}

export default Members;
