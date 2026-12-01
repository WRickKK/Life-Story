import { escapeHtml } from '../../utils/dom.js';
import {
  LOUD_MINIGAME_LABELS,
  minigameGradeLabel,
  minigameInstructions,
  scoreMinigame,
} from '../../services/loud-minigames.js';
import { icon } from './icons.js';

function timerLabel(ms) {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(seconds / 60)).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

function shellMarkup(spec, body) {
  const label = LOUD_MINIGAME_LABELS[spec.type] ?? 'Treino';
  return `
    <div class="loud-game" data-minigame="${escapeHtml(spec.type)}">
      <header class="loud-game__head">
        <div>
          <p class="loud-game__eyebrow">${icon('target')} Execução · ${escapeHtml(label)}</p>
          <h2>${escapeHtml(label)}</h2>
          <p class="loud-game__instructions">${escapeHtml(minigameInstructions(spec))}</p>
        </div>
        <div class="loud-game__meter">
          <span class="loud-game__meter-label">${icon('clock')} Tempo</span>
          <strong data-game-timer>00:00</strong>
          <small data-game-progress></small>
        </div>
      </header>
      <div class="loud-game__body" data-game-body>${body}</div>
    </div>`;
}

function resultMarkup(spec, result) {
  const label = LOUD_MINIGAME_LABELS[spec.type] ?? 'Treino';
  const successful = result.success;
  const details = [];
  if (spec.type === 'aim') {
    details.push(`${result.hits} de ${result.total} alvos`);
    details.push(`${Math.round(result.accuracy * 100)}% de precisão`);
  } else if (spec.type === 'reflex') {
    details.push(`${result.hits} de ${result.total} reações`);
    if (result.averageReactionMs) details.push(`média de ${result.averageReactionMs} ms`);
    if (result.early) details.push(`${result.early} saída(s) antecipada(s)`);
  } else {
    details.push(`${result.correct} de ${result.total} leituras certas`);
  }

  return `
    <div class="loud-game loud-game--result ${successful ? 'is-success' : 'is-failure'}">
      <p class="loud-game__eyebrow">${icon(successful ? 'check' : 'spark')} Execução registrada</p>
      <h2>${escapeHtml(minigameGradeLabel(result))}</h2>
      <div class="loud-game__grade" role="img" aria-label="Execução de ${result.grade} de 100">
        <strong>${result.grade}</strong><span>/ 100</span>
      </div>
      <ul class="loud-game__result-list">
        ${details.map((detail) => `<li>${escapeHtml(detail)}</li>`).join('')}
      </ul>
      <p class="loud-game__result-note">${escapeHtml(
        successful
          ? 'A execução ajudou o round, mas a decisão continua sendo avaliada separadamente.'
          : 'A execução falhou. O round continua: a decisão ainda pode sustentar o resultado.',
      )}</p>
      <p class="loud-game__result-type">${escapeHtml(label)} · dificuldade ${Math.round(spec.difficulty * 100)}%</p>
      <div class="loud-game__actions">
        <button class="loud-btn loud-btn--primary" type="button" data-game-continue>
          Continuar ${icon('arrowRight')}
        </button>
      </div>
    </div>`;
}

/**
 * Monta um minigame interativo dentro de `root` e devolve uma função de limpeza.
 * `onComplete(resultado)` é chamado uma única vez, após a tela de resultado.
 */
