import Info from "@/images/Info.png"
import classes from "@/styles/home.module.css"
import Image from "next/image"
import React, { useState } from 'react';
import Subtask from "./subtask";
import Subtackpoints from "./subtaskpoints";
export default function DailyMissions({profile,strength ,stamina})
{
  const [toogle,changeToogle]=useState(true);

function changeTable()
{
  changeToogle(!toogle);
}
  // let arr=["push up","sit ups","squard","running"];
    return (
        <div className={classes.dailyQuests}>
        <div className={classes.heading}>
          <Image className={classes.info} src={Info} onClick={changeTable}></Image>
          <p className={classes.taskName}>Daily missions</p>
        </div>
        <div className={classes.dailymissions}>
          {toogle?<>
            
            {/* {arr.map(e=>(<Subtask message={e} strength={strength} ></Subtask>))} */}
            <Subtask message={`Push ups  (${profile.exerciseCount}) `} strength={strength} ></Subtask>
            <Subtask message={`Situps  (${profile.exerciseCount}) `} strength={strength } ></Subtask>
            <Subtask message={`Squard  (${profile.exerciseCount}) `} strength={strength } ></Subtask>
            <Subtask message={`Running  (${profile.exerciseCount/10}km)` } strength={stamina} ></Subtask> 
          </>:<>
          {/* points show be profile.exerciseCount*points */}
          <Subtackpoints message={"Push ups  (1 pt) "}  points={profile.exerciseCount}></Subtackpoints>
          <Subtackpoints message={"Situps  (1 pt) "}    points={profile.exerciseCount}></Subtackpoints>
          <Subtackpoints message={"Push ups  (1 pt) "}  points={profile.exerciseCount}></Subtackpoints>
          <Subtackpoints message={"Running  (10 pts) "} points={profile.exerciseCount}></Subtackpoints>
          
          </>}
          
        </div>
        {toogle?<button  className={classes.claimAllButton}  >Claim All</button>:<p className={classes.totalScore}>Total is <span>40 Points</span></p>}
      
     </div>
    )
}