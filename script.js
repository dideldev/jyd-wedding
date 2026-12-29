(function () {
  var countdown = document.getElementById('countdown');
  if (!countdown) return;

  var target = new Date(countdown.dataset.date).getTime();
  if (Number.isNaN(target)) {
    countdown.textContent = 'Pronto estaremos juntos';
    return;
  }

  var fields = {
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds')
  };

  function setValue(element, value) {
    if (element) element.textContent = value;
  }

  function tick() {
    var difference = target - Date.now();
    if (difference <= 0) {
      countdown.textContent = '¡Ya estamos celebrando!';
      if (timer) clearInterval(timer);
      return;
    }

    setValue(fields.days, Math.floor(difference / 864e5));
    setValue(fields.hours, Math.floor(difference % 864e5 / 36e5));
    setValue(fields.minutes, Math.floor(difference % 36e5 / 6e4));
    setValue(fields.seconds, Math.floor(difference % 6e4 / 1e3));
  }

  var timer = setInterval(tick, 1000);
  tick();
})();
