import React, { useState } from "react";
import classes from "@/styles/home.module.css";

export default function ExtraMissions({ message, brain }) {
  const [isClaimed, setIsClaimed] = useState(false);

  const handleClaim = () => {
    setIsClaimed(true); 
    brain(); 
  };

  return (
    <div className={classes.extraMissions}>
      <p className={classes.missionName}>{message}</p>
      <button
        className={classes.claimButton}
        onClick={handleClaim}
        disabled={isClaimed} 
      >
        {isClaimed ? "Claimed" : "Claim"}
      </button>
    </div>
  );
}
