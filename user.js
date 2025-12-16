let boxes=document.querySelectorAll(".box");
let resetbtn = document.querySelector(".resetgame");
let msgcontainer=document.querySelector(".msg-container");
let msg=document.querySelector("#msg");
let playagainbtn=document.querySelector("#playagain");
let player0val=document.querySelector(".player0");
let player1val=document.querySelector(".playerx");
let p1=prompt("ENTER THE PLAYER O NAME ");
let p2=prompt("ENTER THE PLAYER X NAME ");

player0val.innerText=` PLAYER O  : ${p1}`;
player1val.innerText=` PLAYER X  : ${p2}`;

let turn0 = true ; // Turn for 0 and x
let count=0;
let winpattern = [
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
// to make clickable button 
boxes.forEach((box)=>{
    box.addEventListener("click" ,()=>{
        if(turn0){
            box.innerText = "0";
            turn0=false;
        }
        else{
            box.innerText = "X" ;
            turn0=true;
        }
        box.disabled=true;
        count++;
        let iswinner=checkwinner();
        if (count===9 && ! iswinner){
            gamedraw();

        }
    });
});
const gamedraw=()=>{
    msg.innerText=`OOPs Game Drawn `;
    msgcontainer.classList.remove("hide");
    disabledboxes();
};
const disabledboxes=()=>{
    for(let box of boxes){
        box.disabled=true;

    }
};
const enableboxes = ()=>{
    for (let box of boxes){
        box.disabled=false ;
        box.innerText="";
    }
};



const showwinner=(winner,p1,p2)=>{
    msgcontainer.classList.remove("hide");
    if(winner==0){
        if(p1 !="" && p1!==null ){
            msg.innerText=`Congratulation Winner is ${p1}`;

        }
        else{
            msg.innerText=`Congratulation Winner is ${winner}`;
        }
         
    }
    else{
        if( p2 !="" && p2!==null ){
             msg.innerText=`Congratulation Winner is ${p2}`;
        }
        else{
            msg.innerText=`Congratulation Winner is ${winner}`;

        }
    }
    //msg.innerText=`Congratulation Winner is ${winner}`;
    
    disabledboxes();


};
const resetgame =()=>{
    turn0 =true ;
    count=0;
    enableboxes();
    msgcontainer.classList.add("hide");

}

const checkwinner=()=>{
    for(let pattern of winpattern){
        let pos1=boxes[pattern[0]].innerText;
        let pos2=boxes[pattern[1]].innerText;
        let pos3=boxes[pattern[2]].innerText;
        if (pos1 !="" && pos1 !="" && pos2 !="" ){
            if( pos1 === pos2 && pos2 === pos3){
                showwinner(pos1,p1,p2);
                return true ;



            } 
        }
       
        
    }

};

playagainbtn.addEventListener("click",resetgame);
resetbtn.addEventListener("click",resetgame);
