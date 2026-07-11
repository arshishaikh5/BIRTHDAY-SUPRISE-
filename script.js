const effects = [
    "fromRight",
    "fromLeft",
    "fromBottom",
    "fromTop",
    "fromZoom",
    "fromRotate",
    "fromBottom"      // ← seventh slide ke liye
];


let currentSlide = 0;

const slides = document.querySelectorAll(".slide");

// Pehli slide show hogi
slides[currentSlide].classList.add("active");
slides[currentSlide].classList.add(effects[currentSlide]);

function nextSlide(){

    if(currentSlide >= slides.length-1){
        return;
    }

    const current = slides[currentSlide];

    // Previous animation classes hatao
    current.classList.remove(
        "fromRight",
        "fromLeft",
        "fromTop",
        "fromBottom",
        "fromZoom",
        "fromRotate"
    );

    current.classList.add("exit");

    setTimeout(()=>{

        current.classList.remove("active");
        current.classList.remove("exit");

        currentSlide++;

        slides[currentSlide].classList.add("active");

        slides[currentSlide].classList.add(
            effects[currentSlide]
        );

    },700);

}
/* ==========================
      FLOATING HEARTS
========================== */

function createHeart(){

    const heart=document.createElement("div");

    heart.innerHTML="❤";

    heart.className="heart";

    heart.style.left=Math.random()*100+"vw";

    heart.style.animationDuration=(4+Math.random()*4)+"s";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },8000);

}

setInterval(createHeart,1200);

/* ==========================
     CLICK HEART EFFECT
========================== */

document.addEventListener("click",function(e){

    const heart=document.createElement("div");

    heart.innerHTML="🤍";

    heart.className="clickHeart";

    heart.style.left=e.pageX+"px";

    heart.style.top=e.pageY+"px";

    document.body.appendChild(heart);

    setTimeout(()=>{
        heart.remove();
    },1200);

});