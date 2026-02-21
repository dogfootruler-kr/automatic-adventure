/* ========================================
   Korean Learning App - Data
   ======================================== */

const HANGUL_DATA = {
  consonants: [
    { char: "\u3131", roman: "g/k", name: "giyeok", example: "\uac00\ubc29 (gabang) - bag" },
    { char: "\u3134", roman: "n", name: "nieun", example: "\ub098\ubb34 (namu) - tree" },
    { char: "\u3137", roman: "d/t", name: "digeut", example: "\ub2ec (dal) - moon" },
    { char: "\u3139", roman: "r/l", name: "rieul", example: "\ub77c\ub514\uc624 (radio) - radio" },
    { char: "\u3141", roman: "m", name: "mieum", example: "\ubb3c (mul) - water" },
    { char: "\u3142", roman: "b/p", name: "bieup", example: "\ubc25 (bap) - rice" },
    { char: "\u3145", roman: "s", name: "siot", example: "\uc0b0 (san) - mountain" },
    { char: "\u3147", roman: "ng (silent)", name: "ieung", example: "\uc544\uae30 (agi) - baby" },
    { char: "\u3148", roman: "j", name: "jieut", example: "\uc9d1 (jip) - house" },
    { char: "\u314a", roman: "ch", name: "chieut", example: "\ucc45 (chaek) - book" },
    { char: "\u314b", roman: "k", name: "kieuk", example: "\ucf54 (ko) - nose" },
    { char: "\u314c", roman: "t", name: "tieut", example: "\ud0c0\uc870 (tajo) - ostrich" },
    { char: "\u314d", roman: "p", name: "pieup", example: "\ud3ec\ub3c4 (podo) - grape" },
    { char: "\u314e", roman: "h", name: "hieut", example: "\ud558\ub298 (haneul) - sky" }
  ],
  vowels: [
    { char: "\u3150", roman: "a", name: "a", example: "\uc544\ubc84\uc9c0 (abeoji) - father" },
    { char: "\u3163", roman: "ya", name: "ya", example: "\uc57c\uad6c (yagu) - baseball" },
    { char: "\u3153", roman: "eo", name: "eo", example: "\uc5b4\uba38\ub2c8 (eomeoni) - mother" },
    { char: "\u3155", roman: "yeo", name: "yeo", example: "\uc5ec\uc790 (yeoja) - woman" },
    { char: "\u3157", roman: "o", name: "o", example: "\uc624\ub80c\uc9c0 (orenji) - orange" },
    { char: "\u3159", roman: "yo", name: "yo", example: "\uc694\ub9ac (yori) - cooking" },
    { char: "\u315c", roman: "u", name: "u", example: "\uc6b0\uc720 (uyu) - milk" },
    { char: "\u315e", roman: "yu", name: "yu", example: "\uc720\ub9ac (yuri) - glass" },
    { char: "\u3161", roman: "eu", name: "eu", example: "\uc74c\uc545 (eumak) - music" },
    { char: "\u3163", roman: "i", name: "i", example: "\uc774\ub984 (ireum) - name" }
  ],
  "double-consonants": [
    { char: "\u3132", roman: "kk", name: "ssang-giyeok", example: "\uaf4c (kkol) - appearance" },
    { char: "\u3138", roman: "tt", name: "ssang-digeut", example: "\ub538\uae30 (ttalgi) - strawberry" },
    { char: "\u3143", roman: "pp", name: "ssang-bieup", example: "\ubbed (ppyeo) - bone" },
    { char: "\u3146", roman: "ss", name: "ssang-siot", example: "\uc4f0\ub808\uae30 (sseuregi) - trash" },
    { char: "\u3149", roman: "jj", name: "ssang-jieut", example: "\ucc0c\uac1c (jjigae) - stew" }
  ],
  "compound-vowels": [
    { char: "\u3150", roman: "ae", name: "ae", example: "\uc560\uae30 (aegi) - baby" },
    { char: "\u3152", roman: "yae", name: "yae", example: "\uc598\uae30 (yaegi) - story" },
    { char: "\u3154", roman: "e", name: "e", example: "\uc5d0\uc5b4\ucf58 (eeokon) - air conditioner" },
    { char: "\u3156", roman: "ye", name: "ye", example: "\uc608\uc220 (yesul) - art" },
    { char: "\u3158", roman: "wa", name: "wa", example: "\uc640\uc778 (wain) - wine" },
    { char: "\u315a", roman: "wo", name: "wo", example: "\uc6d0\uc228\uc774 (wonsungi) - monkey" },
    { char: "\u315b", roman: "wae", name: "wae", example: "\uc65c (wae) - why" },
    { char: "\u315d", roman: "we", name: "we", example: "\uc6e8 (we) - what" },
    { char: "\u315f", roman: "wi", name: "wi", example: "\uc704 (wi) - above" },
    { char: "\u3160", roman: "ui", name: "ui", example: "\uc758\uc0ac (uisa) - doctor" }
  ]
};

