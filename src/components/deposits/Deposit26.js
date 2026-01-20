import React from "react";

function Deposit26({ index, member }) {
  return (
    <div>
      <table class="table table-striped align-middle">
        <thead>
          <tr>
            <th scope="col">Month</th>
            <th scope="col">Amount</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>January</td>
            <td>{member.jan_26}</td>
          </tr>
          <tr>
            <td>February</td>
            <td>{member.feb_26}</td>
          </tr>
          <tr>
            <td>March</td>
            <td>{member.mar_26}</td>
          </tr>
          <tr>
            <td>April</td>
            <td>{member.apr_26}</td>
          </tr>
          <tr>
            <td>May</td>
            <td>{member.may_26}</td>
          </tr>
          <tr>
            <td>June</td>
            <td>{member.jun_26}</td>
          </tr>
          <tr>
            <td>July</td>
            <td>{member.jul_26}</td>
          </tr>
          <tr>
            <td>Augest</td>
            <td>{member.aug_26}</td>
          </tr>
          <tr>
            <td>September</td>
            <td>{member.sep_26}</td>
          </tr>
          <tr>
            <td>October</td>
            <td>{member.oct_26}</td>
          </tr>
          <tr>
            <td>November</td>
            <td>{member.nov_26}</td>
          </tr>
          <tr>
            <td>December</td>
            <td>{member.dec_26}</td>
          </tr>
          <tr>
            <th>Total</th>
            <th>{member.total_26}</th>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Deposit26;
