// Lesson flow: three short teaching slides, an everyday example, then a 3-question quiz.
// Each lesson is taught before its quiz. Results are saved through ctx.actions.completeLesson.

import * as audio from '../core/audio.js';
import { icon } from '../core/icons.js';
import { esc, confetti } from '../core/ui.js';
import { getLesson, getNextLessonId, isLessonUnlocked } from './index.js';
import { getBadge } from '../rewards/badges.js';
import { buildSlideSpeechText, createReadAloud, readAloudButtonHTML } from './readaloud.js';

const LETTERS = ['A', 'B', 'C', 'D'];

export function renderLessonPlayer(root, ctx, lessonId) {
  const lesson = getLesson(lessonId);
  if (!lesson) {
    ctx.navigate('#/learn');
    return null;
  }
  if (!isLessonUnlocked(ctx.profile, lessonId)) {
    ctx.navigate('#/learn');
    return null;
  }

  const totalSteps = lesson.slides.length + lesson.quiz.length; // 3 teaching slides + 3 quiz questions
  let phase = 'slides';
  let slideIndex = 0;
  let quizIndex = 0;
  let answers = [];
  let selected = null;
  let result = null;
  let lastScore = 0;
  const reader = createReadAloud();

  const profile = ctx.profile;

  function stepNumber() {
    if (phase === 'slides') return slideIndex;
    if (phase === 'quiz') return lesson.slides.length + quizIndex;
    return totalSteps;
  }

  function shell(inner) {
    return `<div class="lesson-player" style="--lesson-color:${lesson.color};--lesson-soft:${lesson.soft};--lesson-dark:${lesson.color}" data-testid="lesson-screen" data-lesson="${lesson.id}" data-phase="${phase}" data-slide="${slideIndex}">
      ${inner}
    </div>`;
  }

  function topBar() {
    const current = stepNumber();
    const dots = Array.from({ length: totalSteps }, (_, i) => {
      const cls = i < current ? 'is-done' : i === current && phase !== 'result' ? 'is-current' : '';
      return `<span class="${cls}"></span>`;
    }).join('');
    return `<div class="lesson-top">
      <button type="button" class="icon-btn" data-testid="lesson-back" aria-label="Back to lessons">${icon('back', { size: 24 })}</button>
      <div class="lesson-progress" role="progressbar" aria-label="Lesson progress" aria-valuemin="0" aria-valuemax="${totalSteps}" aria-valuenow="${Math.min(current + (phase === 'result' ? 0 : 1), totalSteps)}">${dots}</div>
      <span class="lesson-step-label">${phase === 'result' ? 'Done!' : `${Math.min(current + 1, totalSteps)} / ${totalSteps}`}</span>
    </div>`;
  }

  function drawSlides() {
    reader.stop();
    const slide = lesson.slides[slideIndex];
    const isLast = slideIndex === lesson.slides.length - 1;
    root.innerHTML = shell(`
      ${topBar()}
      <div class="lesson-slide" data-testid="lesson-slide-${slideIndex}">
        <div class="lesson-heading">
          <span class="pill lesson-pill">${esc(slide.badge)}</span>
          <h1>${esc(slide.title)}</h1>
        </div>
        <div class="art-frame">
          ${slide.art()}
          <p class="art-caption">${esc(slide.caption)}</p>
        </div>
        <p class="lesson-text">${esc(slide.text)}</p>
        ${readAloudButtonHTML()}
      </div>
      <div class="lesson-actions">
        <button type="button" class="btn btn-primary btn-lg btn-block" data-testid="lesson-slide-next">
          ${isLast ? 'Start the quiz' : 'Next'} ${icon(isLast ? 'sparkle' : 'next', { size: 22 })}
        </button>
        ${slideIndex > 0 ? '<button type="button" class="text-btn lesson-back-text" data-testid="lesson-slide-prev">Back one step</button>' : ''}
      </div>
    `);

    const readBtn = root.querySelector('[data-testid="lesson-readaloud"]');
    if (readBtn) reader.mount(readBtn, buildSlideSpeechText(slide));

    root.querySelector('[data-testid="lesson-back"]').addEventListener('click', () => {
      audio.playSfx('tap');
      reader.stop();
      ctx.navigate('#/learn');
    });
    root.querySelector('[data-testid="lesson-slide-next"]').addEventListener('click', () => {
      audio.playSfx('tap');
      if (slideIndex < lesson.slides.length - 1) {
        slideIndex += 1;
        drawSlides();
        window.scrollTo(0, 0);
      } else {
        phase = 'quiz';
        quizIndex = 0;
        answers = [];
        selected = null;
        drawQuiz();
        window.scrollTo(0, 0);
      }
    });
    const prev = root.querySelector('[data-testid="lesson-slide-prev"]');
    if (prev) {
      prev.addEventListener('click', () => {
        audio.playSfx('tap');
        slideIndex -= 1;
        drawSlides();
        window.scrollTo(0, 0);
      });
    }
  }

  function drawQuiz() {
    reader.stop();
    const q = lesson.quiz[quizIndex];
    const locked = selected !== null;
    const isLast = quizIndex === lesson.quiz.length - 1;
    const optionsHtml = q.options
      .map((option, i) => {
        let cls = '';
        let mark = '';
        if (locked) {
          if (i === q.answer) {
            cls = 'is-correct';
            mark = icon('check', { size: 22 });
          } else if (i === selected) {
            cls = 'is-wrong';
            mark = icon('close', { size: 22 });
          }
        }
        return `<button type="button" class="quiz-option ${cls}" data-testid="quiz-option-${i}" data-index="${i}" ${locked ? 'disabled' : ''}>
          <span class="quiz-option-letter">${LETTERS[i]}</span>
          <span class="quiz-option-text">${esc(option)}</span>
          ${mark ? `<span class="option-mark">${mark}</span>` : ''}
        </button>`;
      })
      .join('');

    let feedback = '';
    if (locked) {
      const gotIt = selected === q.answer;
      feedback = `<div class="quiz-feedback ${gotIt ? 'is-good' : 'is-bad'}" data-testid="quiz-feedback" role="status">
        <span class="feedback-icon">${icon(gotIt ? 'check' : 'bulb', { size: 22 })}</span>
        <div><strong>${gotIt ? 'Yes! Great thinking.' : 'Not quite yet.'}</strong><span>${esc(q.explain)}</span></div>
      </div>`;
    }

    root.innerHTML = shell(`
      ${topBar()}
      <div class="quiz-wrap">
        <div class="quiz-card card">
          <p class="eyebrow">Quiz time · Question ${quizIndex + 1} of ${lesson.quiz.length}</p>
          <h1 class="quiz-question">${esc(q.question)}</h1>
          <div class="quiz-options" role="group" aria-label="Answer choices">${optionsHtml}</div>
          ${feedback}
        </div>
        ${locked
          ? `<button type="button" class="btn btn-primary btn-lg btn-block mt-14" data-testid="quiz-next">${isLast ? 'See my score' : 'Next question'} ${icon('next', { size: 22 })}</button>`
          : `<p class="quiz-hint center muted mt-14">${icon('bulb', { size: 17 })} Pick the answer you think is right.</p>`}
      </div>
    `);

    root.querySelector('[data-testid="lesson-back"]').addEventListener('click', () => {
      audio.playSfx('tap');
      ctx.navigate('#/learn');
    });
    root.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (selected !== null) return;
        const chosen = Number(btn.dataset.index);
        selected = chosen;
        answers[quizIndex] = chosen;
        audio.playSfx(chosen === q.answer ? 'correct' : 'wrong');
        drawQuiz();
      });
    });
    const nextBtn = root.querySelector('[data-testid="quiz-next"]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        audio.playSfx('tap');
        if (quizIndex < lesson.quiz.length - 1) {
          quizIndex += 1;
          selected = null;
          drawQuiz();
          window.scrollTo(0, 0);
        } else {
          finishQuiz();
        }
      });
    }
  }

  function finishQuiz() {
    lastScore = lesson.quiz.reduce((sum, q, i) => sum + (answers[i] === q.answer ? 1 : 0), 0);
    result = ctx.actions.completeLesson(lesson.id, { score: lastScore, total: lesson.quiz.length });
    phase = 'result';
    drawResult();
    window.scrollTo(0, 0);
    audio.playSfx('win');
    if (lastScore >= 2) confetti({ count: 38 });
  }

  function drawResult() {
    reader.stop();
    const total = lesson.quiz.length;
    const heading =
      lastScore === total
        ? 'Perfect quiz! You are a star!'
        : lastScore >= total - 1
          ? 'Great job! You are learning fast!'
          : 'Good try! Let us review together.';
    const nextId = getNextLessonId(lesson.id);
    const nextLesson = nextId ? getLesson(nextId) : null;
    const pips = lesson.quiz
      .map((_, i) => {
        const correct = answers[i] === lesson.quiz[i].answer;
        return `<span class="score-pip ${correct ? 'is-good' : 'is-miss'}" aria-label="Question ${i + 1}: ${correct ? 'correct' : 'not correct'}">${icon(correct ? 'check' : 'close', { size: 24 })}</span>`;
      })
      .join('');
    const newBadges = (result?.newBadges || [])
      .map((id) => getBadge(id))
      .filter(Boolean)
      .map((badge) => `<span class="result-badge">${icon(badge.icon, { size: 18 })} ${esc(badge.name)}</span>`)
      .join('');
    const earnedCoins = result?.coinsEarned || 0;

    root.innerHTML = shell(`
      ${topBar()}
      <div class="lesson-result" data-testid="lesson-result" data-score="${lastScore}" data-total="${total}">
        <div class="result-art" style="background:${lesson.soft}">
          <div class="result-star">${icon('star', { size: 50 })}</div>
          <span class="pill lesson-pill">${esc(lesson.name)} complete</span>
          <h1>${heading}</h1>
          <p>${profile ? `Way to go, ${esc(profile.name)}! ` : ''}You finished the ${esc(lesson.name)} lesson.</p>
        </div>
        <div class="card result-card">
          <p class="eyebrow">Your quiz score</p>
          <div class="score-pips">${pips}</div>
          <p class="score-number">${lastScore} out of ${total} correct</p>
          <hr class="divider">
          <div class="result-reward-row">
            <span class="result-reward-icon">${icon('coin', { size: 30 })}</span>
            <div>
              <strong>${earnedCoins > 0 ? `+${earnedCoins} coins!` : 'Practice round complete'}</strong>
              <span>${earnedCoins > 0 ? 'Saved to your treasure bag.' : 'You already earned the lesson coins. Nice practice!'}</span>
            </div>
          </div>
          ${newBadges ? `<div class="result-badges"><p class="eyebrow">New badge${(result.newBadges || []).length > 1 ? 's' : ''}!</p><div class="result-badge-list">${newBadges}</div></div>` : ''}
        </div>
        <div class="lesson-actions">
          ${nextLesson ? `<button type="button" class="btn btn-primary btn-lg btn-block" data-testid="lesson-next">Next: ${esc(nextLesson.name)} ${icon('next', { size: 22 })}</button>` : ''}
          <button type="button" class="btn btn-ghost btn-block" data-testid="lesson-finish">Back to all lessons</button>
          <button type="button" class="text-btn" data-testid="lesson-retry">Try the quiz again</button>
        </div>
      </div>
    `);

    root.querySelector('[data-testid="lesson-back"]').addEventListener('click', () => {
      audio.playSfx('tap');
      ctx.navigate('#/learn');
    });
    root.querySelector('[data-testid="lesson-finish"]').addEventListener('click', () => {
      audio.playSfx('tap');
      ctx.navigate('#/learn');
    });
    const nextBtn = root.querySelector('[data-testid="lesson-next"]');
    if (nextBtn) {
      nextBtn.addEventListener('click', () => {
        audio.playSfx('tap');
        ctx.navigate(`#/lesson/${nextId}`);
      });
    }
    root.querySelector('[data-testid="lesson-retry"]').addEventListener('click', () => {
      audio.playSfx('tap');
      phase = 'quiz';
      quizIndex = 0;
      answers = [];
      selected = null;
      drawQuiz();
      window.scrollTo(0, 0);
    });
  }

  drawSlides();
  return () => reader.destroy();
}
