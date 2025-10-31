import classes from "@/styles/home.module.css"
export default function SideTaskPoints({message,points})
{
    return (
        <div className={classes.extraMissions}>
            <p className={classes.missionName} >{message}</p><p className={classes.missionPoints}>{points} pt</p>
        </div>
    )
}