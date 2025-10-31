import { useState } from "react";
import classes from "@/styles/home.module.css";

export default function Subtask({ message ,strength}) {
  const [isClaimed, setIsClaimed] = useState(false);
  
  const handleClaim = () => {
    setIsClaimed(true); // Update the state to indicate the button is claimed
  };

  return (
    <div className={classes.missions}>
      <p className={classes.missionName}>{message}</p>
      <button
        className={classes.claimButton}
        onClick={() => {
          handleClaim(); // Call the first function
          strength();    // Call the second function
        }}
                disabled={isClaimed} // Disable the button when it is claimed
      >
        {isClaimed ? "Claimed" : "Claim"}
      </button>
    </div>
  );
}
