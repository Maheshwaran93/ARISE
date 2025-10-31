import Image from "next/image"
import classes from "@/styles/home.module.css"
import Dumbbell from "@/images/Dumbbell.png"
import Exercise from "@/images/Exercise.png"
import Brain from "@/images/Brain.png"
export default function StatusBoard({profile})
{
    return (
        <div className={classes.statusBoard}>
        <div className={classes.measureMeter}>
           <Image src={Dumbbell} width={45} height={45}></Image>
           <p className={classes.scorePoints}>{profile.basicFoundation.strengthPoints}</p>
           <Image style={{marginLeft:'10px'}}src={profile.status=="increased"?"/increase.png":"/decrease.png"} alt="My Image" width={40} height={40} />
        </div>
        <div className={classes.measureMeter}>
          <Image src={Exercise} width={45} height={45}></Image>
          <p className={classes.scorePoints}>{profile.basicFoundation.staminaPoints}</p>
          <Image style={{marginLeft:'10px'}}src={profile.status=="increased"?"/increase.png":"/decrease.png"} alt="My Image" width={40} height={40} />

        </div>
        <div className={classes.measureMeter}>
           <Image src={Brain} width={45} height={45}></Image>
           <p className={classes.scorePoints}>{profile.basicFoundation.brainPoints}</p>
           <Image style={{marginLeft:'10px'}}src={profile.status=="increased"?"/increase.png":"/decrease.png"} alt="My Image" width={40} height={40} />

        </div>
   </div>
    )
}