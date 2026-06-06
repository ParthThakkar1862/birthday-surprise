/* -------------------------
   Typing Animation
-------------------------- */

const text =
"❤️ You are special, loved and appreciated every day ❤️";

let index = 0;

function typeText(){

    if(index < text.length){

        document.getElementById("typing").innerHTML +=
        text.charAt(index);

        index++;

        setTimeout(typeText,80);
    }
}

typeText();


/* -------------------------
   Floating Hearts
-------------------------- */

setInterval(()=>{

    const heart =
    document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left =
    Math.random()*100 + "vw";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },6000);

},400);


/* -------------------------
   Simple Fireworks
-------------------------- */

const canvas =
document.getElementById("fireworks");

const ctx =
canvas.getContext("2d");

canvas.width =
window.innerWidth;

canvas.height =
window.innerHeight;

let particles = [];

function createFirework(){

    const x =
    Math.random()*canvas.width;

    const y =
    Math.random()*canvas.height/2;

    for(let i=0;i<40;i++){

        particles.push({

            x:x,
            y:y,

            dx:(Math.random()-0.5)*8,
            dy:(Math.random()-0.5)*8,

            life:100

        });
    }
}

function animate(){

    ctx.clearRect(
        0,
        0,
        canvas.width,
        canvas.height
    );

    particles.forEach((p,index)=>{

        p.x += p.dx;
        p.y += p.dy;

        p.life--;

        ctx.beginPath();

        ctx.arc(
            p.x,
            p.y,
            3,
            0,
            Math.PI*2
        );

        ctx.fillStyle =
        `hsl(${p.life*3},100%,60%)`;

        ctx.fill();

        if(p.life <= 0){

            particles.splice(index,1);
        }
    });

    requestAnimationFrame(
        animate
    );
}

animate();

setInterval(
    createFirework,
    1000
);