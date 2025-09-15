let btn_1 = document.getElementById("b-1")
let btn_2 = document.getElementById("b-2")
let par = document.getElementById("p")
let num = 0;
if (num===0) {
    par.innerHTML = "You Didn't Click Me"
}
btn_1.addEventListener("click", ()=>{
    num++
    par.innerHTML = "Times You Clicked: "+num
    if (num >= 16) {
        par.innerHTML = "Please Restart"
    }
})
btn_2.addEventListener("click", ()=>{
    num = 0
    par.innerHTML = "You Didn't Click Me"
})
