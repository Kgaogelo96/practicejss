const button=document.getElementById("myButton");
const knowbutton=document.getElementById("knowbutton");
button.addEventListener("click",()=>{
    openlink(1)});
knowbutton.addEventListener("click",()=>{
    
    openlink(2)});
function openlink(num){
    if(num===1){
    window.location.href="https://www.linkedin.com/in/kgaogelo-mohlala-95106436b/";
    }
    else if(num===2){
    window.location.href="page.html";
    }
}