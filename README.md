# Birlikte Bağımsız

Bağımlılıkla mücadele farkındalık temalı, Vite + React + TypeScript arayüzü, Express + TypeScript API'si ve SQLite veritabanı içeren tam yığın öğrenci projesi. Sağlık Bakanlığına bağlı değildir ve resmî kurum sitesi değildir.

![Masaüstü arayüzü](docs/desktop.png)

[Mobil ekran görüntüsü](docs/mobile.png)

Tüm sayfalarda sağ altta sabit sohbet simgesi bulunur. Simge, kaydırma sırasında ekranda kalır ve kaynaklı bilgi asistanını küçük bir panelde açar. Panel kapatılıp yeniden açıldığında ve sayfalar arasında gezinirken konuşma korunur; sayfa yenilendiğinde sıfırlanır. Escape tuşu veya kapatma düğmesiyle panel kapatılabilir.

## Çalıştırma

Node.js **24 veya üzeri** gerekir (yerleşik `node:sqlite` kullanılır).

```sh
npm ci
npm run dev
```

Arayüz: http://127.0.0.1:5173 · API: http://127.0.0.1:3001

İlk açılışta `data/app.sqlite` oluşturulur, SQL şeması uygulanır ve kaynaklı başlangıç verileri eklenir. Ek bir veritabanı kurulumu veya ücretli API anahtarı gerekmez.

Üretim derlemesini yerel çalıştırmak için:

```sh
npm run build
npm start
```

Bu modda arayüz ve API aynı adresten sunulur: http://127.0.0.1:3001. Vite geliştirme sunucusu `/api` isteklerini API sunucusuna yönlendirir. Sunucu varsayılan olarak yalnızca yerel arabirime bağlanır. İnternete dağıtım için HTTPS ters proxy, süreç yönetimi ve kalıcı disk yapılandırılmalıdır. GitHub Pages tek başına Express/SQLite backend çalıştırmaz.

İsteğe bağlı ortam değişkenleri (PowerShell):

```powershell
$env:PORT = '3001'
$env:DB_PATH = 'data/app.sqlite'
npm start
```

## Bölümler

| Yol            | İşlev                                                                       |
| -------------- | --------------------------------------------------------------------------- |
| `/`            | Farkındalık ana sayfası ve destek hatları                                   |
| `/bilgi`       | Bağımlılık tanımı; tütün, alkol/madde, kumar ve teknoloji konuları          |
| `/kuruluslar`  | Sağlık Bakanlığı, Yeşilay/YEDAM, AMATEM/ÇEMATEM                             |
| `/sss`         | Aranabilir, kaynak bağlantılı soru ve yanıtlar                              |
| `/etkinlikler` | Türlerine göre filtrelenen, açıkça örnek olarak etiketli etkinlikler        |
| `/destek`      | Şehir filtresi, adres listesi, Leaflet/OpenStreetMap haritası ve yol tarifi |
| `/oyun`        | Sunucuda puanlanan üç soruluk bilgi oyunu ve açıklamalar                    |
| `/chatbot`     | Sağlık Bakanlığı kaynaklarına öncelik veren kaynaklı bilgi asistanı         |
| `/hakkinda`    | Amaç, kaynakça, veri kullanımı ve kapsam                                    |
| `/iletisim`    | Doğrulanan ve onayla veritabanına kaydedilen geri bildirim formu            |

## Mimari

```text
src/                  React arayüzü ve duyarlı CSS
  SupportMap.tsx      Ayrı yüklenen Leaflet haritası
  types.ts            API istemcisi ve veri tipleri
server/
  app.ts              API, doğrulama, güvenlik başlıkları ve hız sınırları
  index.ts            Sunucu başlangıcı ve kapanışı
  db.ts               SQLite bağlantısı ve başlangıç verileri
  schema.sql          Tablo, yabancı anahtar ve kısıtlar
  content.ts          Kaynaklı içerik koleksiyonu ve oyun soruları
tests/                API ve Playwright tarayıcı testleri
docs/ci-example.yml   İsteğe bağlı derleme ve test CI örneği
```

## Veritabanı modeli

```mermaid
erDiagram
    SOURCES ||--o{ TOPICS : kaynak
    SOURCES ||--o{ FAQS : kaynak
    SOURCES ||--o{ CENTERS : kaynak
    SOURCES {
        integer id PK
        text title
        text url UK
        text checked_at
    }
    TOPICS {
        integer id PK
        text title
        text tag
        text icon
        text description
        integer source_id FK
    }
    FAQS {
        integer id PK
        text question
        text answer
        text keywords
        integer source_id FK
    }
    CENTERS {
        integer id PK
        text name
        text city
        text address
        real lat
        real lng
        text phone
        integer source_id FK
    }
    ORGANIZATIONS {
        integer id PK
        text name
        text category
        text description
        text url
        text phone
    }
    EVENTS {
        integer id PK
        text title
        text kind
        text date
        text description
        text location
        integer is_demo
    }
    MESSAGES {
        text id PK
        text name
        text email
        text message
        text created_at
    }
```

