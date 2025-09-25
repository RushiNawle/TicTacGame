
let bgm=new Audio("music.mp3");
let gameover=new Audio("gameover.mp3");
let turn=new Audio("ting.mp3");
let isWin=false;
let t="X";
let gameFinished
// FUNCTION TO CHANGE TURN
const  changeTurn=()=>{
    
    return t==="X"?"0":"X";
}

// FUNCTION TO CHECK FOR A WIN
const checkWin=()=>{
    let boxText=document.getElementsByClassName("boxText");
let wins=[
    [0,1,2,],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
]
wins.forEach(e=>{
    if ((boxText[e[0]].innerText===boxText[e[1]].innerText)&&(boxText[e[2]].innerText==boxText[e[1]].innerText)&&(boxText[e[0]].innerText!=="")) {
        document.querySelector('.info').innerText=boxText[e[0]].innerText+" is WON"
        isWin=true;
        gameover.play();
        document.getElementById("img").style.opacity=10;
    }
})
}
// GAME LOGIC

let boxes=document.getElementsByClassName("box");
Array.from(boxes).forEach(ele=>{
    let boxText=ele.querySelector('.boxText');
    ele.addEventListener('click',()=>{
        if (!isWin&&boxText.innerHTML=='') {  
            boxText.innerHTML=t;
            t=changeTurn();
            turn.play()
            checkWin();
            if (!isWin) {
                document.getElementsByClassName("info")[0].innerText="Turn For "+t;
            }  
        }else{
            alert("Game Is Over Just Click On Restart For New Game. Thank You..!!")
        }
    })
})
//  RESET BUTTON 
let reset=document.getElementById("reset");

reset.addEventListener('click' ,()=>{
    
    let btex=document.querySelectorAll('.boxText');
    Array.from(btex).forEach(e=>{
        e.innerText="";
        document.getElementById("img").style.opacity=0;
        t="X";
        document.getElementsByClassName("info")[0].innerText="Turn For "+t;
        isWin=false;
    })
})
