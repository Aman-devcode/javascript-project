function gamestart() {
    let img1 = document.getElementById("img1");
    let img2 = document.getElementById("img2");

    //  animation start
    img1.classList.add("roll");
    img2.classList.add("roll");

    let dice1 = Math.floor(Math.random() * 6) + 1;
    let dice2 = Math.floor(Math.random() * 6) + 1;

    setTimeout(() => {

        //  image change AFTER animation
        img1.src = "Images/dice" + dice1 + ".png";
        img2.src = "Images/dice" + dice2 + ".png";

        // animation remove (next click ke liye)
        img1.classList.remove("roll");
        img2.classList.remove("roll");

        let result = document.getElementById("result");

        if (dice1 > dice2) {
            result.innerText = "Player 1 wins ";
        }
        else if (dice2 > dice1) {
            result.innerText = "Player 2 wins ";
        }
        else {
            result.innerText = "Match is Draw ";
        }

    }, 200); //  0.2 second delay
}