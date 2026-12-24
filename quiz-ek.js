/* Mila Quiz — ek içerik: İngilizce soruları ve çok adımlı problemler.
   Seviye: 1 kolay, 2 orta, 3 zor, 4 çok zor. Problemlerde çarpma ve bölme yok. quiz.js'ten önce yüklenir. */
(function(){
'use strict';
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));

/* ---------- problemler: her çağrıda sayılar değişir. {t:metin, ans, h:ipucu, w:çözüm} ---------- */
const PROB={
2:[
 ()=>{const a=R(25,50),b=R(6,15),c=R(5,20);return{t:`Bir otobüste ${a} yolcu vardı. Durakta ${b} kişi indi, ${c} kişi bindi. Şimdi otobüste kaç yolcu var?`,ans:a-b+c,h:'Önce inenleri çıkar, sonra binenleri ekle.',w:`${a} − ${b} + ${c} = ${a-b+c}`}},
 ()=>{const a=R(15,40),b=R(20,45);return{t:`Defter ${a} lira, boya ${b} lira. İkisini alıp 100 lira verirsem kaç lira para üstü alırım?`,ans:100-a-b,h:'Önce iki ürünün toplamını bul.',w:`${a} + ${b} = ${a+b}, 100 − ${a+b} = ${100-a-b}`}},
 ()=>{const a=R(12,35),b=R(4,15);return{t:`Ali'nin ${a} misketi var. Bora'nın, Ali'den ${b} fazla misketi var. İkisinin toplam kaç misketi var?`,ans:a+a+b,h:'Önce Bora\'nın misketlerini bul.',w:`Bora: ${a} + ${b} = ${a+b}. Toplam: ${a} + ${a+b} = ${a+a+b}`}},
 ()=>{const a=R(70,99),b=R(15,30),c=R(12,30);return{t:`Bir kitap ${a} sayfa. Zeynep dün ${b}, bugün ${c} sayfa okudu. Geriye kaç sayfa kaldı?`,ans:a-b-c,h:'Okuduklarını topla, sonra kitabın sayfasından çıkar.',w:`${b} + ${c} = ${b+c}, ${a} − ${b+c} = ${a-b-c}`}},
 ()=>{const a=R(8,20),b=R(10,25),c=R(8,20);return{t:`Deniz ceviz topladı. ${a} tanesini yedi, ${b} tanesini arkadaşına verdi, ${c} cevizi kaldı. Başta kaç ceviz toplamıştı?`,ans:a+b+c,h:'Sondan başa git: gidenleri geri koy.',w:`${c} + ${b} + ${a} = ${a+b+c}`}},
 ()=>{const y=R(7,12),a=R(35,60),b=R(12,28);return{t:`${y} yaşındaki Efe'nin ${a} oyun kartı var. ${b} kartını kaybetti. Kaç kartı kaldı?`,ans:a-b,h:'Sorudaki her sayı gerekli mi?',w:`Yaş gerekmez. ${a} − ${b} = ${a-b}`}},
 ()=>{const b=R(20,50),d=R(12,40);return{t:`Sarı ip ${b+d} santimetre, yeşil ip ${b} santimetre. Sarı ipten kaç santimetre kesersem iki ip eşit olur?`,ans:d,h:'İki ip arasındaki farkı bul.',w:`${b+d} − ${b} = ${d}`}},
 ()=>{const a=R(30,60),b=R(8,18);return{t:`Selin'in ${a} boncuğu var. Selin'in boncukları Ayşe'ninkilerden ${b} fazla. Ayşe'nin kaç boncuğu var?`,ans:a-b,h:'Kimin boncuğu daha az?',w:`Ayşe'ninki daha az: ${a} − ${b} = ${a-b}`}},
 ()=>{const a=R(3,14);return{t:`Bugün ayın ${a}. günü. Gezi 2 hafta sonra. Gezi ayın kaçıncı günü?`,ans:a+14,h:'Bir hafta 7 gündür.',w:`${a} + 7 + 7 = ${a+14}`}},
 ()=>{const s=R(2,5),a=R(8,20),b=R(8,20);return{t:`Boş sepet ${s} kilogram. İçine ${a} kilogram elma ve ${b} kilogram armut koyduk. Dolu sepet kaç kilogram oldu?`,ans:s+a+b,h:'Sepetin kendisi de tartılır.',w:`${s} + ${a} + ${b} = ${s+a+b}`}},
 ()=>{const a=R(11,17),b=R(11,17),c=R(2,7);return{t:`Sınıfta ${a} kız, ${b} erkek öğrenci var. Bugün ${c} öğrenci gelmedi. Bugün sınıfta kaç öğrenci var?`,ans:a+b-c,h:'Önce sınıfın tamamını bul.',w:`${a} + ${b} = ${a+b}, ${a+b} − ${c} = ${a+b-c}`}},
 ()=>{const a=R(4,12),b=R(6,18);return{t:`Ela sırada baştan ${a}. kişi. Arkasında ${b} kişi var. Sırada toplam kaç kişi var?`,ans:a+b,h:'Baştan Ela\'ya kadar kaç kişi var? Ela\'yı da say.',w:`${a} + ${b} = ${a+b}`}}
],
3:[
 ()=>{const a=R(50,70),b=R(20,30),c=R(25,40),d=R(12,28);return{t:`Kumbaramda ${a} lira vardı. Dedem ${b} lira daha verdi. ${c} liraya kitap, ${d} liraya boya aldım. Kaç liram kaldı?`,ans:a+b-c-d,h:'Önce bütün parayı, sonra bütün harcamayı bul.',w:`${a} + ${b} = ${a+b}, ${c} + ${d} = ${c+d}, ${a+b} − ${c+d} = ${a+b-c-d}`}},
 ()=>{const a=R(20,34)*10,b=R(8,15)*10,c=R(3,7)*10;return{t:`Kütüphanede ${a} kitap vardı. ${b} yeni kitap geldi, ${c} kitap ödünç verildi. Kütüphanede kaç kitap var?`,ans:a+b-c,h:'Geleni ekle, gideni çıkar.',w:`${a} + ${b} − ${c} = ${a+b-c}`}},
 ()=>{const a=R(5,14),b=R(4,13);return{t:`Can bir sırada önden ${a}., arkadan ${b}. kişi. Sırada toplam kaç kişi var?`,ans:a+b-1,h:'Can\'ı iki kez saydın mı?',w:`${a} + ${b} = ${a+b}, Can iki kez sayıldı: ${a+b} − 1 = ${a+b-1}`}},
 ()=>{const d=R(3,9),k=R(12,30);return{t:`Ada'nın ${k+2*d} cevizi, Kaan'ın ${k} cevizi var. Ada, Kaan'a kaç ceviz verirse cevizleri eşit olur?`,ans:d,h:'Biri azalırken öteki artıyor. Küçük bir sayıyla dene.',w:`Ada: ${k+2*d} − ${d} = ${k+d}. Kaan: ${k} + ${d} = ${k+d}`}},
 ()=>{const x=R(20,60),a=R(12,30),b=R(5,19);return{t:`Aklımdan bir sayı tuttum. ${a} ekledim, sonra ${b} çıkardım ve ${x+a-b} buldum. Tuttuğum sayı kaçtı?`,ans:x,h:'Sondan başa git, işlemleri tersine çevir.',w:`${x+a-b} + ${b} = ${x+a}, ${x+a} − ${a} = ${x}`}},
 ()=>{const a=R(20,35),b=R(3,8),c=R(9,15);return{t:`Lale ${a} yaşında. Kerem, Lale'den ${b} yaş küçük. Aslı, Kerem'den ${c} yaş büyük. Aslı kaç yaşında?`,ans:a-b+c,h:'Önce Kerem\'in yaşını bul.',w:`Kerem: ${a} − ${b} = ${a-b}. Aslı: ${a-b} + ${c} = ${a-b+c}`}},
 ()=>{const h=R(8,11),m=R(4,10)*5,n=R(1,6)*5;return{t:`Tren saat ${h}:${m} olunca kalktı, saat ${h+1}:${String(n).padStart(2,'0')} olunca vardı. Yolculuk kaç dakika sürdü?`,ans:60-m+n,h:`Önce saat ${h+1}:00 olana kadar say.`,w:`${60-m} + ${n} = ${60-m+n} dakika`}},
 ()=>{const a=R(50,85),b=R(35,60),c=R(10,30);return{t:`200 lirayla ${a} liralık bir top ve ${b} liralık bir ip aldım. Sonra annem ${c} lira harçlık verdi. Şimdi kaç liram var?`,ans:200-a-b+c,h:'Harçlık parayı artırır.',w:`${a} + ${b} = ${a+b}, 200 − ${a+b} = ${200-a-b}, ${200-a-b} + ${c} = ${200-a-b+c}`}},
 ()=>{const lo=R(80,99),mid=R(102,125),hi=R(130,160);const s=[lo,mid,hi].sort(()=>Math.random()-.5);return{t:`Pazartesi ${s[0]}, salı ${s[1]}, çarşamba ${s[2]} bilet satıldı. En çok satılan gün, en az satılan günden kaç bilet fazla satıldı?`,ans:hi-lo,h:'Önce en çok ve en az satılan günü bul.',w:`${hi} − ${lo} = ${hi-lo}`}},
 ()=>{const k=R(2,5),a=R(180,260),b=R(80,140);return{t:`${k} katlı bir okulda ${a} öğrenci var. ${b} tanesi kız. Okulda kaç erkek öğrenci var?`,ans:a-b,h:'Kat sayısı bu soruda işe yarıyor mu?',w:`Kat sayısı gerekmez. ${a} − ${b} = ${a-b}`}},
 ()=>{const n=R(6,15);return{t:`Düz bir yolun kenarına yan yana ${n} ağaç dikildi. Yan yana duran her iki ağacın arasına bir çiçek dikildi. Kaç çiçek dikildi?`,ans:n-1,h:'Çizerek dene, boşlukları say.',w:`${n} ağacın arasında ${n-1} boşluk var.`}},
 ()=>{const b=R(20,40),d=R(6,20);return{t:`İki kutuda toplam ${b+b+d} düğme var. Birinci kutuda ${b+d} düğme var. Birinci kutuda, ikinciden kaç düğme fazla var?`,ans:d,h:'Önce ikinci kutuda kaç düğme olduğunu bul.',w:`İkinci kutu: ${b+b+d} − ${b+d} = ${b}. Fark: ${b+d} − ${b} = ${d}`}}
],
4:[
 ()=>{const a=R(40,60),b=R(8,15),c=R(10,20),d=R(12,25);return{t:`Trende ${a} yolcu vardı. İlk durakta ${b} kişi indi, ${c} kişi bindi. İkinci durakta ${d} kişi indi. Trende kaç yolcu kaldı?`,ans:a-b+c-d,h:'Durak durak ilerle. Her durakta yeni sayıyı bul.',w:`${a} − ${b} + ${c} = ${a-b+c}, ${a-b+c} − ${d} = ${a-b+c-d}`}},
 ()=>{const a=R(20,40),b=R(8,20),c=R(5,15);return{t:`Ece'nin ${a} çıkartması var. Can'ın çıkartmaları Ece'ninkilerden ${b} fazla. Su'nun çıkartmaları Can'ınkilerden ${c} az. Üçünün toplam kaç çıkartması var?`,ans:a+a+b+a+b-c,h:'Önce Can\'ın, sonra Su\'nun çıkartmalarını bul. En sonda topla.',w:`Can: ${a} + ${b} = ${a+b}. Su: ${a+b} − ${c} = ${a+b-c}. Toplam: ${a} + ${a+b} + ${a+b-c} = ${a+a+b+a+b-c}`}},
 ()=>{const a=R(12,30),b=R(3,9);return{t:`Zeynep pazartesi ${a} sayfa okudu. Salı ve çarşamba, her gün bir önceki günden ${b} sayfa fazla okudu. Üç günde toplam kaç sayfa okudu?`,ans:a+a+b+a+b+b,h:'Önce salı, sonra çarşamba kaç sayfa okuduğunu bul.',w:`Salı: ${a} + ${b} = ${a+b}. Çarşamba: ${a+b} + ${b} = ${a+b+b}. Toplam: ${a} + ${a+b} + ${a+b+b} = ${a+a+b+a+b+b}`}},
 ()=>{const k=R(6,20),f=R(2,10);return{t:`İki sayının toplamı ${k+k+f}. Büyük sayı, küçük sayıdan ${f} fazla. Büyük sayı kaçtır?`,ans:k+f,h:'Bir sayı dene, toplamı tutuyor mu bak.',w:`Küçük ${k}, büyük ${k+f}. ${k} + ${k+f} = ${k+k+f}`}},
 ()=>{const a=R(75,110),b=R(60,95),c=R(70,100);return{t:`200 liram var. ${a} liralık bir oyun, ${b} liralık bir kitap ve ${c} liralık bir top almak istiyorum. Kaç liraya daha ihtiyacım var?`,ans:a+b+c-200,h:'Önce üçünün toplam fiyatını bul.',w:`${a} + ${b} + ${c} = ${a+b+c}, ${a+b+c} − 200 = ${a+b+c-200}`}},
 ()=>{const o=R(1,4),f=R(1,9-o);return{t:`İki basamaklı bir sayı düşün. Onlar basamağındaki rakam, birler basamağındakinden ${f} fazla. Rakamlarının toplamı ${o+o+f}. Bu sayı kaçtır?`,ans:(o+f)*10+o,h:'Önce rakamları bul: toplamı ve farkı tutan iki rakam ara.',w:`Rakamlar ${o+f} ve ${o}: ${o+f} + ${o} = ${o+o+f}. Sayı ${(o+f)*10+o}`}},
 ()=>{const a=R(20,45),b=R(10,30),c=R(12,28),k=R(30,45),x=k+c-b+a;return{t:`Kumbaramdan ${a} lira harcadım. Sonra kumbarama ${b} lira koydum, ardından ${c} lira daha harcadım. Şimdi ${k} liram var. Başta kaç liram vardı?`,ans:x,h:'Sondan başa git: harcananı geri ekle, konulanı çıkar.',w:`${k} + ${c} = ${k+c}, ${k+c} − ${b} = ${k+c-b}, ${k+c-b} + ${a} = ${x}`}},
 ()=>{const u=R(5,9),k=R(1,3);return{t:`Bir salyangoz duvara tırmanıyor. Her gündüz ${u} metre çıkıyor, her gece ${k} metre geri kayıyor. Üçüncü günün akşamı, gece olmadan, kaç metre yüksektedir?`,ans:u-k+u-k+u,h:'Gün gün yaz. Üçüncü gece henüz kaymadı.',w:`${u} − ${k} + ${u} − ${k} + ${u} = ${u-k+u-k+u}`}},
 ()=>{const a=R(14,22),b=R(7,12),c=R(3,9);return{t:`Ablam ${a}, ben ${b} yaşındayım. ${c} yıl sonra yaşlarımızın toplamı kaç olur?`,ans:a+b+c+c,h:'Yıllar ikinize de eklenir.',w:`${a} + ${c} = ${a+c}, ${b} + ${c} = ${b+c}, ${a+c} + ${b+c} = ${a+b+c+c}`}},
 ()=>{const a=R(4,12),b=R(4,12),c=R(3,9);return{t:`Bir sırada Ali önden ${a}., Banu arkadan ${b}. kişi. Ali, Banu'nun önünde ve aralarında ${c} kişi var. Sırada toplam kaç kişi var?`,ans:a+b+c,h:'Sırayı çiz: Ali\'ye kadar, araları, Banu\'dan sonrası.',w:`${a} + ${c} + ${b} = ${a+b+c}`}}
]};

