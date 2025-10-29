const addUserBtn = document.getElementById("addUserBtn");
const userList = document.getElementById("userList");

addUserBtn.addEventListener("click", () => {
  const userName = prompt("Enter new user name:");
  if (userName) {
    const li = document.createElement("li");
    li.textContent = userName;
    userList.appendChild(li);
  }
});
