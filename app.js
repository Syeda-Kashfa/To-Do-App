let butn=document.getElementById("add");
let input=document.getElementById("input");
let list=document.getElementById("list");

butn.addEventListener("click", ()=>{
    list.innerHTML+=`<div class="main"><li>${input.value}</li><div class="btn"><button onclick="edit(this)" ><i class="fa-solid fa-pen-to-square" style="color: #10B981;"></i></button><button onclick="delet(this)"><i class="fa-solid fa-trash" style="color: #EF4444;"></i></button></div></div>`
;
input.value.className="btn"

    input.value="";
})

function edit(element){
    // console.log(element);
    element.addEventListener("click", ()=>{
       // console.log();
       
        let editText=element.parentNode.parentNode.children[0].innerText  
input.value=editText;
 
 })
       
}
function delet(element1){
    element1.addEventListener("click",()=>{
    element1.parentNode.parentNode.children[0].innerText="";
    //console.log(list);
    list.parentNode.children[0].className="dlt"        
    })

}