const VOCAB_DATA = {
  numbers: {
    label: "Numbers",
    words: [
      { korean: "\ud558\ub098", roman: "hana", english: "one (native)" },
      { korean: "\ub458", roman: "dul", english: "two (native)" },
      { korean: "\uc14b", roman: "set", english: "three (native)" },
      { korean: "\ub137", roman: "net", english: "four (native)" },
      { korean: "\ub2e4\uc12f", roman: "daseot", english: "five (native)" },
      { korean: "\uc5ec\uc12f", roman: "yeoseot", english: "six (native)" },
      { korean: "\uc77c\uacf1", roman: "ilgop", english: "seven (native)" },
      { korean: "\uc5ec\ub35f", roman: "yeodeol", english: "eight (native)" },
      { korean: "\uc544\ud649", roman: "ahop", english: "nine (native)" },
      { korean: "\uc5f4", roman: "yeol", english: "ten (native)" },
      { korean: "\uc77c", roman: "il", english: "one (sino)" },
      { korean: "\uc774", roman: "i", english: "two (sino)" },
      { korean: "\uc0bc", roman: "sam", english: "three (sino)" },
      { korean: "\uc0ac", roman: "sa", english: "four (sino)" },
      { korean: "\uc624", roman: "o", english: "five (sino)" },
      { korean: "\uc721", roman: "yuk", english: "six (sino)" },
      { korean: "\uce60", roman: "chil", english: "seven (sino)" },
      { korean: "\ud314", roman: "pal", english: "eight (sino)" },
      { korean: "\uad6c", roman: "gu", english: "nine (sino)" },
      { korean: "\uc2ed", roman: "sip", english: "ten (sino)" }
    ]
  },
  greetings: {
    label: "Greetings",
    words: [
      { korean: "\uc548\ub155\ud558\uc138\uc694", roman: "annyeonghaseyo", english: "hello (formal)" },
      { korean: "\uc548\ub155", roman: "annyeong", english: "hello (casual)" },
      { korean: "\uac10\uc0ac\ud569\ub2c8\ub2e4", roman: "gamsahamnida", english: "thank you (formal)" },
      { korean: "\uace0\ub9c8\uc6cc\uc694", roman: "gomawoyo", english: "thank you (polite)" },
      { korean: "\uc8c4\uc1a1\ud569\ub2c8\ub2e4", roman: "joesonghamnida", english: "I'm sorry (formal)" },
      { korean: "\ubbf8\uc548\ud574\uc694", roman: "mianhaeyo", english: "I'm sorry (polite)" },
      { korean: "\ub124", roman: "ne", english: "yes" },
      { korean: "\uc544\ub2c8\uc694", roman: "aniyo", english: "no" },
      { korean: "\uc548\ub155\ud788 \uacc4\uc138\uc694", roman: "annyeonghi gyeseyo", english: "goodbye (to someone staying)" },
      { korean: "\uc548\ub155\ud788 \uac00\uc138\uc694", roman: "annyeonghi gaseyo", english: "goodbye (to someone leaving)" },
      { korean: "\ub9cc\ub098\uc11c \ubc18\uac00\uc6cc\uc694", roman: "mannaseo bangawoyo", english: "nice to meet you" },
      { korean: "\uc798 \uc9c0\ub0b4\uc138\uc694?", roman: "jal jinaese yo?", english: "how are you?" }
    ]
  },
  food: {
    label: "Food & Drink",
    words: [
      { korean: "\ubc25", roman: "bap", english: "rice / meal" },
      { korean: "\ubb3c", roman: "mul", english: "water" },
      { korean: "\ucee4\ud53c", roman: "keopi", english: "coffee" },
      { korean: "\ucc28", roman: "cha", english: "tea" },
      { korean: "\uace0\uae30", roman: "gogi", english: "meat" },
      { korean: "\uc0dd\uc120", roman: "saengseon", english: "fish" },
      { korean: "\ucc44\uc18c", roman: "chaeso", english: "vegetable" },
      { korean: "\uacfc\uc77c", roman: "gwail", english: "fruit" },
      { korean: "\uae40\uce58", roman: "gimchi", english: "kimchi" },
      { korean: "\ube44\ube54\ubc25", roman: "bibimbap", english: "bibimbap (mixed rice)" },
      { korean: "\ubd88\uace0\uae30", roman: "bulgogi", english: "bulgogi (grilled beef)" },
      { korean: "\ub5a1\ubcf6\uc774", roman: "tteokbokki", english: "spicy rice cakes" },
      { korean: "\ub77c\uba74", roman: "ramyeon", english: "ramen noodles" },
      { korean: "\ub9e5\uc8fc", roman: "maekju", english: "beer" },
      { korean: "\uc18c\uc8fc", roman: "soju", english: "soju (Korean liquor)" },
      { korean: "\uc6b0\uc720", roman: "uyu", english: "milk" }
    ]
  },
  family: {
    label: "Family",
    words: [
      { korean: "\uac00\uc871", roman: "gajok", english: "family" },
      { korean: "\uc544\ubc84\uc9c0", roman: "abeoji", english: "father" },
      { korean: "\uc5b4\uba38\ub2c8", roman: "eomeoni", english: "mother" },
      { korean: "\ud615", roman: "hyeong", english: "older brother (male speaker)" },
      { korean: "\ub204\ub098", roman: "nuna", english: "older sister (male speaker)" },
      { korean: "\uc624\ube60", roman: "oppa", english: "older brother (female speaker)" },
      { korean: "\uc5b8\ub2c8", roman: "eonni", english: "older sister (female speaker)" },
      { korean: "\ub0a8\ub3d9\uc0dd", roman: "namdongsaeng", english: "younger brother" },
      { korean: "\uc5ec\ub3d9\uc0dd", roman: "yeodongsaeng", english: "younger sister" },
      { korean: "\ud560\uc544\ubc84\uc9c0", roman: "harabeoji", english: "grandfather" },
      { korean: "\ud560\uba38\ub2c8", roman: "halmeoni", english: "grandmother" },
      { korean: "\uc544\ub4e4", roman: "adeul", english: "son" },
      { korean: "\ub538", roman: "ttal", english: "daughter" },
      { korean: "\ub0a8\ud3b8", roman: "nampyeon", english: "husband" },
      { korean: "\ubd80\uc778", roman: "buin", english: "wife" }
    ]
  },
  colors: {
    label: "Colors",
    words: [
      { korean: "\ube68\uac04\uc0c9", roman: "ppalgansaek", english: "red" },
      { korean: "\ud30c\ub780\uc0c9", roman: "paransaek", english: "blue" },
      { korean: "\ub178\ub780\uc0c9", roman: "noransaek", english: "yellow" },
      { korean: "\ucd08\ub85d\uc0c9", roman: "choroksaek", english: "green" },
      { korean: "\ud558\uc580\uc0c9", roman: "hayansaek", english: "white" },
      { korean: "\uac80\uc740\uc0c9", roman: "geomeunsaek", english: "black" },
      { korean: "\uc8fc\ud669\uc0c9", roman: "juhwangsaek", english: "orange" },
      { korean: "\ubcf4\ub77c\uc0c9", roman: "borasaek", english: "purple" },
      { korean: "\ubd84\ud64d\uc0c9", roman: "bunhongsaek", english: "pink" },
      { korean: "\ud68c\uc0c9", roman: "hoesaek", english: "gray" },
      { korean: "\uac08\uc0c9", roman: "galsaek", english: "brown" }
    ]
  },
  time: {
    label: "Time & Days",
    words: [
      { korean: "\uc624\ub298", roman: "oneul", english: "today" },
      { korean: "\ub0b4\uc77c", roman: "naeil", english: "tomorrow" },
      { korean: "\uc5b4\uc81c", roman: "eoje", english: "yesterday" },
      { korean: "\uc6d4\uc694\uc77c", roman: "woryoil", english: "Monday" },
      { korean: "\ud654\uc694\uc77c", roman: "hwayoil", english: "Tuesday" },
      { korean: "\uc218\uc694\uc77c", roman: "suyoil", english: "Wednesday" },
      { korean: "\ubaa9\uc694\uc77c", roman: "mogyoil", english: "Thursday" },
      { korean: "\uae08\uc694\uc77c", roman: "geumyoil", english: "Friday" },
      { korean: "\ud1a0\uc694\uc77c", roman: "toyoil", english: "Saturday" },
      { korean: "\uc77c\uc694\uc77c", roman: "iryoil", english: "Sunday" },
      { korean: "\uc544\uce68", roman: "achim", english: "morning" },
      { korean: "\uc810\uc2ec", roman: "jeomsim", english: "lunch / noon" },
      { korean: "\uc800\ub141", roman: "jeonyeok", english: "evening" },
      { korean: "\ubc24", roman: "bam", english: "night" }
    ]
  },
  common: {
    label: "Common Words",
    words: [
      { korean: "\uc0ac\ub78c", roman: "saram", english: "person" },
      { korean: "\ub0a8\uc790", roman: "namja", english: "man" },
      { korean: "\uc5ec\uc790", roman: "yeoja", english: "woman" },
      { korean: "\uce5c\uad6c", roman: "chingu", english: "friend" },
      { korean: "\ud559\uc0dd", roman: "haksaeng", english: "student" },
      { korean: "\uc120\uc0dd\ub2d8", roman: "seonsaengnim", english: "teacher" },
      { korean: "\ud68c\uc0ac", roman: "hoesa", english: "company" },
      { korean: "\ud559\uad50", roman: "hakgyo", english: "school" },
      { korean: "\uc9d1", roman: "jip", english: "house / home" },
      { korean: "\ub098\ub77c", roman: "nara", english: "country" },
      { korean: "\ud55c\uad6d", roman: "hanguk", english: "Korea" },
      { korean: "\ub3c8", roman: "don", english: "money" },
      { korean: "\uc2dc\uac04", roman: "sigan", english: "time" },
      { korean: "\uc77c", roman: "il", english: "work" },
      { korean: "\ub9d0", roman: "mal", english: "language / words" },
      { korean: "\ucc45", roman: "chaek", english: "book" }
    ]
  },
  verbs: {
    label: "Common Verbs",
    words: [
      { korean: "\ud558\ub2e4", roman: "hada", english: "to do" },
      { korean: "\uba39\ub2e4", roman: "meokda", english: "to eat" },
      { korean: "\ub9c8\uc2dc\ub2e4", roman: "masida", english: "to drink" },
      { korean: "\uac00\ub2e4", roman: "gada", english: "to go" },
      { korean: "\uc624\ub2e4", roman: "oda", english: "to come" },
      { korean: "\ubcf4\ub2e4", roman: "boda", english: "to see / to watch" },
      { korean: "\uc54d\ub2e4", roman: "alda", english: "to know" },
      { korean: "\uc88b\uc544\ud558\ub2e4", roman: "joahada", english: "to like" },
      { korean: "\uc0ac\ub791\ud558\ub2e4", roman: "saranghada", english: "to love" },
      { korean: "\uc77d\ub2e4", roman: "ikda", english: "to read" },
      { korean: "\uc4f0\ub2e4", roman: "sseuda", english: "to write" },
      { korean: "\ub9d0\ud558\ub2e4", roman: "malhada", english: "to speak" },
      { korean: "\ubc30\uc6b0\ub2e4", roman: "baeuda", english: "to learn" },
      { korean: "\uc790\ub2e4", roman: "jada", english: "to sleep" },
      { korean: "\uc0ac\ub2e4", roman: "sada", english: "to buy" },
      { korean: "\uc8fc\ub2e4", roman: "juda", english: "to give" }
    ]
  }
};

