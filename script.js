let images = ["img1.jpg", "img2.jpg", "img3.jpg"];
let i = 0;

// سلايدر الصور
setInterval(() => {
    i = (i + 1) % images.length;
    document.getElementById("slide").src = images[i];
}, 2500);

// قلوب
setInterval(() => {
    let heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";

    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 5000);
}, 300);

// الرسائل + الفويس
function showMessage(type) {
    let text = "";

    let voice1 = document.getElementById("voice1");
    let voice2 = document.getElementById("voice2");

    if (type === 'msg1') {
        text = "kol sana w ante tyba wa 27na m3 b3d mmkn nkon mt5n2en 4wya bs dh mymn34 2le b3mlo dh leke حبيبتي السنة بتخلص وأنا بفتكر كل حاجة حلوة فيها وبلاقيكي في نصها كنتي الضحكة اللي بتيجي في عز ما أنا مخنوق والكلمة اللي بتهديني والحد اللي نفسي أحكيله يومي حتى لو مفيهوش حاجة تتحكي مش عايز من السنة الجديدة غير إنك تفضلي فيها وأشوفك مبسوطة وأكون أنا سبب من أسباب فرحتك كل سنة وانتي أحلى حاجة في حياتي. ❤️ ";
        voice1.currentTime = 0;
        voice1.play();
    } else {
        text = "5las b2a hya 4o8lana b7zr m3ake kol sana w ante tyba brdo mtftkre4 2ne bktb 34an m4 3arf 24el zorar la2 3eb 3lak❤️ ";
        voice2.currentTime = 0;
        voice2.play();
    }

    document.getElementById("popup-text").innerText = text;
    document.getElementById("popup").style.display = "block";
}

function closePopup() {
    document.getElementById("popup").style.display = "none";
}

// زرار الفويس الأساسي
function playVoice() {
    let audio = document.getElementById("voiceAudio");

    if (audio.paused) {
        audio.play();
    } else {
        audio.pause();
        audio.currentTime = 0;
    }
}
let song = document.getElementById("song");
let isPlaying = false;

function toggleMusic() {
    let btn = document.getElementById("musicBtn");

    if (isPlaying) {
        song.pause();
        btn.innerHTML = "click me plz;)";
    } else {
        song.play();
        btn.innerHTML = "close:(";
    }

    isPlaying = !isPlaying;
}
function checkPassword() {
    let pass = document.getElementById("passwordInput").value;

    if (pass === "15/9/2026") { // غير الباسورد هنا
        document.getElementById("passwordScreen").style.display = "none";
        document.getElementById("mainContent").style.display = "block";
    } else {
        alert("nsate youm bt3na wala eh😂");
    }
}