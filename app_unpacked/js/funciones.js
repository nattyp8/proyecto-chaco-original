let dictionary, esp, ing;

function httpGetJSON(url) {
	return new Promise(function(resolve, reject){
		var xobj = new XMLHttpRequest();
	    //xobj.overrideMimeType("application/json");
	    xobj.open('GET', url, true); 
	    xobj.onreadystatechange = function () {
	    	//console.log('readyState: '+xobj.readyState)
	    	//console.log('readyStatus: '+xobj.status)
	        if (xobj.readyState == 4 && xobj.status == "200") {
		        dic = JSON.parse(xobj.responseText);
		        resolve(dic)
	        }
	    };
	    xobj.send(null); 
		});
    } 

//$.getJSON('/dictionary.json', function(data){dictionary = data})

// Function for swapping dictionaries
function set_lang(langDict) {
    $("[data-translate]").html(function () {
        var key = $(this).data("translate");
        if (langDict.hasOwnProperty(key)) {
            return langDict[key].replace(/\n/g, "<br>");
            console.log(langDict[key])
        }
    });
};



var temporizador;
var tiempo = 300000;
var degradado = 5000;


/*se cambia de pantalla a los X segundos*/
temporizador = setTimeout(funcAvisa,tiempo);

function funcAvisa(){
	boton_intro();
    $("#fundido").fadeIn();

}

/*cuando se toca la pantalla, se reinicia la cuenta atrás*/
function Timeout(){
    $(window).on('click', function(){
    clearTimeout(temporizador);
    temporizador = setTimeout(funcAvisa,tiempo);
    console.log('Pantalla pulsada, reinicio de tiempo')
    });
}

//$(window).on('click', TimeoutBloste());
$(window).on('mousedown', Timeout());
$(window).on('mouseup', Timeout());




function idioma(){
    if($("#texto_idioma").text() == "LANGUAGE"){
        set_lang(ing);
        document.getElementById("img_ant").src = "css/mapas/fronteras_eng.svg";
        document.getElementById("img_front").src = "css/mapas/antecedentes_eng.svg";
        document.getElementById("img_fort").src = "css/mapas/fortines_eng.svg";
        document.getElementById("1932").src = "css/mapas/mapa_1932_eng.svg";
        document.getElementById("1933").src = "css/mapas/mapa_1933_eng.svg";
        document.getElementById("1934").src = "css/mapas/mapa_1934_eng.svg";
        document.getElementById("1935").src = "css/mapas/mapa_1935_eng.svg";
    } else{
        set_lang(esp);
        document.getElementById("img_ant").src = "css/mapas/fronteras.svg";
        document.getElementById("img_front").src = "css/mapas/antecedentes.svg";
        document.getElementById("img_fort").src = "css/mapas/fortines.svg";
        document.getElementById("1932").src = "css/mapas/mapa_1932.svg";
        document.getElementById("1933").src = "css/mapas/mapa_1933.svg";
        document.getElementById("1934").src = "css/mapas/mapa_1934.svg";
        document.getElementById("1935").src = "css/mapas/mapa_1935.svg";
    }
}

//let baseURL=location.protocol+'//'+location.hostname+(location.port ? ':'+location.port: '');
$(document).ready(function() {

  //$('#intro').siblings().hide();
  //$('#texto_intro').siblings().hide();
  $('#contenido').show();
  $('#menu').hide();  
  $("#menu").addClass("cerrar");
  $('#intro').siblings().hide();
  $('#img_ant').siblings().hide();
  console.log('/dictionary.json');
  httpGetJSON('dictionary.json').then(function(dictObj){
	// idioma inicial español
	esp = dictObj.español;
	ing = dictObj.ingles;
	set_lang(esp);
	idioma();
  });

});


