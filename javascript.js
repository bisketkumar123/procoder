var typed = new Typed(".highlight", {
    strings: [
        "Modern Web Technologies",
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Full Stack Development"
    ],
    typeSpeed: 50,
    backSpeed: 50,
    backDelay: 600,
    loop: true
});

let menuIcon = document.getElementById("menuIcon");
let menuList = document.getElementById("menuList");

menuList.style.maxHeight = "0px";

menuIcon.onclick = () => {
    if(menuList.style.maxHeight === "0px"){
        menuList.style.maxHeight = "250px";
        menuIcon.classList.replace("fa-bars", "fa-xmark"); // icon change
    } else {
        menuList.style.maxHeight = "0px";
        menuIcon.classList.replace("fa-xmark", "fa-bars"); // back to bars
    }
};








