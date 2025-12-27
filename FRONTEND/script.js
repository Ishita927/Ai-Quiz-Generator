// const imageInput = document.getElementById("imageInput");
// const previewDiv = document.getElementById("preview");
// const resultDiv = document.getElementById("result");
// const loadingDiv = document.getElementById("loading");

// // Image preview
// imageInput.addEventListener("change", () => {
//     previewDiv.innerHTML = "";
//     const file = imageInput.files[0];
//     if (file) {
//         const img = document.createElement("img");
//         img.src = URL.createObjectURL(file);
//         previewDiv.appendChild(img);
//     }
// });

// async function generateQuiz() {
//     if (imageInput.files.length === 0) {
//         alert("Please upload an image");
//         return;
//     }

//     const formData = new FormData();
//     formData.append("image", imageInput.files[0]);

//     resultDiv.innerHTML = "";
//     loadingDiv.classList.remove("hidden");

//     try {
//         const response = await fetch("http://127.0.0.1:5000/generate-quiz", {
//             method: "POST",
//             body: formData
//         });

//         const data = await response.json();
//         loadingDiv.classList.add("hidden");

//         renderQuiz(data.quiz);

//     } catch (error) {
//         loadingDiv.classList.add("hidden");
//         resultDiv.innerHTML = "<p>Error connecting to backend</p>";
//     }
// }

// function renderQuiz(quiz) {
//     let html = `<div class="quiz-card">
//                     <h2>${quiz.title}</h2>`;

//     quiz.questions.forEach((q, index) => {
//         html += `
//             <div class="question">
//                 <strong>Q${index + 1}. ${q.question}</strong>
//                 <ul class="options">
//                     ${q.options.map(opt => `<li>${opt}</li>`).join("")}
//                 </ul>
//             </div>
//         `;
//     });

//     html += "</div>";
//     resultDiv.innerHTML = html;
// }



// // ================= GLOBAL STATE =================
// const imageInput = document.getElementById("imageInput");
// const previewDiv = document.getElementById("preview");
// const resultDiv = document.getElementById("result");
// const loadingDiv = document.getElementById("loading");

// let currentQuizId = null;
// let currentQuiz = null;

// // ================= IMAGE PREVIEW =================
// imageInput.addEventListener("change", () => {
//     previewDiv.innerHTML = "";
//     const file = imageInput.files[0];
//     if (file) {
//         const img = document.createElement("img");
//         img.src = URL.createObjectURL(file);
//         img.style.maxWidth = "250px";
//         img.style.borderRadius = "10px";
//         previewDiv.appendChild(img);
//     }
// });

// // ================= GENERATE QUIZ =================
// async function generateQuiz() {
//     if (imageInput.files.length === 0) {
//         alert("Please upload an image");
//         return;
//     }

//     const formData = new FormData();
//     formData.append("image", imageInput.files[0]);

//     resultDiv.innerHTML = "";
//     loadingDiv.classList.remove("hidden");

//     try {
//         const response = await fetch("http://127.0.0.1:5000/generate-quiz", {
//             method: "POST",
//             body: formData
//         });

//         const data = await response.json();
//         loadingDiv.classList.add("hidden");

//         // 🔴 VERY IMPORTANT
//         currentQuizId = data.quiz_id;
//         currentQuiz = data.quiz;

//         renderQuiz(currentQuiz);

//     } catch (error) {
//         loadingDiv.classList.add("hidden");
//         resultDiv.innerHTML = "<p>Error connecting to backend</p>";
//     }
// }

// // ================= RENDER QUIZ =================
// function renderQuiz(quiz) {
//     let html = `
//         <div class="quiz-card">
//             <h2>${quiz.title}</h2>
//             <form id="quizForm">
//     `;

//     quiz.questions.forEach((q, index) => {
//         html += `
//             <div class="question">
//                 <p><strong>Q${index + 1}. ${q.question}</strong></p>
//                 <div class="options">
//         `;

//         q.options.forEach(opt => {
//             html += `
//                 <label>
//                     <input type="radio" name="q${index}" value="${opt}">
//                     ${opt}
//                 </label><br>
//             `;
//         });

//         html += `
//                 </div>
//             </div>
//         `;
//     });

//     html += `
//             <button type="button" onclick="submitQuiz()">Submit Quiz</button>
//             </form>
//         </div>
//     `;

//     resultDiv.innerHTML = html;
// }

// // ================= SUBMIT QUIZ =================
// async function submitQuiz() {
//     if (!currentQuizId || !currentQuiz) {
//         alert("Quiz not generated properly.");
//         return;
//     }

//     const answers = [];

//     currentQuiz.questions.forEach((_, index) => {
//         const selected = document.querySelector(
//             `input[name="q${index}"]:checked`
//         );
//         answers.push(selected ? selected.value : null);
//     });

//     try {
//         const response = await fetch("http://127.0.0.1:5000/submit-quiz", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json"
//             },
//             body: JSON.stringify({
//                 quiz_id: currentQuizId,
//                 answers: answers
//             })
//         });

//         const data = await response.json();
//         showResult(data);

//     } catch (error) {
//         resultDiv.innerHTML = "<p>Error submitting quiz</p>";
//     }
// }

