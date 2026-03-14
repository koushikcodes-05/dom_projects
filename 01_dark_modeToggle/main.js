const btn = document.getElementById("toggleButton")

btn.addEventListener("click", ()=>{
    let bgDark = document.body.classList.toggle("dark")
    console.log(bgDark);
    
    // Assignment done ✌️
    bgDark ? btn.innerText = "Toggle light mode" : btn.innerText = "Toggle Dark mode"
    
})