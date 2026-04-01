$(document).ready(function(){
    var $parallaxElements = $('.icons-for-parallax img');
    var initialPositions = [];
    $parallaxElements.each(function(index){
        initialPositions[index] = parseInt($(this).css('top')) || 0;
    });

    var $logo = $('.logo');
    var logoInitialTop = parseInt($logo.css('top')) || 0;
    var logoSpeed = 0.25; // скорость перемещения логотипа

    $(window).scroll(function() {
        var scrolled = $(window).scrollTop();

        $parallaxElements.each(function(index){
            var speed = 0.05 + index * 0.1;
            var newTop = initialPositions[index] + scrolled * speed;
            $(this).css({ top: newTop + 'px' });
        });
        // параллакс логотипа
        $logo.css({ top: logoInitialTop + scrolled * logoSpeed + 'px' });
    });
});