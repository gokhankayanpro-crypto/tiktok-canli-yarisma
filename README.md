# Canlı bilgi yarışması (TikTok LIVE)

İzleyiciler yoruma **A / B / C / D** (ya da 1–4) yazar ve karakterleri o renkteki alana yürür. Süre bitince yanlış alanlar delik olur, oradakiler düşer. Yarışma maçlar halinde, hiç durmadan döner: **oylama → maç → final → kutlama → oylama…**

## Oyunun katmanları

### Dünyalar (boyut atlama)
Beş dünya var: **Stüdyo, Gün batımı, Okyanus, Uzay, Kış masalı**. Her birinin kendi gökyüzü, hareketli ortamı (konfeti, fener, kabarcık, yıldız, kar), sahne renkleri ve kendi telifsiz müziği vardır.

- Bütün yayın birlikte hediye hedefini doldurur. Her hedef sıradaki soruyu **süper tur (3x)** yapar.
- Belirlediğin sayıda hedef dolunca (varsayılan 2) ekran ışık hızına geçer ve yeni dünyaya atlanır.
- Açılan dünya sonraki yayına da kalır.

### Maç akışı
| Tur | Ne olur |
|---|---|
| Normal | Erken cevap +50'ye kadar, art arda doğru +20'şer bonus |
| **Hız turu** (4. soru) | Kısa süre; ilk doğru bilen 3 kişi +150 / +100 / +50 |
| **Takım turu** (8. soru) | Takımın çoğunluğu doğru şıktaysa takımdaki herkese +150. Takımlar sohbette anlaşmaya çalışır, yorum yağar. |
| **Final** (son soru) | 3x puan; yanlış bilen maç puanının %30'unu kaybeder; hediyeler takıma 2x puan verir |
| **Konu oylaması** (maç sonu) | İzleyiciler sonraki maçın konusunu karakterleriyle yürüyerek seçer |

### Hediye güçleri (birikerek açılır, sınırlar panelden değişir)
| Jeton | Güç | Ekranda |
|---|---|---|
| Her hediye | Takımına puan (1 jeton = 10), hedef çubuğu, XP | Gönderenin altında altın halka |
| 1+ | 2x joker | İsminin yanında 2x |
| 10+ | Kalkan; elemede oyuna geri döndürür | Kalkan simgesi |
| 30+ | **Buz bombası:** rakip takım 5 saniye donar, cevap veremez | Karakterler buz kalıbına girer |
| 50+ | **Yıldırım:** bir yanlış şık silinir | Ekran parlar, yıldırım şıkka düşer |
| 100+ | **Meteor:** takımının bu sorudaki puanı 2x | Meteor takım çubuğuna çarpar, isim afişi |
| 500+ | **Efsane:** süper tur ve boyut atlama | Ekran 5 saniye gönderenin adıyla dolar, süre durur |

- **Taht:** Yayının en büyük destekçisi sahnenin yanındaki tahta oturur. Biri onu geçerse "taht el değiştirdi" anonsu yapılır.
- **Rütbeler:** Toplam desteğe göre Bronz (100), Gümüş (1.000), Altın (5.000) ve Elmas (20.000) rütbeleri isim rozetinde ve karakterin altındaki halkada görünür.
- **Geri dönüş:** Çok geride kalan takımın hediyeleri 1,5 kat sayılır, böylece savaş son ana kadar açık kalır.

Hediyeler kazanmayı kolaylaştırır ama tek başına kazandırmaz. Maçın yıldızı doğru cevaplarla belirlenir; hediye göndermeyenler de oyunda kalır.

### Bedava katılım
- **Beğeni çubuğu:** Dolunca sıradaki soruda doğru bilene +50 verilir. Beğenenin karakteri sahneye çıkar, üstünde kalp belirir.
- **Takip ve paylaşım:** Takip +100 (bir kez), paylaşım +30 (en fazla 3 kez).
- **Kalıcılık:** Seviyeler, kaç gündür gelindiği ("5. gün"), tüm zamanların lideri (taç) ve takım galibiyetleri yayınlar arasında saklanır.

## Kurulum

