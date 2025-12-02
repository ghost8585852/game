import React ,{useState, useRef, useEffect} from "react";
import Startpannel from "./components/start-pannel.jsx";
import "./App.css"
import Image from "./components/image.jsx";
import { use } from "react";
import beep1  from "/sounds/s1.mp3";
import beep2  from "/sounds/s2.mp3";
import beep3  from "/sounds/s3.mp3";
import beep4  from "/sounds/s4.mp3";
import beep5  from "/sounds/s5.mp3";
import beep6  from "/sounds/s6.mp3";
import cursor from "./assets/cursor/cursor.png";




function App(){

  const[mousepos,changemousepos]=useState({
    x:0,
    y:0
  });



  console.log(mousepos);

  const [play,setplay]=useState(false);

  const [Defficulty , changedefi]=useState("Easy");

  function changedefficulty(value){
    changedefi(value);
  }
  console.log("defficulty:" , Defficulty);



 




  function startgame(){
    setplay(true);
  }
  console.log(play);

  const [imageposition , changepos] =useState({
    x:50,
    y:10
  })

  function newposition(){
    changepos({
      x:Math.floor(Math.random()*90),
      y:Math.floor(Math.random()*90)
    });
    
  }
  console.log(imageposition);

  const audioRef= useRef(null);

  const sounds=[beep1,beep2,beep3,beep4,beep5,beep6];
  const [track,settrack] = useState(0);

  useEffect(()=>{
    if(play){
      audioRef.current = new Audio(sounds[track]);
      audioRef.current.loop=true;
      audioRef.current.playbackRate=1;
      audioRef.current.play();

      return()=>audioRef.current.pause();
    }
  },[play])

  useEffect(()=>{
    if(play){
      if(!audioRef.current) return;
      audioRef.current.src = sounds[track];
      audioRef.current.play()
    } 
  },[track]);


useEffect(()=>{
  if(!play) return;

  let intervaltime;

  if(Defficulty === "Easy"){
    intervaltime = 20000;
  }

  if(Defficulty==="Medium"){

   intervaltime = 15000;
  }

  if(Defficulty === "Hard"){
    intervaltime = 10000;
  }

  const interval = setInterval(()=>{
    newposition();
  },intervaltime);

  return()=> clearInterval(interval);
  


},[play,Defficulty]);






  function stop(){
    setplay(false);
    changepos({
      x:50,
      y:10
    })
  }
 return(

  <div className="area"  
  
  style={{cursor:play===true ? `url(${cursor}),auto`:"auto"}}
   
  onMouseMove={
    (e)=>{
     const bounds= e.currentTarget.getBoundingClientRect();
      const xprecent = ((e.clientX  -  bounds.left)/bounds.width) *100;
      const ypercent = ((e.clientY  -  bounds.top)/ bounds.height) *100;

      changemousepos({
        x:Math.floor(xprecent),
        y:Math.floor(ypercent)
      });

      const distance  = Math.sqrt(
        Math.pow(xprecent - imageposition.x,2)+
        Math.pow(ypercent - imageposition.y,2)
      );
      // console.log("distance:",Math.floor(distance),"%");

      const targetdistance= Math.floor(distance);
      console.log(targetdistance)



      if(targetdistance>=80){
        settrack(0);
      }
     
      else if(targetdistance>=70){
        settrack(1);
      }
      else if(targetdistance>=60){
        settrack(2);
      }
      else if(targetdistance>=50){
        settrack(3);
      }
      else if(targetdistance>=40){
        settrack(4);
      }
       else if(targetdistance>=30){
        settrack(4);
      }
        else if(targetdistance>=20){
        settrack(5);
      }
      else {
        settrack(5);
      }
    }
  }>

 

  <Startpannel  start={newposition} startgame={startgame} gamestate={play} setDefficulty={changedefficulty}/>

  < Image  
    top={imageposition.y + "%"}
    left = {imageposition.x + "%"}
    statecheck={play}
    changeplaystate={stop}
    cplay={play}
  />
   
  </div>

 )}

export default App;
