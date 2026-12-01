// Kalimaat stories and praise (words are in words.js).
const STORIES = [
  { id: 'bismillah', en: 'My day with the name of Allah', ur: 'اللّٰه کے نام کے ساتھ میرا دن', set: 'bismillah', words: ['bi', 'li'], pages: [
    { cue: 'dawn', ar: 'اَلْحَمْدُ لِلّٰهِ', en: 'When I wake up, I say: Alhamdulillah!', ur: 'جب میں صبح جاگتا ہوں تو کہتا ہوں: الحمد للّٰه!' },
    { cue: 'food', ar: 'بِسْمِ اللّٰهِ', en: 'Before I eat, I say: Bismillah.', ur: 'کھانے سے پہلے میں کہتا ہوں: بسم اللّٰه۔' },
    { cue: 'bi', ar: '[بِ]سْمِ اللّٰهِ', en: 'بِ means "with". I start [with] the name of Allah.', ur: 'بِ کا مطلب ہے "سے"۔ میں اللّٰه کے نام [سے] شروع کرتا ہوں۔' },
    { cue: 'li', ar: 'اَلْحَمْدُ [لِ]لّٰهِ', en: 'لِ means "for". All praise is [for] Allah!', ur: 'لِ کا مطلب ہے "کے لیے"۔ سب تعریف اللّٰه [کے لیے] ہے!' }
  ] },
  { id: 'ark', en: 'The ark of Nuh', ur: 'حضرت نوح کی کشتی', set: 'ark', words: ['ala', 'ard'], pages: [
    { cue: 'build', en: 'Long ago, Prophet Nuh (AS) built a big ark, just as Allah told him.', ur: 'بہت پہلے، حضرت نوح علیہ السلام نے اللّٰه کے حکم سے ایک بڑی کشتی بنائی۔' },
    { cue: 'rain', en: 'Rain poured from the sky and water rose from the earth. The ark floated.', ur: 'آسمان سے بارش برسی اور زمین سے پانی نکلا۔ کشتی پانی پر تیرنے لگی۔' },
    { cue: 'safe', en: 'The believers were safe inside the ark, with the animals Allah told Nuh to take.', ur: 'ایمان والے کشتی کے اندر محفوظ تھے، اور وہ جانور بھی جو اللّٰه نے ساتھ لینے کا حکم دیا۔' },
    { cue: 'stop', ar: 'يٰٓاَرْضُ ابْلَعِیْ مَآءَكِ', en: 'Then Allah said: "O earth, swallow your water! O sky, stop!"', ur: 'پھر اللّٰه نے فرمایا: "اے زمین! اپنا پانی نگل لے، اے آسمان! تھم جا!"' },
    { cue: 'rest', ar: 'وَاسْتَوَتْ [عَلَی] الْجُوْدِیِّ', en: 'The water went down, and the ark came to rest [on] Mount Judi.', ur: 'پانی اتر گیا، اور کشتی جودی پہاڑ [پر] ٹھہر گئی۔' }
  ] },
  { id: 'cave', en: 'Safe in the cave', ur: 'غار میں حفاظت', set: 'cave', words: ['fi', 'maa', 'la'], pages: [
    { cue: 'walk', en: 'The Prophet Muhammad ﷺ and his friend Abu Bakr (RA) were travelling to Madinah.', ur: 'نبی کریم ﷺ اور ان کے دوست حضرت ابو بکر رضی اللّٰه عنہ مدینہ کی طرف سفر کر رہے تھے۔' },
    { cue: 'inside', ar: 'اِذْ هُمَا [فِی] الْغَارِ', en: 'They rested [in] a cave on a mountain.', ur: 'وہ ایک پہاڑ کے غار [میں] ٹھہرے۔' },
    { cue: 'near', en: 'People who wanted to hurt them came very close to the cave.', ur: 'انہیں تکلیف دینا چاہنے والے لوگ غار کے بالکل قریب آ گئے۔' },
    { cue: 'calm', ar: '[لَا] تَحْزَنْ اِنَّ اللّٰهَ [مَعَ]نَا', en: 'The Prophet ﷺ said: "Do [not] be sad, Allah is [with] us."', ur: 'نبی ﷺ نے فرمایا: "غم [نہ] کرو، اللّٰه ہمارے [ساتھ] ہے۔"' },
    { cue: 'dawn', en: 'Allah kept them safe, and they reached Madinah.', ur: 'اللّٰه نے انہیں محفوظ رکھا، اور وہ مدینہ پہنچ گئے۔' }
  ] },
  { id: 'rock', en: 'Twelve springs from a rock', ur: 'پتھر سے بارہ چشمے', set: 'rock', words: ['min', 'water'], pages: [
    { cue: 'hot', en: 'Prophet Musa (AS) and his people were in a hot, dry land. Everyone was thirsty.', ur: 'حضرت موسیٰ علیہ السلام اور ان کی قوم ایک گرم، خشک جگہ میں تھے۔ سب کو پیاس لگی تھی۔' },
    { cue: 'ask', en: 'Musa asked Allah for water.', ur: 'موسیٰ علیہ السلام نے اللّٰه سے پانی مانگا۔' },
    { cue: 'staff', ar: 'اضْرِبْ بِّعَصَاكَ الْحَجَرَ', en: 'Allah said: "Strike the rock with your staff."', ur: 'اللّٰه نے فرمایا: "اپنی لاٹھی پتھر پر مارو۔"' },
    { cue: 'burst', ar: 'فَانْفَجَرَتْ [مِنْ]هُ اثْنَتَا عَشْرَةَ عَيْنًا', en: 'Twelve springs of water gushed out [from] the rock!', ur: 'پتھر [سے] بارہ چشمے پھوٹ پڑے!' },
    { cue: 'drink', en: 'Every group knew its own spring. They drank and thanked Allah.', ur: 'ہر گروہ نے اپنا چشمہ پہچان لیا۔ سب نے پانی پیا اور اللّٰه کا شکر کیا۔' }
  ] },
  { id: 'isra', en: 'The Night Journey', ur: 'رات کا سفر', set: 'isra', words: ['ila', 'min'], pages: [
    { cue: 'night', en: 'One night, Allah took the Prophet Muhammad ﷺ on a very special journey.', ur: 'ایک رات اللّٰه تعالیٰ اپنے پیارے نبی ﷺ کو ایک بہت خاص سفر پر لے گیا۔' },
    { cue: 'from', ar: '[مِّنَ] الْمَسْجِدِ الْحَرَامِ', en: 'The journey started [from] Al-Masjid al-Haram in Makkah.', ur: 'سفر مکہ کی مسجد حرام [سے] شروع ہوا۔' },
    { cue: 'to', ar: '[اِلَی] الْمَسْجِدِ الْاَقْصَا', en: 'And it went [to] Al-Masjid al-Aqsa, far away.', ur: 'اور دور مسجد اقصیٰ [کی طرف] گیا۔' },
    { cue: 'wow', ar: 'سُبْحٰنَ اللّٰهِ', en: 'It was a very long way, but Allah made it happen in one night. SubhanAllah!', ur: 'یہ بہت لمبا راستہ تھا، مگر اللّٰه نے ایک ہی رات میں یہ سفر کروا دیا۔ سبحان اللّٰه!' }
  ] },
  { id: 'staff', en: 'Musa and the light on the mountain', ur: 'موسیٰ اور پہاڑ کی روشنی', set: 'staff', words: ['ana', 'ma', 'hiya', 'hayya'], pages: [
    { cue: 'dark', en: 'Prophet Musa (AS) was travelling with his family on a cold, dark night.', ur: 'حضرت موسیٰ علیہ السلام ایک ٹھنڈی، اندھیری رات میں اپنے گھر والوں کے ساتھ سفر کر رہے تھے۔' },
    { cue: 'fire', en: 'He saw a fire far away on the mountain, and walked [to] it.', ur: 'انہیں دور پہاڑ پر ایک آگ نظر آئی، اور وہ اس [کی طرف] گئے۔' },
    { cue: 'call', ar: 'اِنِّیْٓ [اَنَا] رَبُّكَ', en: 'Allah called him: "Indeed, [I] am your Lord."', ur: 'اللّٰه نے انہیں پکارا: "بے شک [میں] تمہارا رب ہوں۔"' },
    { cue: 'ask', ar: 'وَ[مَا] تِلْكَ بِيَمِيْنِكَ', en: 'Allah asked: "[What] is that in your right hand?"', ur: 'اللّٰه نے پوچھا: "تمہارے دائیں ہاتھ میں [کیا] ہے؟"' },
    { cue: 'staff', ar: '[هِیَ] عَصَایَ', en: 'Musa said: "[It] is my staff. I lean on it."', ur: 'موسیٰ نے کہا: "[یہ] میری لاٹھی ہے، میں اس پر ٹیک لگاتا ہوں۔"' },
    { cue: 'throw', ar: 'قَالَ اَلْقِهَا يٰمُوْسٰی', en: 'Allah said: "Throw it down, O Musa!"', ur: 'اللّٰه نے فرمایا: "اے موسیٰ! اسے نیچے ڈال دو!"' },
    { cue: 'snake', ar: 'فَاِذَا هِیَ [حَيَّةٌ] تَسْعٰی', en: 'Suddenly it became a [snake], moving fast!', ur: 'تو اچانک وہ ایک دوڑتا ہوا [سانپ] بن گئی!' },
    { cue: 'back', ar: 'قَالَ خُذْهَا وَلَا تَخَفْ', en: 'Allah said: "Take it, and do not be afraid." It became a staff again!', ur: 'اللّٰه نے فرمایا: "اسے پکڑ لو اور ڈرو مت۔" وہ پھر سے لاٹھی بن گئی!' }
  ] },
  { id: 'kaaba', en: 'Building the Kaaba', ur: 'خانہ کعبہ کی تعمیر', set: 'kaaba', words: ['anta'], pages: [
    { cue: 'valley', en: 'Prophet Ibrahim (AS) and his son Ismail (AS) had a special job from Allah.', ur: 'حضرت ابراہیم علیہ السلام اور ان کے بیٹے حضرت اسماعیل علیہ السلام کو اللّٰه نے ایک خاص کام دیا۔' },
    { cue: 'build', en: 'They built the Kaaba, stone by stone.', ur: 'انہوں نے پتھر پر پتھر رکھ کر خانہ کعبہ بنایا۔' },
    { cue: 'dua', ar: 'رَبَّنَا تَقَبَّلْ مِنَّا', en: 'As they built, they made dua: "Our Lord, accept it from us."', ur: 'بناتے ہوئے انہوں نے دعا کی: "اے ہمارے رب! ہم سے قبول فرما۔"' },
    { cue: 'done', ar: 'اِنَّكَ [اَنْتَ] السَّمِيْعُ الْعَلِيْمُ', en: '"Indeed, [You] are the All-Hearing, the All-Knowing."', ur: '"بے شک [تُو] ہی سب سننے والا، سب جاننے والا ہے۔"' }
  ] },
  { id: 'mihrab', en: 'Fruit in the mihrab', ur: 'محراب میں پھل', set: 'mihrab', words: ['hunalika', 'hadha'], pages: [
    { cue: 'room', en: 'Maryam (AS) worshipped Allah in her special room, the mihrab.', ur: 'حضرت مریم علیہا السلام اپنے خاص کمرے، محراب، میں اللّٰه کی عبادت کرتی تھیں۔' },
    { cue: 'fruit', en: 'Prophet Zakariya (AS) looked after her. Every time he came in, he found fresh fruit!', ur: 'حضرت زکریا علیہ السلام ان کی دیکھ بھال کرتے تھے۔ جب بھی آتے، وہاں تازہ پھل پاتے!' },
    { cue: 'ask', ar: 'اَنّٰی لَكِ [هٰذَا]', en: 'He asked: "Maryam, where did [this] come from?" She said: "It is from Allah."', ur: 'انہوں نے پوچھا: "مریم! [یہ] کہاں سے آیا؟" انہوں نے کہا: "یہ اللّٰه کی طرف سے ہے۔"' },
    { cue: 'dua', ar: '[هُنَالِكَ] دَعَا زَكَرِيَّا رَبَّهٗ', en: 'Right [there], Zakariya made dua to his Lord.', ur: '[وہیں] حضرت زکریا نے اپنے رب سے دعا کی۔' },
    { cue: 'answer', en: 'Allah heard his dua and gave him a son, Yahya. Allah hears our dua too!', ur: 'اللّٰه نے ان کی دعا سنی اور انہیں بیٹا، یحییٰ، عطا کیا۔ اللّٰه ہماری دعا بھی سنتا ہے!' }
  ] },
  { id: 'names', en: 'Adam learns the names', ur: 'آدم نام سیکھتے ہیں', set: 'names', words: ['haulai', 'hadhihi'], pages: [
    { cue: 'start', en: 'Allah created Prophet Adam (AS), the very first person.', ur: 'اللّٰه نے سب سے پہلے انسان، حضرت آدم علیہ السلام کو پیدا کیا۔' },
    { cue: 'names', en: 'Allah taught Adam the names of all things.', ur: 'اللّٰه نے آدم کو سب چیزوں کے نام سکھائے۔' },
    { cue: 'ask', ar: 'اَنْۭبِئُوْنِیْ بِاَسْمَآءِ [هٰٓؤُلَآءِ]', en: 'Allah said to the angels: "Tell Me the names of [these]."', ur: 'اللّٰه نے فرشتوں سے فرمایا: "مجھے [ان سب] کے نام بتاؤ۔"' },
    { cue: 'told', en: 'Adam told all the names, just like you are learning names now!', ur: 'آدم نے سب نام بتا دیے، بالکل ایسے جیسے آپ ابھی نام سیکھ رہے ہیں!' },
    { cue: 'tree', ar: 'وَلَا تَقْرَبَا [هٰذِهِ] الشَّجَرَةَ', en: 'Adam lived in a beautiful garden. Allah said: "Do not go near [this] tree."', ur: 'آدم ایک خوبصورت باغ میں رہتے تھے۔ اللّٰه نے فرمایا: "[اس] درخت کے قریب نہ جانا۔"' },
    { cue: 'sorry', en: 'When they made a mistake, they said sorry to Allah, and Allah forgave them.', ur: 'جب ان سے غلطی ہوئی تو انہوں نے اللّٰه سے معافی مانگی، اور اللّٰه نے انہیں معاف کر دیا۔' }
  ] },
  { id: 'tree', en: 'The good tree', ur: 'اچھا درخت', set: 'tree', words: ['shajara', 'samaa', 'thumma'], pages: [
    { cue: 'seed', en: 'Allah gives us an example in the Quran.', ur: 'اللّٰه قرآن میں ہمیں ایک مثال دیتا ہے۔' },
    { cue: 'grow', ar: 'كَشَجَرَةٍ طَيِّبَةٍ', en: 'A good word is like a good tree.', ur: 'اچھی بات ایک اچھے درخت کی طرح ہے۔' },
    { cue: 'roots', ar: 'اَصْلُهَا ثَابِتٌ', en: 'Its roots are strong and deep in the earth.', ur: 'اس کی جڑیں زمین میں مضبوط ہیں۔' },
    { cue: 'branches', ar: 'وَّفَرْعُهَا [فِی] السَّمَآءِ', en: 'Its branches reach high [in] the sky.', ur: 'اس کی شاخیں آسمان [میں] بلند ہیں۔' },
    { cue: 'fruit', en: 'It gives fruit all the time. So let\'s always say good words!', ur: 'وہ ہر وقت پھل دیتا ہے۔ تو آئیں، ہم ہمیشہ اچھی باتیں کریں!' }
  ] },
  { id: 'jannah', en: 'The gardens of Jannah', ur: 'جنت کے باغ', set: 'jannah', words: ['taht', 'hum'], pages: [
    { cue: 'garden', en: 'Allah has made beautiful gardens, Jannah, for people who believe and do good.', ur: 'اللّٰه نے ایمان والوں اور نیک کام کرنے والوں کے لیے جنت کے خوبصورت باغ بنائے ہیں۔' },
    { cue: 'rivers', ar: 'تَجْرِیْ مِنْ [تَحْتِ]هَا الْاَنْهٰرُ', en: 'Rivers flow [under] the gardens.', ur: 'ان باغوں کے [نیچے] نہریں بہتی ہیں۔' },
    { cue: 'fruit', en: 'There is delicious fruit everywhere.', ur: 'وہاں ہر طرف مزیدار پھل ہیں۔' },
    { cue: 'forever', ar: 'وَّ[هُمْ] فِيْهَا خٰلِدُوْنَ', en: 'And [they] will live there forever.', ur: 'اور [وہ سب] وہاں ہمیشہ رہیں گے۔' },
    { cue: 'kind', en: 'Let\'s be kind and good, so we can be there too, in shaa Allah!', ur: 'آئیں نیک اور مہربان بنیں، تاکہ ہم بھی وہاں جائیں، ان شاء اللّٰه!' }
  ] },
  { id: 'sky', en: 'The sun, the moon and the sky', ur: 'سورج، چاند اور آسمان', set: 'sky', words: ['shams', 'qamar', 'wa', 'kayfa', 'nur', 'fawq'], pages: [
    { cue: 'sky', ar: 'وَالسَّمَآءَ رَفَعَهَا', en: 'Look up! Allah raised the sky high [above] us.', ur: 'اوپر دیکھو! اللّٰه نے آسمان کو ہمارے [اوپر] بلند کیا۔' },
    { cue: 'sun', ar: 'اَلشَّمْسُ', en: 'In the day, the sun shines bright.', ur: 'دن میں سورج خوب چمکتا ہے۔' },
    { cue: 'moon', ar: 'اَلْقَمَرُ', en: 'At night, the moon glows softly.', ur: 'رات کو چاند نرمی سے چمکتا ہے۔' },
    { cue: 'plan', ar: 'اَلشَّمْسُ [وَ]الْقَمَرُ بِحُسْبَانٍ', en: 'The sun [and] the moon move by a perfect plan.', ur: 'سورج [اور] چاند ایک حساب سے چلتے ہیں۔' },
    { cue: 'light', ar: 'اَللّٰهُ [نُوْرُ] السَّمٰوٰتِ وَالْاَرْضِ', en: 'Allah is the [Light] of the heavens and the earth.', ur: 'اللّٰه آسمانوں اور زمین کا [نور] ہے۔' }
  ] },
  { id: 'ant', en: 'Sulaiman and the little ant', ur: 'حضرت سلیمان اور ننھی چیونٹی', set: 'ant', words: ['namla'], pages: [
    { cue: 'valley', en: 'Prophet Sulaiman (AS) was a great king. Allah taught him the speech of the birds.', ur: 'حضرت سلیمان علیہ السلام ایک عظیم بادشاہ تھے۔ اللّٰه نے انہیں پرندوں کی بولی سکھائی تھی۔' },
    { cue: 'march', en: 'One day his big army of people, jinn and birds came to a valley full of ants.', ur: 'ایک دن ان کا بڑا لشکر، جس میں انسان، جن اور پرندے تھے، چیونٹیوں کی ایک وادی میں پہنچا۔' },
    { cue: 'call', ar: 'قَالَتْ [نَمْلَةٌ] يّٰٓاَيُّهَا النَّمْلُ ادْخُلُوْا مَسٰكِنَكُمْ', en: 'An [ant] called out: "O ants, go into your homes!"', ur: 'ایک [چیونٹی] نے پکارا: "اے چیونٹیو! اپنے گھروں میں چلی جاؤ!"' },
    { cue: 'safe', ar: 'لَا يَحْطِمَنَّكُمْ سُلَيْمٰنُ وَجُنُوْدُهٗ', en: '"...so Sulaiman and his army do not step on you without knowing."', ur: '"...کہیں سلیمان اور ان کا لشکر انجانے میں تمہیں کچل نہ دے۔"' },
    { cue: 'thank', ar: 'رَبِّ اَوْزِعْنِیْٓ اَنْ اَشْكُرَ نِعْمَتَكَ', en: 'Sulaiman (AS) heard the little ant and smiled. He said: "My Lord, help me to thank You for Your blessings."', ur: 'حضرت سلیمان علیہ السلام نے ننھی چیونٹی کی بات سنی اور مسکرا دیے۔ انہوں نے کہا: "اے میرے رب! مجھے توفیق دے کہ تیری نعمتوں کا شکر ادا کروں۔"' }
  ] },
  { id: 'hoopoe', en: 'The hoopoe\'s big news', ur: 'ہدہد کی بڑی خبر', set: 'hoopoe', words: ['hudhud', 'tayr'], pages: [
    { cue: 'count', en: 'Prophet Sulaiman (AS) looked at all his birds. One of them was missing!', ur: 'حضرت سلیمان علیہ السلام نے اپنے سب پرندوں کو دیکھا۔ ان میں سے ایک غائب تھا!' },
    { cue: 'where', ar: 'مَا لِیَ لَآ اَرَی [الْهُدْهُدَؗ]', en: 'He asked: "Why do I not see the [hoopoe]?"', ur: 'انہوں نے پوچھا: "کیا بات ہے کہ مجھے [ہدہد] نظر نہیں آتا؟"' },
    { cue: 'news', ar: 'وَجِئْتُكَ مِنْ سَبَاٍۭ بِنَبَاٍ يَّقِيْنٍ', en: 'The hoopoe flew back and said: "I bring you true news from Saba."', ur: 'ہدہد اڑ کر واپس آیا اور کہا: "میں آپ کے پاس سبا سے ایک پکی خبر لایا ہوں۔"' },
    { cue: 'sun', en: 'In Saba, a queen and her people bowed down to the sun instead of Allah.', ur: 'سبا میں ایک ملکہ اور اس کی قوم اللّٰه کے بجائے سورج کو سجدہ کرتے تھے۔' },
    { cue: 'letter', ar: 'وَاِنَّهٗ بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيْمِ', en: 'Sulaiman (AS) sent the hoopoe with a letter. It began: "In the name of Allah, the Most Kind, the Most Merciful."', ur: 'حضرت سلیمان علیہ السلام نے ہدہد کے ہاتھ ایک خط بھیجا۔ اس کے شروع میں لکھا تھا: "اللّٰه کے نام سے جو بہت مہربان، رحم والا ہے۔"' },
    { cue: 'end', ar: 'وَاَسْلَمْتُ مَعَ سُلَيْمٰنَ لِلّٰهِ رَبِّ الْعٰلَمِيْنَ', en: 'In the end the queen said: "I submit, with Sulaiman, to Allah, Lord of all the worlds."', ur: 'آخر کار ملکہ نے کہا: "میں سلیمان کے ساتھ اللّٰه رب العالمین کی فرمانبردار ہو گئی۔"' }
  ] },
  { id: 'camel', en: 'The she-camel of Allah', ur: 'اللّٰه کی اونٹنی', set: 'camel', words: ['naqa'], pages: [
    { cue: 'town', en: 'The people of Thamud carved big houses in the mountains. Prophet Salih (AS) asked them to worship only Allah.', ur: 'قوم ثمود پہاڑوں کو تراش کر بڑے بڑے گھر بناتی تھی۔ حضرت صالح علیہ السلام نے انہیں صرف اللّٰه کی عبادت کی دعوت دی۔' },
    { cue: 'sign', ar: 'هٰذِهٖ [نَاقَةُ] اللّٰهِ لَكُمْ اٰيَةً', en: 'They asked for a sign, so Allah sent a special she-camel: "This is the [she-camel] of Allah, a sign for you."', ur: 'انہوں نے نشانی مانگی، تو اللّٰه نے ایک خاص اونٹنی بھیجی: "یہ اللّٰه کی [اونٹنی] ہے، تمہارے لیے ایک نشانی۔"' },
    { cue: 'drink', ar: 'لَّهَا شِرْبٌ وَّلَكُمْ شِرْبُ يَوْمٍ مَّعْلُوْمٍ', en: '"She drinks on one day, and you drink on another day."', ur: '"ایک دن پانی اس کا ہے، اور ایک دن تمہارا۔"' },
    { cue: 'kind', ar: 'وَلَا تَمَسُّوْهَا بِسُوْٓءٍ', en: 'Salih (AS) told them: "Do not hurt her!"', ur: 'حضرت صالح علیہ السلام نے ان سے کہا: "اسے کوئی تکلیف نہ پہنچانا!"' },
    { cue: 'end', en: 'But some proud people hurt her. Allah punished them, and saved Salih (AS) and the believers. Always be kind to animals!', ur: 'لیکن کچھ مغرور لوگوں نے اسے نقصان پہنچایا۔ اللّٰه نے انہیں سزا دی، اور حضرت صالح علیہ السلام اور ایمان والوں کو بچا لیا۔ ہمیشہ جانوروں پر مہربان رہو!' }
  ] },
  { id: 'whale', en: 'Yunus and the whale', ur: 'حضرت یونس اور بڑی مچھلی', set: 'whale', words: ['hut'], pages: [
    { cue: 'ship', en: 'Prophet Yunus (AS) left his people before Allah told him to, and got onto a ship.', ur: 'حضرت یونس علیہ السلام اللّٰه کے حکم سے پہلے اپنی قوم کو چھوڑ کر ایک کشتی میں سوار ہو گئے۔' },
    { cue: 'storm', en: 'A big storm came, and Yunus (AS) went into the deep sea.', ur: 'ایک بڑا طوفان آیا، اور حضرت یونس علیہ السلام گہرے سمندر میں چلے گئے۔' },
    { cue: 'whale', ar: 'فَالْتَقَمَهُ [الْحُوْتُ]', en: 'Then a [whale] swallowed him.', ur: 'پھر ایک بڑی [مچھلی] نے انہیں نگل لیا۔' },
    { cue: 'dua', ar: 'لَّآ اِلٰهَ اِلَّآ اَنْتَ سُبْحٰنَكَۖ اِنِّیْ كُنْتُ مِنَ الظّٰلِمِيْنَ', en: 'In the dark, he made dua: "There is no god but You. Glory be to You! I was wrong."', ur: 'اندھیرے میں انہوں نے دعا کی: "تیرے سوا کوئی معبود نہیں، تو پاک ہے، بے شک میں ہی قصوروار تھا۔"' },
    { cue: 'shore', ar: 'وَاَنْۭبَتْنَا عَلَيْهِ شَجَرَةً مِّنْ يَّقْطِيْنٍ', en: 'Allah heard him. The whale left him on the shore, and Allah grew a gourd plant over him.', ur: 'اللّٰه نے ان کی دعا سن لی۔ مچھلی نے انہیں کنارے پر چھوڑ دیا، اور اللّٰه نے ان پر کدو کی بیل اگا دی۔' },
    { cue: 'save', ar: 'وَكَذٰلِكَ نُۨجِی الْمُؤْمِنِيْنَ', en: 'Allah says: "And this is how We save the believers."', ur: 'اللّٰه فرماتا ہے: "اور ہم ایمان والوں کو اسی طرح نجات دیتے ہیں۔"' }
  ] },
  { id: 'bees', en: 'The bees and their honey', ur: 'شہد کی مکھیاں اور شہد', set: 'bees', words: ['nahla'], pages: [
    { cue: 'tell', ar: 'وَاَوْحٰی رَبُّكَ اِلَی [النَّحْلِ]', en: 'Allah taught the [bees] what to do.', ur: 'اللّٰه نے [شہد کی مکھیوں] کو سکھایا کہ کیا کرنا ہے۔' },
    { cue: 'homes', ar: 'اَنِ اتَّخِذِیْ مِنَ الْجِبَالِ بُيُوْتًا وَّمِنَ الشَّجَرِ', en: 'He told them: "Make homes in the mountains and in the trees."', ur: 'اللّٰه نے انہیں کہا: "پہاڑوں اور درختوں میں گھر بناؤ۔"' },
    { cue: 'flowers', ar: 'ثُمَّ كُلِیْ مِنْ كُلِّ الثَّمَرٰتِ', en: '"Then eat from all kinds of fruits and flowers."', ur: '"پھر ہر طرح کے پھلوں اور پھولوں سے کھاؤ۔"' },
    { cue: 'honey', ar: 'يَخْرُجُ مِنْۭ بُطُوْنِهَا شَرَابٌ مُّخْتَلِفٌ اَلْوَانُهٗ', en: 'From inside them comes a drink of many colours: [honey]!', ur: 'ان کے پیٹ سے رنگ برنگ کا مشروب نکلتا ہے: [شہد]!' },
    { cue: 'cure', ar: 'فِيْهِ شِفَآءٌ لِّلنَّاسِ', en: '"In it there is healing for people." Alhamdulillah!', ur: '"اس میں لوگوں کے لیے شفا ہے۔" الحمد للّٰه!' }
  ] },
  { id: 'elephant', en: 'The army of the elephant', ur: 'ہاتھی والوں کا قصہ', set: 'elephant', words: ['fil', 'ababil'], pages: [
    { cue: 'army', en: 'Long ago, a proud king came with a big army and an elephant to break the Kaaba.', ur: 'بہت پہلے، ایک مغرور بادشاہ بڑی فوج اور ہاتھی لے کر خانہ کعبہ کو گرانے آیا۔' },
    { cue: 'stop', en: 'Near Makkah, the elephant sat down. It would not walk to the Kaaba!', ur: 'مکہ کے قریب ہاتھی بیٹھ گیا۔ وہ کعبہ کی طرف چلنے کو تیار نہ تھا!' },
    { cue: 'birds', ar: 'وَّاَرْسَلَ عَلَيْهِمْ طَيْرًا [اَبَابِيْلَ]', en: 'Then Allah sent [flocks] of birds over the army.', ur: 'پھر اللّٰه نے اس فوج پر پرندوں کے [جھنڈ کے جھنڈ] بھیجے۔' },
    { cue: 'stones', ar: 'تَرْمِيْهِمْ بِحِجَارَةٍ مِّنْ سِجِّيْلٍ', en: 'The birds threw little stones of baked clay at them, and the army was beaten.', ur: 'پرندوں نے ان پر پکی ہوئی مٹی کی کنکریاں پھینکیں، اور وہ فوج ہار گئی۔' },
    { cue: 'safe', ar: 'اَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِاَصْحٰبِ [الْفِيْلِ]', en: '"Have you not seen what your Lord did to the people of the [elephant]?" Allah kept His House safe.', ur: '"کیا تم نے نہیں دیکھا کہ تمہارے رب نے [ہاتھی] والوں کے ساتھ کیا کیا؟" اللّٰه نے اپنے گھر کی حفاظت کی۔' }
  ] },
  { id: 'manna', en: 'Food from the sky', ur: 'آسمان سے کھانا', set: 'manna', words: ['salwa'], pages: [
    { cue: 'desert', en: 'Prophet Musa (AS) and his people were in a big, hot desert.', ur: 'حضرت موسیٰ علیہ السلام اور ان کی قوم ایک بڑے، گرم صحرا میں تھے۔' },
    { cue: 'shade', ar: 'وَظَلَّلْنَا عَلَيْكُمُ الْغَمَامَ', en: 'Allah sent clouds to give them shade.', ur: 'اللّٰه نے ان پر بادلوں کا سایہ کر دیا۔' },
    { cue: 'food', ar: 'وَاَنْزَلْنَا عَلَيْكُمُ الْمَنَّ وَ[السَّلْوٰی]', en: 'Allah sent down sweet manna and [quail] birds for them to eat.', ur: 'اللّٰه نے ان کے کھانے کے لیے میٹھا مَن اور [سلویٰ] (بٹیر) اتارے۔' },
    { cue: 'eat', ar: 'كُلُوْا مِنْ طَيِّبٰتِ مَا رَزَقْنٰكُمْ', en: '"Eat from the good things We have given you."', ur: '"کھاؤ ان پاکیزہ چیزوں میں سے جو ہم نے تمہیں دیں۔"' },
    { cue: 'thanks', en: 'Every day, Allah gave them food. We should always say Alhamdulillah!', ur: 'اللّٰه انہیں ہر روز کھانا دیتا تھا۔ ہمیں ہمیشہ الحمد للّٰه کہنا چاہیے!' }
  ] },
  { id: 'spider', en: 'The spider\'s house', ur: 'مکڑی کا گھر', set: 'spider', words: ['ankabut'], pages: [
    { cue: 'build', en: 'A spider works hard to make its house from thin silk threads.', ur: 'مکڑی باریک ریشمی دھاگوں سے محنت کر کے اپنا گھر بناتی ہے۔' },
    { cue: 'web', ar: 'كَمَثَلِ [الْعَنْكَبُوْتِ]ۚ اِتَّخَذَتْ بَيْتًا', en: 'The Quran tells us about the [spider] that makes a house.', ur: 'قرآن ہمیں اس [مکڑی] کے بارے میں بتاتا ہے جس نے ایک گھر بنایا۔' },
    { cue: 'wind', en: 'But when the wind blows, the web shakes and tears. It cannot keep anyone safe.', ur: 'لیکن جب ہوا چلتی ہے تو جالا ہلتا اور ٹوٹ جاتا ہے۔ یہ کسی کو محفوظ نہیں رکھ سکتا۔' },
    { cue: 'weak', ar: 'وَاِنَّ اَوْهَنَ الْبُيُوْتِ لَبَيْتُ [الْعَنْكَبُوْتِ]', en: '"The weakest of all houses is the house of the [spider]."', ur: '"اور بے شک سب گھروں سے کمزور گھر [مکڑی] کا گھر ہے۔"' },
    { cue: 'allah', en: 'Only Allah can really keep us safe. So we always ask Allah for help.', ur: 'صرف اللّٰه ہی ہمیں سچ مچ محفوظ رکھ سکتا ہے۔ اس لیے ہم ہمیشہ اللّٰه سے مدد مانگتے ہیں۔' }
  ] }
];

const PRAISE = [
  { ar: 'مَا شَآءَ اللّٰهُ', en: 'Amazing!', ur: 'شاباش!' },
  { ar: 'بَارَكَ اللّٰهُ فِيْكَ', en: 'Well done!', ur: 'بہت خوب!' },
  { ar: 'اَحْسَنْتَ', en: 'Great job!', ur: 'بہت اچھے!' },
  { ar: 'مُمْتَازٌ', en: 'Excellent!', ur: 'زبردست!' }
];
const WORD = {}; WORDS.forEach((w, i) => { w.i = i; WORD[w.id] = w; });
const STORY = {}; STORIES.forEach(s => STORY[s.id] = s);
