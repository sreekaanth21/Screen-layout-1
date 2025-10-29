const addTagBtn = document.getElementById("addTagBtn");
const tagInput = document.getElementById("tagInput");
const tagList = document.getElementById("tagList");

addTagBtn.addEventListener("click", () => {
  const tagName = tagInput.value.trim();
  if (tagName) {
    const li = document.createElement("li");
    li.textContent = tagName;
    tagList.appendChild(li);
    tagInput.value = "";
  } else {
    alert("Please enter a tag name!");
  }
});
