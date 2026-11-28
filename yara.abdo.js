// تاريخ الخطوبة: 21 ديسمبر 2026 الساعة 4:49 مساءً
const eventDate = "2026-12-21T16:49:00";

const whatsappNumber = "201018266344";

// العد التنازلي
function countdown() {

    const target = new Date(eventDate).getTime();
    const now = new Date().getTime();

    const difference = target - now;

    if (difference <= 0) {
        ["days", "hours", "minutes", "seconds"].forEach(id => {
            document.getElementById(id).innerText = "00";
        });
        return;
    }

    const days = Math.floor(
        difference / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (difference % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (difference % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (difference % (1000 * 60)) / 1000
    );

    document.getElementById("days").innerText = days;
    document.getElementById("hours").innerText = hours;
    document.getElementById("minutes").innerText = minutes;
    document.getElementById("seconds").innerText = seconds;

}

setInterval(countdown, 1000);
countdown();


// تشغيل الموسيقى

const music = document.getElementById("backgroundMusic");
const musicButton = document.getElementById("musicButton");

musicButton.addEventListener("click", function() {

    if (music.paused) {

        music.play()
            .then(() => {
                musicButton.innerText = "♫ إيقاف الموسيقى";
            })
            .catch(() => {
                alert("تأكد من وجود ملف music.mp3");
            });

    } else {

        music.pause();
        musicButton.innerText = "♫ تشغيل الموسيقى";

    }

});


// تأكيد الحضور على واتساب

document.getElementById("rsvpForm")
.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("guestName").value;
    const count = document.getElementById("guestCount").value;

    const message =
        "تأكيد حضور الخطوبة ❤️\n" +
        "الاسم: " + name + "\n" +
        "عدد الحضور: " + count;

    const url =
        "https://wa.me/" + whatsappNumber +
        "?text=" + encodeURIComponent(message);

    window.open(url, "_blank");

});