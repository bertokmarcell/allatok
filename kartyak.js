import { AllATLISTA } from "./adat";
import { allatmegjelenit, megjelenit } from "./kartya";
const articleelem=document.querySelector("article")
articleelem.innerHTML="";
AllATLISTA.forEach(function(allat,index){
    megjelenit(allat,index)
})