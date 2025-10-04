import jQuery from 'jquery';
export const initJQueryFunctions8 = () => {
jQuery(document).ready(function ($) {
  jQuery(".hover-overlay").click(function () {
    console.log("clicked");
    var imgsrc = $(this).attr('data-img');
    var imgTitle = $(this).attr('data-title');
    jQuery("body").append(
      "<div class='img-popup'><span class='close-lightbox'>&times;</span><div class='lbox-wrapper'><div class='lbox-container'><img src='" +
        imgsrc +
        "'><div class='lbox-image-title'>" + imgTitle + "</div></div></div></div>"
    );
    jQuery(".close-lightbox, .img-popup").click(function () {
      jQuery(".img-popup")
        .fadeOut(500, function () {
          jQuery(this).remove();
        })
        .addClass("lightboxfadeout");
    });
  });
  jQuery(".hover-overlay").click(function () {
    jQuery(".img-popup").fadeIn(500);
  });

  function imageSlider() {
    var pageContentWidth = $(".block-image-slider").width();
    var slideCount = $(".slider ul li").length;
    var slideWidth = $(".slider ul li").width();
    var slideHeight = $(".slider ul li").height();
    var slideUlWidth = slideCount * pageContentWidth;

    $(".slider").css({ "max-width": pageContentWidth, height: slideHeight });
    $(".slider ul li").css({ width: pageContentWidth });
    $(".slider ul").css({
      width: slideUlWidth,
      "margin-left": -pageContentWidth,
    });
    $(".slider ul li:last-child").prependTo($(".slider ul"));

    // detect if the class exists and execute the timer
    setInterval(() => {
      if (document.querySelector("#slider-auto")) {
        moveRight();
      }
    }, 4000);

    function moveLeft() {
      $(".slider ul")
        .stop()
        .animate(
          {
            left: +pageContentWidth,
          },
          700,
          function () {
            $(".slider ul li:last-child").prependTo($(".slider ul"));
            $(".slider ul").css("left", "");
          }
        );
    }

    function moveRight() {
      $(".slider ul")
        .stop()
        .animate(
          {
            left: -pageContentWidth,
          },
          700,
          function () {
            $(".slider ul li:first-child").appendTo($(".slider ul"));
            $(".slider ul").css("left", "");
          }
        );
    }

    $(".next").on("click", function () {
      moveRight();
    });

    $(".prev").on("click", function () {
      moveLeft();
    });
  }

  imageSlider();

  // window resize func for slider

  $(window).resize(function () {
    imageSlider();
  });

  // Grid Lightbox

  var svgRight =
    '<svg version="1.1" id="Raw" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 256 256" style="enable-background:new 0 0 256 256;" xml:space="preserve">';
  svgRight += '<style type="text/css">.st0 {fill: none;}</style>';
  svgRight +=
    '<path d="M90,40c2,0,4.1,0.8,5.7,2.3l80,80c3.1,3.1,3.1,8.2,0,11.3l-80,80c-3.1,3.1-8.2,3.1-11.3,0c-3.1-3.1-3.1-8.2,0-11.3 l74.3-74.3L84.3,53.7c-3.1-3.1-3.1-8.2,0-11.3C85.9,40.8,88,40,90,40z" /></svg>';

  var svgLeft =
    '<svg version="1.1" id="Raw" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" x="0px" y="0px" viewBox="0 0 256 256" style="enable-background:new 0 0 256 256;" xml:space="preserve">';
  svgLeft += '<style type="text/css">.st0 {fill: none;}</style>';
  svgLeft +=
    '<path d="M160,216c-2,0-4.1-0.8-5.7-2.3l-80-80c-3.1-3.1-3.1-8.2,0-11.3l80-80c3.1-3.1,8.2-3.1,11.3,0c3.1,3.1,3.1,8.2,0,11.3 L91.3,128l74.3,74.3c3.1,3.1,3.1,8.2,0,11.3C164.1,215.2,162,216,160,216z" /></svg>';

  var gridId = $(".block-featured-grid-lightbox").attr("data-id");

  $(".lb-grid a").on("click", function (e) {
    e.preventDefault();
    var src = $(this).attr("data-image");
    var text = $(this).attr("title");

    var index = $(this).parent(".lb-grid").parent().index();

    var html = "";
    html +=
      '<div class="lightbox-bg" style="background-image: url(' +
      src +
      ');"></div>';
    html += '<div class="lightbox-title"><p>' + text + "</p></div>";
    html += '<div id="arrows">';
    html +=
      '<button id="arrows_size" class="controls previous" value="' +
      index +
      '">' +
      svgLeft +
      "</button>";
    html +=
      '<button id="arrows_size" class="controls next" value="' +
      (index + 2) +
      '">' +
      svgRight +
      "</button>";
    html += "</div>";
    html +=
      '<i style=" text-shadow: 2px 2px 10px rgba(0, 0, 0, 0.33);" id="i_fa-times" class="fa fa-times" data-dismiss="modal"></i>';

    $('#'+gridId).modal();
    $('#'+gridId).on("shown.bs.modal", function () {
      $('#'+gridId+' .modal-body').html(html);
      $("button.controls").trigger("click");
    });
    $('#'+gridId).on("hide.bs.modal", function () {
      $('#'+gridId+' .modal-dialog').addClass("modal-exit");
      $(".modal-backdrop").addClass("modal-exit");
    });
    $('#'+gridId).on("hidden.bs.modal", function () {
      $('#'+gridId+' .modal-dialog').removeClass("modal-exit");
      $(".modal-backdrop").removeClass("modal-exit");
      $('#'+gridId+' .modal-body').html("");
    });
  });

  $(document).on("click", "button.controls", function () {
    var index = $(this).attr("value");
    var src = $(".col-container:nth-child(" + index + ") .lb-grid a").attr(
      "data-image"
    );
    var text = $(".col-container:nth-child(" + index + ") .lb-grid a").attr(
      "title"
    );

    $(".modal-body .lightbox-bg").attr(
      "style",
      "background-image: url(" + src + ");"
    );
    $(".modal-body .lightbox-title p").text(text);

    var newPrevIndex = parseInt(index) - 1;
    var newNextIndex = parseInt(newPrevIndex) + 2;

    if ($(this).hasClass("previous")) {
      $(this).attr("value", newPrevIndex);
      $("button.next").attr("value", newNextIndex);
    } else {
      $(this).attr("value", newNextIndex);
      $("button.previous").attr("value", newPrevIndex);
    }

    var total = $(".lb-grid").length + 1;

    if (total === newNextIndex) {
      $("button.next").prop("disabled", true);
    } else {
      $("button.next").prop("disabled", false);
    }

    if (newPrevIndex === 0) {
      $("button.previous").prop("disabled", true);
    } else {
      $("button.previous").prop("disabled", false);
    }

    return false;
  });

  // Testimonial Slider
  if ($("div").hasClass("testimonial-block")) {
    $(".testimonial-block").owlCarousel({
      items: 1,
      navigation: true,
      autoplay: 5000,
      slideSpeed: 4000,
      autoHeight: true,
      loop: true,
    });
  }
  if ($("div").hasClass("event-block-carousel")) {
    $(".event-block-carousel").owlCarousel({
      items: 1,
      navigation: true,
      autoplay: 4000,
      slideSpeed: 4000,
      autoHeight: true,
      loop: true,
    });
  }
  if ($("div").hasClass("block-image-slider")) {
    var autoRotate = $(".block-image-slider").attr("auto-rotate");
    $(".block-image-slider").owlCarousel({
      items: 1,
      nav: true,
      autoplay: autoRotate,
      slideSpeed: 4000,
      autoHeight: true,
      dots: false,
      loop: true,
    });
  }
  if ($("div").hasClass("block-campaign-carousel")) {
    var autoRotate = $(".block-campaign-carousel").attr("auto-rotate");
    var autoRotateSpeed = $(".block-campaign-carousel").attr(
      "auto-rotate-speed"
    );
    var autoPlayVal = autoRotate == 1 ? autoRotateSpeed : false;
    var campaignCarousel = $(".block-campaign-carousel");
    campaignCarousel.owlCarousel({
      items: 1,
      nav: true,
      autoplay: autoPlayVal,
      slideSpeed: 4000,
      autoHeight: true,
      loop: true,
      navText: ['<i class="fa-solid fa-chevron-left"></i>', '<i class="fa-solid fa-chevron-right"></i>'],
      onInitialized: function(e) {
        if (!e.namespace) {
          return;
        }
        var carousel = $(".block-campaign-carousel");
        carousel.find('.owl-dot').each(function(index){
            $(this).attr('aria-label', 'Slide ' + (index + 1) + ' of ' + e.item.count);
        });
        carousel.find('.owl-dots').attr('aria-label', 'Slide Navigation');
      }
    });
  }

  $(".timeline-items .timeline-item").each(function (index, el) {
    var longText = $(this)
      .children(".timeline-details")
      .children(".timeline-text")
      .children(".long-text");
    var shortText = $(this)
      .children(".timeline-details")
      .children(".timeline-text")
      .children(".short-text");
    var excerpt = longText.text().slice(0, 60);
    shortText.text(excerpt + "...");
    if (
      !$(this)
        .children(".timeline-details")
        .hasClass("timeline-details-trigger-lightbox")
    ) {
      $(this)
        .children(".timeline-details")
        .children(".timeline-text")
        .children(".long-text")
        .show();
      $(this)
        .children(".timeline-details")
        .children(".timeline-text")
        .children(".short-text")
        .hide();
    }
  });

  $(".timeline-details-trigger-lightbox").click(function () {
    $(".timeline-lightbox-container p.date").text($(this).find(".date").text());
    $(".timeline-lightbox-container p.text").text(
      $(this).find(".long-text").text()
    );
    $(".timeline-lightbox-container img").attr(
      "src",
      $(this).find("img").attr("src")
    );
    $(".timeline-lightbox-container").show();
  });

  $(".close-timeline-lightbox").click(function () {
    $(".timeline-lightbox-container p.date").text("");
    $(".timeline-lightbox-container").hide();
    $(".timeline-lightbox-container p.text").text("");
    $(".timeline-lightbox-container img").attr("src", "");
  });
  function docReady(fn) {
    // see if DOM is already available
    if (
      document.readyState === "complete" ||
      document.readyState === "interactive"
    ) {
      // call on next available tick
      setTimeout(fn, 1);
    } else {
      document.addEventListener("DOMContentLoaded", fn);
    }
  }

  docReady(function () {
    (function () {
      if (document.getElementsByClassName("parallax-bg").length) {
        const para1 = document.getElementsByClassName("parallax-1").length;
        const para2 = document.getElementsByClassName("parallax-2").length;
        // Add event listener
        document.addEventListener("mousemove", parallax);
        const elem = document.querySelector(".parallax-bg");
        // Magic happens here
        function parallax(e) {
          let _w = window.innerWidth / 2;
          let _h = window.innerHeight / 2;
          let _mouseX = e.clientX;
          let _mouseY = e.clientY;
          let _depth1 = para1
            ? `${50 - (_mouseX - _w) * 0.01}% ${50 - (_mouseY - _h) * 0.01}%`
            : "center";
          let _depth2 = para2
            ? `${50 - (_mouseX - _w) * 0.02}% ${50 - (_mouseY - _h) * 0.02}%`
            : "center";
          let x = `${_depth2}, ${_depth1}`;
          elem.style.backgroundPosition = x;
        }
      }
    })();
  });

// Fullwidth Media Block Animate
// Check if viewport width is at least 1181px
if (window.matchMedia("(min-width: 1181px)").matches) {
  // Function to handle scroll events
  var handleScroll = function() {
    var windowHeight = $(window).height();
    var windowTop = $(window).scrollTop();
    
    // Iterate over each .animated-block element
    if($(".animated-block").length > 0) {
      $(".animated-block").each(function () {
        var element = $(this);
        var elementTop = element.offset().top + parseInt(element.attr("scroll-offset")) || 0;
        
        // Check if the element is in the viewport
        if (elementTop < windowTop + windowHeight && elementTop + element.height() > windowTop) {
          // Add animation classes to child elements if not already animated
          element.find(".media-image-container, .media-text-content-wrapper, .header-container").each(function() {
            var childElement = $(this);
            if (!childElement.hasClass("animate__animated")) {
              childElement.addClass("animate__animated " + element.attr("animation-style"));
            }
          });
        }
      });
    }
  };
  
  // Bind handleScroll to the scroll event
  $(window).on("scroll", handleScroll);
  // Bind handleScroll to the scroll event
  $(window).on("load", handleScroll);
}

  // Profile Modal
  if($(".modal")) {
    $(".modal").each(function(index) {
      $(this).find('.close').on('click', function() {
        var profId = $(this).parent().parent().parent()[0].id;
        $('#'+profId).addClass("fadeOut");
        setTimeout(function(){
          $('#'+profId).removeClass("fadeOut");
          $('#'+profId).modal("hide");
        }, 300);
      });
    });
  }

});
};