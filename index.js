var nextE1 = document.getElementById("next");
var prevE1 = document.getElementById("prev");
var stepsE1 = document.querySelectorAll(".step")
// var progressbare1 =document.querySelectorAll(".progress-bar-back")

let currentchecked = 1;



nextE1.addEventListener("click", (e) => {
    console.log(e.target);
    currentchecked++;
    if (currentchecked > stepsE1.length) {
        currentchecked = stepsE1.length; // he check karte ki current checked step last step se zyada na ho
    }
    updatestepprogress()
})
prevE1.addEventListener("click", (e) => {
      console.log(e.target);
    currentchecked--;
    if (currentchecked < 1) {
        currentchecked = 1;
    }
    updatestepprogress();
});



function updatestepprogress() {
    stepsE1.forEach((step,idx)=>{ 
     if(idx<currentchecked){ 
        step.classList.add("checked")
        step.innerHTML = `
        <i class="ri-check-line"></i>
        <small>
        ${
        idx === 0?
         " Start "
        : idx === stepsE1.length - 1 
        ?"Final"
        :"Step" + idx
        }
        </small>
        `
     }else{ 
        step.classList.remove("checked")
        step.innerHTML= `
         <i class="ri-close-large-line"></i>

        `
     }

    })









// progremm barr
    const checkedNumber = document.querySelectorAll(".checked");
   var progressEl = document.querySelectorAll(".progress-bar-front")

    progressEl[0].style.width =
        ((checkedNumber.length - 1) / (stepsE1.length - 1)) * 100 + "%";

    if (checkedNumber.length === 1) {
        prevE1.disabled = true;
    } else if (checkedNumber.length === stepsE1.length) {
        nextE1.disabled = true;
    } else {
         prevE1.disabled = false;
        nextE1.disabled = false;
    }
}








console.warn("hi");



































































































































