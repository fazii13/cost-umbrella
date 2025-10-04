import jQuery from 'jquery';
export const initJQueryFunctions4 = () => {
jQuery( function($) {

  var slider_panels = $( '.ae-panel.ae-slider' );

  slider_panels.on( 'ready.cycly', function() {

    var panel = $( this );
    var surfaces = panel.find( '.ae-surface' );
    var controls = $( '<div />' ).addClass( 'controls' ).attr( 'role', 'presentation' )
      .html( '<a href="#" class="prev-link">' + ae_panels_strings.previous + '</a><a href="#" class="next-link">' + ae_panels_strings.next + '</a>' );
    var surface_links = $( '<ul />' ).addClass( 'surfaces' );

    surfaces.each( function() {

      var this_surface_link = $( '<a />' ).attr( 'href', '#' + $( this ).attr( 'id' ) );
      if ( $( this ).is( '.current' ) ) {
        this_surface_link.addClass( 'current' );
      }
      $( '<li />' ).append( this_surface_link ).appendTo( surface_links );

    } );

    surface_links.appendTo( controls );
    controls.insertBefore( surfaces.eq( 0 ) );

    panel.addClass( 'anim8' );

    // when a user clicks the background of a "constrained" panels,
    // they probably want to advance to the next slide
    if ( panel.is( '.ae-panel-constrain-fit' ) ) {
      panel.click( function( e ) {
        e.preventDefault();
        panel.cycl( 'to', '.next' );
      } ).on( 'mousedown', function( e ) {
        e.preventDefault();
      } );
    }

    // handle swipe events
    panel.hammer()
    .on( 'swipeleft', function( e ) {
      panel.cycl( 'to', '.next' );
    } )
    .on( 'swiperight', function( e ) {
      panel.cycl( 'to', '.prev' );
    } );
  });

  // only one slider? navigate with arrow keys
  if ( slider_panels.length === 1 ) {
    $( document ).keyup( function( e ) {
      if ( e.which === 37 ) {
        slider_panels.cycl( 'to', '.prev' );
      } else if ( e.which === 39 ) {
        slider_panels.cycl( 'to', '.next' );
      }
    } );
  }

  slider_panels.cycl( '.ae-surface' );

} );
};
