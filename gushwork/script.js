/* =========================
   STICKY HEADER
========================= */

const topHeader = document.getElementById("topHeader");

window.addEventListener("scroll", () => {

  if(window.scrollY > window.innerHeight * 0.7){

    topHeader.classList.add("show");

  }else{

    topHeader.classList.remove("show");

  }

});

/* =========================
   IMAGE CAROUSEL
========================= */

const images = [

  "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200",

  "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200",

  "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200",

  "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200"

];

let currentIndex = 0;

const mainImage = document.getElementById("mainImage");

const thumbs = document.querySelectorAll(".thumb");

/* UPDATE IMAGE */

function updateImage(){

  mainImage.src = images[currentIndex];

  thumbs.forEach((thumb, index)=>{

    thumb.classList.remove("active");

    if(index === currentIndex){

      thumb.classList.add("active");

    }

  });

}

/* NEXT BUTTON */

document.getElementById("nextBtn")
.addEventListener("click", ()=>{

  currentIndex++;

  if(currentIndex >= images.length){

    currentIndex = 0;

  }

  updateImage();

});

/* PREV BUTTON */

document.getElementById("prevBtn")
.addEventListener("click", ()=>{

  currentIndex--;

  if(currentIndex < 0){

    currentIndex = images.length - 1;

  }

  updateImage();

});

/* THUMB CLICK */

thumbs.forEach((thumb, index)=>{

  thumb.addEventListener("click", ()=>{

    currentIndex = index;

    updateImage();

  });

});

/* =========================
   IMAGE ZOOM
========================= */

const lens = document.getElementById("zoomLens");

const zoomPreview = document.getElementById("zoomPreview");

mainImage.addEventListener("mouseenter", ()=>{

  lens.style.display = "block";
  zoomPreview.style.display = "block";

  zoomPreview.style.backgroundImage =
    `url(${mainImage.src})`;

});

mainImage.addEventListener("mouseleave", ()=>{

  lens.style.display = "none";
  zoomPreview.style.display = "none";

});

mainImage.addEventListener("mousemove", moveLens);

function moveLens(e){

  const rect = mainImage.getBoundingClientRect();

  let x = e.clientX - rect.left;
  let y = e.clientY - rect.top;

  x = x - lens.offsetWidth / 2;
  y = y - lens.offsetHeight / 2;

  if(x < 0) x = 0;
  if(y < 0) y = 0;

  if(x > mainImage.width - lens.offsetWidth){

    x = mainImage.width - lens.offsetWidth;

  }

  if(y > mainImage.height - lens.offsetHeight){

    y = mainImage.height - lens.offsetHeight;

  }

  lens.style.left = x + "px";
  lens.style.top = y + "px";

  const cx = zoomPreview.offsetWidth / lens.offsetWidth;
  const cy = zoomPreview.offsetHeight / lens.offsetHeight;

  zoomPreview.style.backgroundSize =
    (mainImage.width * cx) + "px " +
    (mainImage.height * cy) + "px";

  zoomPreview.style.backgroundPosition =
    "-" + (x * cx) + "px -" + (y * cy) + "px";

}