// // ================= SHOW RESULT =================
// function showResult(data) {
//     resultDiv.innerHTML = `
//         <div class="result-card">
//             <h2>Quiz Result</h2>
//             <p><strong>Score:</strong> ${data.score} / ${data.total}</p>
//             <p><strong>Performance:</strong> ${data.performance}</p>
//         </div>
//     `;
// }







// // ================= GLOBAL STATE =================
// const imageInput = document.getElementById("imageInput");
// const previewDiv = document.getElementById("preview");
// const resultDiv = document.getElementById("result");
// const loadingDiv = document.getElementById("loading");
// const generateBtn = document.getElementById("generateBtn");
// const numQuestionsSelect = document.getElementById("numQuestions");
// const tempSlider = document.getElementById("temperature");
// const tempValue = document.getElementById("tempValue");

// let currentQuizId = null;
// let currentQuiz = null;

// tempSlider.addEventListener("input", () => {
//   tempValue.textContent = tempSlider.value;
// });

// // ================= IMAGE PREVIEW =================
// imageInput.addEventListener("change", () => {
//   previewDiv.innerHTML = "";
//   const file = imageInput.files[0];
//   if (file) {
//     const img = document.createElement("img");
//     img.src = URL.createObjectURL(file);
//     img.style.maxWidth = "320px";
//     img.style.borderRadius = "10px";
//     previewDiv.appendChild(img);
//   }
// });

// // ================= GENERATE QUIZ =================
// generateBtn.addEventListener("click", generateQuiz);

// async function generateQuiz() {
//   if (!imageInput.files.length) {
//     alert("Please upload an image");
//     return;
//   }

//   // disable UI while generating
//   generateBtn.disabled = true;
//   resultDiv.innerHTML = "";
//   loadingDiv.classList.remove("hidden");

//   const formData = new FormData();
//   formData.append("image", imageInput.files[0]);
//   formData.append("num_questions", numQuestionsSelect.value);
//   formData.append("temperature", tempSlider.value);

//   try {
//     const resp = await fetch("/generate-quiz", {
//       method: "POST",
//       body: formData
//     });

//     if (!resp.ok) {
//       throw new Error(`Server returned ${resp.status}`);
//     }

//     const data = await resp.json();
//     loadingDiv.classList.add("hidden");

//     // server returns { quiz_id, quiz } where quiz has title and questions (no answers)
//     currentQuizId = data.quiz_id;
//     currentQuiz = data.quiz;
//     renderQuiz(currentQuiz);

//   } catch (err) {
//     console.error(err);
//     loadingDiv.classList.add("hidden");
//     resultDiv.innerHTML = `<p class="error">Error generating quiz: ${err.message}</p>`;
//   } finally {
//     generateBtn.disabled = false;
//   }
// }

// // ================= RENDER QUIZ =================
// function renderQuiz(quiz) {
//   let html = `
//     <div class="quiz-card">
//       <h2>${escapeHtml(quiz.title || "Image Quiz")}</h2>
//       <form id="quizForm">
//   `;

//   quiz.questions.forEach((q, index) => {
//     html += `
//       <div class="question">
//         <p><strong>Q${index + 1}. ${escapeHtml(q.question)}</strong></p>
//         <div class="options">
//     `;
//     q.options.forEach((opt, oi) => {
//       const inputId = `q${index}_opt${oi}`;
//       html += `
//         <label for="${inputId}">
//           <input id="${inputId}" type="radio" name="q${index}" value="${escapeHtml(opt)}" />
//           ${escapeHtml(opt)}
//         </label>
//       `;
//     });
//     html += `</div></div>`;
//   });

//   html += `
//         <div style="margin-top:12px">
//           <button type="button" id="submitBtn" class="primary-btn">Submit Quiz</button>
//         </div>
//       </form>
//     </div>
//   `;

//   resultDiv.innerHTML = html;
//   document.getElementById("submitBtn").addEventListener("click", submitQuiz);
// }

// // ================= SUBMIT QUIZ =================
// async function submitQuiz() {
//   if (!currentQuizId || !currentQuiz) {
//     alert("No quiz to submit.");
//     return;
//   }

//   const answers = [];
//   currentQuiz.questions.forEach((_, index) => {
//     const selected = document.querySelector(`input[name="q${index}"]:checked`);
//     answers.push(selected ? selected.value : null);
//   });

//   // show temporary loading
//   resultDiv.insertAdjacentHTML('beforeend', `<div id="submitLoading" class="loading"><div class="spinner"></div><p>Submitting...</p></div>`);

//   try {
//     const resp = await fetch("/submit-quiz", {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ quiz_id: currentQuizId, answers })
//     });

//     if (!resp.ok) throw new Error(`Server: ${resp.status}`);
//     const data = await resp.json();
//     showResult(data);
//   } catch (err) {
//     console.error(err);
//     resultDiv.innerHTML = `<p class="error">Error submitting quiz: ${err.message}</p>`;
//   } finally {
//     const sl = document.getElementById("submitLoading");
//     if (sl) sl.remove();
//   }
// }

// // ================= SHOW RESULT =================
// function showResult(data) {
//   // data expected: { score, total, performance, per_question: [ { correct_answer, correct, explanation } ] }
//   const per = data.per_question || [];
//   let html = `
//     <div class="result-card">
//       <h2>Quiz Result</h2>
//       <p><strong>Score:</strong> ${data.score} / ${data.total}</p>
//       <p><strong>Performance:</strong> ${escapeHtml(data.performance || '')}</p>
//       <hr />
//   `;