Yabancı anahtarlar etkindir. İletişim mesajları parametreli SQL ile yazılır. Başlangıç verileri mevcut kayıtları silmeden `INSERT OR IGNORE` ile eklenir; mevcut kurulumdaki içerik değişiklikleri için ayrıca SQL güncellemesi gerekir. Veritabanı ve kullanıcı mesajları Git'e alınmaz.

## API

| Metot | Yol            | Açıklama                                                                                                                      |
| ----- | -------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| GET   | `/api/health`  | Sağlık kontrolü                                                                                                               |
| GET   | `/api/content` | Kaynaklar, konular, SSS, kuruluşlar, merkezler, etkinlikler                                                                   |
| GET   | `/api/quiz`    | Yanıt anahtarını içermeyen oyun soruları                                                                                      |
| POST  | `/api/quiz`    | `{ "answers": [0,1,1] }` → puan ve açıklamalar                                                                                |
| POST  | `/api/chat`    | `{ "message": "Sigarayı bırakmak istiyorum" }` → yanıt ve kaynak                                                              |
| POST  | `/api/contact` | `{ "name":"Öğrenci", "email":"test@example.com", "message":"Proje hakkında geri bildirim.", "consent":true }` → kayıt kimliği |

Hatalar `{ "error": "..." }` biçimindedir. Geçersiz veri: 400; bilinmeyen API: 404; büyük gövde: 413; hız sınırı: 429. Genel API sınırı GET için 300, diğer istekler için 60 istek/dakika/IP, iletişim sınırı 5 istek/saat/IP'dir. Mesajları listeleyen herkese açık bir API bulunmaz.

## Chatbotun çalışma biçimi

Asistan **üretken bir dil modeli değildir**. Veritabanındaki altı kısa SSS yanıtı arasında Türkçe anahtar sözcük ve konu önceliğiyle eşleştirme yapar. Eşleşmede kullanılan yanıtın kaynak adresini döndürür. Bilinmeyen sorularda yanıt uydurmaz, kapsamını açıklar. Acil durum anahtar sözcükleri için 112 yönlendirmesi önceliklidir; bu sınırlı algılama bir acil durum değerlendirme sistemi değildir. Canlı web taraması yapmaz, tanı koymaz veya ilaç/doz önermez. Konuşmalar ve oyun yanıtları kalıcı olarak kaydedilmez.

## Kaynaklar

İnceleme tarihi: **3 Aralık 2026**. Metinler kısa özetler halinde yeniden yazılmıştır.

- [Sağlık Bakanlığı: Bağımlılık nedir?](https://alo191.saglik.gov.tr/TR-21183/bagimlilik-nedir.html)
- [Sağlık Bakanlığı: Tedavi mümkün mü?](https://alo191.saglik.gov.tr/TR-50293/bagimlilik-biter-mi-tedavisi-mumkun-mu.html)
- [Sağlık Bakanlığı: Yakınınızla iletişim](https://alo191.saglik.gov.tr/TR-50320/yetiskin-bir-bireyle-iletisim-kurarken-nelere-dikkat-etmelisiniz.html)
- [Sağlık Bakanlığı: ALO 171](https://alo171.saglik.gov.tr/)
- [Sağlık Bakanlığı: ALO 191](https://alo191.saglik.gov.tr/)
- [YEDAM: İletişim ve merkezler](https://www.yedam.org.tr/iletisim)

Harita dört seçili YEDAM merkezini kapsar; Türkiye'deki tüm destek birimlerinin listesi değildir. Adresler resmî listeden alınmıştır; koordinatlar yaklaşık gösterim içindir. Kesin konum ve randevu merkezden doğrulanmalıdır. Harita döşemeleri OpenStreetMap sunucularından yüklenir, yol tarifi Google Maps'te açılır. Bu servisler internet bağlantısı gerektirir. Yazı tipleri yerel paketlenmiştir; Google Fonts'a tarayıcıdan istek gönderilmez.

Etkinlikler gerçek kurum duyurusu değildir ve örnek etiketi taşır. İletişim formu yalnızca yerel proje veritabanına yazar; e-posta göndermez ve sağlık kurumlarına ulaşmaz. Hassas sağlık bilgisi istenmez.

## Doğrulama

```sh
npm run build
npm test
npx playwright install chromium
npm run test:e2e
```

API testleri içerik-kaynak ilişkileri, chatbot eşleştirmesi, bilinmeyen sorular, acil yönlendirme, girdi doğrulama, sunucuda puanlama ve SQL parametrelerini kapsar. Tarayıcı testleri 1440, 768 ve 390 piksel genişlikte tüm sayfaları, taşmayı, JavaScript hatalarını, chatbotu, oyunu, SSS aramasını, şehir filtresini ve iletişim formunu kontrol eder. Ekran görüntüleri `test-results/` altına yazılır.

## GitHub'a yükleme

Kimliği doğrulanmış GitHub CLI oturumuyla, bu klasör içinde:

```sh
git init -b main
git add .
git commit -m "Add addiction awareness full-stack project"
gh repo create birlikte-bagimsiz --public --source=. --remote=origin --push
```

Git commit için ad/e-posta yapılandırması ve `gh auth login` oturumu gerekir. GitHub Actions için docs/ci-example.yml dosyasını .github/workflows/ci.yml konumuna taşıyabilirsiniz. Bu dosyanın GitHub'a gönderilmesi workflow yetkisi gerektirir.

