/* LOGIN ACCESS CHECK */
if(sessionStorage.getItem("anStorxEntryPassed") !== "true"){
 location.replace("customer-login.html");
}

/* MOBILE MENU */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click",()=>{
 navLinks.classList.toggle("open");
});

/* CLOSE MOBILE MENU */
navLinks.querySelectorAll("a").forEach(link=>{
 link.addEventListener("click",()=>{
  navLinks.classList.remove("open");
 });
});

/* SCROLL REVEAL */
const observer = new IntersectionObserver(entries=>{
 entries.forEach(entry=>{
  if(entry.isIntersecting){
   entry.target.classList.add("visible");
   observer.unobserve(entry.target);
  }
 });
},{threshold:0.12});

document.querySelectorAll(".reveal").forEach(element=>{
 observer.observe(element);
});
