let buttons = document.querySelectorAll("button");
let answers = document.querySelectorAll("section > p");
answers.forEach((element)=>{
    element.classList.add("display");
})
buttons.forEach((element,index)=>{
    element.addEventListener("click",()=>{
        answers[index].classList.toggle("display");
    })
})