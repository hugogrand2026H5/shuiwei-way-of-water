/* The Way of Water — Shuiwei Village H5 (v3) */

(function () {
  "use strict";

  // ========== Config ==========
  const VALID_CODE = "Shui1368";
  const STORAGE_KEY = "shuiwei_unlocked_v3";
  const BEADS_KEY = "shuiwei_beads_v3";
  const PAGE_KEY = "shuiwei_page_v3";
  // Gate reset switch: false in production so a returning visitor stays unlocked
  // between refreshes. Set to true only when debugging locally with Live Server.
  const RESET_GATE_ON_LOAD = false;

  // Feedback form backend (Google Apps Script Web App). Keep this URL unchanged.
  const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbw0NJ62xvbTRvkogXa8PGDONqqZToqOw6KW2Ri1WAMmn898ghjakRqzoMZ7PMwVXX7gGg/exec";

  // Q1 — pick the 6 water-related characters
  const Q1_CORRECT = new Set(["永", "川", "江", "海", "雾", "雪"]);
  const Q1_CHARS = ["永", "国", "川", "松", "江", "海", "雾", "雪", "林"];

  // ========== Page Definitions (31 narrative pages) ==========
  // image: full-page JPG · question: character picker · choice: single/multi pick
  const pages = [
    // 1 Cover
    { id: 1, type: "image", src: "images/page-01.jpg", label: "Cover" },
    // 2 Task letter
    { id: 2, type: "image", src: "images/page-02.jpg", label: "Task Letter" },
    // 3 How to use
    { id: 3, type: "image", src: "images/page-03.jpg", label: "How to Use" },
    // 4 Navigation 1
    { id: 4, type: "image", src: "images/page-04.jpg", label: "Navigation 1" },
    // 5 Introduction 1
    { id: 5, type: "image", src: "images/page-05.jpg", label: "Introduction 1" },
    // 6 Question 1 — explanation / demonstration (static reference)
    { id: 6, type: "image", src: "images/page-06.jpg", label: "Question 1 Explanation" },
    // 7 Question 1 — character picker (interactive)
    {
      id: 7,
      type: "question",
      label: "Question 1",
      title: "Forms of Chinese Characters",
      prompt: "As you just saw, the forms of Chinese characters often have pictographic meanings. Look closely at the 9 characters below and pick the 6 that are related to water.",
      chars: Q1_CHARS,
      correct: Q1_CORRECT,
      maxSelect: 6
    },
    // 8 Answer 1
    { id: 8, type: "image", src: "images/page-08.jpg", label: "Answer 1", beadIndex: 1 },
    // 9 Spirit Bead 1
    { id: 9, type: "image", src: "images/page-09.jpg", label: "Spirit Bead 1" },
    // 10 Navigation 2
    { id: 10, type: "image", src: "images/page-10.jpg", label: "Navigation 2" },
    // 11 Introduction 2
    { id: 11, type: "image", src: "images/page-11.jpg", label: "Introduction 2" },
    // 12 Navigation 3
    { id: 12, type: "image", src: "images/page-12.jpg", label: "Navigation 3" },
    // 13 Introduction 3
    { id: 13, type: "image", src: "images/page-13.jpg", label: "Introduction 3" },
    // 14 Question 2 — explanation / demonstration (static reference)
    { id: 14, type: "image", src: "images/page-14.jpg", label: "Question 2 Explanation" },
    // 15 Question 2 — single choice
    {
      id: 15,
      type: "choice",
      label: "Question 2",
      title: "A Smooth Sailing",
      prompt: "What does “a smooth sailing / yī fān fēng shùn” mean in the Taoist view?",
      multi: false,
      options: [
        { key: "A", text: "We can command the wind to blow exactly where we want." },
        { key: "B", text: "We adjust ourselves, sail along with the wind and nature's rhythm." },
        { key: "C", text: "Good luck will always come to us without any effort." }
      ],
      correct: new Set(["B"])
    },
    // 16 Answer 2
    { id: 16, type: "image", src: "images/page-16.jpg", label: "Answer 2" },
    // 17 Spirit Bead 2 + Easter egg
    { id: 17, type: "image", src: "images/page-17.jpg", label: "Spirit Bead 2 + Easter Egg", beadIndex: 2 },
    // 18 Navigation 4
    { id: 18, type: "image", src: "images/page-18.jpg", label: "Navigation 4" },
    // 19 Introduction 4
    { id: 19, type: "image", src: "images/page-19.jpg", label: "Introduction 4" },
    // 20 Navigation 5
    { id: 20, type: "image", src: "images/page-20.jpg", label: "Navigation 5" },
    // 21 Introduction 5
    { id: 21, type: "image", src: "images/page-21.jpg", label: "Introduction 5" },
    // 22 Question 3 — multiple choice
    {
      id: 22,
      type: "choice",
      label: "Question 3",
      title: "The Chinese Loong",
      prompt: "Which of these features can you see on this Chinese loong?",
      multi: true,
      options: [
        { key: "A", text: "It has large bat like wings." },
        { key: "B", text: "It has a long serpentine body." },
        { key: "C", text: "It does not breathe fire." },
        { key: "D", text: "It looks fierce and greedy, guarding gold." },
        { key: "E", text: "It has deer like antlers and fish scales." }
      ],
      correct: new Set(["B", "C", "E"])
    },
    // 23 Answer 3 + Bead 3
    { id: 23, type: "image", src: "images/page-23.jpg", label: "Answer 3 + Bead 3", beadIndex: 3 },
    // 24 Navigation 6
    { id: 24, type: "image", src: "images/page-24.jpg", label: "Navigation 6" },
    // 25 Introduction 6
    { id: 25, type: "image", src: "images/page-25.jpg", label: "Introduction 6" },
    // 26 Question 4 — single choice
    {
      id: 26,
      type: "choice",
      label: "Question 4",
      title: "Taoist Harmony",
      prompt: "We see old village buildings, this ancestral hall and a tall modern skyscraper together. What does Taoist harmony emphasize here?",
      multi: false,
      options: [
        { key: "A", text: "All buildings should look identical to create harmony" },
        { key: "B", text: "Different things can coexist peacefully, without one wiping out the other" },
        { key: "C", text: "Old buildings should be torn down to make space for modern towers" }
      ],
      correct: new Set(["B"])
    },
    // 27 Answer 4 + Bead 4
    { id: 27, type: "image", src: "images/page-27.jpg", label: "Answer 4 + Bead 4", beadIndex: 4 },
    // 28 Ancient book guide + final question
    { id: 28, type: "image", src: "images/page-28.jpg", label: "Ancient Book Guide" },
    // 29 Ancient book
    { id: 29, type: "image", src: "images/page-29.jpg", label: "The Ancient Book" },
    // 30 Ultimate answer
    { id: 30, type: "image", src: "images/page-30.jpg", label: "Ultimate Answer" },
    // 31 Closing
    { id: 31, type: "image", src: "images/page-31.jpg", label: "Closing" },
    // 32 Feedback (merged standalone feedback page)
    { id: 32, type: "feedback", label: "Feedback" }
  ];

  // ========== State ==========
  let current = 0;
  let beads = 0;
  let selectedChars = new Set();
  const choiceSelected = {}; // index -> Set of keys
  const answered = {};       // index -> true after a selection has been submitted

  // ========== DOM ==========
  const codeGate = document.getElementById("code-gate");
  const codeInput = document.getElementById("code-input");
  const codeSubmit = document.getElementById("code-submit");
  const codeError = document.getElementById("code-error");
  const app = document.getElementById("app");
  const slidesEl = document.getElementById("slides");
  const progressBar = document.getElementById("progress-bar");
  const pageIndicator = document.getElementById("page-indicator");
  const beadCount = document.getElementById("bead-count");
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");

  // ========== Init ==========
  function init() {
    if (RESET_GATE_ON_LOAD) {
      localStorage.removeItem(STORAGE_KEY);
      localStorage.removeItem(PAGE_KEY);
      localStorage.removeItem(BEADS_KEY);
    }

    if (localStorage.getItem(STORAGE_KEY) === "1") {
      unlockApp();
    } else {
      codeGate.classList.remove("hidden");
      codeInput.focus();
    }

    codeSubmit.addEventListener("click", tryUnlock);
    codeInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") tryUnlock();
    });

    btnPrev.addEventListener("click", () => goTo(current - 1));
    btnNext.addEventListener("click", () => goTo(current + 1));

    let startX = 0;
    slidesEl.addEventListener("touchstart", (e) => {
      startX = e.changedTouches[0].screenX;
    }, { passive: true });
    slidesEl.addEventListener("touchend", (e) => {
      const dx = e.changedTouches[0].screenX - startX;
      if (Math.abs(dx) > 60) {
        if (dx < 0) goTo(current + 1);
        else goTo(current - 1);
      }
    }, { passive: true });
  }

  function tryUnlock() {
    const val = (codeInput.value || "").trim();
    if (val === VALID_CODE) {
      localStorage.setItem(STORAGE_KEY, "1");
      unlockApp();
    } else {
      codeError.classList.remove("hidden");
      codeInput.focus();
    }
  }

  function unlockApp() {
    codeGate.classList.add("hidden");
    app.classList.remove("hidden");
    beads = parseInt(localStorage.getItem(BEADS_KEY) || "0", 10);
    const savedPage = parseInt(localStorage.getItem(PAGE_KEY) || "0", 10);
    current = Math.min(Math.max(0, savedPage), pages.length - 1);
    renderAllSlides();
    showPage(current);
    updateChrome();
  }

  // ========== Render ==========
  function renderAllSlides() {
    slidesEl.innerHTML = "";
    pages.forEach((p, i) => {
      const slide = document.createElement("div");
      slide.className = "slide";
      slide.dataset.index = i;
      slide.innerHTML = renderSlideContent(p, i);
      slidesEl.appendChild(slide);
    });
    bindQuestionEvents();
    bindChoiceEvents();
    bindFeedbackEvents();
  }

  function renderSlideContent(p, index) {
    if (p.type === "image") {
      return `
        <div class="slide-image-wrap">
          <img class="slide-image" src="${p.src}" alt="${p.label}" loading="${index < 5 ? 'eager' : 'lazy'}" />
        </div>
      `;
    }

    if (p.type === "question") {
      const cells = p.chars.map((ch) => `
        <div class="char-cell" data-char="${ch}">${ch}</div>
      `).join("");
      return `
        <div class="question-slide">
          <div class="q-header">
            <h2>${p.title}</h2>
            <p>${p.prompt}</p>
          </div>
          <div class="char-grid" id="q-grid-${index}">
            ${cells}
          </div>
          <div class="q-actions">
            <p class="q-hint" id="q-hint-${index}">Pick at least 1 character related to water</p>
            <button class="btn-confirm" id="q-confirm-${index}" disabled>Confirm Selection</button>
            <div class="feedback hidden" id="q-feedback-${index}"></div>
          </div>
        </div>
      `;
    }

    if (p.type === "choice") {
      const options = p.options.map((o) => `
        <div class="choice-option" data-key="${o.key}">
          <span class="choice-key">${o.key}</span>
          <span class="choice-text">${o.text}</span>
        </div>
      `).join("");
      const hint = p.multi ? "Select all that apply" : "Choose one answer";
      return `
        <div class="question-slide choice-slide">
          <div class="q-header">
            <h2>${p.title}</h2>
            <p>${p.prompt}</p>
          </div>
          <div class="choice-list" id="cl-${index}">
            ${options}
          </div>
          <div class="q-actions">
            <p class="q-hint" id="chint-${index}">${hint}</p>
            <button class="btn-confirm" id="cconf-${index}" disabled>Confirm Selection</button>
            <div class="feedback hidden" id="cfb-${index}"></div>
          </div>
        </div>
      `;
    }

    if (p.type === "feedback") {
      const stars = [1, 2, 3, 4, 5].map((v) => `
        <svg class="fb-star" data-value="${v}" viewBox="0 0 24 24"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
      `).join("");
      return `
        <div class="fb-container">
          <div class="fb-card" id="fb-form-view">
            <div class="fb-subtitle">THE WAY OF WATER</div>
            <h1 class="fb-title">Thank You</h1>
            <p class="fb-description">Thank you for exploring Shuiwei Village with us. Your honest feedback helps us improve this journey — we would be grateful to hear your real thoughts.</p>
            <div class="fb-rate-prompt">How would you rate this experience?</div>
            <div class="fb-stars" id="fb-star-container">${stars}</div>
            <div class="fb-error hidden" id="fb-error-msg">Please select a star rating before submitting.</div>
            <form id="fb-form">
              <div class="fb-group">
                <textarea id="fb-comments" placeholder="Share your thoughts, suggestions or favorite moment..."></textarea>
              </div>
              <div class="fb-group">
                <input type="text" id="fb-visitor-name" placeholder="Name (optional)" />
              </div>
              <button type="submit" class="fb-submit" id="fb-submit-btn">Submit Feedback</button>
            </form>
          </div>
          <div class="fb-card fb-thanks hidden" id="fb-thanks-view">
            <h2 class="fb-thanks-title">Thank you!</h2>
            <p class="fb-thanks-text">Your feedback has been received. We hope the wisdom of water stays with you on the road ahead.</p>
          </div>
        </div>
      `;
    }

    // fallback placeholder
    return `
      <div class="placeholder">
        <div class="ph-label">Page ${p.id} · ${p.label}</div>
      </div>
    `;
  }

  // ----- Q1 character picker -----
  function bindQuestionEvents() {
    pages.forEach((p, i) => {
      if (p.type !== "question") return;
      const grid = document.getElementById(`q-grid-${i}`);
      const confirmBtn = document.getElementById(`q-confirm-${i}`);
      const hint = document.getElementById(`q-hint-${i}`);
      const feedback = document.getElementById(`q-feedback-${i}`);
      if (!grid || !confirmBtn) return;

      selectedChars = new Set();
      answered[i] = false;

      grid.querySelectorAll(".char-cell").forEach((cell) => {
        cell.addEventListener("click", () => {
          if (answered[i]) return;
          const ch = cell.dataset.char;
          if (selectedChars.has(ch)) {
            selectedChars.delete(ch);
            cell.classList.remove("selected");
          } else {
            if (selectedChars.size >= p.maxSelect) return;
            selectedChars.add(ch);
            cell.classList.add("selected");
          }
          const count = selectedChars.size;
          hint.textContent = count > 0
            ? `Selected ${count} / ${p.maxSelect}`
            : "Pick at least 1 character related to water";
          confirmBtn.disabled = count === 0;
        });
      });

      confirmBtn.addEventListener("click", () => {
        if (selectedChars.size === 0) return;
        answered[i] = true;
        confirmBtn.disabled = true;

        let correctCount = 0;
        grid.querySelectorAll(".char-cell").forEach((cell) => {
          const ch = cell.dataset.char;
          const isSelected = selectedChars.has(ch);
          const isCorrect = p.correct.has(ch);
          if (isSelected && isCorrect) {
            cell.classList.add("correct");
            correctCount++;
          } else if (isSelected && !isCorrect) {
            cell.classList.add("wrong");
          } else if (!isSelected && isCorrect) {
            cell.style.opacity = "0.45";
          }
        });

        feedback.classList.remove("hidden");
        if (correctCount === p.maxSelect) {
          feedback.className = "feedback success";
          feedback.textContent = "Perfect! All 6 water-related characters found. Tap Next to see the detailed explanation.";
        } else {
          feedback.className = "feedback partial";
          feedback.textContent = `You got ${correctCount} of ${p.maxSelect} correct. Tap Next to see the full answer and explanations.`;
        }
      });
    });
  }

  // ----- Choice (single / multiple) -----
  function bindChoiceEvents() {
    pages.forEach((p, i) => {
      if (p.type !== "choice") return;
      const list = document.getElementById(`cl-${i}`);
      const confirmBtn = document.getElementById(`cconf-${i}`);
      const hint = document.getElementById(`chint-${i}`);
      const feedback = document.getElementById(`cfb-${i}`);
      if (!list || !confirmBtn) return;

      choiceSelected[i] = new Set();
      answered[i] = false;

      const refreshHint = () => {
        const n = choiceSelected[i].size;
        hint.textContent = p.multi
          ? (n > 0 ? `Selected ${n}` : "Select all that apply")
          : (n === 1 ? "1 selected" : "Choose one answer");
      };

      list.querySelectorAll(".choice-option").forEach((opt) => {
        opt.addEventListener("click", () => {
          if (answered[i]) return;
          const key = opt.dataset.key;
          if (p.multi) {
            if (choiceSelected[i].has(key)) {
              choiceSelected[i].delete(key);
              opt.classList.remove("selected");
            } else {
              choiceSelected[i].add(key);
              opt.classList.add("selected");
            }
          } else {
            list.querySelectorAll(".choice-option").forEach((o) => o.classList.remove("selected"));
            choiceSelected[i] = new Set([key]);
            opt.classList.add("selected");
          }
          const ready = choiceSelected[i].size >= 1;
          confirmBtn.disabled = !ready;
          refreshHint();
        });
      });

      confirmBtn.addEventListener("click", () => {
        if (choiceSelected[i].size === 0) return;
        answered[i] = true;
        confirmBtn.disabled = true;

        let correctCount = 0;
        list.querySelectorAll(".choice-option").forEach((opt) => {
          const key = opt.dataset.key;
          const isSelected = choiceSelected[i].has(key);
          const isCorrect = p.correct.has(key);
          if (isSelected && isCorrect) {
            opt.classList.add("correct");
            correctCount++;
          } else if (isSelected && !isCorrect) {
            opt.classList.add("wrong");
          } else if (!isSelected && isCorrect) {
            opt.style.opacity = "0.45";
          }
        });

        feedback.classList.remove("hidden");
        const total = p.correct.size;
        if (correctCount === total && choiceSelected[i].size === total) {
          feedback.className = "feedback success";
          feedback.textContent = "Perfect! That is the right answer. Tap Next to see the explanation.";
        } else {
          feedback.className = "feedback partial";
          feedback.textContent = `You matched ${correctCount} of ${total} correct options. Tap Next to see the full answer.`;
        }
      });
    });
  }

  // ----- Feedback form -----
  function bindFeedbackEvents() {
    pages.forEach((p, i) => {
      if (p.type !== "feedback") return;
      const starContainer = document.getElementById("fb-star-container");
      const errorMsg = document.getElementById("fb-error-msg");
      const form = document.getElementById("fb-form");
      const submitBtn = document.getElementById("fb-submit-btn");
      const formView = document.getElementById("fb-form-view");
      const thanksView = document.getElementById("fb-thanks-view");
      if (!form || !starContainer) return;

      let selectedRating = 0;
      const stars = starContainer.querySelectorAll(".fb-star");

      stars.forEach((star) => {
        star.addEventListener("click", () => {
          selectedRating = parseInt(star.getAttribute("data-value"), 10);
          errorMsg.classList.add("hidden");
          updateStars(selectedRating);
        });
      });

      function updateStars(rating) {
        stars.forEach((star) => {
          const val = parseInt(star.getAttribute("data-value"), 10);
          star.classList.toggle("active", val <= rating);
        });
      }

      form.addEventListener("submit", async (e) => {
        e.preventDefault();

        if (selectedRating === 0) {
          errorMsg.classList.remove("hidden");
          return;
        }

        const comments = document.getElementById("fb-comments").value.trim();
        const visitorName = document.getElementById("fb-visitor-name").value.trim() || "Anonymous";

        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";

        const payload = {
          rating: selectedRating,
          comments: comments,
          name: visitorName
        };

        try {
          if (GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_WEB_APP_URL") {
            await fetch(GOOGLE_SCRIPT_URL, {
              method: "POST",
              mode: "no-cors",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(payload)
            });
          } else {
            console.log("Mock feedback payload:", payload);
          }

          formView.classList.add("hidden");
          thanksView.classList.remove("hidden");
        } catch (error) {
          alert("Submission failed, please check your network and try again.");
          submitBtn.disabled = false;
          submitBtn.textContent = "Submit Feedback";
        }
      });
    });
  }

  // ========== Navigation ==========
  function isQuizPage(p) {
    return p.type === "question" || p.type === "choice";
  }

  function goTo(index) {
    if (index < 0 || index >= pages.length) return;

    // A quiz page must be answered (a selection submitted, right or wrong) before moving forward.
    if (index > current) {
      const cur = pages[current];
      if (isQuizPage(cur) && !answered[current]) {
        flashNavWarning();
        return;
      }
    }

    current = index;
    localStorage.setItem(PAGE_KEY, String(current));
    showPage(current);
    updateChrome();

    const p = pages[current];
    if (p.beadIndex && beads < p.beadIndex) {
      beads = p.beadIndex;
      localStorage.setItem(BEADS_KEY, String(beads));
      beadCount.textContent = beads;
    }
  }

  let navWarnTimer = null;
  function flashNavWarning() {
    const warn = document.getElementById("nav-warning");
    if (!warn) return;
    warn.classList.remove("hidden");
    if (navWarnTimer) clearTimeout(navWarnTimer);
    navWarnTimer = setTimeout(() => warn.classList.add("hidden"), 1800);
  }

  function showPage(index) {
    const slides = slidesEl.querySelectorAll(".slide");
    slides.forEach((s, i) => {
      s.classList.toggle("active", i === index);
    });
    const active = slides[index];
    if (active) active.scrollTop = 0;
  }

  function updateChrome() {
    const total = pages.length;
    const pct = ((current + 1) / total) * 100;
    progressBar.style.width = pct + "%";
    pageIndicator.textContent = `${current + 1} / ${total}`;
    beadCount.textContent = beads;

    btnPrev.disabled = current === 0;
    btnNext.disabled = current === total - 1;
    btnNext.textContent = current === total - 1 ? "Finish" : "Next →";
  }

  init();
})();
