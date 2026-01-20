import React from "react";
import { useLocation } from "react-router-dom";
import { profileImg } from "../secret";

function MembersProfile() {
  const location = useLocation();
  const member = location.state?.member;
  // console.log(member);
  return (
    <div>
      <div className="profileHeader pt-5">
        <p className="text-center">
          <img
            src={member.img === "" ? profileImg : member.img}
            alt=""
            srcSet=""
            style={{
              width: "30vw",
              height: "33vw",
              borderRadius: "10px",
              marginBottom: "5px",
              border: "#499afcff solid 3px",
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
            <td>Phone :</td>
            <td>{member.phone} </td>
          </tr>
          <tr>
            <td>ID : </td>
            <td>{member.id}</td>
          </tr>
          <tr>
            <td>Current Address : </td>
            <td>{member.address}</td>
          </tr>
          <tr>
            <td>Permanent Address : </td>
            <td>{member.address}</td>
          </tr>
          <tr>
            <td>Nomini : </td>
            <td>{member.nomini}</td>
          </tr>
          <tr>
            <td>Nomini-ID : </td>
            <td>{member.nominiId}</td>
          </tr>
          <tr>
            <td>Nomini-Phone : </td>
            <td>{member.nominiPhone}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default MembersProfile;
