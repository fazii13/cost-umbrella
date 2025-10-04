acf.add_filter('color_picker_args', function (args, field) {

    // do something to args
    args.palettes = ['#009A9B', '#00353E', '#AECC53', "#68B345", "#E52713", "#BCCF00"]


    // return
    return args;

});