$(document).ready(function() {

  const $topBar = $(".bg-dark.text-light.py-2.text-center span");
  const topMessages = ["Get Offers!", "Welcome to BMW!"];
  let topIndex = 0;

  setInterval(() => {
    $topBar.fadeOut(300, function() {
      $(this).text(topMessages[topIndex]).fadeIn(300);
    });
    topIndex = (topIndex + 1) % topMessages.length;
  }, 5000);

  const $banner = $(".banner-image img");
  const bannerImages = ["bmw1.jpg", "bmw2.jpg", "bmw3.jpg"];
  let bannerIndex = 0;

  setInterval(() => {
    bannerIndex = (bannerIndex + 1) % bannerImages.length;
    $banner.fadeOut(800, function() {
      $(this).attr("src", bannerImages[bannerIndex]).fadeIn(800);
    });
  }, 7000);

  $(".card-img-top").hover(
    function() { $(this).addClass("zoomed"); },
    function() { $(this).removeClass("zoomed"); }
  );

  const $searchInput = $("form input[type='search']");
  $searchInput.attr("placeholder", "");
  const placeholders = ["BMW Cars", "BMW Bikes"];
  let placeholderIndex = 0;

  setInterval(() => {
    $searchInput.attr("placeholder", placeholders[placeholderIndex]);
    placeholderIndex = (placeholderIndex + 1) % placeholders.length;
  }, 3000);

  $(".nav-item.dropdown").hover(
    function() {
      $(this).find(".dropdown-menu").stop(true, true).slideDown(200).addClass("show");
    },
    function() {
      $(this).find(".dropdown-menu").stop(true, true).slideUp(200).removeClass("show");
    }
  );

});

$(document).ready(function() {
  $(".mega-dropdown").hover(
    function() {
      $(this).find(".mega-menu").stop(true, true).slideDown(250);
    },
    function() {
      $(this).find(".mega-menu").stop(true, true).slideUp(200);
    }
  );
});