/* ---------- İngilizce: [seviye, konu, soru, doğru, yanlışlar (null: yazarak cevap), açıklama] ---------- */
const DIL=[
[1,'Dil bilgisi','She ___ a teacher.','is',['are','am','be'],'She ile is kullanılır.'],
[1,'Dil bilgisi','They ___ my friends.','are',['is','am','be'],'They ile are kullanılır.'],
[1,'Çoğul','one cat, three ___','cats',['cat','cates','caties'],'Birden fazla olunca sona s gelir.'],
[1,'Dil bilgisi','I ___ two sisters.','have',['has','am','is'],'I ile have kullanılır.'],
[1,'Dil bilgisi','He ___ a red bike.','has',['have','are','am'],'He ile has kullanılır.'],
[1,'Yapabilmek','A fish can ___, but it can\'t walk.','swim',['fly','read','sing'],'Balık yüzer: swim.'],
[1,'Çoğul','one box, two ___','boxes',['boxs','box','boxies'],'x ile biten kelimeye es gelir.'],
[1,'Dil bilgisi','___ you like milk?','Do',['Does','Is','Are'],'You ile soru Do ile başlar.'],
[2,'Şimdiki zaman','Look! The baby ___ now.','is sleeping',['sleep','are sleeping','sleeping'],'Şu an olan iş: is + sleeping.'],
[2,'Geniş zaman','My brother ___ football every Saturday.','plays',['play','playing','are play'],'He, she, it ile fiile s gelir.'],
[2,'Olumsuz','She ___ like onions.','doesn\'t',['don\'t','isn\'t','aren\'t'],'She ile doesn\'t kullanılır.'],
[2,'Düzensiz çoğul','one child, four ___','children',['childs','childrens','childes'],'child kelimesinin çoğulu children.'],
[2,'Düzensiz çoğul','one mouse, two ___','mice',['mouses','mouse','mices'],'mouse kelimesinin çoğulu mice.'],
[2,'Cümle kurma','Put the words in order: always / I / breakfast / eat','I always eat breakfast.',['I breakfast always eat.','Always breakfast I eat.','Eat I always breakfast.'],'Sıra: kim, always, iş, ne.'],
[2,'Cümle kurma','Put the words in order: is / where / cat / the / ?','Where is the cat?',['Where the cat is?','Is where the cat?','The cat where is?'],'Soru kelimesi başta, sonra is.'],
[2,'Miktar','How ___ apples are there in the basket?','many',['much','old','long'],'Sayılabilen şeylerde How many.'],
[2,'Sahiplik','This is Anna. ___ hair is long.','Her',['His','She','Its'],'Anna\'nın saçı: her hair.'],
[2,'Yer bildirme','There ___ three birds in the tree.','are',['is','am','be'],'Birden fazla kuş var: there are.'],
[2,'a / an','I have ___ umbrella.','an',['a','two','some'],'umbrella ünlü sesle başlar: an.'],
[2,'Zaman','My birthday is ___ July.','in',['on','at','to'],'Aylarda in kullanılır.'],
[3,'Geçmiş zaman','We ___ to the zoo last week.','went',['go','goes','going'],'last week geçmiş, go fiili went olur.'],
[3,'Geçmiş zaman','___ you see the rainbow yesterday?','Did',['Do','Are','Does'],'Geçmişte soru Did ile başlar.'],
[3,'Geçmiş zaman','She ___ a big fish yesterday.','caught',['catch','catched','catches'],'catch fiilinin geçmişi caught.'],
[3,'Karşılaştırma','An elephant is ___ than a mouse.','heavier',['heavy','heaviest','more heavy'],'than varsa heavier.'],
[3,'Karşılaştırma','This book is ___ than that one.','more interesting',['interestinger','most interesting','interesting'],'Uzun kelimelerde more kullanılır.'],
[3,'En üstünlük','It is the ___ mountain in the country.','highest',['high','higher','most high'],'the ile en yüksek: highest.'],
[3,'Bağlaç','I was tired, ___ I went to bed early.','so',['but','or','because'],'Yorgundum, bu yüzden erken yattım.'],
[3,'Bağlaç','He stayed at home ___ he was ill.','because',['so','but','or'],'Hastaydı, bunun için evde kaldı.'],
[3,'Yanlışı bul','Which sentence is correct?','He doesn\'t have a bike.',['He don\'t have a bike.','He doesn\'t has a bike.','He not have a bike.'],'doesn\'t\'tan sonra fiil yalın kalır.'],
[3,'Gelecek zaman','Look at those dark clouds! It ___ rain.','is going to',['was','went to','are going to'],'Birazdan olacak: is going to.'],
[3,'Yazma','Write the past form: today I eat, yesterday I ___.','ate',null,'eat fiilinin geçmişi ate.'],
[3,'Yazma','Write the missing word: good, better, ___.','best',null,'good, better, best.']
];
const KEL=[
[1,'Zıt anlam','The opposite of "big" is ___.','small',['tall','fast','old'],'big büyük, small küçük demek.'],
[1,'Yer bildirme','The cat is under the table. Where is the cat?','below the table',['on top of the table','next to the table','in a box'],'under ve below, altında demek.'],
[1,'Farklı olanı bul','Which one is not an animal?','spoon',['horse','duck','sheep'],'spoon kaşık demek.'],
[1,'Bilmece','It is yellow and long. Monkeys love it. What is it?','a banana',['a carrot','an apple','a grape'],'Sarı ve uzun: muz.'],
[1,'Günler','Which day comes after Tuesday?','Wednesday',['Monday','Thursday','Sunday'],'Salıdan sonra çarşamba gelir.'],
[1,'Yazım','Which word is spelled correctly?','yellow',['yelow','yellov','yallow'],'yellow iki l ve w ile yazılır.'],
[2,'Mantık','It\'s raining. Take your ___.','umbrella',['sunglasses','pillow','swimsuit'],'Yağmurda şemsiye gerekir.'],
[2,'Soru kelimeleri','"___ is my bag?" "It\'s behind the door."','Where',['Who','When','What time'],'Cevap bir yer, soru Where olur.'],
[2,'Saat','It\'s half past three. What time is it?','3:30',['3:00','2:30','3:15'],'half past three, üç buçuk demek.'],
[2,'Bilmece','It has four legs, but it can\'t walk. You eat your dinner on it. What is it?','a table',['a dog','a plate','a bed'],'Dört ayaklı ama yürümez: masa.'],
[2,'Aile','Your mother\'s sister is your ___.','aunt',['uncle','cousin','grandmother'],'Annenin kız kardeşi: teyze, aunt.'],
[2,'Meslekler','This person puts out fires. Who is it?','a firefighter',['a baker','a dentist','a pilot'],'put out fires, yangın söndürmek demek.'],
[2,'Yazım','Which word is spelled correctly?','beautiful',['beutiful','beautifull','butiful'],'b-e-a-u-t-i-f-u-l.'],
[2,'Yazma','Write the opposite of "hot".','cold',null,'hot sıcak, cold soğuk demek.'],
[3,'Bilmece','You wear them on your feet, but only inside the house. What are they?','slippers',['gloves','boots','scarves'],'Evde ayağa giyilen: terlik.'],
[3,'Kelime anlamı','"The box was empty." What does it mean?','There was nothing in the box.',['The box was very heavy.','The box was full of toys.','The box was closed.'],'empty, boş demek.'],
[3,'Bilmece','The more you take from it, the bigger it gets. What is it?','a hole',['a cake','a bag','a river'],'Aldıkça büyüyen şey: çukur.'],
[3,'Bilmece','It has hands, but it can\'t clap. What is it?','a clock',['a monkey','a glove','a baby'],'clock hands, saatin akrebi ve yelkovanı.'],
[3,'Farklı olanı bul','Which one is different?','whisper',['kitchen','bedroom','bathroom'],'Ötekiler oda, whisper fısıldamak.'],
[3,'Mantık','Yesterday was Friday. What day is tomorrow?','Sunday',['Saturday','Thursday','Monday'],'Dün cuma ise bugün cumartesi, yarın pazar.'],
[3,'Deyim','"It was a piece of cake!" What does it mean?','It was very easy.',['It was delicious.','It was very hard.','It was my birthday.'],'a piece of cake, çok kolay demek.'],
[3,'Yazma','A baby cat is called a ___. Write the word.','kitten',null,'Yavru kedi: kitten.']
];
/* okuma parçaları: [seviye, metin, [[soru, doğru, yanlışlar, açıklama], ...]] */
const OKU=[
[1,'Tom has a small brown dog. Its name is Max. Max likes to run in the park, but he doesn\'t like water.',[
 ['What colour is Max?','brown',['black','white','grey'],'"small brown dog" yazıyor.'],
 ['What doesn\'t Max like?','water',['the park','running','Tom'],'"he doesn\'t like water" yazıyor.'],
 ['Who is Max?','Tom\'s dog',['Tom\'s friend','Tom\'s brother','a cat'],'"Its name is Max", köpeğin adı.'],
 ['Where does Max like to run?','in the park',['in the house','at school','in the water'],'"run in the park" yazıyor.']]],
[1,'This is my room. My bed is next to the window. There are two pictures on the wall. My teddy bear is on the bed.',[
 ['What is next to the window?','the bed',['the door','a picture','a chair'],'"My bed is next to the window."'],
 ['How many pictures are there?','two',['one','three','four'],'"two pictures" yazıyor.'],
 ['Where is the teddy bear?','on the bed',['under the bed','on the wall','at the window'],'"on the bed" yazıyor.'],
 ['Where are the pictures?','on the wall',['on the bed','on the floor','in a box'],'"on the wall" yazıyor.']]],
[2,'Emma gets up at seven o\'clock. She has breakfast with her dad. Her mum is a nurse, so she goes to work very early. Emma walks to school with her friend Lily.',[
 ['Who does Emma have breakfast with?','her dad',['her mum','Lily','her teacher'],'"breakfast with her dad" yazıyor.'],
 ['Why does Emma\'s mum leave early?','Because she is a nurse.',['Because she is late.','Because she walks to school.','Because she isn\'t hungry.'],'"so", bu yüzden demek.'],
 ['How does Emma go to school?','on foot',['by bus','by car','by bike'],'walk, yürümek; on foot, yürüyerek demek.'],
 ['What time does Emma get up?','7:00',['7:30','6:00','8:00'],'"seven o\'clock" saat yedi.']]],
[2,'Ben has three pets: a cat, a rabbit and a parrot. The cat sleeps all day. The rabbit eats carrots. The parrot can say "Good morning!", but it says it at night.',[
 ['How many pets does Ben have?','three',['two','four','one'],'"three pets" yazıyor.'],
 ['Which pet can speak?','the parrot',['the cat','the rabbit','the dog'],'parrot, papağan demek.'],
 ['What is funny about the parrot?','It says "Good morning!" at night.',['It eats carrots.','It sleeps all day.','It can\'t speak.'],'Gece "Günaydın" diyor.'],
 ['What does the cat do all day?','It sleeps.',['It eats.','It plays.','It sings.'],'"The cat sleeps all day."']]],
[2,'It is Saturday. Mia and her brother want to make a cake. They have eggs, milk and flour, but they don\'t have any sugar. Mia goes to the shop.',[
 ['What will Mia buy?','sugar',['eggs','milk','flour'],'Şekerleri yok: "don\'t have any sugar".'],
 ['Who is making the cake?','Mia and her brother',['Mia\'s mum','only Mia','the shopkeeper'],'"Mia and her brother" yazıyor.'],
 ['What day is it?','Saturday',['Sunday','Friday','Monday'],'"It is Saturday."'],
 ['Which of these do they have at home?','flour',['sugar','chocolate','bananas'],'flour, un demek.']]],
[3,'Yesterday was Sunday. Lucy went to the beach with her grandmother. They made a big sandcastle and ate ice cream. It started to rain at four o\'clock, so they went home.',[
 ['Why did they go home?','Because it started to rain.',['Because they were hungry.','Because it was Monday.','Because the sandcastle broke.'],'"so", bu yüzden demek.'],
 ['What day is it today?','Monday',['Sunday','Saturday','Tuesday'],'Dün pazar ise bugün pazartesi.'],
 ['Who went to the beach with Lucy?','her grandmother',['her teacher','her brother','nobody'],'"with her grandmother" yazıyor.'],
 ['What did they do before the rain?','They made a sandcastle.',['They went home.','They watched a film.','They bought a boat.'],'before, önce demek.']]],
[3,'Ben is taller than Sam. Sam is taller than Leo. Leo is the fastest runner in the class, but Ben is the best swimmer.',[
 ['Who is the shortest of the three boys?','Leo',['Ben','Sam','We don\'t know.'],'Ben > Sam > Leo.'],
 ['Who is the tallest?','Ben',['Sam','Leo','We don\'t know.'],'Ben, Sam\'den; Sam, Leo\'dan uzun.'],
 ['Who will probably win a running race?','Leo',['Ben','Sam','nobody'],'fastest runner, en hızlı koşucu.'],
 ['What is Ben very good at?','swimming',['running','singing','drawing'],'best swimmer, en iyi yüzücü.']]],
[3,'A hungry fox saw some grapes on a high wall. He jumped and jumped, but he couldn\'t reach them. "Those grapes are sour anyway," he said, and he walked away.',[
 ['Why couldn\'t the fox eat the grapes?','They were too high.',['They were too small.','He wasn\'t hungry.','A bird ate them.'],'"high wall": duvar yüksekti.'],
 ['Did the fox taste the grapes?','No, he didn\'t.',['Yes, he did.','Yes, they were sweet.','Yes, two of them.'],'Uzanamadı, tadına bakamadı.'],
 ['Why did the fox say the grapes were sour?','Because he couldn\'t get them.',['Because he tasted them.','Because they were green.','Because a friend told him.'],'Ulaşamayınca beğenmemiş gibi yaptı.'],
 ['What does "walked away" mean?','He left.',['He fell down.','He jumped again.','He slept.'],'walk away, uzaklaşmak demek.']]]
];
const SOZ={
1:[['butterfly','kelebek'],['kitchen','mutfak'],['winter','kış'],['shoulder','omuz'],['bridge','köprü'],['cloud','bulut'],['farmer','çiftçi'],['forest','orman'],['island','ada'],['window','pencere'],['spoon','kaşık'],['snake','yılan']],
2:[['thirsty','susamış'],['angry','kızgın'],['heavy','ağır'],['forget','unutmak'],['neighbour','komşu'],['kite','uçurtma'],['pocket','cep'],['dangerous','tehlikeli'],['early','erken'],['library','kütüphane'],['quiet','sessiz'],['ladder','merdiven'],['blanket','battaniye'],['borrow','ödünç almak']],
3:[['brave','cesur'],['journey','yolculuk'],['careful','dikkatli'],['believe','inanmak'],['shadow','gölge'],['empty','boş'],['invent','icat etmek'],['polite','nazik'],['curious','meraklı'],['deep','derin'],['narrow','dar'],['throw','fırlatmak'],['squirrel','sincap'],['breathe','nefes almak'],['whisper','fısıldamak'],['treasure','hazine']]
};
window.MilaEk={PROB,DIL,KEL,OKU,SOZ};
})();
