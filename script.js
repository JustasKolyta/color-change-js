const grandParent = document.getElementById("grandParent");
const parent = document.getElementById("parent");
const child = document.getElementById("child");



grandParent.addEventListener("click",e=>{
    e.stopPropagation()//stops the bubbling,capturing
    console.log("grandparent");
    
},
//{capture : true }); 


parent.addEventListener("click",e=>{
    parent.style.backgroundColor="red";
},
//{capture : true }
))


child.addEventListener("click",e=>{
    console.log("child");
    child.style.backgroundColor="red";
    
},
//{capture : true }
); 

