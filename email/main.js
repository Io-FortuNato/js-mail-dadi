// invitati alla festa

let list = ["carciofino@mail.com",
    "lestofante@mail.com",
    "surrogato@mail.com",];

    //richiesta email invitati 
 let userEmail = prompt("inserisci la tua email");

   // variabile per controllare
   let check = false;

   for (let i = 0; i < list.length; i++) {
    if (userEmail === list[i]) {
        check = true;
    }
   }

   if (check) {
    console.log("esito positivo accesso consentito");
   } else {
    console.log("esito negativo accesso negato");
   }