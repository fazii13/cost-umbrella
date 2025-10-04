import jQuery from 'jquery';
export const initJQueryFunctions10 = () => {
(function($) {

  /**
   * Initialize a Cycly (slideshow-ish) object
   */

  var Cycly = function( $el, slide_selector ) {

    // cope with the possibility of being called without `new`
    if( ! (this instanceof Cycly)) {
      return new Cycly($el);
    }

    // stop if $el isn't what we need
    if( ! (($el instanceof $) && $el.length)) {
      return void 0;
    }

    this.$el = $el;
    this.slide_selector = slide_selector;
    this.ready = false;

    var slides = $(this.slide_selector, this.$el);

    // quit quietly if there are no slides
    if( ! slides.length) {
      return void 0;
    }

    var cycl_to = this.cycl_to.bind(this);

    // handle clicks
    this.$el.on('click', '.controls a', function(e) {

      // ignore right-, ctrl-, opt-, cmd-click
      if(e.which === 2 || e.metaKey) {
        return true;
      }
      e.preventDefault();
      e.stopPropagation();

      var $link = $(this);

      // cycle by control link, if applicable
      if($link.is('.prev-link')) {
        return cycl_to('.prev');
      } else if($link.is('.next-link')) {
        return cycl_to('.next');
      } else if($link.is('.reset-link')) {
        return cycl_to(':first-child');
      }

      return cycl_to($link.attr('href')); // none of the above? cycl to the linked slide

    });

    // start on linked slide, if any
    if( ! cycl_to(location.hash)) {
      cycl_to(slides.first());
    }

  };


  /**
   * Cycle to a slide
   * `dest` may be a selector or jQuery object to cycle to
   */

  Cycly.prototype.cycl_to = function(dest) {

    // determine where we're cycling to
    var $target = ($.type(dest) === 'string') ?
      this.$el.find(this.slide_selector).filter(dest) : $(dest);

    $target = $target.eq(0); // can't cycl to more than one spot at once!

    if( ! $target.length) {
      return false; // can't cycl to an element that doesn't exist
    }

    // update controls
    this.$el.find('.controls a').removeClass('current')
      .filter('[href="#' + $target.attr('id') + '"]').addClass('current');

    var slides = this.$el.find(this.slide_selector)
      .removeClass('was-prev was-next was-current');

    var old_current = slides.filter('.current')
      .addClass('was-current').removeClass('current');

    slides.filter('.prev').addClass('was-prev').removeClass('prev');
    slides.filter('.next').addClass('was-next').removeClass('next');

    $target.addClass('current');

    // pre-cycl trigger: 
    this.$el.trigger('pre-cycl.cycly');

    // find prev element
    var prev = $target.prev(this.slide_selector);
    if( ! prev.length) {
      prev = this.$el.find(this.slide_selector).last();
    }
    prev.addClass('prev');

    // find next element
    var next = $target.next(this.slide_selector);
    if( ! next.length) {
      next = this.$el.find(this.slide_selector).first();
    }
    next.addClass('next');

    this.$el.trigger('post-cycl.cycly');

    $target.one('webkitTransitionEnd otransitionend oTransitionEnd msTransitionEnd transitionend', function() {
      slides.removeClass('was-prev was-next was-current');
    });

    // trigger a 'ready' event once first cycle is completed
    if( ! this.ready) {
      this.ready = true;
      this.$el.trigger('ready.cycly');
    }

    return true; // cyclic success!

  };


  /**
   * Convert an arguments object to an array in a manner that's
   * optimizable by V8 (i.e. not `Array.prototype.slice.call()`)
   */

  var arg_slice = function(args, initial_index) {
    var arg_array = [];
    for(var i = initial_index || 0; i < args.length; i++) {
      arg_array.push(args[i]);
    }
    return arg_array;
  };


  /**
   * Initialize a Cycly for a jQuery object,
   * or call methods on an existing Cycly object
   *
   * `$(something).cycl();` initializes
   * `$(something).cycl('to', '.next');` calls `cycly.cycl_to('.next')`
   */

  $.fn.cycl = function() {
    var args = arguments;
    $(this).each(function() {
      var cycly = $(this).data('cycly');
      if( ! cycly) {
        return $(this).data('cycly', new Cycly($(this), args[0])); // pass along slide selector
      }
      if(args[0]) {
        var method_name = 'cycl_' + args[0];
        if(method_name in cycly) {
          cycly[method_name].apply(cycly, arg_slice(args, 1));
        }
      }
    });
    return this;
  };

})(jQuery);
};