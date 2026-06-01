 // Select elements
        let countText = document.getElementById("count");

        let increaseBtn = document.getElementById("increaseBtn");
        let decreaseBtn = document.getElementById("decreaseBtn");
        let resetBtn = document.getElementById("resetBtn");

        // Counter variable
        let count = 0;

        // Increase
        increaseBtn.addEventListener("click", function () {
            count++;
            countText.innerText = count;
        });

        // Decrease
        decreaseBtn.addEventListener("click", function () {
            count--;
            countText.innerText = count;
        });

        // Reset
        resetBtn.addEventListener("click", function () {
            count = 0;
            countText.innerText = count;
        });