/* ========================================
   HangeulGo - Korean Learning App
   ======================================== */

(function () {
  "use strict";

  // ========== State ==========
  const state = {
    currentSection: "home",
    hangulTab: "consonants",
    hangulLearned: JSON.parse(localStorage.getItem("hangulLearned") || "[]"),
    vocabLearned: JSON.parse(localStorage.getItem("vocabLearned") || "[]"),
    quizScores: JSON.parse(localStorage.getItem("quizScores") || "[]"),
    flashcardDeck: "hangul",
    flashcardIndex: 0,
    flashcardKnown: 0,
    flashcardCards: [],
    quiz: {
      type: "hangul-to-roman",
      category: "hangul",
      questions: [],
      current: 0,
      score: 0,
      total: 10,
      answers: []
    }
  };

  // ========== Navigation ==========
  const navLinks = document.querySelectorAll(".nav-link");
  const sections = document.querySelectorAll(".section");
  const menuToggle = document.getElementById("menu-toggle");
  const navLinksContainer = document.querySelector(".nav-links");

  function navigateTo(sectionId) {
    state.currentSection = sectionId;
    sections.forEach(function (s) { s.classList.remove("active"); });
    navLinks.forEach(function (l) { l.classList.remove("active"); });

    var section = document.getElementById(sectionId);
    if (section) section.classList.add("active");

    var link = document.querySelector('[data-section="' + sectionId + '"]');
    if (link) link.classList.add("active");

    navLinksContainer.classList.remove("open");
    window.scrollTo(0, 0);
  }

  navLinks.forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      navigateTo(this.getAttribute("data-section"));
    });
  });

  menuToggle.addEventListener("click", function () {
    navLinksContainer.classList.toggle("open");
  });

  // Feature cards navigation
  document.querySelectorAll(".feature-card").forEach(function (card) {
    card.addEventListener("click", function () {
      var target = this.getAttribute("data-goto");
      if (target) navigateTo(target);
    });
  });

  // ========== Speech Synthesis ==========
  function speak(text, lang) {
    if (!("speechSynthesis" in window)) return;
    var utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang || "ko-KR";
    utter.rate = 0.8;
    speechSynthesis.cancel();
    speechSynthesis.speak(utter);
  }

  // ========== Progress Tracking ==========
  function saveProgress() {
    localStorage.setItem("hangulLearned", JSON.stringify(state.hangulLearned));
    localStorage.setItem("vocabLearned", JSON.stringify(state.vocabLearned));
    localStorage.setItem("quizScores", JSON.stringify(state.quizScores));
  }

  function updateProgressBars() {
    var totalHangul = HANGUL_DATA.consonants.length + HANGUL_DATA.vowels.length +
      HANGUL_DATA["double-consonants"].length + HANGUL_DATA["compound-vowels"].length;
    var hangulPct = Math.round((state.hangulLearned.length / totalHangul) * 100);

    var totalVocab = 0;
    Object.keys(VOCAB_DATA).forEach(function (cat) {
      totalVocab += VOCAB_DATA[cat].words.length;
    });
    var vocabPct = Math.round((state.vocabLearned.length / totalVocab) * 100);

    var quizPct = 0;
    if (state.quizScores.length > 0) {
      var sum = state.quizScores.reduce(function (a, b) { return a + b; }, 0);
      quizPct = Math.round(sum / state.quizScores.length);
    }

    document.getElementById("prog-hangul").style.width = hangulPct + "%";
    document.getElementById("pct-hangul").textContent = hangulPct + "%";
    document.getElementById("prog-vocab").style.width = vocabPct + "%";
    document.getElementById("pct-vocab").textContent = vocabPct + "%";
    document.getElementById("prog-quiz").style.width = quizPct + "%";
    document.getElementById("pct-quiz").textContent = quizPct + "%";
  }

  // ========== Hangul Section ==========
  var hangulTabs = document.querySelectorAll(".hangul-tab");
  var hangulChart = document.getElementById("hangul-chart");
  var hangulDetail = document.getElementById("hangul-detail");

  function renderHangulChart(tabName) {
    state.hangulTab = tabName;
    var data = HANGUL_DATA[tabName];
    if (!data) return;

    hangulChart.innerHTML = "";
    data.forEach(function (item) {
      var cell = document.createElement("div");
      cell.className = "hangul-cell";
      if (state.hangulLearned.indexOf(item.char) !== -1) {
        cell.classList.add("learned");
      }
      cell.innerHTML = '<span class="char">' + item.char + '</span><span class="roman">' + item.roman + '</span>';
      cell.addEventListener("click", function () {
        showHangulDetail(item);
      });
      hangulChart.appendChild(cell);
    });
  }

  function showHangulDetail(item) {
    document.getElementById("detail-char").textContent = item.char;
    document.getElementById("detail-roman").textContent = item.roman;
    document.getElementById("detail-name").textContent = item.name;
    document.getElementById("detail-example").textContent = item.example;
    hangulDetail.style.display = "block";

    // Mark as learned
    if (state.hangulLearned.indexOf(item.char) === -1) {
      state.hangulLearned.push(item.char);
      saveProgress();
      updateProgressBars();
      renderHangulChart(state.hangulTab);
    }

    // Show overlay
    var overlay = document.createElement("div");
    overlay.className = "overlay";
    overlay.id = "hangul-overlay";
    overlay.addEventListener("click", closeHangulDetail);
    document.body.appendChild(overlay);
  }

  function closeHangulDetail() {
    hangulDetail.style.display = "none";
    var overlay = document.getElementById("hangul-overlay");
    if (overlay) overlay.remove();
  }

  document.getElementById("close-hangul-detail").addEventListener("click", closeHangulDetail);

  document.getElementById("btn-speak-hangul").addEventListener("click", function () {
    var char = document.getElementById("detail-char").textContent;
    speak(char);
  });

  hangulTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      hangulTabs.forEach(function (t) { t.classList.remove("active"); });
      this.classList.add("active");
      renderHangulChart(this.getAttribute("data-tab"));
    });
  });

  // ========== Vocabulary Section ==========
  var vocabCategoriesEl = document.getElementById("vocab-categories");
  var vocabListEl = document.getElementById("vocab-list");
  var currentVocabCat = "greetings";

  function renderVocabCategories() {
    vocabCategoriesEl.innerHTML = "";
    Object.keys(VOCAB_DATA).forEach(function (key) {
      var btn = document.createElement("button");
      btn.className = "vocab-cat-btn" + (key === currentVocabCat ? " active" : "");
      btn.textContent = VOCAB_DATA[key].label;
      btn.addEventListener("click", function () {
        currentVocabCat = key;
        renderVocabCategories();
        renderVocabList();
      });
      vocabCategoriesEl.appendChild(btn);
    });
  }

  function renderVocabList() {
    vocabListEl.innerHTML = "";
    var words = VOCAB_DATA[currentVocabCat].words;
    words.forEach(function (word) {
      var card = document.createElement("div");
      card.className = "vocab-card";
      card.innerHTML =
        '<div class="vocab-korean">' + word.korean + '</div>' +
        '<div class="vocab-info">' +
        '<div class="vocab-roman">' + word.roman + '</div>' +
        '<div class="vocab-english">' + word.english + '</div>' +
        '</div>' +
        '<button class="vocab-speak-btn" title="Listen">&#128264;</button>';

      card.querySelector(".vocab-speak-btn").addEventListener("click", function (e) {
        e.stopPropagation();
        speak(word.korean);
      });

      card.addEventListener("click", function () {
        speak(word.korean);
        // Mark as learned
        var id = word.korean;
        if (state.vocabLearned.indexOf(id) === -1) {
          state.vocabLearned.push(id);
          saveProgress();
          updateProgressBars();
        }
      });

      vocabListEl.appendChild(card);
    });
  }

  // ========== Grammar Section ==========
  function renderGrammar() {
    var container = document.getElementById("grammar-lessons");
    container.innerHTML = "";

    GRAMMAR_DATA.forEach(function (lesson) {
      var card = document.createElement("div");
      card.className = "grammar-card";

      var examplesHTML = lesson.examples.map(function (ex) {
        return '<div class="grammar-example">' +
          '<div class="kr">' + ex.kr + '</div>' +
          '<div class="ro">' + ex.ro + '</div>' +
          '<div class="en">' + ex.en + '</div>' +
          '</div>';
      }).join("");

      card.innerHTML =
        '<h3>' + lesson.title + '</h3>' +
        '<div class="grammar-pattern">' + lesson.pattern + '</div>' +
        '<div class="grammar-explain">' + lesson.explanation + '</div>' +
        examplesHTML;

      // Make examples clickable for pronunciation
      card.querySelectorAll(".grammar-example").forEach(function (ex) {
        ex.style.cursor = "pointer";
        ex.addEventListener("click", function () {
          var krText = this.querySelector(".kr").textContent;
          speak(krText);
        });
      });

      container.appendChild(card);
    });
  }

  // ========== Phrases Section ==========
  var phraseCategoriesEl = document.getElementById("phrase-categories");
  var phraseListEl = document.getElementById("phrase-list");
  var currentPhraseCat = "basics";

  function renderPhraseCategories() {
    phraseCategoriesEl.innerHTML = "";
    Object.keys(PHRASE_DATA).forEach(function (key) {
      var btn = document.createElement("button");
      btn.className = "phrase-cat-btn" + (key === currentPhraseCat ? " active" : "");
      btn.textContent = PHRASE_DATA[key].label;
      btn.addEventListener("click", function () {
        currentPhraseCat = key;
        renderPhraseCategories();
        renderPhraseList();
      });
      phraseCategoriesEl.appendChild(btn);
    });
  }

  function renderPhraseList() {
    phraseListEl.innerHTML = "";
    var phrases = PHRASE_DATA[currentPhraseCat].phrases;
    phrases.forEach(function (phrase) {
      var card = document.createElement("div");
      card.className = "phrase-card";
      card.innerHTML =
        '<div class="phrase-korean">' + phrase.korean + '</div>' +
        '<div class="phrase-roman">' + phrase.roman + '</div>' +
        '<div class="phrase-english">' + phrase.english + '</div>';
      card.addEventListener("click", function () {
        speak(phrase.korean);
      });
      phraseListEl.appendChild(card);
    });
  }

  // ========== Flashcards ==========
  var flashcard = document.getElementById("flashcard");
  var fcFront = document.getElementById("fc-front");
  var fcBack = document.getElementById("fc-back");
  var cardCounter = document.getElementById("card-counter");
  var deckSelect = document.getElementById("flashcard-deck");

  function buildFlashcardDeck(deckName) {
    var cards = [];

    if (deckName === "hangul") {
      HANGUL_DATA.consonants.concat(HANGUL_DATA.vowels).forEach(function (item) {
        cards.push({ front: item.char, back: item.roman + " (" + item.name + ")", frontLang: "ko" });
      });
    } else if (VOCAB_DATA[deckName]) {
      VOCAB_DATA[deckName].words.forEach(function (word) {
        cards.push({ front: word.korean, back: word.english + "\n" + word.roman, frontLang: "ko" });
      });
    }

    return cards;
  }

  function shuffleArray(arr) {
    var copy = arr.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var temp = copy[i];
      copy[i] = copy[j];
      copy[j] = temp;
    }
    return copy;
  }

  function loadFlashcardDeck() {
    state.flashcardDeck = deckSelect.value;
    state.flashcardCards = buildFlashcardDeck(state.flashcardDeck);
    state.flashcardIndex = 0;
    state.flashcardKnown = 0;
    showFlashcard();
  }

  function showFlashcard() {
    var cards = state.flashcardCards;
    var idx = state.flashcardIndex;
    if (cards.length === 0) return;

    flashcard.classList.remove("flipped");
    var card = cards[idx];
    fcFront.querySelector(".fc-char").textContent = card.front;
    fcBack.querySelector(".fc-answer").textContent = card.back;
    cardCounter.textContent = (idx + 1) + " / " + cards.length;
  }

  flashcard.addEventListener("click", function () {
    flashcard.classList.toggle("flipped");
  });

  document.getElementById("btn-next-card").addEventListener("click", function () {
    if (state.flashcardCards.length === 0) return;
    state.flashcardIndex = (state.flashcardIndex + 1) % state.flashcardCards.length;
    showFlashcard();
  });

  document.getElementById("btn-prev-card").addEventListener("click", function () {
    if (state.flashcardCards.length === 0) return;
    state.flashcardIndex = (state.flashcardIndex - 1 + state.flashcardCards.length) % state.flashcardCards.length;
    showFlashcard();
  });

  document.getElementById("btn-shuffle").addEventListener("click", function () {
    state.flashcardCards = shuffleArray(state.flashcardCards);
    state.flashcardIndex = 0;
    showFlashcard();
  });

  document.getElementById("btn-know").addEventListener("click", function () {
    state.flashcardKnown++;
    if (state.flashcardIndex < state.flashcardCards.length - 1) {
      state.flashcardIndex++;
      showFlashcard();
    }
  });

  document.getElementById("btn-skip").addEventListener("click", function () {
    if (state.flashcardIndex < state.flashcardCards.length - 1) {
      state.flashcardIndex++;
      showFlashcard();
    }
  });

  deckSelect.addEventListener("change", loadFlashcardDeck);

  // ========== Quiz ==========
  var quizSetup = document.getElementById("quiz-setup");
  var quizArea = document.getElementById("quiz-area");
  var quizResults = document.getElementById("quiz-results");

  function getAllQuizItems(category) {
    var items = [];

    function addHangulItems() {
      var all = HANGUL_DATA.consonants.concat(HANGUL_DATA.vowels, HANGUL_DATA["double-consonants"], HANGUL_DATA["compound-vowels"]);
      all.forEach(function (h) {
        items.push({ korean: h.char, roman: h.roman, english: h.roman + " (" + h.name + ")", type: "hangul" });
      });
    }

    function addVocabItems(catKey) {
      if (VOCAB_DATA[catKey]) {
        VOCAB_DATA[catKey].words.forEach(function (w) {
          items.push({ korean: w.korean, roman: w.roman, english: w.english, type: "vocab" });
        });
      }
    }

    if (category === "hangul") {
      addHangulItems();
    } else if (category === "all") {
      addHangulItems();
      Object.keys(VOCAB_DATA).forEach(addVocabItems);
    } else {
      addVocabItems(category);
    }

    return items;
  }

  function generateQuizQuestions() {
    var type = document.getElementById("quiz-type").value;
    var category = document.getElementById("quiz-category").value;
    var count = parseInt(document.getElementById("quiz-count").value, 10);

    var pool = getAllQuizItems(category);
    if (pool.length < 4) return [];

    var shuffled = shuffleArray(pool);
    var selected = shuffled.slice(0, Math.min(count, pool.length));

    return selected.map(function (item) {
      var questionText, correctAnswer, answerPool;

      if (type === "hangul-to-roman" || type === "korean-to-english") {
        questionText = item.korean;
        correctAnswer = (type === "hangul-to-roman") ? item.roman : item.english;
        answerPool = pool.map(function (p) {
          return (type === "hangul-to-roman") ? p.roman : p.english;
        });
      } else if (type === "roman-to-hangul" || type === "english-to-korean") {
        questionText = (type === "roman-to-hangul") ? item.roman : item.english;
        correctAnswer = item.korean;
        answerPool = pool.map(function (p) { return p.korean; });
      } else if (type === "listening") {
        questionText = item.korean;
        correctAnswer = item.english;
        answerPool = pool.map(function (p) { return p.english; });
      }

      // Generate wrong answers
      var wrongAnswers = shuffleArray(
        answerPool.filter(function (a) { return a !== correctAnswer; })
      ).slice(0, 3);

      var options = shuffleArray([correctAnswer].concat(wrongAnswers));

      return {
        question: questionText,
        correct: correctAnswer,
        options: options,
        isKoreanQuestion: (type === "hangul-to-roman" || type === "korean-to-english" || type === "listening"),
        isListening: (type === "listening"),
        sourceItem: item
      };
    });
  }

  function startQuiz() {
    var questions = generateQuizQuestions();
    if (questions.length === 0) return;

    state.quiz.questions = questions;
    state.quiz.current = 0;
    state.quiz.score = 0;
    state.quiz.total = questions.length;
    state.quiz.answers = [];

    quizSetup.style.display = "none";
    quizResults.style.display = "none";
    quizArea.style.display = "block";

    showQuizQuestion();
  }

  function showQuizQuestion() {
    var q = state.quiz.questions[state.quiz.current];
    var questionEl = document.getElementById("quiz-question");
    var optionsEl = document.getElementById("quiz-options");
    var feedbackEl = document.getElementById("quiz-feedback");

    document.getElementById("quiz-progress-text").textContent =
      "Question " + (state.quiz.current + 1) + " / " + state.quiz.total;
    document.getElementById("quiz-progress-bar").style.width =
      (((state.quiz.current + 1) / state.quiz.total) * 100) + "%";
    document.getElementById("quiz-live-score").textContent = state.quiz.score;

    feedbackEl.textContent = "";
    feedbackEl.className = "quiz-feedback";

    var mainClass = q.isKoreanQuestion ? "q-main" : "q-main english";

    if (q.isListening) {
      questionEl.innerHTML =
        '<div class="q-text">Listen and choose the correct meaning:</div>' +
        '<button class="btn btn-speak" id="quiz-listen-btn">&#128266; Play Sound</button>';
      document.getElementById("quiz-listen-btn").addEventListener("click", function () {
        speak(q.question);
      });
      // Auto-play
      setTimeout(function () { speak(q.question); }, 300);
    } else {
      questionEl.innerHTML =
        '<div class="q-text">What is the meaning of:</div>' +
        '<div class="' + mainClass + '">' + q.question + '</div>';
    }

    optionsEl.innerHTML = "";
    q.options.forEach(function (opt) {
      var btn = document.createElement("button");
      btn.className = "quiz-opt-btn";
      btn.textContent = opt;
      btn.addEventListener("click", function () { handleQuizAnswer(opt, btn); });
      optionsEl.appendChild(btn);
    });
  }

  function handleQuizAnswer(selected, btnEl) {
    var q = state.quiz.questions[state.quiz.current];
    var feedbackEl = document.getElementById("quiz-feedback");
    var allBtns = document.querySelectorAll(".quiz-opt-btn");
    var isCorrect = selected === q.correct;

    // Disable all buttons
    allBtns.forEach(function (b) {
      b.classList.add("disabled");
      if (b.textContent === q.correct) b.classList.add("correct");
    });

    if (isCorrect) {
      state.quiz.score++;
      btnEl.classList.add("correct");
      feedbackEl.textContent = "Correct!";
      feedbackEl.className = "quiz-feedback correct-fb";
    } else {
      btnEl.classList.add("wrong");
      feedbackEl.textContent = "Wrong! The answer is: " + q.correct;
      feedbackEl.className = "quiz-feedback wrong-fb";
    }

    state.quiz.answers.push({ question: q.question, selected: selected, correct: q.correct, isCorrect: isCorrect });
    document.getElementById("quiz-live-score").textContent = state.quiz.score;

    // Move to next question after delay
    setTimeout(function () {
      state.quiz.current++;
      if (state.quiz.current < state.quiz.total) {
        showQuizQuestion();
      } else {
        showQuizResults();
      }
    }, 1500);
  }

  function showQuizResults() {
    quizArea.style.display = "none";
    quizResults.style.display = "block";

    var pct = Math.round((state.quiz.score / state.quiz.total) * 100);
    document.getElementById("results-score").textContent = state.quiz.score + " / " + state.quiz.total + " (" + pct + "%)";

    var breakdownHTML = "";
    var grade = "";
    if (pct >= 90) grade = "Excellent! You're a Korean master!";
    else if (pct >= 70) grade = "Great job! Keep it up!";
    else if (pct >= 50) grade = "Good effort! Practice more to improve.";
    else grade = "Keep studying! You'll get there!";

    breakdownHTML += '<p style="font-size:1.2rem;margin-bottom:1rem;">' + grade + '</p>';

    // Show wrong answers for review
    var wrongOnes = state.quiz.answers.filter(function (a) { return !a.isCorrect; });
    if (wrongOnes.length > 0) {
      breakdownHTML += '<p style="font-weight:600;margin-bottom:0.5rem;">Review these:</p>';
      wrongOnes.forEach(function (a) {
        breakdownHTML += '<p>' + a.question + ' = <strong>' + a.correct + '</strong></p>';
      });
    }

    document.getElementById("results-breakdown").innerHTML = breakdownHTML;

    // Save score
    state.quizScores.push(pct);
    if (state.quizScores.length > 20) state.quizScores = state.quizScores.slice(-20);
    saveProgress();
    updateProgressBars();
  }

  document.getElementById("btn-start-quiz").addEventListener("click", startQuiz);

  document.getElementById("btn-retry-quiz").addEventListener("click", function () {
    // Retry same settings
    quizResults.style.display = "none";
    startQuiz();
  });

  document.getElementById("btn-new-quiz").addEventListener("click", function () {
    quizResults.style.display = "none";
    quizArea.style.display = "none";
    quizSetup.style.display = "block";
  });

  // ========== Initialize ==========
  function init() {
    renderHangulChart("consonants");
    renderVocabCategories();
    renderVocabList();
    renderGrammar();
    renderPhraseCategories();
    renderPhraseList();
    loadFlashcardDeck();
    updateProgressBars();
  }

  init();
})();
