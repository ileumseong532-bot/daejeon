// script.js

const tabs =
document.querySelectorAll(
".tab-menu button"
);

tabs.forEach((tab)=>{

  tab.addEventListener("click",()=>{

    tabs.forEach((btn)=>{

      btn.classList.remove("active");

    });

    tab.classList.add("active");

  });

});