var windName = window.location.pathname;
var time = setInterval(function () {
    var m = $(".p_loopitem a").attr("href");
    if (m) {
        console.log(m);
        $(".p_loopitem a").each(function () {
            var l_m = $(this).attr("href")
            if (l_m == windName) {
                $(this).parents('.p_loopitem').addClass("active")
            }
        });
        clearInterval(time);
    }
}, 100);