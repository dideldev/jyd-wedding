(function () {
  var countdown = document.getElementById('countdown');
  if (!countdown) return;

  var target = new Date(countdown.dataset.date).getTime();
  var endTarget = new Date(countdown.dataset.endDate).getTime();
  var message = document.getElementById('countdown-message');
  if (Number.isNaN(target) || Number.isNaN(endTarget)) {
    if (message) message.textContent = 'Pronto estaremos juntos';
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

  function setCountdown(difference) {
    setValue(fields.days, Math.floor(difference / 864e5));
    setValue(fields.hours, Math.floor(difference % 864e5 / 36e5));
    setValue(fields.minutes, Math.floor(difference % 36e5 / 6e4));
    setValue(fields.seconds, Math.floor(difference % 6e4 / 1e3));
  }

  function tick() {
    var now = Date.now();
    var difference = target - now;
    if (difference <= 0 && now < endTarget) {
      setCountdown(0);
      if (message) message.textContent = '¡Ya está pasando! Estamos celebrando juntos.';
      if (timer) clearInterval(timer);
      return;
    }

    if (now >= endTarget) {
      setCountdown(0);
      if (message) message.textContent = '¡Qué bonito fue tenerte allí! Gracias por compartirlo con nosotros.';
      if (timer) clearInterval(timer);
      return;
    }

    setCountdown(difference);
  }

  var timer = setInterval(tick, 1000);
  tick();
})();
