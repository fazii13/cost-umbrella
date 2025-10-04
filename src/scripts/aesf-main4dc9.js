
import jQuery from 'jquery';
export const initJQueryFunctions7 = () => {
jQuery(function($) {

    $(document).ready(function(){

        resizeFeeds();

    });

    $(window).resize(function () { 

        resizeFeeds();

    });

    function resizeFeeds() {


        if ($('#aesf-main-container').width() < 650 ) {
            $('.aesf-social-feeds').css('width','100%');
        } else {
            $('.aesf-social-feeds').css('width','');
        }
        
    }

})
};