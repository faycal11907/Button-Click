let btn_1 = document.getElementById("b-1")
let btn_2 = document.getElementById("b-2")
let par = document.getElementById("p")
let num = 0;
if (num===0) {
    par.innerHTML = "you didn't click me"
}
btn_1.addEventListener("click", ()=>{
    num++
    par.innerHTML = "Times you clicked: "+num
    if (num >= 11) {
        par.innerHTML = "please restart"
    }
})
btn_2.addEventListener("click", ()=>{
    num = 0
    par.innerHTML = "you didn't click me"
})
