// Словарик: [арабский, ru, uz, пояснение ru, uz, слово в русском тексте, слово в узбекском тексте]
// Длинные названия ставить раньше коротких: «харф джарр» перед «харф».
const WORDS=[
["حَرْفُ الْجَرِّ","Харф джарр","Jar harfi","Харф, после которого исм получает касру: مِنْ، إِلَى، عَلَى، فِي، بِ.","Undan keyin ism kasra oladigan harf: مِنْ، إِلَى، عَلَى، فِي، بِ.","харф[а-я]* джарр","jar harf"],
["النَّحْوُ","Нахв","Nahv","Наука об окончании слова в предложении и его причине.","Gapdagi so‘z oxiri va uning sababi haqidagi ilm.","нахв","nahv"],
["الصَّرْفُ","Сарф","Sarf","Наука о форме самого слова: как из одного корня получаются разные слова.","So‘zning o‘z shakli haqidagi ilm: bir o‘zakdan turli so‘zlar qanday yasaladi.","сарф","sarf"],
["الِاسْمُ","Исм","Ism","Слово, которое понятно само и не указывает на время.","O‘zi tushunarli va zamonni bildirmaydigan so‘z.","исм","ism"],
["الْفِعْلُ","Фи’ль","Fe’l","Слово, которое понятно само и указывает на время.","O‘zi tushunarli va zamonni bildiradigan so‘z.","фи’л","fe’l"],
["الْحَرْفُ","Харф","Harf","Слово, которое понятно только вместе с другим словом.","Faqat boshqa so‘z bilan tushunarli bo‘ladigan so‘z.","харф","harf"],
["التَّنْوِينُ","Танвин","Tanvin","Звук «н» на конце исма: -ун, -ан, -ин. На письме двойная огласовка.","Ism oxiridagi «n» tovushi: -un, -an, -in. Yozuvda ikkita harakat.","танвин","tanvin"],
["الْكَسْرَةُ","Касра","Kasra","Огласовка «и», черта под буквой: بِ.","«i» harakati, harf ostidagi chiziq: بِ.","каср","kasra"],
["الضَّمَّةُ","Дамма","Damma","Огласовка «у» над буквой: بُ.","Harf ustidagi «u» harakati: بُ.","дамм","damma"],
["الْفَتْحَةُ","Фатха","Fatha","Огласовка «а», черта над буквой: بَ.","«a» harakati, harf ustidagi chiziq: بَ.","фатх","fatha"],
["السُّكُونُ","Сукун","Sukun","Знак, что у буквы нет гласного: بْ.","Harfda unli yo‘qligini bildiradigan belgi: بْ.","сукун","sukun"],
["أَلْ","Алиф-лям","Alif-lom","Приставка «аль-»: делает исм определённым, известным.","«Al-» qo‘shimchasi: ismni aniq, ma’lum qiladi.","алиф-лям","alif-lom"]];