//   per.forEach((p, i) => {
//     const userSelected = p.user_answer ?? '—';
//     html += `
//       <div class="question ${p.correct ? 'correct' : 'incorrect'}">
//         <p><strong>Q${i+1}.</strong> ${escapeHtml(currentQuiz.questions[i].question)}</p>
//         <p><strong>Your answer:</strong> ${escapeHtml(userSelected)}</p>
//         <p><strong>Correct:</strong> ${escapeHtml(p.correct_answer)}</p>
//     `;
//     if (p.explanation) {
//       html += `<p class="explanation"><em>Explanation:</em> ${escapeHtml(p.explanation)}</p>`;
//     }
//     html += `</div>`;
//   });

//   html += `</div>`;
//   resultDiv.innerHTML = html;
// }

// // ================= HELPERS =================
// function escapeHtml(unsafe) {
//   if (unsafe === null || unsafe === undefined) return '';
//   return String(unsafe)
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");
// }







// // Updated frontend script.js
// // - Removed references to removed controls (numQuestions / temperature)
// // - Creates missing UI nodes (error box, loadingMessage) if they don't exist in HTML
// // - Robust logging for debugging connectivity issues
// // - Integrates option click selection and Submit button behavior
// // - Highlights correct/incorrect answers after server grading

// const API_BASE = "http://127.0.0.1:5000"; // <-- set to your backend if different

// const imageInput = document.getElementById("imageInput");
// const previewDiv = document.getElementById("preview");
// const resultDiv = document.getElementById("result");
// const loadingDiv = document.getElementById("loading");
// let loadingMessage = document.getElementById("loadingMessage");
// let errorDiv = document.getElementById("error");
// const generateBtn = document.getElementById("generateBtn");

// let currentQuizId = null;
// let currentQuiz = null;
// let hasSubmitted = false;

// // If the HTML doesn't include an error div or loadingMessage, create them so script won't break.
// if (!errorDiv) {
//   errorDiv = document.createElement("div");
//   errorDiv.id = "error";
//   errorDiv.className = "error-box hidden";
//   // insert the error box after the upload card if possible, otherwise append to body
//   const uploadCard = document.querySelector(".upload-card");
//   if (uploadCard && uploadCard.parentNode) uploadCard.parentNode.insertBefore(errorDiv, uploadCard.nextSibling);
//   else document.body.appendChild(errorDiv);
// }

// if (loadingDiv && !loadingMessage) {
//   loadingMessage = document.createElement("p");
//   loadingMessage.id = "loadingMessage";
//   loadingMessage.textContent = "Working...";
//   loadingDiv.appendChild(loadingMessage);
// }

// // Helper UI functions
// function showError(msg) {
//   console.error(msg);
//   errorDiv.textContent = msg;
//   errorDiv.classList.remove("hidden");
// }

// function hideError() {
//   errorDiv.textContent = "";
//   errorDiv.classList.add("hidden");
// }

// function setLoading(visible, msg) {
//   if (!loadingDiv) return;
//   if (msg && loadingMessage) loadingMessage.textContent = msg;
//   loadingDiv.classList.toggle("hidden", !visible);
// }

// // Preview uploaded image
// imageInput.addEventListener("change", () => {
//   previewDiv.innerHTML = "";
//   const file = imageInput.files && imageInput.files[0];
//   if (file) {
//     const img = document.createElement("img");
//     img.src = URL.createObjectURL(file);
//     img.style.maxWidth = "320px";
//     img.style.borderRadius = "10px";
//     previewDiv.appendChild(img);
//   }
// });

// // Ping backend once on load so user can see connectivity issues immediately
// (async function pingBackend() {
//   try {
//     const resp = await fetch(`${API_BASE}/ping`);
//     const json = await resp.json();
//     console.log("Ping backend:", resp.status, json);
//   } catch (err) {
//     console.warn("Ping failed:", err);
//     showError("Cannot reach backend. Make sure your Flask server is running at " + API_BASE);
//   }
// })();

// // Generate quiz
// generateBtn.addEventListener("click", generateQuiz);

// async function generateQuiz() {
//   hideError();
//   resultDiv.innerHTML = "";
//   hasSubmitted = false;
//   currentQuizId = null;
//   currentQuiz = null;

//   if (!imageInput.files || imageInput.files.length === 0) {
//     showError("Please upload an image before generating a quiz.");
//     return;
//   }

//   generateBtn.disabled = true;
//   setLoading(true, "Generating quiz... this can take a few seconds");

//   const formData = new FormData();
//   formData.append("image", imageInput.files[0]);

//   console.log("POST", `${API_BASE}/generate-quiz`);
//   try {
//     const resp = await fetch(`${API_BASE}/generate-quiz`, {
//       method: "POST",
//       body: formData
//     });

//     const raw = await resp.text();
//     console.log("Response status:", resp.status, "raw:", raw);

//     let data;
//     try {
//       data = JSON.parse(raw);
//     } catch (e) {
//       throw new Error("Server returned non-JSON response: " + raw);
//     }