const GRAMMAR_DATA = [
  {
    title: "Subject Marker: \uc740/\ub294 (Topic) and \uc774/\uac00 (Subject)",
    pattern: "Noun + \uc740/\ub294 or \uc774/\uac00",
    explanation: "In Korean, particles are added after nouns to indicate their grammatical role. \uc740/\ub294 marks the topic of a sentence (what you're talking about), while \uc774/\uac00 marks the subject (who/what does the action). Use \uc740/\uc774 after consonants and \ub294/\uac00 after vowels.",
    examples: [
      { kr: "\uc800\ub294 \ud559\uc0dd\uc774\uc5d0\uc694.", ro: "jeoneun haksaeng-ieyo.", en: "I am a student." },
      { kr: "\uace0\uc591\uc774\uac00 \uc608\ubed0\uc694.", ro: "goyangi-ga yeppeoyo.", en: "The cat is pretty." }
    ]
  },
  {
    title: "Object Marker: \uc744/\ub97c",
    pattern: "Noun + \uc744/\ub97c",
    explanation: "The object particle \uc744/\ub97c marks the object of a verb (what the action is done to). Use \uc744 after consonants and \ub97c after vowels.",
    examples: [
      { kr: "\ucee4\ud53c\ub97c \ub9c8\uc154\uc694.", ro: "keopi-reul masyeoyo.", en: "I drink coffee." },
      { kr: "\ucc45\uc744 \uc77d\uc5b4\uc694.", ro: "chaek-eul ilgeoyo.", en: "I read a book." }
    ]
  },
  {
    title: "Location Particle: \uc5d0/\uc5d0\uc11c",
    pattern: "Place + \uc5d0 (destination/time) or \uc5d0\uc11c (location of action)",
    explanation: "\uc5d0 indicates direction, destination, or time. \uc5d0\uc11c indicates the location where an action takes place. Think of \uc5d0 as 'to/at (a point)' and \uc5d0\uc11c as 'at/in (where something happens)'.",
    examples: [
      { kr: "\ud559\uad50\uc5d0 \uac00\uc694.", ro: "hakgyo-e gayo.", en: "I go to school." },
      { kr: "\uce74\ud398\uc5d0\uc11c \uacf5\ubd80\ud574\uc694.", ro: "kape-eseo gongbuhaeyo.", en: "I study at the cafe." }
    ]
  },
  {
    title: "Polite Present Tense: -\uc544\uc694/\uc5b4\uc694",
    pattern: "Verb stem + \uc544\uc694/\uc5b4\uc694",
    explanation: "The most common polite speech level. Remove \ub2e4 from the dictionary form to get the stem. If the last vowel in the stem is \uc544 or \uc624, add \uc544\uc694. Otherwise, add \uc5b4\uc694. For \ud558\ub2e4 verbs, it becomes \ud574\uc694.",
    examples: [
      { kr: "\uba39\ub2e4 \u2192 \uba39\uc5b4\uc694", ro: "meokda \u2192 meogeoyo", en: "to eat \u2192 (I) eat" },
      { kr: "\uac00\ub2e4 \u2192 \uac00\uc694", ro: "gada \u2192 gayo", en: "to go \u2192 (I) go" },
      { kr: "\uacf5\ubd80\ud558\ub2e4 \u2192 \uacf5\ubd80\ud574\uc694", ro: "gongbuhada \u2192 gongbuhaeyo", en: "to study \u2192 (I) study" }
    ]
  },
  {
    title: "Past Tense: -\uc558/\uc5c8\uc5b4\uc694",
    pattern: "Verb stem + \uc558\uc5b4\uc694/\uc5c8\uc5b4\uc694",
    explanation: "To express past tense in polite speech, add \uc558\uc5b4\uc694 if the last vowel is \uc544 or \uc624, and \uc5c8\uc5b4\uc694 otherwise. For \ud558\ub2e4 verbs, it becomes \ud588\uc5b4\uc694.",
    examples: [
      { kr: "\uba39\uc5c8\uc5b4\uc694.", ro: "meogeosseoyo.", en: "I ate." },
      { kr: "\uac14\uc5b4\uc694.", ro: "gasseoyo.", en: "I went." },
      { kr: "\uacf5\ubd80\ud588\uc5b4\uc694.", ro: "gongbuhaesseoyo.", en: "I studied." }
    ]
  },
  {
    title: "Negation: \uc548 and -\uc9c0 \uc54a\ub2e4",
    pattern: "\uc548 + Verb  /  Verb stem + \uc9c0 \uc54a\ub2e4",
    explanation: "There are two ways to negate in Korean. The short form puts \uc548 before the verb. The long form adds \uc9c0 \uc54a\ub2e4 after the verb stem. Both mean the same thing.",
    examples: [
      { kr: "\uc548 \uba39\uc5b4\uc694.", ro: "an meogeoyo.", en: "I don't eat." },
      { kr: "\uba39\uc9c0 \uc54a\uc544\uc694.", ro: "meokji anayo.", en: "I don't eat." }
    ]
  },
  {
    title: "Want to: -\uace0 \uc2f6\ub2e4",
    pattern: "Verb stem + \uace0 \uc2f6\uc5b4\uc694",
    explanation: "To express wanting to do something, add \uace0 \uc2f6\uc5b4\uc694 to the verb stem.",
    examples: [
      { kr: "\ud55c\uad6d\uc5b4\ub97c \ubc30\uc6b0\uace0 \uc2f6\uc5b4\uc694.", ro: "hangugeo-reul baeugo sipeoyo.", en: "I want to learn Korean." },
      { kr: "\ucee4\ud53c\ub97c \ub9c8\uc2dc\uace0 \uc2f6\uc5b4\uc694.", ro: "keopi-reul masigo sipeoyo.", en: "I want to drink coffee." }
    ]
  },
  {
    title: "Can/Cannot: -(\uc73c)\ub97c \uc218 \uc788\ub2e4/\uc5c6\ub2e4",
    pattern: "Verb stem + (\uc73c)\ub97c \uc218 \uc788\uc5b4\uc694 / \uc5c6\uc5b4\uc694",
    explanation: "To express ability or inability, use this pattern. Add \uc744 \uc218 \uc788\uc5b4\uc694 (can) or \uc744 \uc218 \uc5c6\uc5b4\uc694 (cannot) after the verb stem. Use \uc744 after consonants and \ub97c after vowels.",
    examples: [
      { kr: "\ud55c\uad6d\uc5b4\ub97c \ud560 \uc218 \uc788\uc5b4\uc694.", ro: "hangugeo-reul hal su isseoyo.", en: "I can speak Korean." },
      { kr: "\uc218\uc601\uc744 \ud560 \uc218 \uc5c6\uc5b4\uc694.", ro: "suyeong-eul hal su eopseoyo.", en: "I cannot swim." }
    ]
  }
];

