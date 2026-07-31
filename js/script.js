




// const body = document.body;
//    if (localStorage.getItem("theme") === "dark")
//     {
//         body.classList.add("dark");
//     } 

//   function toggleMode() {
//     body.classList.toggle("dark");

//     localStorage.setItem("theme", body.classList.contains("dark") ? "dark" : "light");

//     if(body.classList.contains("dark")){
    
//         document.getElementById('head').innerHTML = '<i class="fa-solid fa-sun"></i>'

//     }else{
//         document.getElementById('head').innerHTML ='<i class="fa-solid fa-moon"></i>'
//     }
  
// }


// Light / Dark Mode
const themeButton = document.querySelector('.theme-button');
themeButton.addEventListener('click',()=>{
    document.body.classList.toggle('dark')
})


/* Navbar button */
const navbtn = document.querySelector('.menu-button');

navbtn.addEventListener('click',()=>{
    document.body.classList.toggle("sidebar-hidden")
})
