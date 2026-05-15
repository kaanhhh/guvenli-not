# 🔒 CryptoNote: Local-First Encrypted Vault

Bu proje, harici hiçbir API veya kütüphane bağımlılığı (zero-dependency) olmadan, tamamen kullanıcının tarayıcısında çalışan siber güvenlik odaklı bir **Güvenli Not Saklama Kasasıdır**.

## 🧠 Teknik Mimari ve Güvenlik Seviyesi
Proje, sıradan yerel depolama uygulamalarından farklı olarak endüstriyel standartlarda güvenlik katmanları barındırır:
- **Web Crypto API Entegrasyonu:** Şifreleme işlemleri için harici güvensiz kütüphaneler yerine tarayıcının çekirdeğinde yer alan saf `window.crypto.subtle` motoru kullanılmıştır.
- **AES-GCM 256-bit Kriptografi:** Not içerikleri, günümüzdeki en güvenli simetrik şifreleme yöntemlerinden biri olan **AES-GCM (Galois/Counter Mode)** algoritmasıyla şifrelenir.
- **PBKDF2 Anahtar Türetimi:** Kullanıcının girdiği ana şifre (Master Password), doğrudan şifrelemede kullanılmaz; **PBKDF2 (Password-Based Key Derivation Function 2)** kullanılarak `SHA-256` hash'leme mimarisiyle 100.000 iterasyondan geçirilerek kriptografik anahtara dönüştürülür.
- **Sıfır Bilgi Mimarisi (Zero-Knowledge):** Veriler `localStorage` alanına asla düz metin olarak kaydedilmez. Şifre çözme anahtarı hiçbir sunucuya gitmez, tamamen bellek üzerinde (RAM) anlık üretilir ve yok edilir.

## 🛠️ Teknolojiler
- HTML5 / CSS3 (Consolas Monospace UI)
- Modern JavaScript (ES6+, Async/Await, Promises)
- Web Crypto API (Native Browser Cryptography)

## 📦 Çalıştırma
Herhangi bir paket yönetimi veya `npm install` gerektirmez. `index.html` dosyasını tarayıcıda açarak doğrudan asenkron şifreleme motorunu test edebilirsiniz.