const PHRASE_DATA = {
  basics: {
    label: "Basic Phrases",
    phrases: [
      { korean: "\uc548\ub155\ud558\uc138\uc694", roman: "annyeonghaseyo", english: "Hello" },
      { korean: "\uac10\uc0ac\ud569\ub2c8\ub2e4", roman: "gamsahamnida", english: "Thank you" },
      { korean: "\ucc9c\ub9cc\uc5d0\uc694", roman: "cheonmaneyo", english: "You're welcome" },
      { korean: "\uc8c4\uc1a1\ud569\ub2c8\ub2e4", roman: "joesonghamnida", english: "I'm sorry / Excuse me" },
      { korean: "\ub124", roman: "ne", english: "Yes" },
      { korean: "\uc544\ub2c8\uc694", roman: "aniyo", english: "No" },
      { korean: "\uc798 \ubaa8\ub974\uaca0\uc5b4\uc694", roman: "jal moreugessoyo", english: "I don't know" },
      { korean: "\uad1c\ucc2e\uc544\uc694", roman: "gwaenchanayo", english: "It's okay / I'm fine" }
    ]
  },
  introductions: {
    label: "Introductions",
    phrases: [
      { korean: "\uc81c \uc774\ub984\uc740 ___\uc774\uc5d0\uc694", roman: "je ireum-eun ___ieyo", english: "My name is ___" },
      { korean: "\ub9cc\ub098\uc11c \ubc18\uac00\uc6cc\uc694", roman: "mannaseo bangawoyo", english: "Nice to meet you" },
      { korean: "\uc5b4\ub290 \ub098\ub77c\uc5d0\uc11c \uc654\uc5b4\uc694?", roman: "eoneu nara-eseo wasseoyo?", english: "What country are you from?" },
      { korean: "\uc800\ub294 ___\uc5d0\uc11c \uc654\uc5b4\uc694", roman: "jeoneun ___-eseo wasseoyo", english: "I'm from ___" },
      { korean: "\ud55c\uad6d\uc5b4\ub97c \ubc30\uc6b0\uace0 \uc788\uc5b4\uc694", roman: "hangugeo-reul baeugo isseoyo", english: "I am learning Korean" }
    ]
  },
  shopping: {
    label: "Shopping & Dining",
    phrases: [
      { korean: "\uc774\uac70 \uc5bc\ub9c8\uc608\uc694?", roman: "igeo eolmayeyo?", english: "How much is this?" },
      { korean: "\uba54\ub274 \uc8fc\uc138\uc694", roman: "menyu juseyo", english: "Menu, please" },
      { korean: "\uc774\uac70 \uc8fc\uc138\uc694", roman: "igeo juseyo", english: "This one, please" },
      { korean: "\uacc4\uc0b0\uc11c \uc8fc\uc138\uc694", roman: "gyesanseo juseyo", english: "Check, please" },
      { korean: "\ub9db\uc788\uc5b4\uc694!", roman: "masisseoyo!", english: "It's delicious!" },
      { korean: "\ubb3c \uc8fc\uc138\uc694", roman: "mul juseyo", english: "Water, please" },
      { korean: "\ub9e4\uc6cc\uc694", roman: "maewoyo", english: "It's spicy" },
      { korean: "\ubc30\ubd88\ub7ec\uc694", roman: "baebulleoyo", english: "I'm full" }
    ]
  },
  directions: {
    label: "Directions & Travel",
    phrases: [
      { korean: "\uc5b4\ub514\uc5d0\uc694?", roman: "eodieyo?", english: "Where is it?" },
      { korean: "___\uc5b4\ub5bb\uac8c \uac00\uc694?", roman: "___eotteoke gayo?", english: "How do I get to ___?" },
      { korean: "\uc67c\ucabd", roman: "oenjjok", english: "left" },
      { korean: "\uc624\ub978\ucabd", roman: "oreunjjok", english: "right" },
      { korean: "\uc9c1\uc9c4", roman: "jikjin", english: "straight ahead" },
      { korean: "\uc5ec\uae30\uc694", roman: "yeogiyo", english: "over here / excuse me" },
      { korean: "\ud654\uc7a5\uc2e4 \uc5b4\ub514\uc608\uc694?", roman: "hwajangsil eodiyeyo?", english: "Where is the bathroom?" },
      { korean: "\uc5bc\ub9c8\ub098 \uac78\ub824\uc694?", roman: "eolmana geollyeoyo?", english: "How long does it take?" }
    ]
  },
  emergency: {
    label: "Emergency & Help",
    phrases: [
      { korean: "\ub3c4\uc640\uc8fc\uc138\uc694!", roman: "dowajuseyo!", english: "Help me, please!" },
      { korean: "\uacbd\ucc30\uc744 \ubd88\ub7ec \uc8fc\uc138\uc694", roman: "gyeongchal-eul bulleo juseyo", english: "Please call the police" },
      { korean: "\ubcd1\uc6d0\uc5d0 \uac00\uc57c \ub3fc\uc694", roman: "byeongwon-e gaya dwaeyo", english: "I need to go to the hospital" },
      { korean: "\ud55c\uad6d\uc5b4 \ubabb\ud574\uc694", roman: "hangugeo mothaeyo", english: "I can't speak Korean" },
      { korean: "\uc601\uc5b4 \ud560 \uc218 \uc788\uc5b4\uc694?", roman: "yeongeo hal su isseoyo?", english: "Can you speak English?" },
      { korean: "\ucc9c\ucc9c\ud788 \ub9d0\ud574 \uc8fc\uc138\uc694", roman: "cheoncheonhi malhae juseyo", english: "Please speak slowly" }
    ]
  }
};
