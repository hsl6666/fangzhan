$(()=>{
  if(isFrontEnv()){
    $("html").attr("lang",tenant.language);
    if($("#demo").length != 0){
   	 $('.counter').countUp();
  	}
    if($(".saf-st-svg").length != 0){
    	//console.log("saf-st-svg的个数为：" + $(".saf-st-svg").length);
      const paths = $(".saf-st-svg svg *");
      paths.each((pp,p) => {
      	const l = p.getTotalLength();
        p.style.setProperty("--l", l);
        //console.log(l);
      })
    }
    var linkST = window.location.href;    
    linkST = linkST.replace(/^http:\/\/[^/]+/, "");
    if($(".p_breadcrumb").length != 0){
    	if($(".p_c_title1[href='"+ linkST +"']").length != 0){
        	$(".p_c_title1[href='"+ linkST +"']").parent().parent().addClass("active");
        }
    }
    setTimeout(()=>{
    $(".p_c_title1:contains('"+ $(".p_breadcrumbItem:last-child").prev().find("a").text() +"')").parent().parent().addClass("active");
      console.log($(".p_breadcrumbItem:last-child").prev().find("a").text());
    },1000);
  	$('.floatTop').click(function() {
      $("html,body").animate({scrollTop:0}, 500);
  	}); 
  }
})