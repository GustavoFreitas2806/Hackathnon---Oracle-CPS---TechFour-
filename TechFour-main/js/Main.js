$(document).ready(function(){
    $(window).scroll(function(){
        if(this.scrollY > 20){
            $('.navbarLDS').addClass("sticky");
        }else{
            $('.navbarLDS').removeClass("sticky");
        }
        if(this.scrollY > 500){
            $('.scroll-up-btn').addClass("show");
        }else{
            $('.scroll-up-btn').removeClass("show");
        }
    });
     $('.scroll-up-btn').click(function(){
         $('html').animate({scrollTop: 0});
     });

     var typed = new Typed(".typing", {
         strings:["a Tech Four!", "ao melhor lugar para se aprender diversidade e inclusão!"],
         typeSpeed:100,
         backSpeed:60,
         loop:true
     });
     var typed = new Typed(".typing-2", {
        strings:["A página de downloads", "aqui você encontra todo conteúdo sobre a TechFour"],
        typeSpeed:100,
        backSpeed:60,
        loop:true
    });

});

document.write("<h1>Array: "+Array02 +"</h1>");
document.write("<h1>Tamanho: "+Array02.length +"</h1>");