import "@/styles/globals.css";
import classes from "@/styles/home.module.css";
import Logo from "@/images/Logo.png";
import Image from "next/image";
import Level from "@/component/level";
import SideMissions from "@/component/sideMissions/sideMissions/sideMissions";
import DailyMissions from "@/component/dailytask/dailyMissions";
import StatusBoard from "@/component/StatusBoard";
import BasicFoundation from "@/component/BasicFoundation";
import { useState,useEffect } from "react";

export default function App() {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true); 
  const [toogle,changetoogle]=useState(false);
  function changebasicFoundation()
  {
    changetoogle(!toogle);
  }

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await fetch('http://localhost:3000/api/getProfile');
        const data = await response.json();
        setProfile(data); 
        setLoading(false); 
      } catch (error) {
        console.error('Error fetching profile:', error);
        setLoading(false); 
      }
    };

    fetchProfile();
  }, []); 
  const strength = async () => {
    // console.log("CLICK THE BUTTON")
    try {
      // Send update request to the backend
      await fetch('http://localhost:3000/api/getProfile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ count: profile.exerciseCount,type:"strength" }),
      });

      // Refetch the updated profile details
      const response = await fetch('http://localhost:3000/api/getProfile');
      const updatedProfile = await response.json();
      setProfile(updatedProfile); // Update state with the new profile data
    } catch (error) {
      console.error('Error updating strength points:', error);
    }
  };
  const stamina = async () => {
    try {
      await fetch('http://localhost:3000/api/getProfile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ count: profile.exerciseCount, type: 'stamina' }),
      });
  
      // Refetch the updated profile details
      const response = await fetch('http://localhost:3000/api/getProfile');
      const updatedProfile = await response.json();
      setProfile(updatedProfile);
    } catch (error) {
      console.error('Error updating stamina points:', error);
    }
  };
  const brain = async () => {
    // console.log("CLICKED")
    try {
      await fetch('http://localhost:3000/api/getProfile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ count: 10, type: 'brain' }),
      });
      const response = await fetch('http://localhost:3000/api/getProfile');
      const updatedProfile = await response.json();
      setProfile(updatedProfile);
    } catch (error) {
      console.error('Error updating brain points:', error);
    }
  };
  const level = async () => {
    // console.log("CLICKED")
    try {
      await fetch('http://localhost:3000/api/getProfile', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ count: profile.exerciseCount, type: 'level' }),
      });
      const response = await fetch('http://localhost:3000/api/getProfile');
      const updatedProfile = await response.json();
      setProfile(updatedProfile);
    } catch (error) {
      console.error('Error updating brain points:', error);
    }
  };
  
  if (loading) {
    return <div>Loading...</div>;
  }

  if (!profile) {
    return <div>No profile data available</div>; }

  return (
    <div>
      <Image className={classes.logoAlignment} alt="Logo" src={Logo} width={180} height={100} />
      <div className={classes.container}>
        <div className={classes.profile}>
          <p className={classes.playerName}>Player Name</p>
          <p className={classes.name}>{profile.profileName}</p> 
          <div className={classes.dashboard}>
            <Level profile={profile}  />
            <div className={classes.basicFoundation}>
              <p className={classes.sectionName} onClick={changebasicFoundation}>Basic Foundation</p>
              {toogle?<BasicFoundation/>:
              <div className={classes.basicTask}>
                <DailyMissions profile={profile} strength ={strength} stamina={stamina} />
                <SideMissions profile={profile} strength ={strength} stamina={stamina} brain={brain} level={level}/>
              </div>}
            </div>
          </div>
        </div>
        <StatusBoard profile={profile} />
        <div className={classes.downSpace}></div>
      </div>
    </div>
  );
}