//     if (!resp.ok) {
//       const errMsg = data && data.error ? data.error : `Server returned ${resp.status}`;
//       throw new Error(errMsg);
//     }

//     // Accept either { quiz_id, quiz } or direct quiz object { title, questions }
//     if (data.quiz && data.quiz.questions) {
//       currentQuizId = data.quiz_id || null;
//       currentQuiz = data.quiz;
//     } else if (data.questions) {
//       currentQuizId = data.quiz_id || null;
//       currentQuiz = data;
//     } else {
//       throw new Error("Unexpected server response shape: " + JSON.stringify(data));
//     }

//     renderQuiz(currentQuiz);

//   } catch (err) {
//     console.error("Generate error:", err);
//     showError("Failed to generate quiz: " + (err.message || err));
//   } finally {
//     setLoading(false);
//     generateBtn.disabled = false;
//   }
// }

// // Render the quiz to the page and wire up click behavior for options
// function renderQuiz(quiz) {
//   // quiz: { title, questions: [ { question, options: [...] } ] }
//   let html = `<div class="quiz-card"><h2>${escapeHtml(quiz.title || "Image Quiz")}</h2><form id="quizForm">`;

//   quiz.questions.forEach((q, qi) => {
//     html += `<div class="question" data-qindex="${qi}">
//       <p><strong>Q${qi + 1}. ${escapeHtml(q.question)}</strong></p>
//       <div class="options" data-qindex="${qi}">`;

//     q.options.forEach((opt, oi) => {
//       html += `<div class="option" data-qindex="${qi}" data-oi="${oi}" data-option="${escapeHtml(opt)}" tabindex="0">
//         <input type="radio" name="q${qi}" id="q${qi}_o${oi}" value="${escapeHtml(opt)}" />
//         <label for="q${qi}_o${oi}">${escapeHtml(opt)}</label>
//       </div>`;
//     });

//     html += `</div></div>`;
//   });

//   html += `<div style="margin-top:12px">
//       <button type="button" id="submitBtn" class="primary-btn">Submit Quiz</button>
//     </div></form></div>`;

//   resultDiv.innerHTML = html;

//   // Option click: select and mark; keyboard accessible as well
//   document.querySelectorAll(".option").forEach(optEl => {
//     optEl.addEventListener("click", () => {
//       if (hasSubmitted) return; // prevent changes after submit
//       const qidx = optEl.dataset.qindex;
//       document.querySelectorAll(`.option[data-qindex="${qidx}"]`).forEach(o => o.classList.remove("selected"));
//       optEl.classList.add("selected");
//       const radio = optEl.querySelector('input[type="radio"]');
//       if (radio) radio.checked = true;
//     });

//     optEl.addEventListener("keydown", (e) => {
//       if (e.key === "Enter" || e.key === " ") {
//         e.preventDefault();
//         optEl.click();
//       }
//     });
//   });

//   // Submit handler
//   const submitBtn = document.getElementById("submitBtn");
//   if (submitBtn) submitBtn.addEventListener("click", submitQuiz);
// }

// // Submit answers to backend for grading
// async function submitQuiz() {
//   if (!currentQuiz || !currentQuiz.questions) {
//     showError("No quiz available to submit.");
//     return;
//   }
//   hideError();

//   // gather answers in same order as questions
//   const answers = currentQuiz.questions.map((_, i) => {
//     const sel = document.querySelector(`input[name="q${i}"]:checked`);
//     return sel ? sel.value : null;
//   });

//   // If you require all questions answered, uncomment:
//   // if (answers.some(a => a === null)) { showError("Please answer all questions before submitting."); return; }

//   const submitBtn = document.getElementById("submitBtn");
//   if (submitBtn) submitBtn.disabled = true;
//   setLoading(true, "Submitting answers...");

//   try {
//     // quiz_id might be null if backend returned direct quiz object; require quiz_id for grading
//     if (!currentQuizId) {
//       throw new Error("Missing quiz_id: backend must return quiz_id for grading.");
//     }

//     const resp = await fetch(`${API_BASE}/submit-quiz`, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ quiz_id: currentQuizId, answers })
//     });

//     const raw = await resp.text();
//     console.log("Submit response raw:", raw);

//     let data;
//     try {
//       data = JSON.parse(raw);
//     } catch (e) {
//       throw new Error("Server returned non-JSON on submit: " + raw);
//     }

//     if (!resp.ok) {
//       const errMsg = data && data.error ? data.error : `Server ${resp.status}`;
//       throw new Error(errMsg);
//     }

//     // Apply results (marks correct/incorrect and shows explanations)
//     applyResultsToUI(data);

//   } catch (err) {
//     console.error("Submit error:", err);
//     showError("Failed to submit quiz: " + (err.message || err));
//   } finally {
//     setLoading(false);
//     if (submitBtn) submitBtn.disabled = false;
//   }
// }

// // Mark answers in the UI after grading
// function applyResultsToUI(data) {
//   hasSubmitted = true;

//   const per = data.per_question || [];

//   per.forEach((p, i) => {
//     const optEls = Array.from(document.querySelectorAll(`.option[data-qindex="${i}"]`));
//     optEls.forEach(el => {
//       const optText = (el.dataset.option || "").trim();
//       if (p.correct_answer != null && optText === String(p.correct_answer).trim()) {
//         el.classList.add("correct");
//       }
//       const input = el.querySelector('input[type="radio"]');
//       const user = p.user_answer ?? null;
//       if (user != null && input && input.checked && optText !== String(p.correct_answer).trim()) {
//         el.classList.add("incorrect");
//       }
//     });

