
document.querySelectorAll(".has-submenu").forEach(menu => {
  menu.addEventListener("click", () => {
    const submenu = menu.querySelector(".submenu");
    submenu.style.display =
      submenu.style.display === "block" ? "none" : "block";
  });
});

// Load html content dynamic
document.querySelectorAll("li[data-page]").forEach(item => {
  item.addEventListener("click", event => {
    event.stopPropagation(); 
    const page = item.getAttribute("data-page");

    fetch(page)
      .then(res => res.text())
      .then(data => {
        document.getElementById("content").innerHTML = data;
        
      })
      .catch(() => {
        document.getElementById("content").innerHTML =
          "<h2>Welcome to dashboard😊</h2>";
      });
  });
});

document.querySelectorAll("li[data-page1]").forEach(item => {
  item.addEventListener("click", event => {
    event.stopPropagation(); 
    const page = item.getAttribute("data-page1");

    fetch(page)
      .then(res => res.text())
      .then(data => {
        document.getElementById("content").innerHTML = data;
      })
      .catch(() => {
        document.getElementById("content").innerHTML =
          "<h2>Welcome to Report😊</h2>";
      });
  });
});

