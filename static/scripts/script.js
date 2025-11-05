var biggestIndex = 1;
const headBar = document.querySelector(".headBar")

function updateTime() {
    var currentTime = new Date().toLocaleString();
    var timeText = document.getElementById("timeElement")
    timeText.innerHTML = currentTime
}
setInterval(updateTime, 1000)

// Make the DIV element draggable:
const windows = document.querySelectorAll(".window")
windows.forEach(window => {
    dragElement(window);
})

function dragElement(elmnt) {
  var pos1 = 0, pos2 = 0, pos3 = 0, pos4 = 0;
  if (document.getElementById(elmnt.id + "Handle")) {
    // if present, the header is where you move the DIV from:
    document.getElementById(elmnt.id + "Handle").addEventListener('mousedown', dragMouseDown);
  } else {
    // otherwise, move the DIV from anywhere inside the DIV:
    elmnt.addEventListener('mousedown', dragMouseDown);
  }

  function dragMouseDown(e) {
    e.preventDefault();

    // Remove transform and convert to absolute positioning
    var computedStyle = window.getComputedStyle(elmnt);
    if (computedStyle.transform && computedStyle.transform !== 'none') {
      var rect = elmnt.getBoundingClientRect();
      elmnt.style.transform = 'none';
      elmnt.style.left = rect.left + 'px';
      elmnt.style.top = rect.top + 'px';
    }

    // get the mouse cursor position at startup:
    pos3 = e.clientX;
    pos4 = e.clientY;
    document.addEventListener('mouseup', closeDragElement);
    // call a function whenever the cursor moves:
    document.addEventListener('mousemove', elementDrag);
  }

  function elementDrag(e) {
    e.preventDefault();
    // calculate the new cursor position:
    pos1 = pos3 - e.clientX;
    pos2 = pos4 - e.clientY;
    pos3 = e.clientX;
    pos4 = e.clientY;
    // set the element's new position:
    elmnt.style.top = (elmnt.offsetTop - pos2) + "px";
    elmnt.style.left = (elmnt.offsetLeft - pos1) + "px";
  }

  function closeDragElement() {
    // stop moving when mouse button is released:
    document.removeEventListener('mouseup', closeDragElement);
    document.removeEventListener('mousemove', elementDrag);
  }
}

const closeWindowBtns = document.querySelectorAll(".closeWindowBtn")

closeWindowBtns.forEach(btn => {
    btn.addEventListener("click", function(){
        var windowName = btn.id.slice(0,-5)
        var window = document.querySelector("#" + windowName)
        console.log(windowName)
        if (window){
            closeWindow(window)
        }
    })
})

function closeWindow(element){
    element.style.display = "none"
}

function openWindow(element){
    element.style.display = "block"
    biggestIndex++;
    element.style.zIndex = biggestIndex;
    headBar.style.zIndex = biggestIndex + 1;
}

var selected_icon = undefined;

const desktopApps = document.querySelectorAll(".desktopApp")
desktopApps.forEach(app => {
    app.addEventListener("click", function(){
        appWindow = document.querySelector("#" + app.id + "Window")
        console.log("#" + app.id + "Window")
        openWindow(appWindow)
    })
})

function addWindowTapHandling(element){
  element.addEventListener("mousedown", () => {
    handleWindowTap(element)
  })
}

function handleWindowTap(element){
  biggestIndex ++;
  element.style.zIndex = biggestIndex;
  headBar.style.zIndex = biggestIndex + 1;
}

windows.forEach(window => {
  addWindowTapHandling(window)
})