// Serbian pages are written in Cyrillic; this switches the visible text to
// Latin in place (and back). The choice is remembered per browser.
(function () {
  var map = {
    "А": "A", "Б": "B", "В": "V", "Г": "G", "Д": "D", "Ђ": "Đ", "Е": "E",
    "Ж": "Ž", "З": "Z", "И": "I", "Ј": "J", "К": "K", "Л": "L", "Љ": "Lj",
    "М": "M", "Н": "N", "Њ": "Nj", "О": "O", "П": "P", "Р": "R", "С": "S",
    "Т": "T", "Ћ": "Ć", "У": "U", "Ф": "F", "Х": "H", "Ц": "C", "Ч": "Č",
    "Џ": "Dž", "Ш": "Š"
  };
  Object.keys(map).forEach(function (k) {
    map[k.toLowerCase()] = map[k].toLowerCase();
  });
  var re = /[Ѐ-ӿ]/g;
  var skip = { SCRIPT: 1, STYLE: 1, CODE: 1, PRE: 1, TEXTAREA: 1 };
  var originals = [];
  var key = "sr-script";

  function toLatin(s) {
    return s.replace(re, function (c) { return map[c] !== undefined ? map[c] : c; });
  }

  function walk(node, fn) {
    if (node.nodeType === 3) { fn(node); return; }
    if (node.nodeType !== 1 || skip[node.nodeName]) return;
    for (var c = node.firstChild; c; c = c.nextSibling) walk(c, fn);
  }

  function latin() {
    originals = [];
    walk(document.body, function (t) {
      var v = t.nodeValue;
      if (re.test(v)) {
        re.lastIndex = 0;
        originals.push([t, v]);
        t.nodeValue = toLatin(v);
      }
    });
    originals.push([document, document.title]);
    document.title = toLatin(document.title);
    document.documentElement.lang = "sr-Latn";
  }

  function cyrillic() {
    originals.forEach(function (o) {
      if (o[0] === document) document.title = o[1]; else o[0].nodeValue = o[1];
    });
    originals = [];
    document.documentElement.lang = "sr";
  }

  function store(v) {
    try { localStorage.setItem(key, v); } catch (e) { /* private mode */ }
  }

  var button = document.getElementById("script-toggle");
  if (!button) return;
  var labels = { cyr: "Latinica", lat: "Ћирилица" };
  var mode = "cyr";
  try { if (localStorage.getItem(key) === "lat") mode = "lat"; } catch (e) { /* ignore */ }

  function apply() {
    if (mode === "lat") latin(); else cyrillic();
    // The label is in the other script on purpose: it names the target.
    button.textContent = labels[mode];
    button.setAttribute("aria-pressed", mode === "lat" ? "true" : "false");
  }

  button.hidden = false;
  button.addEventListener("click", function () {
    if (mode === "lat") { mode = "cyr"; cyrillic(); } else { mode = "lat"; }
    store(mode);
    apply();
  });
  if (mode === "lat") apply(); else button.textContent = labels.cyr;
})();
