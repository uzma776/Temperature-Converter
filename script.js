const C_temp = document.getElementById("c-temp");
const f_temp = document.getElementById("f-temp");
const k_temp = document.getElementById("k-temp");
C_temp.addEventListener("keydown", function(event){
    if(event.key ==="Enter"){
        f_temp.value = (Number(C_temp.value) * 9/5)+32
        k_temp.value = (Number(C_temp.value) + 273.15)   
    }
})
