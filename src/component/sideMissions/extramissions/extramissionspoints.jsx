import classes from "@/styles/home.module.css"
export default function ExtraMissionsPoints({message,points})
{
    return (
        <div className={classes.extraMissions}>
          <p className={classes.missionName} >{message}</p><p className={classes.missionPoints}>{points}&nbsp;   pt</p>
        </div>
    )
}