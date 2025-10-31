import classes from "@/styles/home.module.css"
export default function Level({profile})
{
    const progressBarWidth = (profile.currentXP / profile.maxXP) * 725;

    return (
        <div className={classes.level}>
                  <p  className={classes.currentlevel}>Level {profile.level}</p>
                  <div    className={classes.levelBar}></div>
                  <div style={{ width: `${progressBarWidth}px` }} className={classes.levelStatus}></div>
                  <p className={classes.XPpoints}>{profile.currentXP}/{profile.maxXP}</p>
         </div>
    )
}