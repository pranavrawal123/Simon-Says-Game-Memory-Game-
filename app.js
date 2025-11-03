let game_seq = [];
let user_seq = [];

let btns = ["yellow","red","purple","green"]

let game_started = false;
let level = 0 ;
let h2 = document.querySelector("h2");


document.addEventListener ("keypress", function(){
    if(game_started == false){
        game_started = true;
        console.log ("Heyy game was sharted");
        levelup();
    }
});


function gameflash (btn){
    btn.classList.add("flash");
    setTimeout(function () {
        btn.classList.remove("flash");
    }, 250);
    
}


function userFlash (btn){
    btn.classList.add("userflash");
    setTimeout(function () {
        btn.classList.remove("userflash");
    }, 250);
    
}


function levelup(){
    user_seq = [];
    level++;
    h2.innerText = `level ${level}`;
    let randomidx =  Math.floor(Math.random () * 4);
    console.log(randomidx);
    let randcolor = btns[randomidx];
    let randbtn = document.querySelector(`.${randcolor}`);

    game_seq.push(randcolor);
    console.log(game_seq);
     gameflash(randbtn);


}


function checkAns (idx){
    // console.log(`corrent level :${level}`);
    

    if(user_seq[idx] == game_seq[idx]) {
        if(user_seq.length == game_seq.length){
            setTimeout(levelup, 1000);
        }
    } else {
        h2.innerHTML = `Game is Over! Your Score was <b>${level}</b> <br>Press any key to start game`;
        document.querySelector("body").style.backgroundColor = "red";
        setTimeout(function (){
            document.querySelector("body").style.backgroundColor ="white";
        },150 );
        reset();
    }
}

function btnpress (){
    let btn =  this;
    userFlash(btn);

     userColor = btn.getAttribute("id");
     user_seq.push(userColor);
    checkAns(user_seq.length-1);
}


let allbtns = document.querySelectorAll(".btn");
for(btn of allbtns ) {
    btn.addEventListener("click",btnpress);
}

function reset () {
    game_started =  false;
    game_seq = [];
    user_seq = [];
    level = 0 ;
}