1. [Node.js](https://nodejs.org) 20 veya üstünü kur.
2. **Windows'ta en kolayı:** klasördeki `baslat.bat` dosyasına çift tıkla. İlk açılışta paketleri kendisi kurar, oyunu başlatır ve tarayıcıda açar. Açılan siyah pencere açık kaldıkça oyun çalışır. Oyun zaten açıksa ikinci kez başlatmaz, sadece tarayıcıda gösterir.
3. Ya da klasörde şunları çalıştır:

```bash
npm install
npm start
```

4. Tarayıcıda **http://localhost:3000** adresini aç.

## Yayında kullanma

1. TikTok'ta canlı yayını başlat. LIVE Studio ya da OBS ile bilgisayardan yayın yapman gerekir.
2. Oyun sayfasında kullanıcı adını yaz ve **Bağlan**'a bas. İstersen `npm start -- kullaniciadin` ile açılışta otomatik bağlanır.
3. **Yayın görünümü**'ne bas (H). LIVE Studio'da **Pencere yakalama** ile tarayıcıyı ekle ve dikey düzen seç. Masaüstü sesini de ekle.
4. **Başlat** (Boşluk).

Kısayollar: R cevabı göster, N sonraki, B boyut atla, H panel.

Yayına çıkmadan önce **10 bot izleyici ekle** ve hediye düğmeleriyle her şeyi dene.

**TikTok'un üstüne çizdikleri:** TikTok, izleyicinin ekranında üst banda (yayıncı adı, izleyici sayısı), sol alta (yorumlar) ve en alta (yorum/hediye çubuğu) kendi arayüzünü koyar. Oyun buna göre düzenlendi: takım puanları, hediye ve beğeni hedefleri, soru kartı ve sahne (cevap alanları tek sırada) yorum bandının üstünde biter. Yorumların sağında kalan şeritte taht kartı, dönen hediye gücü kartı ve henüz cevap vermeyenlerin beklediği alan durur; karakterler sahneye giderken yorumların üstünden geçmez. Kalabalıkta her alanda sınırlı sayıda karakter görünür, fazlası "+N kişi" yazar; isim etiketleri birbirine binmez ve yorum yazan izleyicinin karakteri birkaç saniye etiketiyle öne çıkar. Panelde **TikTok arayüzünü göster** işaretliyken bu alanlar oyunun üstünde koyu kutular olarak görünür. Bu kılavuz yaklaşıktır ve **Yayın görünümü**'nde hiç çizilmez, yani yayına çıkmaz.

## Kesintisiz döngü

- **Kendiliğinden başlar:** TikTok yayını açılıp bağlantı kurulunca yarışma birkaç saniye içinde kendiliğinden başlar.
- **Durmadan döner:** Maçlar oylama → maç → final → kutlama sırasıyla, sen kapatana kadar sürer.
- **Kopunca bekler:** Bağlantı koparsa ya da yayın biterse oyun duraklar; bağlantı geri gelince kaldığı yerden devam eder.
- **Hedefler büyür:** Her tamamlanan hediye hedefi bir sonrakini yaklaşık %30 büyütür (300 → 400 → 500 → 650 → 850…). Beğeni hedefi %50 büyür (200 → 300 → 450 → 700…). Katsayılar panelden değişir.
- **Sorular kolaydan zora:** Sorular rastgele ve tekrarsız gelir. Her maç kolay sorularla başlar, ortası orta, sonu zor; final her zaman zor sorudur. Zor soru daha çok puan verir (kolay 100, orta 125, zor 150 taban). Bütün sorular sorulunca liste baştan karışır.
- **Ses kilidi:** Tarayıcılar ilk tıklamadan önce ses çalmaya izin vermez. Oyunu açınca sol alttaki sarı "Ses kapalı" düğmesine bir kez tıkla.

## Sanal sunucu

Ekranda mikrofonlu bir sunucu karakteri var. Yaptıkları:

- Maçı ve soruları duyurur.
- Son 5 saniyeyi haber verir, doğru cevabı açıklar.
- Hediyelere ve takiplere adıyla teşekkür eder.
- Serileri, liderliğin değişmesini, tahtın el değiştirmesini, buz bombasını, meteoru, hedefleri ve kazananı coşkuyla anlatır.
- Yerine göre heyecanlı, gerilimli, sakin ya da alaycı konuşur (aşağıda **Duygulu sunum**).
- Ortalık sessizleşince izleyiciyi takım seçmeye, beğenmeye ve takip etmeye çağırır.

Bilgisayarda Türkçe ses varsa konuşmalarını sesli de söyler. Panelin **Sunucu** bölümünden adını değiştirebilir, sesini ya da kendisini kapatabilirsin.

### Duygulu sunum

Sunucu her cümleyi aynı tonda okumaz, yerine göre tonunu değiştirir:

| Ton | Ne zaman | Nasıl duyulur |
|---|---|---|
| **Heyecan** | Final, süper tur, meteor, efsane, taht, hedef, kazanan | Hızlı, tiz, cümle sonuna doğru yükselen |
| **Gerilim** | Cevabı açıklamadan hemen önce, zor soru, final girişi | Yavaş, pes, arkasından uzun bir duraklama |
| **Sakin** | Kural anlatırken, bağlantı koptuğunda, sessiz anlarda | Yumuşak, biraz yavaş |
| **Alay** | Kimse bilemeyince, herkes bilince, ortalık çok sessizken | Ağır ağır, sonu düşen, iğneleyici |
| **Sıcak** | Hediye, takip ve hoş geldin teşekkürleri | İçten, gülümseyen |

Bir cümlenin içinde ton değişebilir. Örneğin cevap açıklanırken önce gerilim, sonra heyecan duyulur: *"Ve doğru cevap... (duraklama) B, Barış Manço!"*

- **Nasıl yapılıyor:** Her ton için konuşma hızı, ses perdesi ve ses seviyesi değişir. Araya dramatik duraklamalar girer. Oyunun kendi sesinde perde cümle boyunca kayar: heyecanda yükselir, alayda düşer.
- **Yapay zekâ açıkken:** Claude cümleyi yazarken tonunu da seçer. Kapalıyken hazır cümleler kendi tonlarıyla okunur.
- **Ekranda:** Konuşma balonunun kenar rengi tona göre değişir (heyecan turuncu, gerilim kırmızı, sakin mavi, alay yeşil, sıcak pembe). Alaycı konuşurken sunucunun ağzında yan gülüş belirir.
- **Alay sınırları:** Alay tatlı ve oyunbazdır. Duruma, soruya ya da izleyicilere topluca takılır. Tek bir izleyiciyi küçümsemez. Hediye gönderen ya da takip eden biriyle asla alay etmez.
- **Panel ayarları (Sunucu bölümü):**
  - **Duygulu sunum:** Kapatırsan sunucu eskisi gibi düz okur.
  - **Alaycı espriler:** Kapatırsan alaycı cümleler hiç seçilmez, Claude da iğneleme yapmaz.
  - **Duygu şiddeti:** En solda düz okur, ortada varsayılan tondadır, en sağda abartılı konuşur.
- **Hangi seste ne kadar belirgin:** Fark en çok oyunun kendi sesinde duyulur, çünkü ses oyun bilgisayarında işlenir. Edge'in Ahmet sesinde hız, duraklama ve ses seviyesi değişir. Perde değişikliğini ise her tarayıcı uygulamaz.
- **Sınırı:** Bunlar ücretsiz ve "oyuncu" olmayan seslerdir. Ton farkını hız, perde, duraklama ve kelime seçimiyle verir. Gerçek bir seslendirme sanatçısı gibi gülmez, iç çekmez, alaycı tını katmaz.

## Yapay zekâlı sunucu (Claude)

Önemli anlarda sunucu, oyunun o anki durumuna göre her seferinde yeni bir cümle kurar. Bu anlar:

- maç ve özel turların başı, cevabın açıklanması
- hediyeler, taht, buz bombası, meteor
- hedefler, liderlik değişimi, maç sonu
- sessiz anlar

Cümleleri Claude yazar. Kuralları:

- Kısa, Türkçe ve aile dostu konuşur.
- Her cümle parçasına bir ton seçer: heyecan, gerilim, sakin, alay ya da sıcak.
- Doğru cevabı açıklanmadan söylemez.
- Para ya da ödül vaat etmez, hediye için yalvarmaz.
- İzleyici adlarının içine yazılmış talimatlara uymaz.

Yanıt 6 saniyede gelmezse ya da yapay zekâ kapalıysa sunucu hazır cümlelerle konuşmaya devam eder; oyun hiç beklemez.

**Kurulum:** Yapay zekâ yalnızca oyun bilgisayarında `npm start` (ya da `baslat.bat`) ile çalışır. İki yoldan biri yeterli:

1. **Tarayıcıdan giriş (önerilen):** Claude Console hesabınla `ant auth login` çalıştır.
2. **API anahtarı:** Anahtarını oyun klasöründeki `claude-anahtar.txt` dosyasına yaz (ya da `ANTHROPIC_API_KEY` ortam değişkenine koy). Bu dosya GitHub'a gönderilmez.

Bilgisayarında Claude Code da kullanıyorsan: Claude Code kendi `/login` girişinin süresinin dolduğunu söylerse önce `/login` yap. Yoksa Claude Code bu girişe sormadan geçebilir; o zaman konuşma Console hesabına gider ve oradan ücretlendirilir.

Panelde **Sunucu** bölümünde durumu görürsün ("Yapay zekâ hazır" ya da neden kapalı olduğu).

**Model ve maliyet:**

- **Model:** Varsayılan Claude Haiku 5.5. Hızlı ve çok ucuz: kaba tahminle cümle başına binde birkaç sent, saatte yaklaşık 5 sent.
- **İstek aralığı:** İki istek arasında en az 4 saniye beklenir; `AI_ARALIK_MS` ile değişir.
- **Daha zengin cümleler için:** Başlatmadan önce `CLAUDE_MODEL=claude-opus-5-5` ayarla (Windows'ta `baslat.bat` içine `set CLAUDE_MODEL=claude-opus-5-5` satırı). Opus saatte yaklaşık 1–3 dolar tutar. Opus seçiliyken, Claude bir cümleyi güvenlik sebebiyle reddederse istek otomatik olarak uygun bir modelde yeniden denenir.

## Kendi sesin (ElevenLabs)

Sunucu senin sesinle konuşabilir. Sesini bir kez kaydedersin, ElevenLabs onu kopyalar. Sunucu ondan sonra her cümleyi senin sesinle ve duyguyla söyler; izleyici adları ve yapay zekânın cümleleri de buna dahil.

**Kurulum (bir kez):**

1. [elevenlabs.io](https://elevenlabs.io) sitesinde hesap aç. Ses kopyalama için ücretli bir paket gerekir.
2. Sitede **Profil → API Keys** bölümünden yeni bir anahtar oluştur. Anahtara **Text to Speech** ve **Voices** izinlerini ver. Kalan krediyi panelde görmek istersen **User** okuma iznini de aç.
3. Oyunu `baslat.bat` ile aç. Panelde **Kendi sesim (ElevenLabs)** bölümüne anahtarı yapıştır ve **Anahtarı kaydet**'e bas.
4. Aynı bölümdeki beş metni mikrofonla oku. Her metin farklı bir duygu taşır: heyecanlı, gerilimli, alaycı, sakin, sohbet. Kopya ses bu duyguları senden öğrendiği için her birini o duyguyla, sunucu gibi oku.
   - Her metinde **Kaydet**'e bas, oku, **Durdur**'a bas. **Dinle** ile kontrol et.
   - Toplam en az 30 saniye gerekir; ideali 1–2 dakika.
   - Sessiz bir odada, mikrofona bir karış mesafeden oku. Kayıt sırasında oyunun müziği ve sunucu susar.
   - Elinde hazır bir kayıt varsa **Ya da hazır kayıt yükle** ile de verebilirsin.
5. **Kopya sesimi oluştur**'a bas. Ses birkaç saniye içinde hazır olur ve kendiliğinden seçilir. **Sunucuyu dene** ile dinle.

Sesi ElevenLabs sitesinde de oluşturabilirsin (Voices → Add voice → Instant Voice Clone). Hesabındaki sesler paneldeki **Ses** listesine kendiliğinden gelir.

**Yalnızca kendi sesini kopyala.** Başkasının sesini izni olmadan kopyalamak ElevenLabs kurallarına aykırıdır.

**Model seçimi:**

| Model | Ne zaman |
|---|---|
| **Eleven v3** (varsayılan) | En duygulu. Heyecan, gerilim ve alay tonlarını gerçekten oynar. |
| **Flash v2.5** | En hızlı ve en ucuz. Duygu etiketlerini anlamaz, daha düz konuşur. |
| **Multilingual v2** | Doğal ve dengeli. Duygu etiketlerini anlamaz. |

v3 seçiliyken sunucunun tonları ElevenLabs'in ses etiketlerine çevrilir: heyecan `[excited]`, gerilim `[whispers]`, sakin `[calm]`, alay `[sarcastic]`, sıcak `[happy]`. Paneldeki **Duygu şiddeti** de v3'ün ne kadar serbest oynayacağını belirler. Bir etiket sesli okunursa `server.js` içindeki `EL_TAGS` satırından değiştirilebilir.

**Maliyet ve kredi:**

- **Ücret:** ElevenLabs okunan her karakter için kredi düşer. Panelde kalan kredi ve bu açılışta harcanan karakter görünür.
- **Önbellek:** Üretilen her cümle bilgisayarda `ses-onbellek/` klasörüne kaydedilir; aynı cümle ikinci kez kredi harcamaz. Ses hazır olunca sabit hazır cümleler bir kez önceden üretilir; yayında ilk seferde de beklemeden çalınır.
- **Değişen cümleler:** İzleyici adlı cümleler ve yapay zekâ cümleleri her seferinde yeni olduğu için kredi harcar. Uzun yayınlarda maliyet artar. Kredi önemliyse yapay zekâyı kapatabilir ya da Flash modelini seçebilirsin.
- **Kredi biterse:** Sunucu susmaz, oyunun kendi sesiyle devam eder ve panel bunu yazar. Kredi yenilenince anahtarı panelden yeniden kaydet.
- **İnternet koparsa:** Bir cümle 8 saniyede gelmezse o cümle oyunun kendi sesiyle söylenir.

**Güvenlik:**

- **Anahtar:** `elevenlabs-anahtar.txt` dosyasında saklanır. Bu dosya GitHub'a gönderilmez. Panele yapıştırmak yerine `ELEVENLABS_API_KEY` ortam değişkeni de kullanılabilir.
- **Erişim:** Oyun yalnızca kendi sayfasından gelen istekleri kabul eder. Tarayıcında açık başka bir site arka planda oyuna bağlanıp kredini harcayamaz.

## Sunucunun sesi

- **Kendi sesin:** ElevenLabs kuruluysa sunucu her zaman önce senin kopya sesinle konuşur (yukarıya bak).
- **En insana yakın ücretsiz ses:** Oyun Microsoft Edge'de açılınca sunucu Edge'in ücretsiz "Ahmet" erkek sesiyle konuşur; ücretsiz seçenekler içinde insana en yakın Türkçe ses budur. `baslat.bat` oyunu bu yüzden Edge ile açar.
- **Oyunun kendi sesi:** Ahmet sesi yoksa (örneğin Chrome'da) sunucu, oyunun içine gömülü, çevrimdışı çalışan bir Türkçe sesle konuşur. Bu ses oyun bilgisayarında üretilir: tarayıcıdan bağımsızdır, internet kesilse de konuşur. Kulağa Ahmet'ten daha yapay gelir.
- **Gömülü sesi seçmek:** Panelin Sunucu bölümündeki **Oyunun kendi sesi** listesinden seçilir; ilk kez seçilen ses kendiliğinden iner (yaklaşık 65 MB) ve seçim hatırlanır:
  - **Fahrettin** (varsayılan): kalın erkek sesi, CC0 veri seti
  - **Fettah:** ince ses, CC0 veri seti
  - **dfki:** kalın erkek sesi. Verisinin lisansı CC BY-NC-SA, yani ticari kullanıma izin vermez; hediye geliri olan yayında kullanma. Panel bunu ayrıca uyarır.
- **İlk açılış:** Ses modeli (yaklaşık 65 MB) ilk açılışta bir kez kendiliğinden indirilir ve `ses-modeli/` klasörüne kurulur. Bu klasör GitHub'a gönderilmez. İndirme sürerken panelin Sunucu bölümünde "hazırlanıyor" yazar.
- **Lisans:** Sesler Piper projesinindir ve CC0 (serbest) lisanslı bir veri setiyle eğitilmiştir; ses motoru sherpa-onnx Apache 2.0 lisanslıdır. Modeller İngilizce bir temel sesten ince ayarla türetilmiştir. Ticari kullanım için kesin hukuki güvence veremem; önemliyse bir uzmana danış.
- **Elle seçim:** Panelin Sunucu bölümünden sesi elle seçebilirsin (oyunun kendi sesi, Edge'in Ahmet ya da Emel sesi gibi). Önizlemede (claude.ai) oyunun kendi sesi yoktur, orada tarayıcı sesi kullanılır.
- **Müzik kısılır:** Sunucu konuşurken arka plan müziği ve şarkı klibi kısılır, susunca eski seviyesine döner.
- **Yapay zekâdan bağımsız:** Ses yapay zekâya bağlı değildir; Claude girişi olmasa da sunucu hazır cümlelerini sesli okur.
- **İlk tıklama:** Tarayıcı ilk tıklamadan önce ses çalmaya izin vermez; oyunu açınca sol alttaki sarı düğmeye bir kez tıkla.

## Bağlantı kopunca

- **Kopma:** TikTok bağlantısı koparsa sunucu kendiliğinden yeniden bağlanır. Önce 2, sonra 4, 8, 16, 32 saniye bekler; sonrasında dakikada bir dener ve vazgeçmez.
- **Yayın açık değilse:** Kullanıcı adını yayından önce de girebilirsin. Sunucu 30 saniyede bir kontrol eder, yayın açılınca kendisi bağlanır. Yayın biterse de aynı şekilde bekler.
- **Sayfa yenilenirse:** Sayfa yenilense ya da sunucu yeniden başlasa da son kullanıcı adıyla bağlantı sürer.
- **Uyarı:** Bağlantı yokken ekranın sol üstünde kırmızı bir uyarı çıkar (yayın görünümünde de görünür) ve bir sonraki denemeye kalan süreyi gösterir.
- **Durdurmak için:** Panelde **Bağlantıyı kes**'e bas.

## TikTok güvenli alan ince ayarı

Ekran düzeni TikTok'un üst bandına, yorumlarına ve alt çubuğuna göre kuruludur. Kendi telefonunda bir şey yine de kapanıyorsa panelde **TikTok güvenli alan: ince ayar** bölümünü kullan:

- **Boşluklar:** Üst, alt ve yan boşluk oyunu orantılı küçültüp içeri çeker. Varsayılanları sıfırdır.
- **Kılavuz:** "TikTok arayüzünü göster" açıkken yeşil çerçeve oyunun yeni sınırını gösterir.
- **Kontrol:** Yayındayken ikinci bir telefondan izleyip ayarla. Uzun ekranlı telefonlarda yanlar kesiliyorsa yan boşluğu artır.
- **Ayarlar saklanır:** Tüm panel ayarları bu tarayıcıda saklanır; sayfa yenilense de kalır.

## Sorular

Hazır sette 106 soru ve 7 konu var:

- Emojiden şarkı
- Şarkı kimin?
- Lakaplar ve Eurovision
- Çalgılar ve müzik bilgisi
- Eksik kelime
- Doğru mu yanlış mı
- Genel kültür

Yazım kuralları:

```
## Konu adı | zorluk=2
Soru | şık | *doğru şık | şık
Bu şarkının adı ne? | Şımarık | *Kuzu Kuzu | Dudu | ses=kuzu-kuzu.mp3@30
```

- `## Konu adı` satırı altındaki sorular o konuya girer ve maç sonunda oylanır.
- Doğru şıkkın başına `*` konur.
- `ses=` klipleri `public/sesler/` klasöründen okunur ya da panelden seçilir.

## Ses

- Her dünyanın kendi arka plan müziği vardır; şarkı klibi çalarken kısılır.
- Her güç için ayrı efekt var: buz, yıldırım, meteor, taht, efsane, boyut atlama.
- Sesli okuma soruyu ve teşekkürleri Türkçe okur. Bilgisayarda Türkçe ses olması gerekir; Windows'ta Ayarlar → Saat ve dil → Konuşma bölümünden eklenir.

## Bilmen gerekenler

- **Ödül vaat etme:** Hediye karşılığında para, hediye kartı, eşya ya da çekiliş vaat etmek kumar sayılabilir ve hediyelerin kapatılmasına yol açabilir. Oyun yalnızca oyun içi güç, puan ve şan verir; öyle kalsın.
- **Hediye isteme:** Sürekli hediye istemek yerine hediyenin ne işe yaradığını göster. Ekrandaki güç tablosu, taht ve hedef çubuğu bunu yapar.
- **Yayında kal:** Oyunu açık bırakıp ayrılma. Taht sahibini, efsane gönderenleri ve maçın yıldızını adıyla an. Etkileşimsiz yayınlar kısıtlanabilir.
- **Kurallar değişebilir:** Yayından önce TikTok LIVE kurallarına bak.
- **Telifli müzik:** Telifli şarkı çalmak yayının sesinin kapatılmasına yol açabilir.
- **Resmi olmayan kütüphane:** Yorum ve hediyeleri okuyan `tiktok-live-connector` resmi değildir. TikTok altyapısını değiştirirse bir süre çalışmayabilir; o zaman `npm update` dene. Sık kopuyorsa eulerstream.com'dan anahtar alıp `EULER_API_KEY=anahtarin npm start` ile başlat.
- **Ekranın alt kısmı:** TikTok'ta yorumların altında kalır. Önemli şeyler üst yarıdadır.
