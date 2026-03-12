import { AllATLISTA } from "./adat.js";
import { allatmegjelenit, megjelenit } from "./kartya.js";
import { rendezok } from "./fugvenyek.js";

allatmegjelenit(AllATLISTA); // kiírja az összes állatot
rendezok(AllATLISTA); // gombok működnek
const szurogombok = document.querySelectorAll(".text-center button");
console.log(szurogombok)
szurogombok.forEach(function(buttonelem){
    buttonelem.addEventListener("click",function(event){
        console.log(event.target.innerText);
        let szuro=event.target.innerText;
        const result=AllATLISTA.filter(function(a){
            return a.tipus==szuro;

        })
        console.log(result)
        allatmegjelenit(result)
    })
})

/*
for(let index = 0; index < AllATLISTA.length; index++){
    megjelenit(AllATLISTA[index]);
}*/