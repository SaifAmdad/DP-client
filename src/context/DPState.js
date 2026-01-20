import React, { useState } from "react";
import DPContext from "./DPContext";
import {
  adminsDetails,
  depositDetails,
  expenceDetails,
  membersDetails,
  summaryDetails,
  webDetails,
} from "../secret";

function DPState(props) {
  // loading states ------------------
  const [webContantLoading, setWebContantLoading] = useState(true);
  const [membersLoading, setMembersLoading] = useState(true);
  const [depositsLoading, setDepositsLoading] = useState(true);
  const [summaryLoading, setSummaryLoading] = useState(true);
  const [expencesLoading, setExpencesLoading] = useState(true);

  // Data states ----------------------
  const [webContant, setWebContant] = useState([]);
  const [members, setMembers] = useState([]);
  const [deposits, setDeposits] = useState([]);
  const [summary, setSummary] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [expences, setExpences] = useState([]);
  // api Calling -----------------------

  const getMembers = async () => {
    const res = await fetch(membersDetails);
    const json = await res.json();
    setMembers(json);
    setMembersLoading(false);
  };

  const getDeposits = async () => {
    const res = await fetch(depositDetails);
    const json = await res.json();
    setDeposits(json);
    setDepositsLoading(false);
  };

  const getWebContant = async () => {
    const res = await fetch(webDetails);
    const json = await res.json();
    setWebContant(json);
    setWebContantLoading(false);
  };

  const getSummary = async () => {
    const res = await fetch(summaryDetails);
    const json = await res.json();
    setSummary(json);
    setSummaryLoading(false);
  };

  const getAdmins = async () => {
    const res = await fetch(adminsDetails);
    const json = await res.json();
    setAdmins(json);
  };
  const getExpences = async () => {
    const res = await fetch(expenceDetails);
    const json = await res.json();
    setExpences(json);
    setExpencesLoading(false);
  };
  return (
    <DPContext.Provider
      value={{
        webContant,
        webContantLoading,
        getWebContant,
        // --------------------------
        getMembers,
        members,
        membersLoading,
        // -------------------------
        getDeposits,
        deposits,
        depositsLoading,
        // --------------------------
        summary,
        getSummary,
        summaryLoading,
        // --------------------------
        getAdmins,
        admins,
        // --------------------------
        getExpences,
        expences,
        expencesLoading,
      }}
    >
      {props.children}
    </DPContext.Provider>
  );
}

export default DPState;
