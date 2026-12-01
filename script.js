
window.addEventListener("scroll", () => {
    const scrollTop = document.documentElement.scrollTop || document.body.scrollTop;
    const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    const bar = document.getElementById("progress-bar");
    if (bar) {
        bar.style.width = progress + "%";
    }
});


const quoteBtn = document.getElementById("quote-btn");
const quoteBox = document.getElementById("quote-box");

if (quoteBtn && quoteBox) {
    const quotes = [
        '"You are the brightest part of my day, like sunlight after rain."',
        '"Take your time—even slow afternoons bloom into something lovely."',
        '"Keep a camcorder mindset: notice the small, sweet moments."',
        '"Rainy days are just an excuse for piano music and a good book."',
        '"Soft skies, pastel ribbons, and chasing your biggest dreams ౨ৎ"'
    ];

    quoteBtn.addEventListener("click", () => {
        const randomIndex = Math.floor(Math.random() * quotes.length);
        quoteBox.textContent = quotes[randomIndex];
    });
}


const surpriseBtn = document.getElementById("surprise-btn");
const surpriseText = document.getElementById("surprise-text");

if (surpriseBtn && surpriseText) {
    surpriseBtn.addEventListener("click", () => {
        const isHidden = surpriseText.style.display === "none";
        surpriseText.style.display = isHidden ? "block" : "none";
        surpriseBtn.textContent = isHidden ? "Hide Note ౨ৎ" : "Open Secret Note ✉";
    });
}