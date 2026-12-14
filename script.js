// Actualités : filtres par catégorie
document.querySelectorAll('.pill').forEach(function (pill) {
  pill.addEventListener('click', function () {
    document.querySelectorAll('.pill').forEach(function (p) { p.classList.remove('active'); });
    pill.classList.add('active');
    var cat = pill.dataset.cat;
    document.querySelectorAll('.news-card').forEach(function (card) {
      card.classList.toggle('hide', cat !== 'all' && card.dataset.cat !== cat);
    });
  });
});

// FAQ : ouverture / fermeture des questions
document.querySelectorAll('.faq-q').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var item = btn.parentElement;
    var wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(function (i) { i.classList.remove('open'); });
    if (!wasOpen) item.classList.add('open');
  });
});