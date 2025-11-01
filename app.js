let userscore=0;
let compscore=0;
let us=document.querySelector("#userscore");
let cs=document.querySelector("#comscore");
let mes=document.querySelector("#msg");
let userch=document.querySelector("#userch");
let comch=document.querySelector("#comch")
choices=document.querySelectorAll(".choice");
choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userchoice=choice.getAttribute("id");
        playgame(userchoice);

    })
})
const playgame=(userchoice)=>{

let compchoice=comchoice();
console.log("you chose", userchoice);
console.log("computer chose",compchoice);
if(userchoice==compchoice){
    msg.innerText="It was a draw! play again ";
    msg.style.backgroundColor=" #081B31";
}
else if((userchoice=="paper" && compchoice=="rock") 
    ||(userchoice=="scissors" && compchoice=="paper")
 || (userchoice=="rock" && compchoice=="scissors")){userscore++;
    
    console.log(`${userchoice} beats ${compchoice} You are winner`
    );
    console.log("Userscore is",userscore);

        msg.innerText=`Your ${userchoice} beats ${compchoice} You are winner`;
    msg.style.backgroundColor="green";
    us.innerText=userscore
 }
 else if((compchoice=="paper" && userchoice=="rock") 
    ||(compchoice=="scissors" && userchoice=="paper")
 || (compchoice=="rock" && userchoice=="scissors")){compscore++;
;
    console.log(`${compchoice} beats ${userchoice} You lost`);
    console.log("computer score is",compscore);
    msg.innerText=`${compchoice} beats your ${userchoice} You lost`;
    msg.style.backgroundColor="red";
cs.innerText=compscore;}
}

const comchoice=()=>{
    const options=["rock","paper","scissors"]
   const ranidx= Math.floor(Math.random()*3);
return options[ranidx];
}