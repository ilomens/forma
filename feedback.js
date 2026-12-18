/* feedback.js — письмо в конверте + отправка через Forminit
   Подключить ПОСЛЕ SDK:
     <script src="https://forminit.com/sdk/v1/forminit.js"></script>
     <script src="feedback.js"></script>                                              */
(function () {
  /* ←←← ВСТАВЬ СЮДА Form ID из app.forminit.com (Forms → твоя форма → Form ID) */
  var FORM_ID = '74ced7l1p9y';

  var stage = document.getElementById('fbStage'), form = document.getElementById('fbForm');
  if (!stage || !form) return;
  var seal = document.getElementById('fbSeal'), closeBtn = document.getElementById('fbClose'),
      sendBtn = document.getElementById('fbSend'), msg = document.getElementById('fbMsg'),
      hint = document.getElementById('fbHint'), status = document.getElementById('fbStatus');

  var state = 'closed';                                   // closed → opening → open → closing → …
  var wait = function (ms) { return new Promise(function (r) { setTimeout(r, ms); }); };

  /* ---------- анимация конверта ---------- */
    function openEnv() {
    if (state !== 'closed') return Promise.resolve();
    state = 'opening';
    hint.classList.add('is-off');
    status.textContent = '';
    stage.classList.add('is-open');                       // 1. клапан открывается
    return wait(1000).then(function () {                  // ждём ровно 1 сек (время анимации клапана)
      stage.classList.add('is-out');                      // 2. только теперь письмо выезжает
      form.inert = false;
      return wait(900);
    }).then(function () {
      state = 'open';
      form.scrollIntoView({ behavior: 'smooth', block: 'center' });
      var first = form.querySelector('input[type="text"]');
      if (first) first.focus({ preventScroll: true });
    });
  }
  function packUp() {                                     // письмо в конверт, клапан закрыт, печать
    form.inert = true;
    stage.classList.remove('is-out');                     // 1) строки гаснут, письмо опускается, карман поднимается
    return wait(850).then(function () {
      stage.classList.add('is-closing');                  // 2) письмо уходит в конверт, клапан закрывается
      stage.classList.remove('is-open');
      return wait(1250);
    }).then(function () {
      stage.classList.remove('is-closing');
      stage.classList.add('is-sealed');                   // 3) печать прижимается
      return wait(750);
    });
  }
  function closeEnv() {
    if (state !== 'open') return Promise.resolve();
    state = 'closing';
    return packUp().then(function () {
      stage.classList.remove('is-sealed');
      state = 'closed';
      hint.classList.remove('is-off');
    });
  }
  function sendAway() {                                   // успех: закрыть и запечатать, улететь, прилетает новый
    state = 'closing';
    return packUp().then(function () {
      status.textContent = 'Письмо улетело ко мне!';
      stage.classList.add('is-fly');
      return wait(1050);
    }).then(function () {
      form.reset();
      msg.textContent = '';
      stage.classList.remove('is-fly', 'is-sealed');
      stage.classList.add('is-enter');                    // новый конверт слева, без анимации
      void stage.offsetWidth;
      stage.classList.remove('is-enter');                 // и плавно прилетает
      return wait(1000);
    }).then(function () {
      state = 'closed';
      hint.classList.remove('is-off');
      setTimeout(function () { if (state === 'closed') status.textContent = ''; }, 5000);
    });
  }

  seal.addEventListener('click', openEnv);
  closeBtn.addEventListener('click', closeEnv);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeEnv(); });

  /* ---------- отправка через Forminit ---------- */
  var GENERIC = 'Не получилось отправить. Попробуй ещё раз чуть позже.';
  var PHONE_MSG = 'Укажи телефон в международном формате, например +375 29 123-45-67.';
  var FIELD_ERRORS = {
    'sender.fullName': 'В имени можно использовать буквы, цифры, пробелы, дефисы, апострофы и точки.',
    'sender.email': 'Введи корректный адрес почты.',
    'sender.phone': PHONE_MSG
  };
  function errorText(err) {
    if (!err) return GENERIC;
    var code = String(err.error || err.code || '');
    if (code === 'TOO_MANY_REQUESTS') return 'Подожди несколько секунд и попробуй ещё раз.';
    var f = err.fieldName;
    if (!f) { var m = /["'“«]([^"'”»]+)["'”»]/.exec(String(err.message || '')); f = m && m[1]; }
    return FIELD_ERRORS[f] || GENERIC;
  }

  /* Forminit принимает телефон только как E.164: «+» и цифры без пробелов и скобок */
  function toE164(v) {
    var s = String(v || '').replace(/[\s().\-]/g, '');
    if (s.indexOf('00') === 0) s = '+' + s.slice(2);
    return /^\+[1-9]\d{6,14}$/.test(s) ? s : '';
  }

  var sending = false, client = null;
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    if (sending) return;                                  // двойной клик не отправит дважды
    var fd = new FormData(form);

    var name = fd.get('fi-sender-fullName');              // апострофы Forminit принимает только прямые
    if (typeof name === 'string') fd.set('fi-sender-fullName', name.replace(/[\u2018\u2019]/g, "'").trim());

    var phone = toE164(fd.get('fi-sender-phone'));
    if (!phone) {
      msg.textContent = PHONE_MSG;
      var ph = form.querySelector('[name="fi-sender-phone"]'); if (ph) ph.focus();
      return;
    }
    fd.set('fi-sender-phone', phone);

    var dl = fd.get('fi-select-deadline');                // «Сроки» необязательны: пустое поле не отправляем
    if (!dl || !String(dl).trim()) fd.delete('fi-select-deadline');

    if (!FORM_ID) { msg.textContent = 'Форма ещё не подключена: впиши Form ID из Forminit в feedback.js.'; return; }
    if (typeof Forminit === 'undefined') { msg.textContent = GENERIC; console.error('Forminit SDK не загрузился'); return; }

    sending = true; sendBtn.disabled = true; msg.textContent = '';
    Promise.resolve().then(function () {
      client = client || new Forminit();
      return client.submit(FORM_ID, fd);
    }).then(function (res) {
      var data = res && res.data, error = res && res.error;
      if (!error && data && typeof data.hashId === 'string') return sendAway();
      console.error(error);
      msg.textContent = errorText(error);
    }).catch(function (err) {
      console.error(err);
      msg.textContent = GENERIC;
    }).then(function () { sending = false; sendBtn.disabled = false; });
  });
})();