function barras_32(){
	var barra = document.getElementById("slider_32"); 
	var valor = barra.value;
	if(valor == 0){
		$("#1932_texto").fadeIn();
		$("#1932_texto").siblings().fadeOut();
		$("#todo_1933").children().fadeOut();
		$("#todo_1934").children().fadeOut();
		$("#todo_1935").children().fadeOut();
		console.log("0");
	} else if(valor == 1){
		$("#25").siblings().fadeOut();
		$("#25").fadeIn();
		$("#1932_fecha_abr").fadeIn();
		console.log("1");
	} else if(valor == 2){
		$("#15").siblings().fadeOut();
		$("#1932_fecha_jun").fadeIn();
		$("#15").fadeIn();
		console.log("2");
	}else if(valor == 3){
		$("#16").siblings().fadeOut();
		$("#1932_fecha_julcar").fadeIn();
		$("#16").fadeIn();
		console.log("3");
	}else if(valor == 4){
		$("#27").siblings().fadeOut();
		$("#1932_fecha_jultol").fadeIn();
		$("#27").fadeIn();
		console.log("3");
	}else if(valor == 5){
		$("#sep").siblings().fadeOut();
		$("#1932_fecha_sep").fadeIn();
		$("#sep").fadeIn();
		console.log("4");
	} else if(valor == 6){
		$("#oct").siblings().fadeOut();
		$("#1932_fecha_oct").fadeIn();
		$("#oct").fadeIn();
		console.log("2");
	}else if(valor == 7){
		$("#nov").siblings().fadeOut();
		$("#1932_fecha_nov").fadeIn();
		$("#nov").fadeIn();
		console.log("3");
	}else if(valor == 8){
		$("#dic").siblings().fadeOut();
		$("#1932_fecha_dic").fadeIn();
		$("#dic").fadeIn();
		console.log("4");
	}
}

function barras_33(){
	var barra = document.getElementById("slider_33"); 
	var valor = barra.value;
	if(valor == 0){
		$("#1933_texto").show();
		$("#1933_texto").siblings().fadeOut();
		$("#todo_1932").children().fadeOut();
		$("#todo_1934").children().fadeOut();
		$("#todo_1935").children().fadeOut();
		console.log("0");
	} else if(valor == 1){
		$("#1933_enero").siblings().fadeOut();
		$("#1933_enero").fadeIn();
		$("#1933_fecha_ene").fadeIn();
		console.log("1");
	} else if(valor == 2){
		$("#1933_marzo").siblings().fadeOut();
		$("#1933_marzo").fadeIn();
		$("#1933_fecha_mar").fadeIn();
		console.log("2");
	}else if(valor == 3){
		$("#1933_junio").siblings().fadeOut();
		$("#1933_junio").fadeIn();
		$("#1933_fecha_jun").fadeIn();
		console.log("3");
	}else if(valor == 4){
		$("#1933_octubre").siblings().fadeOut();
		$("#1933_octubre").fadeIn();
		$("#1933_fecha_oct").fadeIn();
		console.log("3");
	}else if(valor == 5){
		$("#1933_diciembre").siblings().fadeOut();
		$("#1933_diciembre").fadeIn();
		$("#1933_fecha_dic").fadeIn();
		console.log("4");
	}else if(valor == 6){
		$("#1933_dic_arm").siblings().fadeOut();
		$("#1933_dic_arm").fadeIn();
		$("#1933_fecha_dicarm").fadeIn();
		console.log("6");
	}
}

