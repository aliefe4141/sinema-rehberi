Sinema Bilet ve Seans Rehberi
Bu proje BLM2537 Ağ Tabanlı Programlamaya Giriş dersi için geliştirilmektedir.
Geliştirici: Ali Efe Boz

Öğrenci No: 25290428

GitHub Deposu: aliefe4141/sinema-rehberi

Nasıl Çalıştırılır?
1. Proje klasörünü bilgisayarınıza indirin veya klonlayın.

2. Klasörü VS Code ile açın.

3. VS Code eklentilerinden Live Server'ı kurun.

4. index.html dosyasına sağ tıklayıp "Open with Live Server" seçeneğine tıklayarak projeyi tarayıcıda çalıştırabilirsiniz.

Proje Hakkında
Sinema Bilet ve Seans Rehberi, sinemaseverlerin bulundukları şehir veya ilçedeki sinema salonlarını, vizyondaki filmleri, güncel seans saatlerini ve bilet fiyatlarını tek bir platform üzerinden inceleyip karşılaştırabilmelerini sağlayan web tabanlı bir rehber uygulamasıdır.

 1. Hafta: Proje Altyapısı ve Semantik HTML İskeleti

GitHub üzerinde herkese açık (public) proje deposu oluşturuldu.

Projenin 5 temel sayfası (index.html, filmler.html, sinemalar.html, kampanyalar.html, sepetim.html) oluşturuldu.

Sayfa iskeletlerinde modern web standartlarına uygun semantik HTML5 etiketleri (<header>, <nav>, <main>, <section>, <footer>) kullanıldı.

Tüm sayfalar arasında geçiş sağlayan ortak navigasyon menüsü kuruldu.

2. Hafta: CSS Flexbox ve Grid ile Görsel Tasarım

Harici stil dosyası (stil.css) oluşturularak tüm HTML sayfalarına bağlandı.

Üst menü, filtreleme alanları ve bilet sepeti öğeleri CSS Flexbox yapısıyla hizalandı.

Film kataloğu ve kampanya kartları CSS Grid kullanılarak modern kart görünümüne kavuşturuldu.

 3. Hafta: Mobil Uyumluluk (Responsive Tasarım)

Sayfaların ekran genişliğini doğru ölçeklendirmesi için viewport meta etiketi doğrulandı.

stil.css içerisine @media (max-width: 768px) medya sorguları eklendi.

Tablet ve mobil ekranlarda yatay menü, arama/filtreleme kutuları ve sepet öğeleri dikey (flex-direction: column) hizalamaya geçirildi; tablo ve kenar boşlukları dar ekranlara uyarlandı.

 4. Hafta: Gelişmiş Fiyat Tablosu ve Yorum Formu Arayüzü

sinemalar.html: Salon özelliklerini (Standart 2D, Gold Class / 3D, IMAX) renkli rozetlerle gösteren ve Çarşamba günlerine özel Halk Günü fiyatlarını içeren karşılaştırmalı bilet tablosu eklendi.

filmler.html: Ad-soyad, e-posta, film seçimi, 1–5 yıldızlı puanlama sistemi, yorum alanı ve spoiler onay kutusu barındıran kullanıcı değerlendirme formu tasarlandı.


5. Hafta: JavaScript DOM İşlemleri ve Dinamik Filtreleme

Harici script.js dosyası oluşturularak HTML sayfalarının alt kısmına bağlandı.

filmler.html: Film kartlarına tanımlanan data-tur nitelikleri üzerinden tür bazlı (Korku, Romantik, Aksiyon) anlık DOM filtrelemesi kodlandı.

sinemalar.html: İl, ilçe ve film seçimlerine göre çoklu kriterle çalışan (data-il, data-ilce, data-film) seans filtreleme sistemi ve eşleşme olmadığında kullanıcıyı bilgilendiren uyarı mesajı eklendi.

6. Hafta: JavaScript ile Form Doğrulama (Validation)
 filmler.html ve script.js:** Kullanıcı yorum ve değerlendirme formu için submit olayı yakalanarak event.preventDefault() ile sayfa yenilenmesi engellendi.
 Zorunlu alanların boş bırakılmaması, ad-soyad bilgisinin en az 3 karakter olması, e-posta adresinin `@` ve `.` karakterlerini içermesi ve yorum metninin en az 10 karakter uzunluğunda olması şartları JavaScript ile denetlendi.
 Doğrulama sonucuna göre kullanıcıyı bilgilendiren dinamik hata (kırmızı) ve onay (yeşil) uyarı kutuları (`mesajGoster`) kodlandı; başarılı gönderim sonrasında form alanlarının otomatik sıfırlanması sağlandı[cite: 1].

7. hafta: localStorage entegrasyonu ve sepete bilet ekleme/listeleme (CRUD) eklendi.

sinemalar.html sayfasındaki seans saatlerine tıklanabilirlik ve data- nitelikleri eklendi.

Seçilen film, sinema, seans saati ve bilet fiyatı bilgilerinin localStorage (sinemaSepeti) üzerinde JSON formatında saklanması sağlandı.

Aynı seansın tekrar seçilmesi durumunda bilet adedinin otomatik artırılması kodlandı.

sepetim.html sayfasında kayıtlı biletlerin dinamik olarak listelenmesi ve toplam tutarın hesaplanması sağlandı.