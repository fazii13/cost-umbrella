import jQuery from 'jquery';
export const initJQueryFunctions6 = () => {
    jQuery(document).ready(function ($) {

        if ($(window).width() > 991) {
            $(function () {

                var screen_height = screen.height;
                $('.multiple-blogs-navigation-link').css({ "height": screen_height * .6 });

                var offsetPixels = ($('.costumbrella-single-blog-post-header').height() + $('.costumbrella-blog-header-search').height() + $('.menu-containe').height()) - 29;

                //LEFT SIDE
                var widthLeft = $('.costumbrella-single-post-side-slide').width();
                $(window).scroll(function () {
                    if ($(window).scrollTop() > offsetPixels) {
                        if ($(window).scrollTop() < ($('.costumbrella-single-post-main-content').height() + $('.costumbrella-blog-header-search').height() + $('.costumbrella-single-blog-post-header').height() - $('.costumbrella-single-post-side-slide').height() + 120)) {
                            $(".costumbrella-single-post-side-slide").css({
                                "position": "fixed",
                                "top": "130px",
                                "right": "inherit",
                                "width": widthLeft,
                                "height": "inherit"
                            })
                        } else {
                            $(".costumbrella-single-post-side-slide").css({
                                "position": "absolute",
                                "width": widthLeft,
                                "top": "40px",
                                "bottom": "unset",
                            });
                        }
                    } else {
                        $(".costumbrella-single-post-side-slide").css({
                            "position": "static",
                            "width": widthLeft,
                        });
                    }
                });


                // RIGHT SIDE
                var offsetPixels = ($('.costumbrella-single-blog-post-header').height() + $('.costumbrella-blog-header-search').height() + $('.menu-container').height() - 29);
                var widthRight = $('.costumbrella-single-post-side-slide-right').width();
                $(window).scroll(function () {
                    // console.log(offsetPixels);
                    // console.log($(window).scrollTop());
                    if ($(window).scrollTop() > offsetPixels) {

                        if ($(window).scrollTop() < ($('.costumbrella-single-post-main-content').height() + $('.costumbrella-blog-header-search').height() + $('.costumbrella-single-blog-post-header').height() - $('.costumbrella-single-post-side-slide-right').height() + 120)) {
                            console.log('here');
                            $(".costumbrella-single-post-side-slide-right").css({
                                "position": "fixed",
                                "top": "130px",
                                "right": "inherit",
                                "width": widthRight,
                                "bottom": "unset",
                            })
                        } else {
                            $(".costumbrella-single-post-side-slide-right").css({
                                "position": "absolute",
                                "width": widthRight,
                                "bottom": "0",
                                "top": "unset",
                            });
                        }
                    } else {
                        $(".costumbrella-single-post-side-slide-right").css({
                            "position": "static",
                            "width": widthRight
                        });
                    }
                });
            });
        }
    });
};