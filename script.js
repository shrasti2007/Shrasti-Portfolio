/ Current Time
function showTime() {
    let time = new Date();
    document.getElementById("clock").innerHTML =
        time.toLocaleTimeString();
}

setInterval(showTime, 1000);

// Back To Top
document.getElementById("topBtn").onclick = function() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
};