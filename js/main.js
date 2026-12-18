const currentYear = new Date().getFullYear();
document.querySelectorAll("[data-year]").forEach(element => {
    element.textContent = " - " + currentYear;
});

// Select every element in the nav menu
var menuElements = document.querySelectorAll("header nav ul li");

// Add event listeners to each menu element and execute a function to scroll to the corresponding section when clicked.
[...menuElements].forEach(menuElement => {
    menuElement.addEventListener("click", () =>{
        selectElement(menuElement);
        let targetID = menuElement.id.replace("menu-", "");
        scrollToElementVerticalPosition(targetID);
    })
});
/**
 * selectElement function
 * This function removes the selected class from all menu elements and adds it to the element that was clicked.
 * @param {HTMLElement} e 
 */
function selectElement(e) {
    menuElements.forEach(menuElement => {
        menuElement.classList.remove("selected");
    });
    e.classList.add("selected");
}
/**
 * ScrollToElement function
 * This function scrolls to the element with the id that is passed as a parameter.
 * @param {HTMLElement} e 
 */
function scrollToElement(e) {
    document.getElementById(e).scrollIntoView();
}

function scrollToElementVerticalPosition(e){
    let element = document.getElementById(e);
    let elementPosition = element.getBoundingClientRect();
    let elementVerticalPosition = elementPosition.top;
    window.scrollBy({
        top: elementVerticalPosition,
        left: 0,
        behavior: 'smooth'
    });
}

const toolkit = document.querySelector(".toolkit");
const tools = toolkit.querySelectorAll("article");
const controls = document.createElement("div");
controls.className = "toolkit-controls";
controls.setAttribute("role", "group");
controls.setAttribute("aria-label", "Select a technology to see how I use it");

function showTool(index) {
    tools.forEach((tool, i) => {
        tool.hidden = i !== index;
        controls.children[i].setAttribute("aria-pressed", String(i === index));
    });
}

tools.forEach((tool, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = tool.querySelector("h3").textContent;
    button.setAttribute("aria-controls", tool.id);
    button.addEventListener("click", () => showTool(index));
    controls.append(button);
});
toolkit.before(controls);
showTool(0);
