const swipeBtn = document.getElementById("swipe-btn");
const swipeContainer = document.querySelector(".swipe-container");

let isDragging = false;

function startDrag(){
    isDragging = true;
}

swipeBtn.addEventListener("mousedown", startDrag);
swipeBtn.addEventListener("touchstart", startDrag);

function moveDrag(e){

    if(!isDragging) return;

    const rect =
        swipeContainer.getBoundingClientRect();

    let clientX =
        e.touches ? e.touches[0].clientX : e.clientX;

    let newLeft =
        clientX - rect.left - 32;

    const max =
        swipeContainer.offsetWidth - 65;

    if(newLeft < 0) newLeft = 0;
    if(newLeft > max) newLeft = max;

    swipeBtn.style.left = newLeft + "px";
}

document.addEventListener("mousemove", moveDrag);
document.addEventListener("touchmove", moveDrag);

function endDrag(){

    if(!isDragging) return;

    isDragging = false;

    const currentLeft =
        parseInt(swipeBtn.style.left || 0);

    if(currentLeft > 200){

        unlockBirthday();

    }else{

        swipeBtn.style.left = "0px";
    }
}

document.addEventListener("mouseup", endDrag);
document.addEventListener("touchend", endDrag);

function endDrag(){

    if(!isDragging) return;

    isDragging = false;

    const currentLeft =
        parseInt(swipeBtn.style.left || 0);

    if(currentLeft > 220){
        unlockBirthday();
    }
    else{
        swipeBtn.style.left = "0px";
    }
}
function unlockBirthday(){

    const day =
        document.getElementById("day").value;

    const month =
        document.getElementById("month").value;

    const enteredBirthday =
        day + "/" + month;

    const correctBirthday =
        "07/06";   // change later

    if(enteredBirthday === correctBirthday){

        swipeBtn.classList.add("unlock-success");

        confetti({
            particleCount:200,
            spread:120,
            origin:{ y:0.6 }
        });

        setTimeout(()=>{
            window.location.href = "pages/surprise.html";
        },2000);

    }else{

        alert("❌ Wrong Birthday");

        swipeBtn.style.left = "0px";
    }
}