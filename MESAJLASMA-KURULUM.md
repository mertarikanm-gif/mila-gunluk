# Mila ↔ Katya mesajlaşma — kurulum

Mesajlar Firebase projesi **izofleks-takip** içinde, Firestore'da şu yolda durur:

```
aile/mila-katya                 → okundu bilgisi (seen_mila, seen_katya)
aile/mila-katya/mesajlar/{id}   → mesajlar (yazı, çıkartma, ses, fotoğraf, çizim)
aile/mila-katya/medya/{id}      → ses kaydı / fotoğraf / çizimin kendisi
```

Ses, fotoğraf ve çizimler Firestore belgesinin içinde saklanır, **Firebase Storage açmaya gerek yok**.
Fotoğraflar en fazla 1280 px'e küçültülür, sesli mesaj en fazla 30 saniyedir.

---

## 1. Mila için hesap aç (bir kez)

1. https://console.firebase.google.com → **izofleks-takip** projesi
2. Sol menü **Build → Authentication → Users** → **Add user**
3. E-posta: örneğin `mila@arikan.aile` (gerçek bir e-posta olması gerekmez)
   Şifre: en az 6 karakter → **Add user**

## 2. Güvenlik kuralını ekle (bir kez)

1. Sol menü **Build → Firestore Database → Rules**
2. Mevcut kuralların **hiçbirini silme**. `match /databases/{database}/documents {` satırının hemen altına şu bloğu ekle:

```
    // Mila ↔ Katya sohbeti: sadece ikisi okuyup yazabilir
    match /aile/mila-katya/{belge=**} {
      allow read, write: if request.auth != null
        && request.auth.token.email in ['KATYA_EPOSTASI', 'mila@arikan.aile'];
    }
```

3. `KATYA_EPOSTASI` yerine Katya'nın Katya's Day'e giriş yaptığı e-postayı, ikinci adrese Mila'ya açtığın e-postayı yaz → **Publish**.

> Dikkat: Mevcut kurallarında `match /aile/{belge=**}` gibi **giriş yapan herkese** izin veren geniş bir kural varsa,
> Mila'nın hesabı Katya'nın Mert'e isteklerini de okuyabilir. Öyle bir kural varsa onu sadece Mert ve Katya'nın e-postalarına daralt.

## 3. Mila'nın iPad'inde giriş (bir kez)

Mila'nın Günü → dişli (Ayarlar) → **Mesajlar (Mama ile)** → Mila'nın e-posta ve şifresi → **Giriş yap**.
iPad bunu hatırlar; Mila bir daha giriş yapmaz.

## 4. Katya'nın telefonu

Katya's Day zaten giriş yapılı. Üstte yeni bir **sohbet (kalpli balon)** butonu çıkar; okunmamış mesaj sayısı üzerinde görünür.

---

## 5. Katya'ya telefon bildirimi (Cloud Functions)

Katya's Day'in bildirimleri (08:45, 16:00, Mert'in istekleri) senin Cloud Functions kodundan geliyor.
Mila yazınca Katya'ya bildirim gitmesi için o koda aşağıdaki fonksiyonu ekleyip `firebase deploy --only functions` ile yüklemen gerekiyor.

```js
const { onDocumentCreated } = require('firebase-functions/v2/firestore');
const admin = require('firebase-admin');   // dosyada zaten varsa tekrar ekleme
// admin.initializeApp();                   // dosyada zaten varsa tekrar ekleme

const KATYA_EPOSTA = 'KATYA_EPOSTASI';

exports.milaMesaji = onDocumentCreated(
  { document: 'aile/mila-katya/mesajlar/{id}', region: 'europe-west1' },
  async (event) => {
    const m = event.data && event.data.data();
    if (!m || m.from !== 'mila') return;

    const govde =
      m.type === 'text'    ? String(m.text || '').slice(0, 120) :
      m.type === 'voice'   ? '🎤 Sesli mesaj / Голосовое' :
      m.type === 'photo'   ? '📷 Fotoğraf / Фото' :
      m.type === 'draw'    ? '🎨 Çizim / Рисунок' :
      m.type === 'sticker' ? '💗' : 'Yeni mesaj';

    const katya = await admin.auth().getUserByEmail(KATYA_EPOSTA);
    const col = admin.firestore().collection('users').doc(katya.uid).collection('cihaz');
    const snap = await col.where('app', '==', 'katya').get();
    const tokens = snap.docs.map(d => d.get('token')).filter(Boolean);
    if (!tokens.length) return;

    const res = await admin.messaging().sendEachForMulticast({
      tokens,
      data: { baslik: 'Mila', govde, url: './?chat=mila', tag: 'mila-chat' }
    });
    // geçersiz jetonları temizle
    await Promise.all(res.responses.map((r, i) =>
      (!r.success && /registration-token-not-registered|invalid-argument/.test((r.error && r.error.code) || ''))
        ? snap.docs[i].ref.delete() : null));
  }
);
```

Bildirime dokununca Katya's Day doğrudan Mila sohbetini açar.
