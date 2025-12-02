import React from "react";
import "../assets/styles/start-pannel.css";
import VolumeUpIcon from '@mui/icons-material/VolumeUp';


function Startpannel( props){
    return(
        <div className="container" style={{display: props.gamestate===true ?"none" : null}}>
            <h1 className="game heading">Find The invisible Animal</h1>
            <p className="volume-message">  <VolumeUpIcon className="volumeicon" /> Please  Keep the volume audible to hear the tracker sound  </p>
            <div className="defioption"> 
                <p>Difficulty: </p>
                
                <select name="Difficulty" id = "difi" 
                onChange={(e)=>props.setDefficulty(e.target.value)}>
                    <option value="Easy">Easy</option>
                    <option value= "Medium">Medium</option>
                    <option value="Hard" >Hard</option>
                </select>

            </div>


            <button onClick={()=>{props.start() , props.startgame()}  }  className="startbutton">start</button>

        </div>
    )
}
export default Startpannel;