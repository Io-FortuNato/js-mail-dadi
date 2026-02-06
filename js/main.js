//dado giocatore
const player = Math.floor(Math.random() * 6) + 1;
console.log(player);

//dado computer 
const cpu = Math.floor(Math.random() * 6) + 1;
console.log(cpu);

if (player > cpu) {
    console.log("player win");
    } else if (player < cpu) {
     console.log("cpu win");
    } else {console.log("draw");
    }