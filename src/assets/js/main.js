/* global jQuery, $ */
/* eslint-env jquery */

window.initThemePlugins = function () {
	"use strict";
  const $ = window.$;
  if (!$) return;


  // -------------------------------
  // ⭐ STELLAR PARALLAX
  // -------------------------------
  try {
    $(window).stellar({
      responsive: true,
      parallaxBackgrounds: true,
      parallaxElements: true,
      horizontalScrolling: false,
      hideDistantElements: false,
      scrollProperty: "scroll",
    });
  } catch (e) {
    console.warn("Stellar init skipped:", e.message);
  }

  // -------------------------------
  // ⭐ FULL HEIGHT
  // -------------------------------
  const fullHeight = function () {
    $(".js-fullheight").css("height", $(window).height());
    $(window).on("resize", function () {
      $(".js-fullheight").css("height", $(window).height());
    });
  };
  fullHeight();

  // -------------------------------
  // ⭐ LOADER REMOVE
  // -------------------------------
  setTimeout(function () {
    if ($("#ftco-loader").length > 0) {
      $("#ftco-loader").removeClass("show");
    }
  }, 1);

  // -------------------------------
  // ⭐ SCROLLAX
  // -------------------------------
  try {
    $.Scrollax();
  } catch (e) {
    console.warn("Scrollax init skipped:", e.message);
  }

  // -------------------------------
  // ⭐ OWL CAROUSEL
  // -------------------------------
  const carousel = function () {
    $(".carousel-testimony").owlCarousel({
      center: true,
      loop: true,
      items: 1,
      margin: 30,
      stagePadding: 0,
      nav: false,
      responsive: {
        0: { items: 1 },
        600: { items: 2 },
        1000: { items: 3 },
      },
    });

    $(".carousel-destination").owlCarousel({
      center: false,
      loop: true,
      items: 1,
      margin: 30,
      stagePadding: 0,
      nav: false,
      responsive: {
        0: { items: 1 },
        600: { items: 2 },
        1000: { items: 4 },
      },
    });
  };
  carousel();

  // -------------------------------
  // ⭐ NAV DROPDOWN
  // -------------------------------
  $("nav .dropdown").hover(
    function () {
      const $this = $(this);
      $this.addClass("show");
      $this.find("> a").attr("aria-expanded", true);
      $this.find(".dropdown-menu").addClass("show");
    },
    function () {
      const $this = $(this);
      $this.removeClass("show");
      $this.find("> a").attr("aria-expanded", false);
      $this.find(".dropdown-menu").removeClass("show");
    }
  );

  $("#dropdown04").on("show.bs.dropdown", function () {
    console.log("show");
  });

  // -------------------------------
  // ⭐ SCROLL WINDOW NAVBAR FIXED
  // -------------------------------
  const scrollWindow = function () {
    $(window).on("scroll", function () {
      const st = $(this).scrollTop();
      const navbar = $(".ftco_navbar");
      const sd = $(".js-scroll-wrap");

      if (st > 150) navbar.addClass("scrolled");
      else navbar.removeClass("scrolled sleep");

      if (st > 350) {
        navbar.addClass("awake");
        sd.addClass("sleep");
      } else {
        navbar.removeClass("awake").addClass("sleep");
        sd.removeClass("sleep");
      }
    });
  };
  scrollWindow();

  // -------------------------------
  // ⭐ COUNTER ANIMATION
  // -------------------------------
  const counter = function () {
    $("#section-counter, .hero-wrap, .ftco-counter").waypoint(
      function (direction) {
        if (direction === "down" && !$(this.element).hasClass("ftco-animated")) {
          const comma = $.animateNumber.numberStepFactories.separator(",");

          $(".number").each(function () {
            const num = $(this).data("number");
            $(this).animateNumber(
              { number: num, numberStep: comma },
              7000
            );
          });
        }
      },
      { offset: "95%" }
    );
  };
  counter();

  // -------------------------------
  // ⭐ CONTENT WAYPOINT ANIMATIONS
  // -------------------------------
  const contentWayPoint = function () {
    $(".ftco-animate").waypoint(
      function (direction) {
        if (direction === "down" && !$(this.element).hasClass("ftco-animated")) {
          const el = $(this.element);
          el.addClass("item-animate");

          setTimeout(function () {
            $("body .ftco-animate.item-animate").each(function (k) {
              const el = $(this);
              setTimeout(function () {
                const effect = el.data("animate-effect");
                el.addClass(
                  effect ? effect + " ftco-animated" : "fadeInUp ftco-animated"
                );
                el.removeClass("item-animate");
              }, k * 50);
            });
          }, 100);
        }
      },
      { offset: "95%" }
    );
  };
  contentWayPoint();

  // -------------------------------
  // ⭐ MAGNIFIC POPUP
  // -------------------------------
  $(".image-popup").magnificPopup({
    type: "image",
    closeOnContentClick: true,
    mainClass: "mfp-no-margins mfp-with-zoom",
    gallery: { enabled: true },
    zoom: { enabled: true, duration: 300 },
  });

  $(".popup-youtube, .popup-vimeo, .popup-gmaps").magnificPopup({
    type: "iframe",
    mainClass: "mfp-fade",
    removalDelay: 160,
    preloader: false,
    fixedContentPos: false,
  });

  // -------------------------------
  // ⭐ DATEPICKERS
  // -------------------------------
  $(".checkin_date, .checkout_date").datepicker({
    format: "m/d/yyyy",
    autoclose: true,
  });
};