//     // Append explanation below the question
//     const questionEl = document.querySelector(`.question[data-qindex="${i}"]`);
//     if (questionEl && p.explanation) {
//       const ex = document.createElement("div");
//       ex.className = "explanation";
//       ex.innerHTML = `<strong>Explanation:</strong> ${escapeHtml(p.explanation)}`;
//       questionEl.appendChild(ex);
//     }
//   });

//   // Add summary card
//   const summary = document.createElement("div");
//   summary.className = "result-card";
//   summary.innerHTML = `<h2>Quiz Result</h2>
//     <p><strong>Score:</strong> ${data.score} / ${data.total}</p>
//     <p><strong>Performance:</strong> ${escapeHtml(data.performance || "")}</p>`;
//   resultDiv.appendChild(summary);
// }

// // Utility to escape HTML
// function escapeHtml(unsafe) {
//   if (unsafe === null || unsafe === undefined) return "";
//   return String(unsafe)
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");
// }






// // Full corrected frontend script (script.js)
// // - Uses same-origin relative endpoints ("/generate-quiz", "/submit-quiz")
// // - Robustly handles empty/non-JSON responses and displays raw server output for debugging
// // - Creates missing UI nodes (error box, loading message) if they don't exist
// // - Option click selection, keyboard accessible
// // - Submit button posts answers and highlights correct/incorrect options
// // - Includes a fetch timeout to avoid hanging indefinitely

// // CONFIG: leave API_BASE empty to use same origin (relative paths), or set full URL if backend runs elsewhere.
// // Example: const API_BASE = "http://127.0.0.1:5000";
// const API_BASE = ""; // same-origin by default

// const imageInput = document.getElementById("imageInput");
// const previewDiv = document.getElementById("preview");
// const resultDiv = document.getElementById("result");
// const loadingDiv = document.getElementById("loading");
// let loadingMessage = document.getElementById("loadingMessage");
// let errorDiv = document.getElementById("error");
// const generateBtn = document.getElementById("generateBtn");

// let currentQuizId = null;
// let currentQuiz = null;
// let hasSubmitted = false;

// // Ensure errorDiv exists
// if (!errorDiv) {
//   errorDiv = document.createElement("div");
//   errorDiv.id = "error";
//   errorDiv.className = "error-box hidden";
//   const uploadCard = document.querySelector(".upload-card");
//   if (uploadCard && uploadCard.parentNode) uploadCard.parentNode.insertBefore(errorDiv, uploadCard.nextSibling);
//   else document.body.prepend(errorDiv);
// }

// // Ensure loadingMessage exists inside loadingDiv
// if (loadingDiv && !loadingMessage) {
//   loadingMessage = document.createElement("p");
//   loadingMessage.id = "loadingMessage";
//   loadingMessage.textContent = "Working...";
//   loadingDiv.appendChild(loadingMessage);
// }

// // Helpers
// function showError(msg) {
//   console.error(msg);
//   if (errorDiv) {
//     errorDiv.textContent = msg;
//     errorDiv.classList.remove("hidden");
//   } else {
//     alert(msg);
//   }
// }
// function hideError() {
//   if (errorDiv) {
//     errorDiv.textContent = "";
//     errorDiv.classList.add("hidden");
//   }
// }
// function setLoading(visible, msg) {
//   if (!loadingDiv) return;
//   if (loadingMessage && msg) loadingMessage.textContent = msg;
//   loadingDiv.classList.toggle("hidden", !visible);
// }

// // Preview uploaded image
// if (imageInput) {
//   imageInput.addEventListener("change", () => {
//     previewDiv.innerHTML = "";
//     const file = imageInput.files && imageInput.files[0];
//     if (file) {
//       const img = document.createElement("img");
//       img.src = URL.createObjectURL(file);
//       img.style.maxWidth = "320px";
//       img.style.borderRadius = "10px";
//       previewDiv.appendChild(img);
//     }
//   });
// }

// // Attach generate event
// if (generateBtn) generateBtn.addEventListener("click", generateQuiz);

// // Utility: fetch with timeout
// async function fetchWithTimeout(url, options = {}, timeoutMs = 60000) {
//   const controller = new AbortController();
//   const id = setTimeout(() => controller.abort(), timeoutMs);
//   try {
//     const resp = await fetch(url, { signal: controller.signal, ...options });
//     clearTimeout(id);
//     return resp;
//   } catch (err) {
//     clearTimeout(id);
//     throw err;
//   }
// }

// // Generate quiz
// async function generateQuiz() {
//   hideError();
//   resultDiv.innerHTML = "";
//   hasSubmitted = false;
//   currentQuizId = null;
//   currentQuiz = null;

//   if (!imageInput || !imageInput.files || imageInput.files.length === 0) {
//     showError("Please upload an image before generating a quiz.");
//     return;
//   }

//   if (generateBtn) generateBtn.disabled = true;
//   setLoading(true, "Generating quiz... this can take several seconds");

//   const fd = new FormData();
//   fd.append("image", imageInput.files[0]);

