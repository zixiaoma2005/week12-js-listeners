window.addEventListener("load", function() {
    console.log("Hi")

    var video = document.querySelector("#player1");

    document.querySelector("#play").addEventListener("click", function() {
        console.log("Play Video");
        video.play();
    });

    document.querySelector("#pause").addEventListener("click", function() {
        console.log("Pause Video");
        video.pause();
    });
})
