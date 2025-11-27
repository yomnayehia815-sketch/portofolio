let btn = document.querySelector("button")
let inp = document.querySelector("input[type='text']")
let check =document.querySelector("input[type='checkbox']")
let table = document.querySelector("table")
let rum = document.querySelector(".content")
let don = document.querySelector("form")
window.onload = () =>{
    if (localStorage.task == undefined) {
        localStorage.task = "";
    }else{
          let arr =localStorage.task.split(",")

    arr.forEach(element => {
        if(element != ""){

            display(element)
        }
    });
   
    }


    intialize;
}

btn.addEventListener("click", (eo) => {
    eo.preventDefault()

   localStorage.task += inp.value+","
    display(inp.value)
    intialize()
    
})

function intialize() {
    inp.value= ""
    inp.focus();
}


table.addEventListener("click" , (eo) =>{
   if(eo.target.classList.contains("check")){
         eo.target.parentElement.nextElementSibling.classList.toggle("line")
         if(eo.target.parentElement.nextElementSibling.nextElementSibling.textContent == "progress"){
        eo.target.parentElement.nextElementSibling.nextElementSibling.textContent = "Completed!!! "
         }
    else{
        eo.target.parentElement.nextElementSibling.nextElementSibling.textContent = "progress"
    }
   }
   if(eo.target.classList.contains("fa-trash")){
        eo.target.parentElement.parentElement.remove()
        let str = eo.target.parentElement.previousElementSibling.previousElementSibling.textContent
        localStorage.task = localStorage.task.replace(str , "")
   }
})

function display(str) {
    document.querySelector("tbody").innerHTML += `
    <tr>
        <td>
             <input class="check" type="checkbox" name="" id="">
        </td>
         <td>${str}</td>
         <td>progress</td>
        <td><i class="fa-solid fa-trash"></i></td>
    </tr>
    `;
}

setInterval(() => {
    let num1 = Math.round(Math.random()*255)
    let num2 = Math.round(Math.random()*255)
    let num3 = Math.round(Math.random()*255)
    document.body.style.backgroundImage =`linear-gradient(150deg,rgb( ${num1} , ${num3} ,${num2} ),rgb(${num2} , ${num1} ,${num3}))`
    rum.style.backgroundImage =`linear-gradient(150deg,rgb( ${num1} , ${num3} ,${num1} ),rgb(${num2} , ${num1} ,${num3}))`
    don.style.backgroundImage =`linear-gradient(150deg,rgb( ${num1} , ${num3} ,${num1} ),rgb(${num2} , ${num1} ,${num3}))`
 },1000)
