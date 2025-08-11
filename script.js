let notescont = document.querySelector(".notes")
let btn = document.querySelector(".btn")
 let notes = document.querySelectorAll(".inputbox")

 function shownotes(){
   notescont.innerHTML = localStorage.getItem("notes")
 }
 shownotes()
 function updstorage(){
    localStorage.setItem("notes",notescont.innerHTML)
 }

 btn.addEventListener( "click",function createnote(){
    // document.querySelector(".inputbox").style.display="block"
   let p = document.createElement("p")
 let delimg = document.createElement("img")
    p.className = "inputbox";
    p.setAttribute("contenteditable","true");
    delimg.src = "delete.png"
    notescont.appendChild(p).appendChild(delimg)

})
notescont.addEventListener("click",function(e){
    if(e.target.tagName === "IMG"){
        e.target.parentElement.remove()
        updstorage()
    }
    else if( e.target.tagName === "P"){
        notes = document.querySelectorAll(".inputbox")
        notes.forEach(nt => {
            nt.onkeyup = function(){
                updstorage()
            }
        })
    }

})
document.addEventListener("keydown",event =>{
    if(event.key === "Enter"){
        document.execCommand("insertLineBreak");
        event.preventDefault();
    }
})