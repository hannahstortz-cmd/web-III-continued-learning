const minTransform = 32;
const maxTransform = 0;
const startThreshold = 5;

 document.addEventListener("DOMContentLoaded", (event) => {
  gsap.registerPlugin(ScrollTrigger)
  
  const images = document.querySelectorAll('.wavy-box img');

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: ".soda-background-section",
      start: "top top",
      end: "+=1000",
      scrub: 1,
      pin: true
    }
  });

  function wavePath(level) {
    const points = ["0% 100%"];
    const amplitude = 4;
    const segments = 45;

    for (let i = 0; i <= segments; i++) {
        const x = (i / segments) * 100;
        const y = level + Math.sin((i / segments) * Math.PI * 2) * amplitude;

        points.push(`${x}% ${y}%`);
    }

    points.push("100% 100%");

    return `polygon(${points.join(", ")})`;
}

  images.forEach((img) => {
    gsap.set(img, {
        clipPath: wavePath(105)
    });

    tl.to(img, {
        clipPath: wavePath(-5),
        duration: 1,
        ease: "none"
    });
});

 });

let transform = minTransform;

function rotate(angle) {
const image = document.querySelector('.image-container img');
    let transformString = 'rotate(' + angle + 'deg)';

    const progress = 1 - angle / minTransform;

    const startScale = 0.87;
    const endScale = 0.42;

    const scale = startScale + (endScale - startScale) * progress;
    const offsetY = 100 * (1 - progress);

   image.style.transform = `
    translateY(${offsetY}px)
    rotate(${angle}deg)
    scale(${scale})
`;
const overlay = document.querySelector(".container");
const orange = document.querySelector(".hero-image");

const overlayBox = overlay.getBoundingClientRect();
const orangeBox = orange.getBoundingClientRect();

const left = Math.max(0, orangeBox.left - overlayBox.left);
const right = Math.max(0, overlayBox.right - orangeBox.right);
const bottom = Math.max(0, overlayBox.bottom - orangeBox.bottom);

const remaining = 1 - progress;
const radius = 30 * remaining;

overlay.style.clipPath = `
    inset(
        -200px
        ${right * remaining}px
        ${bottom * remaining}px
        ${left * remaining}px
        round 0 0 ${radius}px ${radius}px
    )
`;
}

function trackScrollPosition(e) {
    const step = window.scrollY;

    if (step <= startThreshold) {
        rotate(minTransform);
        return;
    }

    transform = minTransform - (step - startThreshold) * 0.035;

    if (transform >= minTransform) {
        transform = minTransform;
    } else if (transform <= maxTransform) {
        transform = maxTransform;
    }

    rotate(transform);
}

window.addEventListener("resize", trackScrollPosition);
window.addEventListener("load", trackScrollPosition);

document.addEventListener("DOMContentLoaded", function() {
    trackScrollPosition();
    document.addEventListener('scroll', trackScrollPosition, false);
});