//   const endpoint = (API_BASE || "") + "/generate-quiz";

//   try {
//     console.log("POST", endpoint);
//     const resp = await fetchWithTimeout(endpoint, { method: "POST", body: fd }, 90000); // 90s timeout
//     const raw = await resp.text();
//     console.log("generate-quiz raw response:", raw);

//     if (!raw) {
//       throw new Error(`Empty response from server (status ${resp.status}). Check backend logs.`);
//     }

//     let data;
//     try {
//       data = JSON.parse(raw);
//     } catch (err) {
//       // show raw non-JSON server output to help debugging
//       throw new Error(`Server returned non-JSON response (status ${resp.status}): ${raw}`);
//     }

//     if (!resp.ok) {
//       const errMsg = (data && data.error) ? data.error : `Server returned ${resp.status}`;
//       throw new Error(errMsg);
//     }

//     // Accept either { quiz_id, quiz } or direct quiz object { title, questions }
//     if (data.quiz && Array.isArray(data.quiz.questions)) {
//       currentQuizId = data.quiz_id || null;
//       currentQuiz = data.quiz;
//     } else if (Array.isArray(data.questions)) {
//       currentQuizId = data.quiz_id || null;
//       currentQuiz = data;
//     } else {
//       throw new Error("Unexpected response shape from server: " + JSON.stringify(data));
//     }

//     renderQuiz(currentQuiz);

//   } catch (err) {
//     console.error("Generate error:", err);
//     if (err.name === "AbortError") {
//       showError("Request timed out. The backend may be slow; try again or check server logs.");
//     } else {
//       showError("Generate failed: " + (err.message || err));
//     }
//   } finally {
//     setLoading(false);
//     if (generateBtn) generateBtn.disabled = false;
//   }
// }

// // Render quiz and wire interactions
// function renderQuiz(quiz) {
//   let html = `<div class="quiz-card"><h2>${escapeHtml(quiz.title || "Image Quiz")}</h2><form id="quizForm">`;

//   quiz.questions.forEach((q, i) => {
//     html += `<div class="question" data-qindex="${i}">
//       <p><strong>Q${i + 1}. ${escapeHtml(q.question)}</strong></p>
//       <div class="options" data-qindex="${i}">`;

//     (q.options || []).forEach((opt, oi) => {
//       html += `<div class="option" data-qindex="${i}" data-oi="${oi}" data-option="${escapeHtml(opt)}" tabindex="0">
//         <input type="radio" name="q${i}" id="q${i}_o${oi}" value="${escapeHtml(opt)}" />
//         <label for="q${i}_o${oi}">${escapeHtml(opt)}</label>
//       </div>`;
//     });

//     html += `</div></div>`;
//   });

//   html += `<div style="margin-top:12px"><button id="submitBtn" class="primary-btn" type="button">Submit Quiz</button></div></form></div>`;

//   resultDiv.innerHTML = html;

//   // Option click behavior + keyboard accessibility
//   document.querySelectorAll(".option").forEach(optEl => {
//     optEl.addEventListener("click", () => {
//       if (hasSubmitted) return;
//       const qidx = optEl.dataset.qindex;
//       document.querySelectorAll(`.option[data-qindex="${qidx}"]`).forEach(o => o.classList.remove("selected"));
//       optEl.classList.add("selected");
//       const radio = optEl.querySelector('input[type="radio"]');
//       if (radio) radio.checked = true;
//     });
//     optEl.addEventListener("keydown", (e) => {
//       if (e.key === "Enter" || e.key === " ") {
//         e.preventDefault();
//         optEl.click();
//       }
//     });
//   });

//   const submitBtn = document.getElementById("submitBtn");
//   if (submitBtn) submitBtn.addEventListener("click", submitQuiz);
// }

// // Submit quiz answers
// async function submitQuiz() {
//   if (!currentQuiz || !currentQuiz.questions) {
//     showError("No quiz available to submit.");
//     return;
//   }
//   hideError();

//   const answers = currentQuiz.questions.map((_, i) => {
//     const sel = document.querySelector(`input[name="q${i}"]:checked`);
//     return sel ? sel.value : null;
//   });

//   // Optional: require all answered
//   // if (answers.some(a => a === null)) { showError("Please answer all questions before submitting."); return; }

//   setLoading(true, "Submitting answers...");
//   const endpoint = (API_BASE || "") + "/submit-quiz";

//   try {
//     if (!currentQuizId) throw new Error("Missing quiz_id for grading. Backend must return quiz_id when generating.");

//     const resp = await fetchWithTimeout(endpoint, {
//       method: "POST",
//       headers: { "Content-Type": "application/json" },
//       body: JSON.stringify({ quiz_id: currentQuizId, answers })
//     }, 60000);

//     const raw = await resp.text();
//     console.log("submit-quiz raw response:", raw);

//     if (!raw) {
//       throw new Error(`Empty response from server (status ${resp.status}). Check backend logs.`);
//     }

//     let data;
//     try {
//       data = JSON.parse(raw);
//     } catch (err) {
//       throw new Error(`Server returned non-JSON response on submit (status ${resp.status}): ${raw}`);
//     }

//     if (!resp.ok) {
//       const errMsg = data && data.error ? data.error : `Server returned ${resp.status}`;
//       throw new Error(errMsg);
//     }

