$(document).ready(function () {

  $(".scroll").on("click", function (e) {
    e.preventDefault();
    $("html, body").animate(
      { scrollTop: $(".adout").offset().top },
      700
    );
  });

  $("a.nav-link:contains('Записаться на курс')").on("click", function (e) {
    e.preventDefault();
    $("html, body").animate(
      { scrollTop: $(".tariffs").offset().top },
      700
    );
  });

 
  $(".paints-btn").on("click", function (e) {
    e.stopPropagation();
    $(this).next(".paints-list").fadeToggle(200);
  });

  const rate = 70; 
  $('.tariff-currency button').on('click', function () {
    const currency = $(this).text(); 
    const card = $(this).closest('.tariff-card');

    card.find('.tariff-price, .tariff-old-price').each(function () {
      if (!$(this).data('price')) {
        const rub = $(this).text().replace(/\s|₽|\$/g, '');
        $(this).data('price', parseFloat(rub));
      }
    });

    let currentCurrency = card.data('currency') || 'rub';
    if ((currency === '$' && currentCurrency === 'usd') || (currency === '₽' && currentCurrency === 'rub')) return;

    card.find('.tariff-price, .tariff-old-price').each(function () {
      const rub = $(this).data('price');
      if (currency === '$') {
        $(this).text(Math.round(rub / rate) + ' $');
      } else {
        $(this).text(rub.toLocaleString('ru-RU') + ' ₽');
      }
    });

    card.data('currency', currency === '$' ? 'usd' : 'rub');
  });


  $(".faq-question").on("click", function () {
    var $item = $(this).closest(".faq-item");
    $item.toggleClass("active");
    $item.find(".faq-answer").slideToggle(300);
  });
});
