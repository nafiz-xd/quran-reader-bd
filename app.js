/* Quran Reader BD — data from AlQuran Cloud (api.alquran.cloud) */
const SURAHS = [{"n": 1, "ar": "سُورَةُ ٱلْفَاتِحَةِ", "en": "Al-Faatiha", "mean": "The Opening", "bn": "আল-ফাতিহা", "ayahs": 7, "rev": "Meccan"}, {"n": 2, "ar": "سُورَةُ البَقَرَةِ", "en": "Al-Baqara", "mean": "The Cow", "bn": "আল-বাকারা", "ayahs": 286, "rev": "Medinan"}, {"n": 3, "ar": "سُورَةُ آلِ عِمۡرَانَ", "en": "Aal-i-Imraan", "mean": "The Family of Imraan", "bn": "আলে ইমরান", "ayahs": 200, "rev": "Medinan"}, {"n": 4, "ar": "سُورَةُ النِّسَاءِ", "en": "An-Nisaa", "mean": "The Women", "bn": "আন-নিসা", "ayahs": 176, "rev": "Medinan"}, {"n": 5, "ar": "سُورَةُ المَائـِدَةِ", "en": "Al-Maaida", "mean": "The Table", "bn": "আল-মায়িদাহ", "ayahs": 120, "rev": "Medinan"}, {"n": 6, "ar": "سُورَةُ الأَنۡعَامِ", "en": "Al-An'aam", "mean": "The Cattle", "bn": "আল-আনআম", "ayahs": 165, "rev": "Meccan"}, {"n": 7, "ar": "سُورَةُ الأَعۡرَافِ", "en": "Al-A'raaf", "mean": "The Heights", "bn": "আল-আরাফ", "ayahs": 206, "rev": "Meccan"}, {"n": 8, "ar": "سُورَةُ الأَنفَالِ", "en": "Al-Anfaal", "mean": "The Spoils of War", "bn": "আল-আনফাল", "ayahs": 75, "rev": "Medinan"}, {"n": 9, "ar": "سُورَةُ التَّوۡبَةِ", "en": "At-Tawba", "mean": "The Repentance", "bn": "আত-তাওবাহ", "ayahs": 129, "rev": "Medinan"}, {"n": 10, "ar": "سُورَةُ يُونُسَ", "en": "Yunus", "mean": "Jonas", "bn": "ইউনুস", "ayahs": 109, "rev": "Meccan"}, {"n": 11, "ar": "سُورَةُ هُودٍ", "en": "Hud", "mean": "Hud", "bn": "হুদ", "ayahs": 123, "rev": "Meccan"}, {"n": 12, "ar": "سُورَةُ يُوسُفَ", "en": "Yusuf", "mean": "Joseph", "bn": "ইউসুফ", "ayahs": 111, "rev": "Meccan"}, {"n": 13, "ar": "سُورَةُ الرَّعۡدِ", "en": "Ar-Ra'd", "mean": "The Thunder", "bn": "আর-রাদ", "ayahs": 43, "rev": "Medinan"}, {"n": 14, "ar": "سُورَةُ إِبۡرَاهِيمَ", "en": "Ibrahim", "mean": "Abraham", "bn": "ইবরাহিম", "ayahs": 52, "rev": "Meccan"}, {"n": 15, "ar": "سُورَةُ الحِجۡرِ", "en": "Al-Hijr", "mean": "The Rock", "bn": "আল-হিজর", "ayahs": 99, "rev": "Meccan"}, {"n": 16, "ar": "سُورَةُ النَّحۡلِ", "en": "An-Nahl", "mean": "The Bee", "bn": "আন-নাহল", "ayahs": 128, "rev": "Meccan"}, {"n": 17, "ar": "سُورَةُ الإِسۡرَاءِ", "en": "Al-Israa", "mean": "The Night Journey", "bn": "আল-ইসরা", "ayahs": 111, "rev": "Meccan"}, {"n": 18, "ar": "سُورَةُ الكَهۡفِ", "en": "Al-Kahf", "mean": "The Cave", "bn": "আল-কাহফ", "ayahs": 110, "rev": "Meccan"}, {"n": 19, "ar": "سُورَةُ مَرۡيَمَ", "en": "Maryam", "mean": "Mary", "bn": "মারইয়াম", "ayahs": 98, "rev": "Meccan"}, {"n": 20, "ar": "سُورَةُ طه", "en": "Taa-Haa", "mean": "Taa-Haa", "bn": "ত্বা-হা", "ayahs": 135, "rev": "Meccan"}, {"n": 21, "ar": "سُورَةُ الأَنبِيَاءِ", "en": "Al-Anbiyaa", "mean": "The Prophets", "bn": "আল-আম্বিয়া", "ayahs": 112, "rev": "Meccan"}, {"n": 22, "ar": "سُورَةُ الحَجِّ", "en": "Al-Hajj", "mean": "The Pilgrimage", "bn": "আল-হজ", "ayahs": 78, "rev": "Medinan"}, {"n": 23, "ar": "سُورَةُ المُؤۡمِنُونَ", "en": "Al-Muminoon", "mean": "The Believers", "bn": "আল-মুমিনুন", "ayahs": 118, "rev": "Meccan"}, {"n": 24, "ar": "سُورَةُ النُّورِ", "en": "An-Noor", "mean": "The Light", "bn": "আন-নূর", "ayahs": 64, "rev": "Medinan"}, {"n": 25, "ar": "سُورَةُ الفُرۡقَانِ", "en": "Al-Furqaan", "mean": "The Criterion", "bn": "আল-ফুরকান", "ayahs": 77, "rev": "Meccan"}, {"n": 26, "ar": "سُورَةُ الشُّعَرَاءِ", "en": "Ash-Shu'araa", "mean": "The Poets", "bn": "আশ-শুআরা", "ayahs": 227, "rev": "Meccan"}, {"n": 27, "ar": "سُورَةُ النَّمۡلِ", "en": "An-Naml", "mean": "The Ant", "bn": "আন-নামল", "ayahs": 93, "rev": "Meccan"}, {"n": 28, "ar": "سُورَةُ القَصَصِ", "en": "Al-Qasas", "mean": "The Stories", "bn": "আল-কাসাস", "ayahs": 88, "rev": "Meccan"}, {"n": 29, "ar": "سُورَةُ العَنكَبُوتِ", "en": "Al-Ankaboot", "mean": "The Spider", "bn": "আল-আনকাবুত", "ayahs": 69, "rev": "Meccan"}, {"n": 30, "ar": "سُورَةُ الرُّومِ", "en": "Ar-Room", "mean": "The Romans", "bn": "আর-রূম", "ayahs": 60, "rev": "Meccan"}, {"n": 31, "ar": "سُورَةُ لُقۡمَانَ", "en": "Luqman", "mean": "Luqman", "bn": "লুকমান", "ayahs": 34, "rev": "Meccan"}, {"n": 32, "ar": "سُورَةُ السَّجۡدَةِ", "en": "As-Sajda", "mean": "The Prostration", "bn": "আস-সাজদাহ", "ayahs": 30, "rev": "Meccan"}, {"n": 33, "ar": "سُورَةُ الأَحۡزَابِ", "en": "Al-Ahzaab", "mean": "The Clans", "bn": "আল-আহযাব", "ayahs": 73, "rev": "Medinan"}, {"n": 34, "ar": "سُورَةُ سَبَإٍ", "en": "Saba", "mean": "Sheba", "bn": "সাবা", "ayahs": 54, "rev": "Meccan"}, {"n": 35, "ar": "سُورَةُ فَاطِرٍ", "en": "Faatir", "mean": "The Originator", "bn": "ফাতির", "ayahs": 45, "rev": "Meccan"}, {"n": 36, "ar": "سُورَةُ يسٓ", "en": "Yaseen", "mean": "Yaseen", "bn": "ইয়াসিন", "ayahs": 83, "rev": "Meccan"}, {"n": 37, "ar": "سُورَةُ الصَّافَّاتِ", "en": "As-Saaffaat", "mean": "Those drawn up in Ranks", "bn": "আস-সাফফাত", "ayahs": 182, "rev": "Meccan"}, {"n": 38, "ar": "سُورَةُ صٓ", "en": "Saad", "mean": "The letter Saad", "bn": "সাদ", "ayahs": 88, "rev": "Meccan"}, {"n": 39, "ar": "سُورَةُ الزُّمَرِ", "en": "Az-Zumar", "mean": "The Groups", "bn": "আয-যুমার", "ayahs": 75, "rev": "Meccan"}, {"n": 40, "ar": "سُورَةُ غَافِرٍ", "en": "Ghafir", "mean": "The Forgiver", "bn": "গাফির", "ayahs": 85, "rev": "Meccan"}, {"n": 41, "ar": "سُورَةُ فُصِّلَتۡ", "en": "Fussilat", "mean": "Explained in detail", "bn": "ফুসসিলাত", "ayahs": 54, "rev": "Meccan"}, {"n": 42, "ar": "سُورَةُ الشُّورَىٰ", "en": "Ash-Shura", "mean": "Consultation", "bn": "আশ-শূরা", "ayahs": 53, "rev": "Meccan"}, {"n": 43, "ar": "سُورَةُ الزُّخۡرُفِ", "en": "Az-Zukhruf", "mean": "Ornaments of gold", "bn": "আয-যুখরুফ", "ayahs": 89, "rev": "Meccan"}, {"n": 44, "ar": "سُورَةُ الدُّخَانِ", "en": "Ad-Dukhaan", "mean": "The Smoke", "bn": "আদ-দুখান", "ayahs": 59, "rev": "Meccan"}, {"n": 45, "ar": "سُورَةُ الجَاثِيَةِ", "en": "Al-Jaathiya", "mean": "Crouching", "bn": "আল-জাসিয়াহ", "ayahs": 37, "rev": "Meccan"}, {"n": 46, "ar": "سُورَةُ الأَحۡقَافِ", "en": "Al-Ahqaf", "mean": "The Dunes", "bn": "আল-আহকাফ", "ayahs": 35, "rev": "Meccan"}, {"n": 47, "ar": "سُورَةُ مُحَمَّدٍ", "en": "Muhammad", "mean": "Muhammad", "bn": "মুহাম্মদ", "ayahs": 38, "rev": "Medinan"}, {"n": 48, "ar": "سُورَةُ الفَتۡحِ", "en": "Al-Fath", "mean": "The Victory", "bn": "আল-ফাতহ", "ayahs": 29, "rev": "Medinan"}, {"n": 49, "ar": "سُورَةُ الحُجُرَاتِ", "en": "Al-Hujuraat", "mean": "The Inner Apartments", "bn": "আল-হুজুরাত", "ayahs": 18, "rev": "Medinan"}, {"n": 50, "ar": "سُورَةُ قٓ", "en": "Qaaf", "mean": "The letter Qaaf", "bn": "কাফ", "ayahs": 45, "rev": "Meccan"}, {"n": 51, "ar": "سُورَةُ الذَّارِيَاتِ", "en": "Adh-Dhaariyat", "mean": "The Winnowing Winds", "bn": "আয-যারিয়াত", "ayahs": 60, "rev": "Meccan"}, {"n": 52, "ar": "سُورَةُ الطُّورِ", "en": "At-Tur", "mean": "The Mount", "bn": "আত-তূর", "ayahs": 49, "rev": "Meccan"}, {"n": 53, "ar": "سُورَةُ النَّجۡمِ", "en": "An-Najm", "mean": "The Star", "bn": "আন-নাজম", "ayahs": 62, "rev": "Meccan"}, {"n": 54, "ar": "سُورَةُ القَمَرِ", "en": "Al-Qamar", "mean": "The Moon", "bn": "আল-কামার", "ayahs": 55, "rev": "Meccan"}, {"n": 55, "ar": "سُورَةُ الرَّحۡمَٰن", "en": "Ar-Rahmaan", "mean": "The Beneficent", "bn": "আর-রহমান", "ayahs": 78, "rev": "Medinan"}, {"n": 56, "ar": "سُورَةُ الوَاقِعَةِ", "en": "Al-Waaqia", "mean": "The Inevitable", "bn": "আল-ওয়াকিয়া", "ayahs": 96, "rev": "Meccan"}, {"n": 57, "ar": "سُورَةُ الحَدِيدِ", "en": "Al-Hadid", "mean": "The Iron", "bn": "আল-হাদিদ", "ayahs": 29, "rev": "Medinan"}, {"n": 58, "ar": "سُورَةُ المُجَادلَةِ", "en": "Al-Mujaadila", "mean": "The Pleading Woman", "bn": "আল-মুজাদিলাহ", "ayahs": 22, "rev": "Medinan"}, {"n": 59, "ar": "سُورَةُ الحَشۡرِ", "en": "Al-Hashr", "mean": "The Exile", "bn": "আল-হাশর", "ayahs": 24, "rev": "Medinan"}, {"n": 60, "ar": "سُورَةُ المُمۡتَحنَةِ", "en": "Al-Mumtahana", "mean": "She that is to be examined", "bn": "আল-মুমতাহিনাহ", "ayahs": 13, "rev": "Medinan"}, {"n": 61, "ar": "سُورَةُ الصَّفِّ", "en": "As-Saff", "mean": "The Ranks", "bn": "আস-সাফ", "ayahs": 14, "rev": "Medinan"}, {"n": 62, "ar": "سُورَةُ الجُمُعَةِ", "en": "Al-Jumu'a", "mean": "Friday", "bn": "আল-জুমুআহ", "ayahs": 11, "rev": "Medinan"}, {"n": 63, "ar": "سُورَةُ المُنَافِقُونَ", "en": "Al-Munaafiqoon", "mean": "The Hypocrites", "bn": "আল-মুনাফিকুন", "ayahs": 11, "rev": "Medinan"}, {"n": 64, "ar": "سُورَةُ التَّغَابُنِ", "en": "At-Taghaabun", "mean": "Mutual Disillusion", "bn": "আত-তাগাবুন", "ayahs": 18, "rev": "Medinan"}, {"n": 65, "ar": "سُورَةُ الطَّلَاقِ", "en": "At-Talaaq", "mean": "Divorce", "bn": "আত-তালাক", "ayahs": 12, "rev": "Medinan"}, {"n": 66, "ar": "سُورَةُ التَّحۡرِيمِ", "en": "At-Tahrim", "mean": "The Prohibition", "bn": "আত-তাহরিম", "ayahs": 12, "rev": "Medinan"}, {"n": 67, "ar": "سُورَةُ المُلۡكِ", "en": "Al-Mulk", "mean": "The Sovereignty", "bn": "আল-মুলক", "ayahs": 30, "rev": "Meccan"}, {"n": 68, "ar": "سُورَةُ القَلَمِ", "en": "Al-Qalam", "mean": "The Pen", "bn": "আল-কলম", "ayahs": 52, "rev": "Meccan"}, {"n": 69, "ar": "سُورَةُ الحَاقَّةِ", "en": "Al-Haaqqa", "mean": "The Reality", "bn": "আল-হাক্কাহ", "ayahs": 52, "rev": "Meccan"}, {"n": 70, "ar": "سُورَةُ المَعَارِجِ", "en": "Al-Ma'aarij", "mean": "The Ascending Stairways", "bn": "আল-মাআরিজ", "ayahs": 44, "rev": "Meccan"}, {"n": 71, "ar": "سُورَةُ نُوحٍ", "en": "Nooh", "mean": "Noah", "bn": "নূহ", "ayahs": 28, "rev": "Meccan"}, {"n": 72, "ar": "سُورَةُ الجِنِّ", "en": "Al-Jinn", "mean": "The Jinn", "bn": "আল-জিন", "ayahs": 28, "rev": "Meccan"}, {"n": 73, "ar": "سُورَةُ المُزَّمِّلِ", "en": "Al-Muzzammil", "mean": "The Enshrouded One", "bn": "আল-মুযযাম্মিল", "ayahs": 20, "rev": "Meccan"}, {"n": 74, "ar": "سُورَةُ المُدَّثِّرِ", "en": "Al-Muddaththir", "mean": "The Cloaked One", "bn": "আল-মুদ্দাসসির", "ayahs": 56, "rev": "Meccan"}, {"n": 75, "ar": "سُورَةُ القِيَامَةِ", "en": "Al-Qiyaama", "mean": "The Resurrection", "bn": "আল-কিয়ামাহ", "ayahs": 40, "rev": "Meccan"}, {"n": 76, "ar": "سُورَةُ الإِنسَانِ", "en": "Al-Insaan", "mean": "Man", "bn": "আল-ইনসান", "ayahs": 31, "rev": "Medinan"}, {"n": 77, "ar": "سُورَةُ المُرۡسَلَاتِ", "en": "Al-Mursalaat", "mean": "The Emissaries", "bn": "আল-মুরসালাত", "ayahs": 50, "rev": "Meccan"}, {"n": 78, "ar": "سُورَةُ النَّبَإِ", "en": "An-Naba", "mean": "The Announcement", "bn": "আন-নাবা", "ayahs": 40, "rev": "Meccan"}, {"n": 79, "ar": "سُورَةُ النَّازِعَاتِ", "en": "An-Naazi'aat", "mean": "Those who drag forth", "bn": "আন-নাযিআত", "ayahs": 46, "rev": "Meccan"}, {"n": 80, "ar": "سُورَةُ عَبَسَ", "en": "Abasa", "mean": "He frowned", "bn": "আবাসা", "ayahs": 42, "rev": "Meccan"}, {"n": 81, "ar": "سُورَةُ التَّكۡوِيرِ", "en": "At-Takwir", "mean": "The Overthrowing", "bn": "আত-তাকভীর", "ayahs": 29, "rev": "Meccan"}, {"n": 82, "ar": "سُورَةُ الانفِطَارِ", "en": "Al-Infitaar", "mean": "The Cleaving", "bn": "আল-ইনফিতার", "ayahs": 19, "rev": "Meccan"}, {"n": 83, "ar": "سُورَةُ المُطَفِّفِينَ", "en": "Al-Mutaffifin", "mean": "Defrauding", "bn": "আল-মুতাফফিফীন", "ayahs": 36, "rev": "Meccan"}, {"n": 84, "ar": "سُورَةُ الانشِقَاقِ", "en": "Al-Inshiqaaq", "mean": "The Splitting Open", "bn": "আল-ইনশিকাক", "ayahs": 25, "rev": "Meccan"}, {"n": 85, "ar": "سُورَةُ البُرُوجِ", "en": "Al-Burooj", "mean": "The Constellations", "bn": "আল-বুরুজ", "ayahs": 22, "rev": "Meccan"}, {"n": 86, "ar": "سُورَةُ الطَّارِقِ", "en": "At-Taariq", "mean": "The Morning Star", "bn": "আত-তারিক", "ayahs": 17, "rev": "Meccan"}, {"n": 87, "ar": "سُورَةُ الأَعۡلَىٰ", "en": "Al-A'laa", "mean": "The Most High", "bn": "আল-আলা", "ayahs": 19, "rev": "Meccan"}, {"n": 88, "ar": "سُورَةُ الغَاشِيَةِ", "en": "Al-Ghaashiya", "mean": "The Overwhelming", "bn": "আল-গাশিয়াহ", "ayahs": 26, "rev": "Meccan"}, {"n": 89, "ar": "سُورَةُ الفَجۡرِ", "en": "Al-Fajr", "mean": "The Dawn", "bn": "আল-ফাজর", "ayahs": 30, "rev": "Meccan"}, {"n": 90, "ar": "سُورَةُ البَلَدِ", "en": "Al-Balad", "mean": "The City", "bn": "আল-বালাদ", "ayahs": 20, "rev": "Meccan"}, {"n": 91, "ar": "سُورَةُ الشَّمۡسِ", "en": "Ash-Shams", "mean": "The Sun", "bn": "আশ-শামস", "ayahs": 15, "rev": "Meccan"}, {"n": 92, "ar": "سُورَةُ اللَّيۡلِ", "en": "Al-Lail", "mean": "The Night", "bn": "আল-লাইল", "ayahs": 21, "rev": "Meccan"}, {"n": 93, "ar": "سُورَةُ الضُّحَىٰ", "en": "Ad-Dhuhaa", "mean": "The Morning Hours", "bn": "আদ-দুহা", "ayahs": 11, "rev": "Meccan"}, {"n": 94, "ar": "سُورَةُ الشَّرۡحِ", "en": "Ash-Sharh", "mean": "The Consolation", "bn": "আশ-শারহ", "ayahs": 8, "rev": "Meccan"}, {"n": 95, "ar": "سُورَةُ التِّينِ", "en": "At-Tin", "mean": "The Fig", "bn": "আত-তীন", "ayahs": 8, "rev": "Meccan"}, {"n": 96, "ar": "سُورَةُ العَلَقِ", "en": "Al-Alaq", "mean": "The Clot", "bn": "আল-আলাক", "ayahs": 19, "rev": "Meccan"}, {"n": 97, "ar": "سُورَةُ القَدۡرِ", "en": "Al-Qadr", "mean": "The Power, Fate", "bn": "আল-কদর", "ayahs": 5, "rev": "Meccan"}, {"n": 98, "ar": "سُورَةُ البَيِّنَةِ", "en": "Al-Bayyina", "mean": "The Evidence", "bn": "আল-বাইয়্যিনাহ", "ayahs": 8, "rev": "Medinan"}, {"n": 99, "ar": "سُورَةُ الزَّلۡزَلَةِ", "en": "Az-Zalzala", "mean": "The Earthquake", "bn": "আয-যিলযাল", "ayahs": 8, "rev": "Medinan"}, {"n": 100, "ar": "سُورَةُ العَادِيَاتِ", "en": "Al-Aadiyaat", "mean": "The Chargers", "bn": "আল-আদিয়াত", "ayahs": 11, "rev": "Meccan"}, {"n": 101, "ar": "سُورَةُ القَارِعَةِ", "en": "Al-Qaari'a", "mean": "The Calamity", "bn": "আল-কারিআহ", "ayahs": 11, "rev": "Meccan"}, {"n": 102, "ar": "سُورَةُ التَّكَاثُرِ", "en": "At-Takaathur", "mean": "Competition", "bn": "আত-তাকাসুর", "ayahs": 8, "rev": "Meccan"}, {"n": 103, "ar": "سُورَةُ العَصۡرِ", "en": "Al-Asr", "mean": "The Declining Day, Epoch", "bn": "আল-আসর", "ayahs": 3, "rev": "Meccan"}, {"n": 104, "ar": "سُورَةُ الهُمَزَةِ", "en": "Al-Humaza", "mean": "The Traducer", "bn": "আল-হুমাযাহ", "ayahs": 9, "rev": "Meccan"}, {"n": 105, "ar": "سُورَةُ الفِيلِ", "en": "Al-Fil", "mean": "The Elephant", "bn": "আল-ফীল", "ayahs": 5, "rev": "Meccan"}, {"n": 106, "ar": "سُورَةُ قُرَيۡشٍ", "en": "Quraish", "mean": "Quraysh", "bn": "কুরাইশ", "ayahs": 4, "rev": "Meccan"}, {"n": 107, "ar": "سُورَةُ المَاعُونِ", "en": "Al-Maa'un", "mean": "Almsgiving", "bn": "আল-মাউন", "ayahs": 7, "rev": "Meccan"}, {"n": 108, "ar": "سُورَةُ الكَوۡثَرِ", "en": "Al-Kawthar", "mean": "Abundance", "bn": "আল-কাওসার", "ayahs": 3, "rev": "Meccan"}, {"n": 109, "ar": "سُورَةُ الكَافِرُونَ", "en": "Al-Kaafiroon", "mean": "The Disbelievers", "bn": "আল-কাফিরুন", "ayahs": 6, "rev": "Meccan"}, {"n": 110, "ar": "سُورَةُ النَّصۡرِ", "en": "An-Nasr", "mean": "Divine Support", "bn": "আন-নাসর", "ayahs": 3, "rev": "Medinan"}, {"n": 111, "ar": "سُورَةُ المَسَدِ", "en": "Al-Masad", "mean": "The Palm Fibre", "bn": "আল-মাসাদ", "ayahs": 5, "rev": "Meccan"}, {"n": 112, "ar": "سُورَةُ الإِخۡلَاصِ", "en": "Al-Ikhlaas", "mean": "Sincerity", "bn": "আল-ইখলাস", "ayahs": 4, "rev": "Meccan"}, {"n": 113, "ar": "سُورَةُ الفَلَقِ", "en": "Al-Falaq", "mean": "The Dawn", "bn": "আল-ফালাক", "ayahs": 5, "rev": "Meccan"}, {"n": 114, "ar": "سُورَةُ النَّاسِ", "en": "An-Naas", "mean": "Mankind", "bn": "আন-নাস", "ayahs": 6, "rev": "Meccan"}];
const JUZ = [[1, 1], [2, 142], [2, 253], [3, 93], [4, 24], [4, 148], [5, 82], [6, 111], [7, 88], [8, 41], [9, 93], [11, 6], [12, 53], [15, 1], [17, 1], [18, 75], [21, 1], [23, 1], [25, 21], [27, 56], [29, 46], [33, 31], [36, 28], [39, 32], [41, 47], [46, 1], [51, 31], [58, 1], [67, 1], [78, 1]]; // [surah, ayah] start of each juz (1..30)
const API = 'https://api.alquran.cloud/v1/surah';
const LS = { bm:'qrb_bookmarks', last:'qrb_last_read', prog:'qrb_progress', theme:'qrb_theme' };
const BN_DIGITS = {'0':'০','1':'১','2':'২','3':'৩','4':'৪','5':'৫','6':'৬','7':'৭','8':'৮','9':'৯'};
const bn = n => String(n).replace(/[0-9]/g, d => BN_DIGITS[d]);

