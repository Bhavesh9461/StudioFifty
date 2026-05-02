let anim = document.querySelector(".anim");

gsap.to(anim, {
  xPercent: -50,
  duration: 10,
  repeat: -1,
  ease: "none"
});