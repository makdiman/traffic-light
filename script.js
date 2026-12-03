let boxes=document.querySelectorAll(".box");
let buttons=document.querySelectorAll(".btn");
let colors=["red","yellow","green"];
let heading=document.querySelector("h1");
buttons.forEach((button,index)=>{
    button.addEventListener("click",()=>{
        boxes.forEach((box,i)=>{
            box.style.backgroundColor="black";
        });
        boxes[index].style.backgroundColor=colors[index];
    });
});
let rst=document.querySelector("#rst");
rst.addEventListener("click",()=>{
     boxes.forEach((box,i)=>{
            box.style.backgroundColor="black";
        });
});
let all=document.querySelector("#all");
all.addEventListener("click",()=>{
     boxes.forEach((box,i)=>{
        boxes[i].style.backgroundColor=colors[i];
        });
})
let btnTgl=document.querySelector("#color-toggle");
let backColor="black";
btnTgl.addEventListener("click",()=>{
    if(backColor==="black"){
        document.body.style.backgroundColor="white";
        backColor="white";
        btnTgl.textContent="DARK";
    }
    else{
         document.body.style.backgroundColor=" rgb(14, 11, 11)";
         backColor="black";
         btnTgl.textContent="LIGHT";
    }
});
