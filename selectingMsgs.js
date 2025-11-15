var cl = clientMsgWrapper.contextmenu(function(){
  //chtG_msgSettingCont.slideDown(500)
  alert()
  
  $(".chtG_headerContainer,.chtG_msgNav_cont").slideToggle();
//clientMsgWrapper.css("background","#202023");

$(".chtG_clientMsg_inputCheck").show();

for(var i=0; i<$(".chtG_clientMsg_inputCheck").length; i++) {
  
$(".chtG_clientMsg_inputCheck")[i].disabled = false; 
  
}

$(".clientMsgWrapper").off("dblclick")

$(this).css("backgroun-color","blue");

//chtG_clientMsg_inputCheck[chtG_clientMsg_labelNo].attr("checked")

/*$(".clientMsgWrapper").click(function(){

//chtG_msgNav_counterArr =1;

if($(this).css("background")=="transparent") {

  $(this).css("background","#202023");
  
 // chtG_msgNav_counterArr=0;
}

else {
  
$(this).css("background","transparent");
}
  
})*/
 
}) 