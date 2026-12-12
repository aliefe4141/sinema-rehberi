
const turSecimi = document.getElementById("tur-secimi");
const filmFiltreleBtn = document.getElementById("film-filtrele-btn");
const filmKartlari = document.querySelectorAll(".film-karti");


if (filmFiltreleBtn) {
    filmFiltreleBtn.addEventListener("click", function () {
        const secilenTur = turSecimi.value; 

        filmKartlari.forEach(function (kart) {
            const kartTuru = kart.getAttribute("data-tur"); 

           
            if (secilenTur === "" || kartTuru === secilenTur) {
                kart.style.display = "block";
            } else {
                kart.style.display = "none";
            }
        });
    });
}


const ilSecimi = document.getElementById("il-secimi");
const ilceSecimi = document.getElementById("ilce-secimi");
const sinemaFilmSecimi = document.getElementById("film-secimi");
const sinemaFiltreleBtn = document.getElementById("sinema-filtrele-btn");
const sinemaKartlari = document.querySelectorAll(".sinema-karti");
const sonucBulunamadi = document.getElementById("sonuc-bulunamadi");

if (sinemaFiltreleBtn) {
    sinemaFiltreleBtn.addEventListener("click", function () {
        const secilenIl = ilSecimi.value;
        const secilenIlce = ilceSecimi.value;
        const secilenFilm = sinemaFilmSecimi.value;
        let gorunenKartSayisi = 0;

        sinemaKartlari.forEach(function (kart) {
            const kartIl = kart.getAttribute("data-il");
            const kartIlce = kart.getAttribute("data-ilce");
            const kartFilm = kart.getAttribute("data-film");

           
            const ilUygun = (secilenIl === "" || kartIl === secilenIl);
            const ilceUygun = (secilenIlce === "" || kartIlce === secilenIlce);
            const filmUygun = (secilenFilm === "" || kartFilm === secilenFilm);

            if (ilUygun && ilceUygun && filmUygun) {
                kart.style.display = "block";
                gorunenKartSayisi++;
            } else {
                kart.style.display = "none";
            }
        });

        
        if (gorunenKartSayisi === 0) {
            sonucBulunamadi.style.display = "block";
        } else {
            sonucBulunamadi.style.display = "none";
        }
    });
}



const degerlendirmeFormu = document.getElementById("degerlendirme-formu");
const formMesaj = document.getElementById("form-mesaj");

if (degerlendirmeFormu) {
    degerlendirmeFormu.addEventListener("submit", function (event) {
        event.preventDefault();

        const adSoyad = document.getElementById("kullanici-adi").value.trim();
        const eposta = document.getElementById("kullanici-eposta").value.trim();
        const secilenFilm = document.getElementById("film-sec").value;
        const puan = document.getElementById("puan").value;
        const yorum = document.getElementById("yorum").value.trim();

        if (adSoyad === "" || eposta === "" || secilenFilm === "" || puan === "" || yorum === "") {
            mesajGoster("Lütfen zorunlu (*) tüm alanları eksiksiz doldurunuz.", "hata");
            return;
        }

        if (adSoyad.length < 3) {
            mesajGoster("Adınız ve soyadınız en az 3 karakter olmalıdır.", "hata");
            return;
        }

        if (!eposta.includes("@") || !eposta.includes(".")) {
            mesajGoster("Lütfen geçerli bir e-posta adresi giriniz.", "hata");
            return;
        }

        if (yorum.length < 10) {
            mesajGoster("Yorumunuz en az 10 karakter uzunluğunda olmalıdır.", "hata");
            return;
        }

        mesajGoster("Değerlendirmeniz başarıyla alındı! Katkınız için teşekkür ederiz.", "basari");
        degerlendirmeFormu.reset();
    });
}

function mesajGoster(metin, tip) {
    formMesaj.textContent = metin;
    formMesaj.style.display = "block";

    if (tip === "hata") {
        formMesaj.style.backgroundColor = "#fadbd8";
        formMesaj.style.color = "#c0392b";
        formMesaj.style.border = "1px solid #e74c3c";
    } else {
        formMesaj.style.backgroundColor = "#d4efdf";
        formMesaj.style.color = "#1e8449";
        formMesaj.style.border = "1px solid #27ae60";
    }
}