function barras_34(){
	var barra = document.getElementById("slider_34"); 
	var valor = barra.value;
	if(valor == 0){
		$("#1934_texto").show();
		$("#1934_texto").siblings().fadeOut();
		$("#todo_1932").children().fadeOut();
		$("#todo_1933").children().fadeOut();
		$("#todo_1935").children().fadeOut();
		console.log("0");
	} else if(valor == 1){
		$("#1934_enero").fadeIn();
		$("#1934_enero").siblings().fadeOut();
		$("#1934_fecha_ene").fadeIn();
		console.log("1");
	} else if(valor == 2){
		$("#1934_marzo").fadeIn();
		$("#1934_marzo").siblings().fadeOut();
		$("#1934_fecha_mar").fadeIn();
		console.log("2");
	}else if(valor == 3){
		$("#1934_abril").fadeIn();
		$("#1934_abril").siblings().fadeOut();
		$("#1934_fecha_abr").fadeIn();
		console.log("3");
	}else if(valor == 4){
		$("#1934_mayo").fadeIn();
		$("#1934_mayo").siblings().fadeOut();
		$("#1934_fecha_may").fadeIn();
		console.log("3");
	}else if(valor == 5){
		$("#1934_julio").fadeIn();
		$("#1934_julio").siblings().fadeOut();
		$("#1934_fecha_jul").fadeIn();
		console.log("4");
	}else if(valor == 6){
		$("#1934_agosto").fadeIn();
		$("#1934_agosto").siblings().fadeOut();
		$("#1934_fecha_ago").fadeIn();
		console.log("3");
	}else if(valor == 7){
		$("#1934_septiembre").fadeIn();
		$("#1934_septiembre").siblings().fadeOut();
		$("#1934_fecha_sep").fadeIn();
		console.log("6");
	}else if(valor == 8){
		$("#1934_noviembre").fadeIn();
		$("#1934_noviembre").siblings().fadeOut();
		$("#1934_fecha_nov").fadeIn();
		console.log("8");
	}else if(valor == 9){
		$("#1934_diciembre").fadeIn();
		$("#1934_diciembre").siblings().fadeOut();
		$("#1934_fecha_dic").fadeIn();
		console.log("9");
	}
}

function barras_35(){
	var barra = document.getElementById("slider_35"); 
	var valor = barra.value;
	if(valor == 0){
		$("#1935_texto").show();
		$("#1935_texto").siblings().fadeOut();
		$("#todo_1932").children().fadeOut();
		$("#todo_1933").children().fadeOut();
		$("#todo_1934").children().fadeOut();
		console.log("0");
	} else if(valor == 1){
		$("#35_feb").siblings().fadeOut();
		$("#35_feb").fadeIn();
		$("#1935_fecha_feb").fadeIn();
		console.log("1");
	} else if(valor == 2){
		$("#35_abr").siblings().fadeOut();
		$("#35_abr").fadeIn();
		$("#1935_fecha_abr").fadeIn();
		console.log("2");
	}else if(valor == 3){
		$("#35_jun_bat").siblings().fadeOut();
		$("#35_jun_bat").fadeIn();
		$("#1935_fecha_junbat").fadeIn();
		console.log("3");
	}else if(valor == 4){
		$("#35_jun_hos").siblings().fadeOut();
		$("#35_jun_hos").fadeIn();
		$("#1935_fecha_junhos").fadeIn();
		console.log("3");
	}else if(valor == 5){
		$("#35_jul").siblings().fadeOut();
		$("#1935_jul").fadeIn();
		$("#35_fecha_jul").fadeIn();
		console.log("4");
	}
}


function showId(g) {
    var coso = $("#"+'vcp_'+g);
    var z = $("#"+g);
    let tiempo = 1000;
    console.log('cargando modal' +g);
    /*$('.moda').animate({opacity:"0"}).hide(tiempo);
    coso.animate({opacity:"1"}).show(tiempo);*/
    coso.siblings().fadeOut();
    z.siblings().css('opacity', "0.3");
    z.css('opacity', '0.7');
    coso.delay(400).fadeIn();
    $("#cabe_vcp").fadeOut();
}

function boton_intro(){
	$('#btn_inicio').css({opacity: "1"},1000);
	$('#btn_inicio').siblings().css({opacity: "0.5"},1000);
	$('#texto_intro').siblings().fadeOut();
	$('#intro').siblings().fadeOut();
	$('#texto_intro').fadeIn();
	$('#intro').fadeIn();
	vgc_fuera();
}

