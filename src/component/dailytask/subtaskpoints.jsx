import classes from "@/styles/home.module.css"
export default function Subtackpoints({message,points})
{
    return (
         <div className={classes.missionptr}>
            <p className={classes.missionName} >{message}</p><p className={classes.missionPoints}>{points} pt</p>
          </div>
    )
}