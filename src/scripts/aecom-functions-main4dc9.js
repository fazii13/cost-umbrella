import jQuery from 'jquery';
export const initJQueryFunctions5 = () => {

    jQuery(document).ready(function ($) {


        jQuery('#msp-loading').hide();

        $('.search-filter-btn').removeClass('active');
        var visible_results = 12;
        var param_string = document.location.search.substring(1);

        if (param_string != '') {

            var param_array = param_string.split('&');
            $.each(param_array, function (key, value) {
                filter_value = value.split('=');
                titleToFilter(filter_value);
            });

        }

        $('#filterset').val(param_string);

        ifNoResultPoject();

        $('.filter-trigger').click(function () {
            console.log($(this).text());
            filter_id = this.id;
            filter_type = $(this).attr('type');
            var path = document.location.pathname;
            if (~path.indexOf('projects/index.html')) {
                path = 'projects/index.html'
            }
            var url = document.location.origin + path + "?" + filter_type + "=" + filter_id;
            document.location = url;
        });

        $(".search-results-item").slice(0, 12).show();
        $(".show-more-search-results").on('click', function (e) {
            e.preventDefault();
            $(".search-results-item:hidden").slice(0, 12).slideDown();
            // if ($(".search-results-item:hidden").length == 0) {
            //     $("#load").fadeOut('slow');
            // }
            // $('html,body').animate({
            //     scrollTop: $(this).offset().top
            // }, 1500);
            visible_results = visible_results + 12;
            if (visible_results >= $('.search-results-item').length) {
                $('.search-results-actions').hide();
                visible_results = $('.search-results-item').length;
            }

            $('.search-items-visible').html(visible_results);
        });

        $('.search-filter-btn').click(function () {
            $('.search-filter-btn').removeClass('active');
            $(this).addClass('active');
            var post_type = "&post_type=" + $(this).val();
            var s = $('#search-input').val().replace(' ', '+');
            var url = $('#costumbrella-main-menu').attr('site-url') + "/?s=" + s + post_type;
            document.location = url;
        });

        var search_filter_type = document.location.search.split('post_type=')[1];
        $('.search-' + search_filter_type).addClass('active');
        $('.search-results-wrapper').show();

        // PR SCRIPTS
        var pr_per_page_count = 35;
        var all_pr_count = parseInt($('#press-releases-list-count').attr('listcount'));

        $('#pr-all-pages').html((Math.ceil(all_pr_count / pr_per_page_count)));
        var active_page = parseInt($('#pr-current-page').html());
        var last_page = Math.ceil(all_pr_count / pr_per_page_count);

        if (active_page == 1) {
            $('#pr-prev-btn').hide();
        }

        if (active_page == last_page) {
            $('#pr-next-btn').hide();
        }

        $('#pr-next-btn').click(function () {
            var pr_ooffset = pr_per_page_count;
            first_trim = document.location.search.split("&");
            var i;
            for (i = 0; i < first_trim.length; i++) {
                if (~first_trim[i].indexOf('ofstwqq')) {
                    pr_ooffset = parseInt(first_trim[i].split("=")[1]) + pr_per_page_count;
                }
            }
            addParamsURL('ofstwqq', pr_ooffset, false);
        });

        $('#pr-prev-btn').click(function () {
            var pr_ooffset = pr_per_page_count;
            first_trim = document.location.search.split("&");
            var i;
            for (i = 0; i < first_trim.length; i++) {
                if (~first_trim[i].indexOf('ofstwqq')) {
                    pr_ooffset = parseInt(first_trim[i].split("=")[1]) - pr_per_page_count;
                }
            }
            addParamsURL('ofstwqq', pr_ooffset, false);
        });

        $('.pr-filter-trigger').click(function () {
            var param = $(this).attr('type');
            var id = this.id;
            addParamsURL(param, id, true);
        });


    });

    function addParamsURL(param, value, remove_offset) {
        if (document.location.search == "") {
            url = document.location.href + "?" + param + "=" + value;
        } else {
            first_trim = document.location.search.substring(1);
            second_trim = first_trim.split("&");
            new_param_array = [];
            var i;
            for (i = 0; i < second_trim.length; i++) {

                if (!~second_trim[i].indexOf(param)) {
                    if (remove_offset == true) {
                        if (!~second_trim[i].indexOf('ofstwqq')) {
                            new_param_array.push(second_trim[i]);
                        }
                    } else {
                        new_param_array.push(second_trim[i]);
                    }
                }
            }
            new_params = new_param_array.join("&") + "&" + param + "=" + value;
            url = document.location.origin + document.location.pathname + "?" + new_params;
        }
        // console.log(url);
        document.location = url;
    }

    function ifNoResultPoject() {
        filterset_value = jQuery('#filterset').attr('value');
        if (filterset_value == 'pno=1') {
            jQuery('.return-message').html('<p>There are currently no results that match these search criteria. We welcome you to explore some of our work around the globe.</p>');
        }

        jQuery(".msp-grid-container").show()
    }

    function titleToFilter(filter_value) {
        // console.log('FIND ME');
        // console.log(filter_value);
        if (filter_value[0] == 'yrwqq' || filter_value[0] == 'typeswqq') {
            jQuery('.' + filter_value[0]).append(' : <span style="font-size: 14px;">' + translateString(capitalize_Words(filter_value[1])) + '</span>');
        } else {
            jQuery.post({
                url: '/wp-admin/admin-ajax.php',
                data: {
                    'action': 'title_to_filter',
                    'id': filter_value[1],
                    'filter': filter_value[0]
                },
                success: function (response) {
                    jQuery('.' + filter_value[0]).append(' : <span style="font-size: 14px;">' + response + '</span>');
                },
                error: function (errorThrown) {
                    console.log(errorThrown)
                }
            })
        }
    }

    function capitalize_Words(str) {
        return str.replace(/\w\S*/g, function (txt) { return txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase(); });
    }

    function showMoreMSP(post_type, site_id) {
        jQuery('#msp-loading').show();
        filter_value = jQuery('#filterset').val();
        if (filter_value != '' && filter_value != 'pno=1') {
            filter_array = filter_value.split('wqq=');
        } else {
            filter_array = 0;
        }

        var all_posts = [];

        jQuery('.msp-grid-item').each(function () {
            all_posts.push(jQuery(this).attr('postid'));
        });

        jQuery.post({
            url: '/wp-admin/admin-ajax.php',
            data: {
                'action': 'show_more_msp',
                'post_type': post_type,
                'all_posts': all_posts.join(','),
                'filter_value': filter_array,
                'site_id': site_id
            },
            success: function (response) {
                jQuery('#msp-loading').hide();
                jQuery('#msp-grid').append(jQuery.parseJSON(response).items);
                if (jQuery.parseJSON(response).count < 12) {
                    jQuery('.show-more').hide();
                }
            },
            error: function (errorThrown) {
                console.log(errorThrown)
            }
        });
    }
};