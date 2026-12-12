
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



const seansKutulari = document.querySelectorAll(".seans-saatleri span");

if (seansKutulari.length > 0) {
    seansKutulari.forEach(function (kutu) {
        kutu.style.cursor = "pointer";
        kutu.title = "Sepete eklemek için tıklayın";

        kutu.addEventListener("click", function () {
            const sinemaKarti = kutu.closest(".sinema-karti");
            const filmAdi = sinemaKarti.getAttribute("data-film-adi");
            const sinemaAdi = sinemaKarti.getAttribute("data-sinema-adi");
            const fiyat = Number(sinemaKarti.getAttribute("data-fiyat"));
            const seansSaati = kutu.textContent.trim();

            let sepet = JSON.parse(localStorage.getItem("sinemaSepeti")) || [];

            const mevcutBilet = sepet.find(function (item) {
                return item.filmAdi === filmAdi && item.sinemaAdi === sinemaAdi && item.seansSaati === seansSaati;
            });

            if (mevcutBilet) {
                mevcutBilet.adet += 1;
            } else {
                const yeniBilet = {
                    id: Date.now(),
                    filmAdi: filmAdi,
                    sinemaAdi: sinemaAdi,
                    seansSaati: seansSaati,
                    fiyat: fiyat,
                    adet: 1
                };
                sepet.push(yeniBilet);
            }

            localStorage.setItem("sinemaSepeti", JSON.stringify(sepet));
            alert(filmAdi + " (" + seansSaati + " seansı) sepetinize eklendi!");
        });
    });
}

const sepetListesi = document.getElementById("sepet-listesi");
const toplamFiyatAlani = document.getElementById("toplam-fiyat");

if (sepetListesi) {
    sepetiListele();
}

function sepetiListele() {
    const sepet = JSON.parse(localStorage.getItem("sinemaSepeti")) || [];
    let genelToplam = 0;

    if (sepet.length === 0) {
        sepetListesi.innerHTML = '<p class="bos-sepet-mesaji">Sepetinizde henüz bilet bulunmuyor.</p>';
        toplamFiyatAlani.textContent = "0 ₺";
        return;
    }

    sepetListesi.innerHTML = "";

    sepet.forEach(function (bilet) {
        const satirToplami = bilet.fiyat * bilet.adet;
        genelToplam += satirToplami;

        const biletKarti = document.createElement("div");
        biletKarti.className = "sepet-ogesi";
        biletKarti.innerHTML =
            '<div class="bilet-detay">' +
                '<h3>' + bilet.filmAdi + '</h3>' +
                '<p>' + bilet.sinemaAdi + ' | ' + bilet.seansSaati + ' Seansı</p>' +
                '<p>Birim Fiyat: ' + bilet.fiyat + ' ₺</p>' +
            '</div>' +
            '<div class="bilet-islem">' +
                '<div class="adet-kontrol">' +
                    '<label>Adet:</label>' +
                    '<input type="number" class="adet-input" data-id="' + bilet.id + '" value="' + bilet.adet + '" min="1" max="10">' +
                '</div>' +
                '<button class="sil-btn" data-id="' + bilet.id + '">Sil</button>' +
            '</div>';

        sepetListesi.appendChild(biletKarti);
    });

    toplamFiyatAlani.textContent = genelToplam + " ₺";
}