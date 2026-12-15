// The home page's "try it in your browser" box (index.html, zh/index.html): a tested task
// rotates in the box until the visitor touches it; Enter or the button opens the web trial with
// the task in the address's fragment (#task=...), which browsers never send to the server, so
// what someone types stays out of the web host's logs. The trial runs it once the screen is shared.
(function () {
  var form = document.getElementById('try-box');
  if (!form) return;
  var input = form.querySelector('input');
  var list = (form.getAttribute('data-suggestions') || '').split('|').filter(Boolean);
  var i = 0;
  var touched = false;
  var timer = null;
  function stop() {
    touched = true;
    if (timer) clearInterval(timer);
  }
  if (list.length > 1) {
    timer = setInterval(function () {
      if (touched) return;
      i = (i + 1) % list.length;
      input.value = list[i];
    }, 3500);
  }
  input.addEventListener('focus', stop);
  input.addEventListener('input', stop);
  form.querySelectorAll('[data-task]').forEach(function (b) {
    b.addEventListener('click', function () {
      stop();
      input.value = b.getAttribute('data-task');
      input.focus();
    });
  });
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var task = input.value.trim();
    var to = form.getAttribute('action');
    location.href = task ? to + '#task=' + encodeURIComponent(task) : to;
  });
})();
