var moved = document.querySelector(".bibi-justify");
var cross = document.querySelector(".bibi-x");

var screenWidth = window.innerWidth;
var slideValue = screenWidth <= 768 ? "50vw" : "21vw";

var tl = gsap.timeline({ paused: true });

tl.to("#move", {
    x: slideValue,
    duration: 0.4
});

moved.addEventListener("click", function () {
    tl.play();
});
cross.addEventListener("click", function () {
    tl.reverse();
});

var tlt = gsap.timeline();

tlt.from(".bibi-justify , #h-0 , .div-4",{
    y:-100,
    duration:0.4,
    opacity:0,
    stagger:0.4,
    ease: "none"
})
tlt.from("#a-1 , #a-2 , #a-3 , #a-4 , #a-5",{
    y:-30,
    duration:0.4,
    opacity:0,
    stagger:0.1
})

tlt.from("span",{
    x:-0,
    opacity:0,
    duration:0.2,
    stagger:0.1
})


const cursor = document.querySelector(".cursor");

window.addEventListener("mousemove", function (e) {
  gsap.to(cursor, {
    x: e.clientX,
    y: e.clientY,
    duration: 0.2,
  });
});


    function changeImage(thumb) {
      const main = document.getElementById("mainImage");
      main.src = thumb.src;

      document.querySelectorAll('.thumb').forEach(img => img.classList.remove('active'));
      thumb.classList.add('active');
    }