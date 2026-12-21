console.log("Welcome to Yathin Nadendla's Portfolio!");

document.querySelectorAll('nav a').forEach(link => {
    link.addEventListener('click', function () {
        console.log("Navigating to " + this.textContent);
    });
});