const $ = id => document.getElementById(id);
const store = {
  get(k, d){ try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch(e){ return d; } },
  set(k, v){ try { localStorage.setItem(k, JSON.stringify(v)); } catch(e){} }
};

let bookmarks = store.get(LS.bm, []);          // [{s: surah, a: ayah}]
let progress = store.get(LS.prog, {});         // {surahNo: furthestAyah}
let currentSurah = null, currentAyahs = [], currentTotal = 0, targetAyah = null;
let arSize = 30, showBn = true;
let ayahObserver = null;

/* Inline SVG icons (lucide-style, 18px, 1.5 stroke) */
const ICONS = {
  star: filled => `<svg viewBox="0 0 24 24" width="18" height="18" fill="${filled ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  x: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>'
};

function surahByNo(n){ return SURAHS.find(s => s.n === n); }
function isBookmarked(s, a){ return bookmarks.some(b => b.s === s && b.a === a); }
function toggleBookmark(s, a){
  const i = bookmarks.findIndex(b => b.s === s && b.a === a);
  if (i >= 0) bookmarks.splice(i, 1); else bookmarks.push({s, a, t: Date.now()});
  store.set(LS.bm, bookmarks); renderBmCount(); renderBookmarkList();
  document.querySelectorAll(`.bm-btn[data-s="${s}"][data-a="${a}"]`).forEach(b => {
    b.classList.toggle('saved', isBookmarked(s, a)); b.innerHTML = ICONS.star(isBookmarked(s, a));
  });
}
function markRead(s, a){
  if (!progress[s] || a > progress[s]) { progress[s] = a; store.set(LS.prog, progress); updateOverall(); updateSurahBar(); }
  // keep the resume ("where you stopped") in step with the furthest ayah actually read
  const last = store.get(LS.last, null);
  if (!last || last.s !== s || a > last.a) { store.set(LS.last, {s, a, t: Date.now()}); renderResume(); }
}
function updateOverall(){
  const read = SURAHS.reduce((t, s) => t + Math.min(progress[s.n] || 0, s.ayahs), 0);
  const pct = Math.round(read / 6236 * 100);
  $('overallPct').textContent = bn(pct) + '%';
  $('overallBar').style.width = pct + '%';
}
function updateSurahBar(){
  if (!currentSurah) return;
  const done = Math.min(progress[currentSurah] || 0, currentTotal || 1);
  const pct = Math.round(done / (currentTotal || 1) * 100);
  $('surahBar').style.width = pct + '%';
  $('surahPct').textContent = 'এই সূরায় পড়া হয়েছে: ' + bn(done) + ' / ' + bn(currentTotal || 0) + ' আয়াত (' + bn(pct) + '%)';
}
function renderBmCount(){ $('bmCount').textContent = bn(bookmarks.length); }

/* ---------- Home: surah list ---------- */
function surahCard(s){
  const read = progress[s.n] || 0;
  const btn = document.createElement('button');
  btn.className = 'surah-card';
  btn.innerHTML = `<span class="num">${bn(s.n)}</span>
    <span class="names"><span class="bn">${s.bn}</span><br>
    <span class="en">${s.en} &middot; ${s.mean}</span><br>
    <span class="meta-line"><span class="chip ${s.rev === 'Meccan' ? 'makki' : 'madani'}">${s.rev === 'Meccan' ? 'মাক্কী' : 'মাদানী'}</span> &nbsp;<span class="cnt">${bn(s.ayahs)} আয়াত</span></span></span>
    <span class="ar" lang="ar" dir="rtl">${s.ar.replace(/^سُورَةُ /, '')}</span>
    ${read ? '<span class="read-dot" title="পড়া হয়েছে"></span>' : ''}`;
  btn.onclick = () => openSurah(s.n);
  return btn;
}
function renderSurahList(filter = ''){
  const q = filter.trim().toLowerCase();
  const list = $('surahList'); list.innerHTML = '';
  const matches = SURAHS.filter(s =>
    !q || s.bn.includes(filter.trim()) || s.en.toLowerCase().includes(q) ||
    s.mean.toLowerCase().includes(q) || String(s.n) === q || bn(s.n) === filter.trim());
  matches.forEach(s => list.appendChild(surahCard(s)));
  $('noResult').classList.toggle('hidden', matches.length > 0);
  $('listHint').textContent = q
    ? bn(matches.length) + 'টি সূরা পাওয়া গেছে — "' + filter.trim() + '"'
    : 'সব সূরা দেখানো হচ্ছে — নাম, নম্বর বা ইংরেজি নামে খুঁজুন, যেমন ইয়াসিন, ৩৬';
}

/* ---------- Juz ---------- */
function renderJuz(){
  const g = $('juzGrid'); g.innerHTML = '';
  JUZ.forEach(([s, a], i) => {
    const sur = surahByNo(s);
    const b = document.createElement('button');
    b.className = 'juz-card';
    b.innerHTML = `<b>পারা ${bn(i + 1)}</b><span>Juz ${bn(i + 1)}<br>${sur.bn} ${bn(a)} নং আয়াত থেকে</span>`;
    b.onclick = () => openSurah(s, a);
    g.appendChild(b);
  });
}

/* ---------- Bookmarks ---------- */
function renderBookmarkList(){
  const list = $('bookmarkList'); list.innerHTML = '';
  $('noBookmarks').classList.toggle('hidden', bookmarks.length > 0);
  [...bookmarks].sort((x, y) => y.t - x.t).forEach(bm => {
    const sur = surahByNo(bm.s); if (!sur) return;
    const item = document.createElement('div');
    item.className = 'bm-item';
    item.innerHTML = `<div class="t"><b>${sur.bn} — আয়াত ${bn(bm.a)}</b><span>${sur.en} &middot; Surah ${bn(bm.s)}, Ayah ${bn(bm.a)}</span></div>
      <button class="bm-del" title="মুছুন" aria-label="Remove bookmark">${ICONS.x}</button>`;
    item.onclick = e => { if (e.target.classList.contains('bm-del')) return; openSurah(bm.s, bm.a); };
    item.querySelector('.bm-del').onclick = () => toggleBookmark(bm.s, bm.a);
    list.appendChild(item);
  });
}

/* ---------- Reader ---------- */
async function openSurah(n, ayah = null){
  const s = surahByNo(n); if (!s) return;
  currentSurah = n; targetAyah = ayah;
  $('homeView').classList.add('hidden');
  $('readerView').classList.remove('hidden');
  $('rNum').textContent = bn(s.n);
  $('rBnName').textContent = s.bn;
  $('rArName').textContent = s.ar;
  $('rMeta').textContent = `${s.en} — ${s.mean} · ${s.rev === 'Meccan' ? 'মাক্কী' : 'মাদানী'} · ${bn(s.ayahs)} আয়াত`;
  $('prevSurah').disabled = n <= 1; $('nextSurah').disabled = n >= 114;
  $('ayahList').innerHTML = '';
  $('readerStatus').className = 'status';
  $('readerStatus').textContent = 'আয়াত লোড হচ্ছে…';
  $('readerStatus').classList.remove('hidden');
  window.scrollTo({top: 0});
  updateSurahBar();
  try {
    const res = await fetch(`${API}/${n}/editions/quran-uthmani,bn.bengali`);
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const json = await res.json();
    if (currentSurah !== n) return; // stale response - user already opened another surah, ignore it
    const [ar, bnEd] = json.data;
    currentAyahs = ar.ayahs; currentTotal = ar.ayahs.length;
    $('readerStatus').classList.add('hidden');
    renderAyahs(ar.ayahs, bnEd.ayahs);
    updateSurahBar();
    if (targetAyah) {
      const el = document.querySelector(`.ayah[data-a="${targetAyah}"]`);
      if (el) { el.scrollIntoView({behavior: 'smooth', block: 'center'}); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 2500); }
      markRead(n, targetAyah);
    }
  } catch (err) {
    if (currentSurah !== n) return; // stale request - don't show an error for a surah the user already left
    currentTotal = s.ayahs;
    $('readerStatus').className = 'status error';
    $('readerStatus').innerHTML = `<b>আয়াত লোড করা যায়নি।</b><br>ইন্টারনেট সংযোগ বা AlQuran Cloud সার্ভারে সমস্যা হতে পারে। সূরার তালিকা ও বুকমার্ক অফলাইনেও কাজ করবে।<br><button class="btn gold" onclick="openSurah(${n}${ayah ? ', ' + ayah : ''})">আবার চেষ্টা করুন</button>`;
    updateSurahBar();
  }
}
function renderAyahs(arAyahs, bnAyahs){
  const list = $('ayahList'); list.innerHTML = '';
  arAyahs.forEach((a, i) => {
    const bnText = bnAyahs[i] ? bnAyahs[i].text : '';
    const div = document.createElement('article');
    div.className = 'ayah'; div.dataset.a = a.numberInSurah;
    div.innerHTML = `<div class="ar" lang="ar" dir="rtl">${a.text}</div>
      ${showBn ? `<div class="bn"><span class="t">${bn(a.numberInSurah)}.</span> ${bnText}</div>` : ''}
      <div class="foot"><span class="anum">আয়াত ${bn(a.numberInSurah)} &middot; ${bn(currentSurah)}:${bn(a.numberInSurah)}</span>
      <button class="bm-btn ${isBookmarked(currentSurah, a.numberInSurah) ? 'saved' : ''}" data-s="${currentSurah}" data-a="${a.numberInSurah}" title="বুকমার্ক">${ICONS.star(isBookmarked(currentSurah, a.numberInSurah))}</button></div>`;
    div.querySelector('.bm-btn').onclick = e => { e.stopPropagation(); toggleBookmark(currentSurah, a.numberInSurah); };
    list.appendChild(div);
  });
  // track furthest ayah in view (disconnect the previous observer first)
  if (ayahObserver) ayahObserver.disconnect();
  ayahObserver = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) markRead(currentSurah, +en.target.dataset.a); });
  }, {threshold: 0.4});
  list.querySelectorAll('.ayah').forEach(el => ayahObserver.observe(el));
}

/* ---------- Resume ---------- */
function renderResume(){
  const last = store.get(LS.last, null);
  const banner = $('resumeBanner');
  if (!last) { banner.classList.add('hidden'); return; }
  const sur = surahByNo(last.s); if (!sur) { banner.classList.add('hidden'); return; }
  $('resumeText').textContent = `${sur.bn} — আয়াত ${bn(last.a)}`;
  banner.classList.remove('hidden');
  $('resumeBtn').onclick = () => openSurah(last.s, last.a);
}
// save last-read whenever a surah is opened / read — never rewind a good resume to ayah 1
const _open = openSurah;
openSurah = function(n, ayah){
  const last = store.get(LS.last, null);
  if (ayah) store.set(LS.last, {s: n, a: ayah, t: Date.now()});
  else if (!last || last.s !== n) store.set(LS.last, {s: n, a: 1, t: Date.now()});
  renderResume();
  return _open(n, ayah);
};

/* ---------- Tabs / search / controls ---------- */
document.querySelectorAll('.tab').forEach(t => {
  t.onclick = () => {
    document.querySelectorAll('.tab').forEach(x => { x.classList.remove('active'); x.setAttribute('aria-selected', 'false'); });
    t.classList.add('active'); t.setAttribute('aria-selected', 'true');
    ['surahs','juz','bookmarks'].forEach(k => $('tab-' + k).classList.toggle('hidden', k !== t.dataset.tab));
    if (t.dataset.tab === 'bookmarks') renderBookmarkList();
  };
});
$('searchInput').addEventListener('input', e => {
  document.querySelector('[data-tab="surahs"]').click();
  renderSurahList(e.target.value);
});
$('backBtn').onclick = () => {
  $('readerView').classList.add('hidden');
  $('homeView').classList.remove('hidden');
  renderSurahList($('searchInput').value); updateOverall(); renderResume();
};
$('prevSurah').onclick = () => currentSurah > 1 && openSurah(currentSurah - 1);
$('nextSurah').onclick = () => currentSurah < 114 && openSurah(currentSurah + 1);
$('fontMinus').onclick = () => { arSize = Math.max(20, arSize - 2); document.documentElement.style.setProperty('--ar-size', arSize + 'px'); };
$('fontPlus').onclick = () => { arSize = Math.min(44, arSize + 2); document.documentElement.style.setProperty('--ar-size', arSize + 'px'); };
$('toggleBn').onclick = e => {
  showBn = !showBn; e.target.classList.toggle('on', showBn);
  document.querySelectorAll('.ayah .bn').forEach(el => el.style.display = showBn ? '' : 'none');
};
$('themeBtn').onclick = () => {
  const dark = document.documentElement.dataset.theme !== 'dark';
  document.documentElement.dataset.theme = dark ? 'dark' : '';
  store.set(LS.theme, dark ? 'dark' : 'light');
};
// init
if (store.get(LS.theme, 'light') === 'dark') document.documentElement.dataset.theme = 'dark';
renderSurahList(); renderJuz(); renderBookmarkList(); renderBmCount(); updateOverall(); renderResume();