export function mountLoudMinigame(root, { spec, reducedMotion = false, actorName = 'Davi', onComplete } = {}) {
  if (!root || !spec) return () => {};
  const timers = new Set();
  const intervals = new Set();
  let rafId = null;
  let finished = false;
  let disposed = false;

  function later(callback, delay) {
    const timer = window.setTimeout(() => {
      timers.delete(timer);
      if (!disposed) callback();
    }, delay);
    timers.add(timer);
    return timer;
  }

  function every(callback, delay) {
    const interval = window.setInterval(() => {
      if (!disposed) callback();
    }, delay);
    intervals.add(interval);
    return interval;
  }

  function clearAll() {
    timers.forEach((timer) => window.clearTimeout(timer));
    timers.clear();
    intervals.forEach((interval) => window.clearInterval(interval));
    intervals.clear();
    if (rafId !== null) window.cancelAnimationFrame(rafId);
    rafId = null;
  }

  function showResult(result) {
    if (finished || disposed) return;
    finished = true;
    clearAll();
    root.innerHTML = resultMarkup(spec, result);
    const button = root.querySelector('[data-game-continue]');
    button?.addEventListener('click', () => {
      if (disposed) return;
      onComplete?.(result);
    });
    button?.focus({ preventScroll: true });
  }

  function setTimer(ms) {
    const value = root.querySelector('[data-game-timer]');
    if (value) value.textContent = timerLabel(ms);
  }

  function setProgress(text) {
    const value = root.querySelector('[data-game-progress]');
    if (value) value.textContent = text;
  }

  if (spec.type === 'aim') {
    mountAim();
  } else if (spec.type === 'reflex') {
    mountReflex();
  } else {
    mountDecision();
  }

  function mountAim() {
    const remaining = spec.timeLimitMs;
    const started = performance.now();
    let hits = 0;
    let misses = 0;
    let ended = false;

    root.innerHTML = shellMarkup(
      spec,
      `<div class="loud-game__arena" data-game-arena tabindex="0" aria-label="Arena de mira. Use o mouse, toque ou as teclas de 1 a ${spec.targetCount}.">
        <div class="loud-game__arena-grid" aria-hidden="true"></div>
        <div class="loud-game__arena-hint">${icon('target')} Acerte os ${spec.targetCount} alvos antes do tempo acabar.</div>
        <div class="loud-game__targets" data-game-targets></div>
      </div>`,
    );

    const arena = root.querySelector('[data-game-arena]');
    const targetLayer = root.querySelector('[data-game-targets]');
    const targetEls = [];

    spec.targets.forEach((target, index) => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'loud-game__target';
      button.dataset.target = target.id;
      button.style.left = `${target.x}%`;
      button.style.top = `${target.y}%`;
      button.style.width = `${spec.targetSize}%`;
      button.setAttribute('aria-label', `${target.label}, tecla ${index + 1}`);
      button.innerHTML = `<span class="loud-game__target-ring" aria-hidden="true"></span><span class="loud-game__target-label">${index + 1}</span>`;
      button.addEventListener('click', (event) => {
        event.stopPropagation();
        hitTarget(index);
      });
      targetLayer.append(button);
      targetEls.push(button);
    });

    function hitTarget(index) {
      if (ended) return;
      const button = targetEls[index];
      if (!button || button.classList.contains('is-hit')) return;
      button.classList.add('is-hit');
      button.setAttribute('aria-disabled', 'true');
      hits += 1;
      setProgress(`${hits} / ${spec.targetCount}`);
      if (hits >= spec.targetCount) {
        end();
      }
    }

    arena.addEventListener('pointerdown', (event) => {
      if (ended) return;
      if (!event.target.closest('[data-target]')) {
        misses += 1;
        arena.classList.add('is-miss');
        later(() => arena.classList.remove('is-miss'), 180);
      }
    });

    function onKeyDown(event) {
      if (ended) return;
      if (/^[1-9]$/.test(event.key)) {
        const index = Number(event.key) - 1;
        if (index < spec.targets.length) {
          event.preventDefault();
          hitTarget(index);
        }
      }
    }

    arena.addEventListener('keydown', onKeyDown);
    arena.focus({ preventScroll: true });

    const tick = () => {
      if (ended || disposed) return;
      const elapsed = performance.now() - started;
      const left = Math.max(0, remaining - elapsed);
      setTimer(left);
      if (left <= 0) {
        end();
        return;
      }
      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);
    setProgress(`0 / ${spec.targetCount}`);

    function end() {
      if (ended) return;
      ended = true;
      clearAll();
      const elapsed = Math.min(remaining, performance.now() - started);
      showResult(
        scoreMinigame(spec.type, spec, {
          hits,
          misses,
          elapsedMs: elapsed,
        }),
      );
    }

    return () => {
      arena.removeEventListener('keydown', onKeyDown);
    };
  }

  function mountReflex() {
    const times = [];
    let early = 0;
    let attempt = 0;
    let readyAt = null;
    let waiting = false;
    let started = false;
    let ended = false;
    let startedAt = 0;
    let signalTimer = null;
    let attemptTimer = null;
    let clockTimer = null;

    function cancelTimer(timer) {
      if (timer === null) return;
      window.clearTimeout(timer);
      timers.delete(timer);
    }

    root.innerHTML = shellMarkup(
      spec,
      `<div class="loud-game__reflex">
        <div class="loud-game__reflex-copy">
          <p>O sinal aparece depois de um tempo imprevisível. Reaja com espaço, Enter ou toque.</p>
          <p class="loud-game__muted">${spec.attempts} tentativas · reação ideal abaixo de ${spec.thresholdMs} ms.</p>
        </div>
        <button class="loud-game__reflex-pad is-idle" type="button" data-reflex-pad aria-live="polite">
          <span class="loud-game__reflex-signal" aria-hidden="true">${icon('play')}</span>
          <span data-reflex-label>Começar teste</span>
        </button>
        <ol class="loud-game__reflex-log" data-reflex-log></ol>
      </div>`,
    );

    const pad = root.querySelector('[data-reflex-pad]');
    const label = root.querySelector('[data-reflex-label]');
    const log = root.querySelector('[data-reflex-log]');
    setTimer(spec.totalTimeMs ?? 20000);
    setProgress(`0 / ${spec.attempts}`);

    function start() {
      if (started || ended) return;
      started = true;
      startedAt = performance.now();
      const total = spec.totalTimeMs ?? 20000;
      later(end, total + 1200);
      clockTimer = every(() => {
        if (ended) return;
        setTimer(Math.max(0, total - (performance.now() - startedAt)));
      }, 200);
      schedule();
    }

    function schedule() {
      if (ended) return;
      if (attempt >= spec.attempts) {
        end();
        return;
      }
      readyAt = null;
      waiting = true;
      pad.className = 'loud-game__reflex-pad is-waiting';
      pad.querySelector('.loud-game__reflex-signal').innerHTML = icon('clock');
      label.textContent = 'Aguarde o sinal…';
      const delay = spec.delays[attempt] ?? 1000;
      signalTimer = later(() => {
        signalTimer = null;
        if (ended) return;
        waiting = false;
        readyAt = performance.now();
        pad.className = 'loud-game__reflex-pad is-ready';
        pad.querySelector('.loud-game__reflex-signal').innerHTML = icon('spark');
        label.textContent = 'AGORA!';
        setProgress(`${attempt} / ${spec.attempts}`);
        const reactionWindow = Math.max(700, spec.thresholdMs * 2);
        attemptTimer = later(() => {
          attemptTimer = null;
          if (ended || readyAt === null) return;
          times.push(null);
          addLog(`Tentativa ${attempt + 1}: sem reação.`, false);
          advance();
        }, reactionWindow);
      }, reducedMotion ? delay * 1.15 : delay);
    }

    function react() {
      if (ended) return;
      if (!started) {
        start();
        return;
      }
      if (waiting) {
        early += 1;
        times.push(null);
        cancelTimer(signalTimer);
        signalTimer = null;
        addLog(`Antecipou a ${attempt + 1}ª tentativa.`, false);
        advance();
        return;
      }
      if (readyAt !== null) {
        const time = performance.now() - readyAt;
        times.push(time);
        cancelTimer(attemptTimer);
        attemptTimer = null;
        addLog(`Tentativa ${attempt + 1}: ${Math.round(time)} ms`, time <= spec.thresholdMs);
        advance();
      }
    }

    function addLog(text, good) {
      const item = document.createElement('li');
      item.className = good ? 'is-good' : 'is-off';
      item.textContent = `${good ? '✓' : '·'} ${text}`;
      log.append(item);
    }

    function advance() {
      attempt += 1;
      readyAt = null;
      waiting = false;
      cancelTimer(signalTimer);
      cancelTimer(attemptTimer);
      signalTimer = null;
      attemptTimer = null;
      setProgress(`${Math.min(attempt, spec.attempts)} / ${spec.attempts}`);
      if (attempt >= spec.attempts) {
        end();
        return;
      }
      pad.className = 'loud-game__reflex-pad is-idle';
      pad.querySelector('.loud-game__reflex-signal').innerHTML = icon('clock');
      label.textContent = `Tentativa ${attempt + 1}`;
      later(schedule, 520);
    }

    function end() {
      if (ended) return;
      ended = true;
      clearAll();
      if (clockTimer !== null) window.clearInterval(clockTimer);
      showResult(scoreMinigame(spec.type, spec, { times, early }));
    }

    pad.addEventListener('click', react);
    function onKeyDown(event) {
      if (event.key === ' ' || event.key === 'Enter') {
        event.preventDefault();
        react();
      }
    }
    pad.addEventListener('keydown', onKeyDown);
    pad.focus({ preventScroll: true });

    return () => {
      pad.removeEventListener('keydown', onKeyDown);
    };
  }

  function mountDecision() {
    const rounds = spec.rounds ?? [];
    const answers = [];
    let index = 0;
    let ended = false;
    let answered = false;
    const limit = spec.totalTimeMs ?? 24000;
    const started = performance.now();

    root.innerHTML = shellMarkup(
      spec,
      `<div class="loud-game__decision" data-decision-body></div>`,
    );
    const body = root.querySelector('[data-decision-body]');
    setTimer(limit);
    const tick = () => {
      if (ended || disposed) return;
      const left = Math.max(0, limit - (performance.now() - started));
      setTimer(left);
      if (left <= 0) end();
      else rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    function renderRound() {
      if (ended) return;
      const round = rounds[index];
      if (!round) {
        end();
        return;
      }
      answered = false;
      setProgress(`Pergunta ${index + 1} / ${rounds.length}`);
      body.innerHTML = `
        <div class="loud-game__question">
          <p class="loud-game__question-index">Situação ${index + 1} de ${rounds.length}</p>
          <h3>${escapeHtml(round.prompt)}</h3>
          <div class="loud-game__options" role="group" aria-label="Escolha a melhor leitura">
            ${round.options
              .map(
                (option, optionIndex) => `
                <button class="loud-game__option" type="button" data-option="${option.id}">
                  <span class="loud-game__option-key">${optionIndex + 1}</span>
                  <span class="loud-game__option-text">${escapeHtml(option.text)}</span>
                  <span class="loud-game__option-shape" aria-hidden="true"></span>
                </button>`,
              )
              .join('')}
          </div>
          <div class="loud-game__feedback" data-decision-feedback hidden></div>
        </div>`;
      const first = body.querySelector('[data-option]');
      first?.focus({ preventScroll: true });
    }

    function choose(optionId) {
      if (answered || ended) return;
      answered = true;
      const round = rounds[index];
      answers[index] = optionId;
      const correct = optionId === round.correctId;
      body.querySelectorAll('[data-option]').forEach((button) => {
        button.disabled = true;
        if (button.dataset.option === round.correctId) button.classList.add('is-correct');
        else if (button.dataset.option === optionId) button.classList.add('is-wrong');
      });
      const feedback = body.querySelector('[data-decision-feedback]');
      if (feedback) {
        feedback.hidden = false;
        feedback.className = `loud-game__feedback ${correct ? 'is-good' : 'is-off'}`;
        feedback.innerHTML = `
          <p class="loud-game__feedback-title">${icon(correct ? 'check' : 'spark')} ${
            correct ? 'Leitura certa.' : 'A leitura precisava de outro caminho.'
          }</p>
          <p>${escapeHtml(round.tip)}</p>
          <button class="loud-btn loud-btn--primary" type="button" data-decision-next>
            ${index >= rounds.length - 1 ? 'Ver execução' : 'Próxima situação'} ${icon('arrowRight')}
          </button>`;
        feedback.querySelector('[data-decision-next]')?.addEventListener('click', next);
        feedback.querySelector('[data-decision-next]')?.focus({ preventScroll: true });
      }
    }

    function next() {
      if (ended) return;
      index += 1;
      if (index >= rounds.length) end();
      else renderRound();
    }

    body.addEventListener('click', (event) => {
      const option = event.target.closest('[data-option]');
      if (option) choose(option.dataset.option);
    });

    function onKeyDown(event) {
      if (ended) return;
      if (/^[1-9]$/.test(event.key) && !answered) {
        const option = body.querySelectorAll('[data-option]')[Number(event.key) - 1];
        if (option) {
          event.preventDefault();
          choose(option.dataset.option);
        }
        return;
      }
      if ((event.key === 'Enter' || event.key === ' ') && answered) {
        event.preventDefault();
        next();
      }
    }

    body.addEventListener('keydown', onKeyDown);

    function end() {
      if (ended) return;
      ended = true;
      clearAll();
      const completeAnswers = rounds.map((_, roundIndex) => answers[roundIndex] ?? null);
      showResult(scoreMinigame(spec.type, spec, { answers: completeAnswers }));
    }

    renderRound();

    return () => {
      body.removeEventListener('keydown', onKeyDown);
    };
  }

  return function cleanup() {
    disposed = true;
    clearAll();
  };
}

export default mountLoudMinigame;
