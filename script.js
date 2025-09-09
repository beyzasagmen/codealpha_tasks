/* AgeCalc — professional dashboard JS (English) */
(function () {
  // Elements
  const form = document.getElementById('age-form');
  const birthInput = document.getElementById('birthdate');
  const errorEl = document.getElementById('error');
  const resultsSection = document.getElementById('results');
  const yearEl = document.getElementById('year');

  // Output elements
  const ageYMD = document.getElementById('ageYMD');
  const totalDays = document.getElementById('totalDays');
  const totalMonths = document.getElementById('totalMonths');
  const totalWeeks = document.getElementById('totalWeeks');
  const daysToNext = document.getElementById('daysToNext');
  const weekday = document.getElementById('weekday');
  const ageBreakdown = document.getElementById('ageBreakdown');
  const computedAt = document.getElementById('computedAt');

  // Day names English
  const DAYS_EN = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];

  // Footer year
  yearEl.textContent = new Date().getFullYear();

  // Helpers
  function atNoon(date) {
    return new Date(date.getFullYear(), date.getMonth(), date.getDate(), 12, 0, 0, 0);
  }

  function parseDateInput(value) {
    // input type=date returns "YYYY-MM-DD"
    const [y, m, d] = value.split('-').map(Number);
    return atNoon(new Date(y, m - 1, d));
  }

  function daysInMonth(y, m) {
    return new Date(y, m + 1, 0).getDate();
  }

  function diffYMD(from, to) {
    // from <= to
    let y = to.getFullYear() - from.getFullYear();
    let m = to.getMonth() - from.getMonth();
    let d = to.getDate() - from.getDate();

    if (d < 0) {
      const prevMonth = (to.getMonth() - 1 + 12) % 12;
      const prevYear = prevMonth === 11 ? to.getFullYear() - 1 : to.getFullYear();
      d += daysInMonth(prevYear, prevMonth);
      m -= 1;
    }
    if (m < 0) {
      m += 12;
      y -= 1;
    }
    return { y, m, d };
  }

  function diffInDays(a, b) {
    const MS = 24 * 60 * 60 * 1000;
    return Math.floor((atNoon(b) - atNoon(a)) / MS);
  }

  function formatYMD(obj) {
    return `${obj.y} years ${obj.m} months ${obj.d} days`;
  }

  // Main calculation
  function calculate(birth) {
    const now = atNoon(new Date());
    if (birth > now) {
      throw new Error('Future date chosen. Please select a valid birth date.');
    }

    const ymd = diffYMD(birth, now);
    const days = diffInDays(birth, now);
    const monthsApprox = Math.floor(days / 30.436875); // astronomical average
    const weeks = Math.floor(days / 7);

    // Next birthday
    let next = new Date(now.getFullYear(), birth.getMonth(), birth.getDate(), 12);
    if (next < now) {
      next = new Date(now.getFullYear() + 1, birth.getMonth(), birth.getDate(), 12);
    }
    const daysToNextBday = diffInDays(now, next);
    const weekdayStr = DAYS_EN[birth.getDay()];

    return { ymd, days, monthsApprox, weeks, daysToNextBday, weekdayStr, now };
  }

  function setError(message) {
    errorEl.textContent = message;
    errorEl.hidden = !message;
    if (message) resultsSection.hidden = true;
  }

  // Event handlers
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    setError('');
    const value = birthInput.value;
    if (!value) {
      setError('Please select your birth date.');
      return;
    }

    try {
      const birth = parseDateInput(value);
      const { ymd, days, monthsApprox, weeks, daysToNextBday, weekdayStr, now } = calculate(birth);

      ageYMD.textContent = formatYMD(ymd);
      totalDays.textContent = days.toLocaleString('en-US');
      totalMonths.textContent = monthsApprox.toLocaleString('en-US');
      totalWeeks.textContent = weeks.toLocaleString('en-US');
      daysToNext.textContent = `${daysToNextBday} days`;
      weekday.textContent = weekdayStr;
      ageBreakdown.textContent = `${ymd.y}y ${ymd.m}m ${ymd.d}d`;
      computedAt.textContent = now.toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short' });

      resultsSection.hidden = false;
    } catch (err) {
      setError(err.message || 'An error occurred. Please try again.');
    }
  });

  document.getElementById('reset-btn').addEventListener('click', function () {
    setError('');
    resultsSection.hidden = true;
    // reset UI placeholders
    ageYMD.textContent = '—';
    totalDays.textContent = '—';
    totalMonths.textContent = '—';
    totalWeeks.textContent = '—';
    daysToNext.textContent = '—';
    weekday.textContent = '—';
    ageBreakdown.textContent = '—';
    computedAt.textContent = '—';
  });

  // Set max date to today
  birthInput.max = new Date().toISOString().slice(0, 10);

  // Initialize placeholders
  (function initPlaceholders(){
    const placeholders = ['—','—','—','—','—','—','—','—'];
    ageYMD.textContent = placeholders[0];
    totalDays.textContent = placeholders[1];
    totalMonths.textContent = placeholders[2];
    totalWeeks.textContent = placeholders[3];
    daysToNext.textContent = placeholders[4];
    weekday.textContent = placeholders[5];
    ageBreakdown.textContent = placeholders[6];
    computedAt.textContent = placeholders[7];
  })();
})();