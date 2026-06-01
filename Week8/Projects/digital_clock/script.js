
function updateClock(){

    // Create Date object
    let now = new Date();

    // Get hours, minutes, seconds
    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();

    // Add leading zero
    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;
    seconds = seconds < 10 ? "0" + seconds : seconds;

    // Combine time
    let time = hours + ":" + minutes + ":" + seconds;

    // Update DOM
    document.getElementById("clock").innerHTML = time;
}

// Run every second
setInterval(updateClock, 1000);

// Run immediately when page loads
updateClock();