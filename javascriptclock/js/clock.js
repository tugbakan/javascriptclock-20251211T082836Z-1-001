let name = prompt("Adınız nedir?");
document.getElementById("myName").innerHTML = name;

// Saat ve gün fonksiyonu
function showTime() {
    const now = new Date();

    let hour = now.getHours().toString().padStart(2, "0");
    let minute = now.getMinutes().toString().padStart(2, "0");
    let second = now.getSeconds().toString().padStart(2, "0");

    const days = ["Pazar", "Pazartesi", "Salı", "Çarşamba", "Perşembe", "Cuma", "Cumartesi"];
    let day = days[now.getDay()];

    document.getElementById("myClock").innerHTML = `${hour}:${minute}:${second} ${day}`;
}

// Her saniye saati güncelle
setInterval(showTime, 1000);