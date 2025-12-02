import React from "react";
import "../assets/styles/image.css";
import cow from "../assets/images/cow.png";
import cowpointer from "../assets/cursor/1.png";

function Image(props){
    return(
        <div className="cow-container"style={{top:props.top , left:props.left}} >
            <img src={cow} onClick={props.changeplaystate}  className="cow-image" style={{opacity: props.statecheck===true? "60%":"100%" , cursor: props.cplay ? `url(${cowpointer}),auto`:"auto"}}/>
        </div>
    )
}
export default Image; 