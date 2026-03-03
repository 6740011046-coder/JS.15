const tabsContainer = document.getElementById("tabs");
const content = document.getElementById("content");
const addBtn = document.getElementById("addTab");

let tabCount = 2;

function setActiveTab(tab) {
  document.querySelectorAll(".tab").forEach(t =>
    t.classList.remove("active")
  );

  tab.classList.add("active");
  content.textContent = tab.dataset.content;
}


tabsContainer.addEventListener("click", function (e) {
  if (e.target.classList.contains("tab")) {
    setActiveTab(e.target);
  }
});

addBtn.addEventListener("click", function () {
  tabCount++;

  const newTab = document.createElement("div");
  newTab.className = "tab";
  newTab.textContent = "Tab " + tabCount;
  newTab.dataset.content =
    "This is content for Tab " + tabCount + ".";

  tabsContainer.insertBefore(newTab, addBtn);

  setActiveTab(newTab);
});