//     applyResultsToUI(data);

//   } catch (err) {
//     console.error("Submit error:", err);
//     if (err.name === "AbortError") {
//       showError("Submit request timed out. Try again.");
//     } else {
//       showError("Submit failed: " + (err.message || err));
//     }
//   } finally {
//     setLoading(false);
//   }
// }

// // Apply grading results to UI
// function applyResultsToUI(data) {
//   hasSubmitted = true;

//   const per = data.per_question || [];
//   per.forEach((p, i) => {
//     const optEls = Array.from(document.querySelectorAll(`.option[data-qindex="${i}"]`));
//     optEls.forEach(el => {
//       const optText = (el.dataset.option || "").trim();
//       if (p.correct_answer != null && optText === String(p.correct_answer).trim()) {
//         el.classList.add("correct");
//       }
//       const input = el.querySelector('input[type="radio"]');
//       const user = p.user_answer ?? null;
//       if (user != null && input && input.checked && optText !== String(p.correct_answer).trim()) {
//         el.classList.add("incorrect");
//       }
//     });

//     // Add explanation below question (if present)
//     const questionEl = document.querySelector(`.question[data-qindex="${i}"]`);
//     if (questionEl && p.explanation) {
//       const ex = document.createElement("div");
//       ex.className = "explanation";
//       ex.innerHTML = `<strong>Explanation:</strong> ${escapeHtml(p.explanation)}`;
//       questionEl.appendChild(ex);
//     }
//   });

//   // Summary
//   const summary = document.createElement("div");
//   summary.className = "result-card";
//   summary.innerHTML = `<h2>Quiz Result</h2>
//     <p><strong>Score:</strong> ${data.score} / ${data.total}</p>
//     <p><strong>Performance:</strong> ${escapeHtml(data.performance || "")}</p>`;
//   resultDiv.appendChild(summary);
// }

// // Small HTML escape helper
// function escapeHtml(unsafe) {
//   if (unsafe === null || unsafe === undefined) return "";
//   return String(unsafe)
//     .replace(/&/g, "&amp;")
//     .replace(/</g, "&lt;")
//     .replace(/>/g, "&gt;")
//     .replace(/"/g, "&quot;")
//     .replace(/'/g, "&#039;");
// }





// script.js - Fix: point frontend explicitly to backend to avoid 405 from static dev server
// Set API_BASE to your Flask backend address when frontend is served separately (e.g. Live Server).
const API_BASE = "http://127.0.0.1:5000"; // <--- IMPORTANT: set this to your backend

const imageInput = document.getElementById("imageInput");
const previewDiv = document.getElementById("preview");
const resultDiv = document.getElementById("result");
const loadingDiv = document.getElementById("loading");
let loadingMessage = document.getElementById("loadingMessage");
let errorDiv = document.getElementById("error");
const generateBtn = document.getElementById("generateBtn");

let currentQuizId = null;
let currentQuiz = null;
let hasSubmitted = false;

if (!errorDiv) {
  errorDiv = document.createElement("div");
  errorDiv.id = "error";
  errorDiv.className = "error-box hidden";
  const uploadCard = document.querySelector(".upload-card");
  if (uploadCard && uploadCard.parentNode) uploadCard.parentNode.insertBefore(errorDiv, uploadCard.nextSibling);
  else document.body.prepend(errorDiv);
}
if (loadingDiv && !loadingMessage) {
  loadingMessage = document.createElement("p");
  loadingMessage.id = "loadingMessage";
  loadingMessage.textContent = "Working...";
  loadingDiv.appendChild(loadingMessage);
}

function showError(msg) {
  console.error(msg);
  errorDiv.textContent = msg;
  errorDiv.classList.remove("hidden");
}
function hideError() {
  errorDiv.textContent = "";
  errorDiv.classList.add("hidden");
}
function setLoading(visible, msg) {
  if (!loadingDiv) return;
  if (loadingMessage && msg) loadingMessage.textContent = msg;
  loadingDiv.classList.toggle("hidden", !visible);
}

imageInput && imageInput.addEventListener("change", () => {
  previewDiv.innerHTML = "";
  const file = imageInput.files && imageInput.files[0];
  if (file) {
    const img = document.createElement("img");
    img.src = URL.createObjectURL(file);
    img.style.maxWidth = "320px";
    img.style.borderRadius = "10px";
    previewDiv.appendChild(img);
  }
});

generateBtn && generateBtn.addEventListener("click", generateQuiz);

// Fetch helper with timeout
async function fetchWithTimeout(url, options = {}, timeoutMs = 60000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { signal: controller.signal, ...options });
    clearTimeout(id);
    return resp;
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

