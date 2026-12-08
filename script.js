function showMessage() {
    const welcome = document.querySelector(".welcome");
    const gallery = document.getElementById("gallery");
    const surprise = document.getElementById("surprise");

    surprise.textContent =
        "You are one of my favourite reasons to smile. I love you, Yasaswi! ❤️";

    welcome.style.display = "none";
    gallery.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}