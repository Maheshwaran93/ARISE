import classes from "@/styles/home.module.css";
export default function BasicFoundation()
{
    return (
        <div className={classes.basicFoundationDetails} >
                <p >Participating in this exercise or completing this mission will improve your:</p>
                <div className={classes.basicFoundationpoints}>
                  <p>Strength & Stamina</p>
                  <p>Stress Reduction</p>
                  <p>Health & Productivity</p>
                  <p>Creative Thinking</p>
                  <p>Time Efficiency</p>
                </div>
                <p>These foundations are designed to help you stay mentally and physically strong</p>
               </div>
          
    )
}