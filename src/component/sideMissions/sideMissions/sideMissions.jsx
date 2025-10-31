import info from "@/images/info.png"
import Image from "next/image"
import classes from "@/styles/home.module.css"
import { useState } from "react"
import ExtraMissions from "../extramissions/extramission"
import ExtraMissionsPoints from "../extramissions/extramissionspoints"
import SideTask from "./sideTask"
import SideTaskPoints from "../sideTaskpoints"
export default function SideMissions({profile,strength,stamina,brain,level})
{
  const [toogle1,changeToogle1]=useState(true);
  function changeTable1()
  {
    changeToogle1(!toogle1)
  }
  const [toogle2,changeToogle2]=useState(true);
  function changeTable2()
  {
    changeToogle2(!toogle2)
  }
    return (
        <div className={classes.sideMissions}>
                       <div className={classes.extraPoints}>
                       <div className={classes.heading}>
                        <Image className={classes.info} src={info} onClick={changeTable1}></Image>
                        <p className={classes.taskName}>Extra points</p>
                      </div>


                      <div className={classes.extraPointsMissions}>
                        {toogle1?<>
                           <ExtraMissions message={"Stay off social media for a day."} brain={brain} />
                           <ExtraMissions message={"Eat clean and skip junk food a day."} brain={level}/>
                           <ExtraMissions message={"Sleep by 10 PM, wake by 6 AM."} brain={brain}/>
                        </>:<>
                          <ExtraMissionsPoints message={"Stay off social media for a day."} points={2}/>
                          <ExtraMissionsPoints message={"Eat clean and skip junk food a day."} points={50}/>
                          <ExtraMissionsPoints message={"Sleep by 10 PM, wake by 6 AM."} points={2}/>
                        </>}
                        
                        
                         </div>
                           {toogle1?<button style={{top:'30px'}} className={classes.claimAllButton}>Claim All</button>:<p style={{top:'30px'}} className={classes.totalScore}>Total is <span>54 Points</span></p>}
                      </div>
                       <div className={classes.sideTask}>
                       <div className={classes.heading}>
                        <Image className={classes.info} src={info} onClick={changeTable2}></Image>
                        <p className={classes.taskName}>Side missions</p>
                      </div >
                      <div className={classes.sideTasks}>
                        {toogle2?<>
                        <SideTask message={`Lower ups exercise (${profile.exerciseCount}) `} strength={strength}/>
                        <SideTask message={"Swim for hour"} strength={stamina}/>
                        <SideTask message={"Do skipping (100) "} strength={stamina}/>
                        <SideTask message={"Go hiking "} strength={stamina}/>
                        </>:
                        <>
                        <SideTaskPoints message={"Lower ups exercise (10)"} points={profile.exerciseCount}/>
                        <SideTaskPoints message={"Swim for hour"} points={20}/>
                        <SideTaskPoints message={"Do skipping (100)"} points={20}/>
                        <SideTaskPoints message={"Go hiking"} points={20}/>
                        </>}
                         </div>
                       </div>
                   </div>
    )
}