var myVar;


function myStopFunction() {
	clearInterval(myVar);
	console.log("parado");
}	

function boton_1932(){
	$('#mapa_1932').siblings().fadeOut();
	$('#mapa_1932').fadeIn();

	$('#slider_32').val(0);
	$("#todo_1933").children().fadeOut();
	$("#todo_1934").children().fadeOut();
	$("#todo_1935").children().fadeOut();
	$('#btn_1932').css({opacity: "1"},1000);
	$('#btn_1932').siblings().css({opacity: "0.5"},1000);

	$('#1932_texto').siblings().fadeOut();
	$('#texto_1932').siblings().fadeOut();
	$('#texto_1932').show();
	$('#1932_texto').show();
}


function boton_1933(){
	$('#mapa_1933').siblings().fadeOut();
	$('#mapa_1933').fadeIn();

	$('#slider_33').val(0);
	$("#todo_1932").children().fadeOut();
	$("#todo_1934").children().fadeOut();
	$("#todo_1935").children().fadeOut();
	$('#btn_1933').css({opacity: "1"},1000);
	$('#btn_1933').siblings().css({opacity: "0.5"},1000);

	$('#1933_texto').siblings().fadeOut();
	$('#texto_1933').siblings().fadeOut();
	$('#texto_1933').show();
	$('#1933_texto').show();
}

function boton_1934(){
	$('#mapa_1934').siblings().fadeOut();
	$('#mapa_1934').fadeIn();

	$('#slider_34').val(0);
	$("#todo_1932").children().fadeOut();
	$("#todo_1933").children().fadeOut();
	$("#todo_1935").children().fadeOut();
	$('#btn_1934').css({opacity: "1"},1000);
	$('#btn_1934').siblings().css({opacity: "0.5"},1000);
	
	$('#1934_texto').siblings().fadeOut();
	$('#texto_1934').siblings().fadeOut();
	$('#texto_1934').show();
	$('#1934_texto').show();
	//vgc_dentro();
	//animacerrar();
}

function boton_1935(){
	$('#mapa_1935').siblings().fadeOut();
	$('#mapa_1935').fadeIn();

	$('#slider_35').val(0);
	$("#todo_1932").children().fadeOut();
	$("#todo_1933").children().fadeOut();
	$("#todo_1934").children().fadeOut();
	$('#btn_1935').css({opacity: "1"},1000);
	$('#btn_1935').siblings().css({opacity: "0.5"},1000);
	
	$('#1935_texto').siblings().fadeOut();
	$('#texto_1935').siblings().fadeOut();
	$('#texto_1935').show();
	$('#1935_texto').show();
}

function vgc_dentro(){
		$("#texto").addClass("texto_vgc");
		$("#texto").removeClass("texto_info");
		$("#menu").addClass("menu_vgc");
		$("#menu").removeClass("menupp");
		$("#contenido").addClass("contenido_vgc");
		$("#contenido").removeClass("contenido");
}

function vgc_fuera(){
	$("#texto").removeClass("texto_vgc");
	$("#texto").addClass("texto_info");
	$("#menu").removeClass("menu_vgc");
	$("#menu").addClass("menupp");
	$("#contenido").removeClass("contenido_vgc");
	$("#contenido").addClass("contenido");
}

function animacerrar() {
	var lineas = document.getElementById("linea")
  lineas.classList.toggle("change");
  cerrar();
}

function tactil(){
	$('#fundido').fadeOut();
	boton_intro();
	$('#contenido').fadeIn();
	$('#comparativa').fadeIn();
	$('#menu').fadeIn();
}


function vul(){
	$("#btn_v").css("opacity", "1");
	$("#vul_ej").siblings().fadeOut();
	$("#vul_ej").fadeIn();
}	$("#btn_v").siblings().css({opacity: "0.5"},1000);

