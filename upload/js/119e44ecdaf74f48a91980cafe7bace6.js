$(function () {
    $('.joblist .job_item').on('click', function () {
        $(this).parent().siblings('.job_neirong').slideToggle()
            .parent().siblings('.joblist').children('.job_neirong').slideUp();
        $(this).parent().parent().toggleClass("j_cur");
        $(this).parent().parent().siblings('.j_cur').removeClass("j_cur");
    });
    // 默认第一条展开，不需要可以直接注释
    // $('.position_list > .p_list > .joblist:nth-child(1) .job_item').trigger('click');
});