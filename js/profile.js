// Mind-OS home: "Your saved results" - the last saved score of each of the five tests on this device.
// Reads only what the visitor saved under a test result (js/scale.js, 'mindos-results-<test>': {d, s, a});
// nothing is written except deleting on request, nothing is sent. Hidden when nothing is saved.
(function () {
  var box = document.getElementById('myResults');
  if (!box) return;
  var MAX = 40;
  function load(key) {
    try { var v = JSON.parse(localStorage.getItem('mindos-results-' + key)); return Array.isArray(v) ? v : []; } catch (e) { return []; }
  }
  function showDate(d) {
    var p = String(d).split('-');
    var t = new Date(+p[0], p[1] - 1, +p[2]);
    return isNaN(t) ? '' : t.toLocaleDateString(document.documentElement.lang || undefined);
  }
  function render() {
    var any = false;
    box.querySelectorAll('.myres-row').forEach(function (row) {
      var list = load(row.dataset.key).filter(function (r) { return r && typeof r.s === 'number'; });
      var last = list[list.length - 1], prev = list[list.length - 2];
      if (!last) return;
      any = true;
      row.classList.add('has-result');
      row.querySelector('.myres-val').textContent = last.s + ' / ' + MAX + (last.d ? ' · ' + showDate(last.d) : '');
      row.querySelector('.myres-bar span').style.width = Math.max(0, Math.min(100, last.s / MAX * 100)) + '%';
      if (prev) {
        var dlt = last.s - prev.s;
        row.querySelector('.myres-diff').textContent = dlt === 0 ? box.dataset.same
          : (dlt < 0 ? box.dataset.lower : box.dataset.higher).replace('{n}', Math.abs(dlt));
      }
    });
    box.hidden = !any;
  }
  render();
  document.getElementById('myResultsForget').addEventListener('click', function () {
    box.querySelectorAll('.myres-row').forEach(function (row) {
      try { localStorage.removeItem('mindos-results-' + row.dataset.key); } catch (e) {}
    });
    document.getElementById('myResultsMsg').textContent = box.dataset.forgotten;
    box.querySelectorAll('.myres-row').forEach(function (row) { row.classList.remove('has-result'); });
    setTimeout(function () { box.hidden = true; }, 2500);
  });
})();