async function generateQuiz() {
  hideError();
  resultDiv.innerHTML = "";
  hasSubmitted = false;
  currentQuizId = null;
  currentQuiz = null;

  if (!imageInput || !imageInput.files || imageInput.files.length === 0) {
    showError("Please upload an image before generating a quiz.");
    return;
  }

  if (generateBtn) generateBtn.disabled = true;
  setLoading(true, "Generating quiz...");

  const fd = new FormData();
  fd.append("image", imageInput.files[0]);

  const endpoint = `${API_BASE}/generate-quiz`;
  console.log("Sending POST to:", endpoint);

  try {
    const resp = await fetchWithTimeout(endpoint, { method: "POST", body: fd }, 90000);
    const raw = await resp.text();
    console.log("Response status:", resp.status, "raw:", raw);

    if (!raw) throw new Error(`Empty response from server (status ${resp.status})`);

    let data;
    try { data = JSON.parse(raw); } catch (err) {
      throw new Error(`Server returned non-JSON (status ${resp.status}): ${raw}`);
    }

    if (!resp.ok) throw new Error(data.error || `Server ${resp.status}`);

    if (data.quiz && Array.isArray(data.quiz.questions)) {
      currentQuizId = data.quiz_id || null;
      currentQuiz = data.quiz;
    } else if (Array.isArray(data.questions)) {
      currentQuizId = data.quiz_id || null;
      currentQuiz = data;
    } else {
      throw new Error("Unexpected response shape");
    }

    renderQuiz(currentQuiz);

  } catch (err) {
    console.error("Generate error:", err);
    if (err.name === "AbortError") showError("Request timed out.");
    else showError("Generate failed: " + (err.message || err));
  } finally {
    setLoading(false);
    if (generateBtn) generateBtn.disabled = false;
  }
}

function renderQuiz(quiz) {
  let html = `<div class="quiz-card"><h2>${escapeHtml(quiz.title || "Image Quiz")}</h2><form id="quizForm">`;
  quiz.questions.forEach((q, i) => {
    html += `<div class="question" data-qindex="${i}"><p><strong>Q${i + 1}. ${escapeHtml(q.question)}</strong></p><div class="options">`;
    (q.options || []).forEach((opt, oi) => {
      html += `<div class="option" data-qindex="${i}" data-option="${escapeHtml(opt)}" tabindex="0">
        <input type="radio" name="q${i}" id="q${i}_o${oi}" value="${escapeHtml(opt)}" />
        <label for="q${i}_o${oi}">${escapeHtml(opt)}</label>
      </div>`;
    });
    html += `</div></div>`;
  });
  html += `<div style="margin-top:12px"><button id="submitBtn" class="primary-btn" type="button">Submit Quiz</button></div></form></div>`;
  resultDiv.innerHTML = html;

  document.querySelectorAll(".option").forEach(optEl => {
    optEl.addEventListener("click", () => {
      if (hasSubmitted) return;
      const qidx = optEl.dataset.qindex;
      document.querySelectorAll(`.option[data-qindex="${qidx}"]`).forEach(o => o.classList.remove("selected"));
      optEl.classList.add("selected");
      const radio = optEl.querySelector('input[type="radio"]');
      if (radio) radio.checked = true;
    });
  });

  const submitBtn = document.getElementById("submitBtn");
  if (submitBtn) submitBtn.addEventListener("click", submitQuiz);
}

async function submitQuiz() {
  if (!currentQuiz || !currentQuiz.questions) { showError("No quiz to submit"); return; }
  hideError();

  const answers = currentQuiz.questions.map((_, i) => {
    const sel = document.querySelector(`input[name="q${i}"]:checked`);
    return sel ? sel.value : null;
  });

  setLoading(true, "Submitting answers...");
  const endpoint = `${API_BASE}/submit-quiz`;

  try {
    if (!currentQuizId) throw new Error("Missing quiz_id for grading");
    const resp = await fetchWithTimeout(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ quiz_id: currentQuizId, answers })
    }, 60000);

    const raw = await resp.text();
    console.log("submit raw:", raw);

    if (!raw) throw new Error(`Empty response (status ${resp.status})`);

    const data = JSON.parse(raw);
    if (!resp.ok) throw new Error(data.error || `Server ${resp.status}`);
    applyResultsToUI(data);

  } catch (err) {
    console.error("Submit error:", err);
    if (err.name === "AbortError") showError("Submit timed out");
    else showError("Submit failed: " + (err.message || err));
  } finally {
    setLoading(false);
  }
}

function applyResultsToUI(data) {
  hasSubmitted = true;
  const per = data.per_question || [];
  per.forEach((p, i) => {
    const optEls = Array.from(document.querySelectorAll(`.option[data-qindex="${i}"]`));
    optEls.forEach(el => {
      const t = (el.dataset.option || "").trim();
      if (p.correct_answer != null && t === String(p.correct_answer).trim()) el.classList.add("correct");
      const r = el.querySelector('input[type="radio"]');
      if (p.user_answer != null && r && r.checked && t !== String(p.correct_answer).trim()) el.classList.add("incorrect");
    });
    const qEl = document.querySelector(`.question[data-qindex="${i}"]`);
    if (qEl && p.explanation) { const ex = document.createElement("div"); ex.className='explanation'; ex.innerHTML=`<strong>Explanation:</strong> ${escapeHtml(p.explanation)}`; qEl.appendChild(ex); }
  });

  const summary = document.createElement("div");
  summary.className = "result-card";
  summary.innerHTML = `<h2>Quiz Result</h2><p><strong>Score:</strong> ${data.score} / ${data.total}</p><p><strong>Performance:</strong> ${escapeHtml(data.performance||"")}</p>`;
  resultDiv.appendChild(summary);
}

function escapeHtml(s) { if (s==null) return ""; return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#039;'); }