import jQuery from 'jquery';
export const initJQueryFunctions9 = () => {
    jQuery(function ($) {
        // getSearchFunction();
        getcostumbrellaSearch();
        addLogoToMenu();
        addLangSwitcher();
        addLogoToMobileMenu();
        //addHighContrastToggle();

        // var search_open = false;

        // $( ".search-icon" ).click(function() {
        //     if (search_open == false) {
        //         $( ".mega-menu-search-form .input" ).css( "width", "150px" );
        //         $( ".mega-menu-search-form" ).css( "border", "solid" );
        //         search_open = true;
        //     } else {
        //         $( ".mega-menu-search-form .input" ).css( "width", "0px" );
        //         $( ".mega-menu-search-form" ).css( "border", "none" );
        //         search_open = false;
        //     }
        // });

        $(".costumbrella-search-button").click(function () {
            $(".search-dropdown").toggleClass("show-costumbrella-search");
            $(".costumbrella-search-button").toggleClass("active");
        });

        $('.costumbrella-sub-global-menu-toggle').click(function () {
            $('.costumbrella-sub-global-menu').slideToggle();
            $('.costumbrella-sub-global-menu-toggle').toggleClass('costumbrella-sub-global-menu-toggle-active');
        });

        function mobileLangSwitcher() {
            var ww = document.body.clientWidth;
            if (ww < 1200) {
                $('#lang-switcher').addClass('mobile-lang-switcher');
            } else if (ww >= 1200) {
                $('#lang-switcher').removeClass('mobile-lang-switcher');
            };
        };

        $(document).ready(function () {
            // Handler for .ready() called.
            $('#lang-switcher a').on('mouseover', function () {
                if ($('.search-dropdown').hasClass('show-costumbrella-search')) {
                    $('.search-dropdown').removeClass('show-costumbrella-search');
                }
                if ($('.costumbrella-search-button').hasClass('active')) {
                    $('.costumbrella-search-button').removeClass('active');
                }
            });

            //Fire it when the page first loads:
            mobileLangSwitcher();

            $('#lang-switcher.mobile-lang-switcher').on('click', function () {
                $('#lang-switcher.mobile-lang-switcher .mega-sub-menu').toggleClass('collapse-mobile-switcher');
            });


        });

        $(window).resize(function () {
            mobileLangSwitcher();
            $('#lang-switcher.mobile-lang-switcher').on('click', function () {
                $('#lang-switcher.mobile-lang-switcher .mega-sub-menu').toggleClass('collapse-mobile-switcher');
            });
        });

        function getCookie(name) {
            var dc = document.cookie;
            var prefix = name + "=";
            var begin = dc.indexOf("; " + prefix);
            if (begin == -1) {
                begin = dc.indexOf(prefix);
                if (begin != 0) return null;
            }
            else {
                begin += 2;
                var end = document.cookie.indexOf(";", begin);
                if (end == -1) {
                    end = dc.length;
                }
            }
            return decodeURI(dc.substring(begin + prefix.length, end));
        }

        var intervalForTranslationJS = window.setInterval(function () {
            if (getCookie('cc-settings') !== null) {
                if (localStorage.getItem("translationJSON") === null) {
                    $.getJSON(window.location.origin + '/translation.json', function (result) {
                        localStorage.setItem("translationJSON", JSON.stringify(result));
                    });
                    clearInterval(intervalForTranslationJS);
                }
            } else {
                if (localStorage.getItem("translationJSON") !== null) {
                    localStorage.removeItem("translationJSON");
                }
            }
        }, 1000);
    });

    function translateString(string = null) {
        if (string == null)
            return '';

        if (localStorage.getItem('translationJSON') === null) {
            var translationJSON = '{}';
        } else {
            var translationJSON = localStorage.getItem('translationJSON');
        }
        var translation = JSON.parse(translationJSON);
        if (typeof translation[string] != 'undefined' && jQuery('#costumbrella-main-menu').attr('theme-language') != '') {
            return translation[string][0][jQuery('#costumbrella-main-menu').attr('theme-language')];
        }
        return string;


    }

    function getSearchFunction() {

        var mega_menu_search = "<li class='mega-menu-search-icon mega-menu-item mega-menu-item-type-custom mega-menu-item-object-custom mega-align-bottom-left mega-menu-flyout'>";
        mega_menu_search += "<li>";
        mega_menu_search += "<form method='get' action='" + escapeHtmlAttribute(window.location.origin) + "' class='mega-menu-search-form'>";
        mega_menu_search += "<input class='input' type='text' name='s' placeholder='Search'>";
        mega_menu_search += "<input class='submit' type='submit' value='submit'>";
        mega_menu_search += "<span class='search-icon global-search-icon'></span>";
        mega_menu_search += "</form>";
        mega_menu_search += "</li>";

        jQuery('#mega-menu-mega-menu, #mega-menu-single-country-menu').append(mega_menu_search);
    }

    function getcostumbrellaSearch() {
        placeholder = translateString('Search by keyword');
        var action = document.querySelector('#costumbrella-main-menu').getAttribute('site-url');
        var mega_menu_search = "<li class='mega-menu-search-icon mega-menu-item mega-menu-item-type-custom mega-menu-item-object-custom mega-align-bottom-left mega-menu-flyout'>";
        mega_menu_search += "<span class='search-icon global-search-icon costumbrella-search-button'></span>";
        mega_menu_search += "<div class='search-dropdown'>";
        mega_menu_search += "<form method='get' action='" + action + "' class='mega-menu-search-form'>";
        mega_menu_search += "<input class='input' type='text' name='s' placeholder='" + placeholder + "'>";
        mega_menu_search += "<button class='submit-search' type='submit'></button>";
        mega_menu_search += "</form>";
        mega_menu_search += "</div>";
        mega_menu_search += "</li>";

        jQuery('#mega-menu-mega-menu, #mega-menu-single-country-menu').append(mega_menu_search);
    }

    // String escape function to prevent XSS attacks
    function escapeHtmlAttribute(value) {
        return value.replace(/["'&<>]/g, function (char) {
            switch (char) {
                case '"':
                    return "&quot;";
                case "'":
                    return "&#x27;";
                case "&":
                    return "&amp;";
                case "<":
                    return "&lt;";
                case ">":
                    return "&gt;";
                default:
                    return char;
            }
        });
    }

    function addLangSwitcher() {
        var translations = document.querySelector('#costumbrella-main-menu').getAttribute('translations');
        var siteAlias = document.querySelector('#costumbrella-main-menu').getAttribute('site-alias');
        if (translations == "none" || siteAlias == "none" || translations == null) {
            return false;
        }
        var translationsArray = translations.split("$$");
        var mega_menu_lang_switcher = "<li id='lang-switcher' class='mega-menu-lang-switcher mega-menu-item mega-menu-item-type-custom mega-menu-item-object-custom mega-align-bottom-left mega-menu-flyout'>";
        mega_menu_lang_switcher += "<a class='mega-menu-link lazy-loaded' tabindex='0' aria-haspopup='true' aria-expanded='false' role='button'><i class='fas fa-globe'></i>" + siteAlias + "</a>";
        mega_menu_lang_switcher += "<ul class='mega-sub-menu'>";
        mega_menu_lang_switcher += "<li class='mega-menu-item mega-menu-item-type-custom mega-menu-item-object-custom'><a class='mega-menu-link lazy-loaded' href='" + translationsArray[2] + "'><i class='fas fa-globe'></i>" + translationsArray[0] + "</a></li>";
        mega_menu_lang_switcher += "</ul>";
        mega_menu_lang_switcher += "</li>";

        jQuery('#mega-menu-mega-menu, #mega-menu-single-country-menu').append(mega_menu_lang_switcher);
    }

    function addLogoToMenu() {
        var siteURL = document.querySelector('#costumbrella-main-menu').getAttribute('site-url');
        var home_url = document.querySelector('#costumbrella-main-menu').getAttribute('home-url');
        var svg_logo = "<svg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' viewBox='0 0 240 55' xmlns:v='https://vecta.io/nano'><title>costumbrella Logo</title><path d='M29.8 14.2h.1l3.8 18.1H22.2l7.6-18.1zM24.6 1.8L0 54h13.1l4.3-10.2h18.8L38.3 54h12.4l-12-52.2H24.6zM86 34H53.8l1.8-12.1h32.3L86 34zm7.5-20.1H56.8l1.8-12.1h36.7l-1.8 12.1zm-4.2 27.9H52.6L50.8 54h36.7l1.8-12.2z' fill='#231f20'/><defs><path id='A' d='M0 .8h239.9V55H0z'/></defs><clipPath id='B'><use xlink:href='#A'/></clipPath><g fill='#231f20'><path d='M129.7 40.6c-3.5 1.6-8.7 1.9-11.3 1.9-8.3 0-13.7-5.6-13.5-14 .3-8.8 7-15.2 16.1-15.2 4.3 0 8.1 1.4 11.5 4.3L135 5.1C129.8 2 125.5.8 120 .8c-15 0-27.4 12.5-28 28.3-.5 15.3 9.4 26 24.1 26 2.6 0 8.1-.3 11.6-1.9l2-12.6zm39.8-10.9c1.9-8.8-1.4-15.7-8.1-17.1-7.3-1.5-14 4.1-16 13.4-1.9 8.8 1.4 15.7 8.1 17.1 7.3 1.5 14-4.1 16-13.4M160.9.9c14 1 22.6 12.4 21 27.5-1.6 15.7-14.2 27.3-28.5 26.3-14-1-22.6-12.4-21-27.5C134 11.5 146.7-.1 160.9.9' clip-path='url(#B)'/><path d='M227.2 1.8l-15.1 29.4L206 1.8h-11.7L178.1 54H191l8.9-30.6 5.5 30.6h6.6l15.3-30.6-.2 30.6h12.8L239 1.8z'/></g></svg>";
        var mega_menu_logo = "<li class='costumbrella-logo'>";
        mega_menu_logo += "<a aria-label='costumbrella Logo' href='" + home_url + "' id='costumbrella-logo'>" + svg_logo + "</a>";
        mega_menu_logo += "</li>";

        jQuery('#mega-menu-mega-menu, #mega-menu-single-country-menu').prepend(mega_menu_logo);
    }

    function addLogoToMobileMenu() {
        var home_url = document.querySelector('#costumbrella-main-menu').getAttribute('home-url');
        var svg_logo = "<svg xmlns='http://www.w3.org/2000/svg' xmlns:xlink='http://www.w3.org/1999/xlink' viewBox='0 0 240 55' xmlns:v='https://vecta.io/nano'><path d='M29.8 14.2h.1l3.8 18.1H22.2l7.6-18.1zM24.6 1.8L0 54h13.1l4.3-10.2h18.8L38.3 54h12.4l-12-52.2H24.6zM86 34H53.8l1.8-12.1h32.3L86 34zm7.5-20.1H56.8l1.8-12.1h36.7l-1.8 12.1zm-4.2 27.9H52.6L50.8 54h36.7l1.8-12.2z' fill='#231f20'/><defs><path id='A' d='M0 .8h239.9V55H0z'/></defs><clipPath id='B'><use xlink:href='#A'/></clipPath><g fill='#231f20'><path d='M129.7 40.6c-3.5 1.6-8.7 1.9-11.3 1.9-8.3 0-13.7-5.6-13.5-14 .3-8.8 7-15.2 16.1-15.2 4.3 0 8.1 1.4 11.5 4.3L135 5.1C129.8 2 125.5.8 120 .8c-15 0-27.4 12.5-28 28.3-.5 15.3 9.4 26 24.1 26 2.6 0 8.1-.3 11.6-1.9l2-12.6zm39.8-10.9c1.9-8.8-1.4-15.7-8.1-17.1-7.3-1.5-14 4.1-16 13.4-1.9 8.8 1.4 15.7 8.1 17.1 7.3 1.5 14-4.1 16-13.4M160.9.9c14 1 22.6 12.4 21 27.5-1.6 15.7-14.2 27.3-28.5 26.3-14-1-22.6-12.4-21-27.5C134 11.5 146.7-.1 160.9.9' clip-path='url(#B)'/><path d='M227.2 1.8l-15.1 29.4L206 1.8h-11.7L178.1 54H191l8.9-30.6 5.5 30.6h6.6l15.3-30.6-.2 30.6h12.8L239 1.8z'/></g></svg>";
        var mobile_menu_logo = "<a href='" + home_url + "' class='costumbrella-logo-mobile'>" + svg_logo + "</a>";

        jQuery('.mega-menu-toggle .mega-toggle-blocks-left').prepend(mobile_menu_logo);
    }


    function addHighContrastToggle() {

        var mega_menu_search = "<li class='mega-menu-high-contrast mega-menu-item mega-menu-item-type-custom mega-menu-item-object-custom mega-align-bottom-left mega-menu-flyout'>";
        mega_menu_search += "<button id='high-contrast-toggle'>";
        mega_menu_search += "<span>Toggle High Contrast</span>";
        mega_menu_search += "<i class='fas fa-low-vision'></i>";
        mega_menu_search += "</button>";
        mega_menu_search += "</li>";

        jQuery('#mega-menu-mega-menu').append(mega_menu_search);
    }
};