$(".submit").on("click", function() {
   
//date   
   chtG_clientMsg_labelNo_counter++; 
 var chtG_clientMsg_labelDate = $("<div class='chtG_clientMsg_labelDate'></div>")
 var chtG_clientMsg_labelDate_span = $("<span class='chtG_clientMsg_labelDate_span'></span>") 
chtG_clientMsg_labelDate.append(chtG_clientMsg_labelDate_span) 

 
 var chtG_clientMsg_label_systemDate = new Date();
 
 var chtG_clientMsg_label_systemDate_year = chtG_clientMsg_label_systemDate.getFullYear();
 
 var chtG_clientMsg_label_systemDate_month = chtG_clientMsg_label_systemDate.getMonth();
 
 var monthArr = ["January","February","March","April","May","June","July","August","September","October","November","December"];
 
 var chtG_clientMsg_label_systemDate_day = chtG_clientMsg_label_systemDate.getDay();
 
 var dayArr = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"]
 
 var chtG_clientMsg_label_systemDate_date = chtG_clientMsg_label_systemDate.getDate();
 
 
 
 
 
 
 if(dd !== chtG_clientMsg_label_systemDate_day) {
   chtG_clientMsg_labelDate.show();

 chtG_clientMsg_labelDate_span.text(dayArr[chtG_clientMsg_label_systemDate_day]+" "+monthArr[chtG_clientMsg_label_systemDate_month]+" "+chtG_clientMsg_label_systemDate_date+" "+chtG_clientMsg_label_systemDate_year);
 dd = chtG_clientMsg_label_systemDate_day
localStorage.setItem("dd",JSON.stringify(dd))
 }
else {
  chtG_clientMsg_labelDate.hide()
} 
  
var cont = $("<label class='chtG_clientMsg_label'>");  
  
var chtG_clientMsg_label_idCont = $("<i style='display:none;'></i>") 
var chtG_clientMsg_label_id = Math.floor(Math.random() * (999999- 000000)) + 000000;
      
 chtG_clientMsg_label_idCont.append(chtG_clientMsg_label_id)
 
cont.attr({"id":"a"+chtG_clientMsg_label_id});


 
 var chtG_clientMsg_inputCheck = $("<input type ='checkbox' class='chtG_clientMsg_inputCheck' disabled />");
 
var chtG_clientMsg_removeCheck = $("<input type ='checkbox' class='chtG_clientMsg_removeCheck' disabled />"); 
 
    
   var chtG_clientMsg_inputCheck_counter=0;
   
var chtG_clientMsg_removeCheck_counter = 0;

/* remove input check if I want to remove a hidden message*/

$(".chtG_msgNav_back,.chtG_send").click(()=>{

for(var i = 0; i<$(".chtG_clientMsg_inputCheck").length;i++) {
$(".chtG_clientMsg_inputCheck")[i].checked=false;



$(".chtG_msgNav_counter").html(0);
//$(".chtG_clientMsg_inputCheck").trigger("change");
chtG_clientMsg_inputCheck_counter--;
    chtG_clientMsg_label.css("background-color","transparent");

chtG_clientMsg_hideArr = [];

 //  chtG_clientMsg_labelArr.pop(chtG_clientMsg_label);
    $(".chtG_msgNav_counter").html(chtG_clientMsg_hideArr.length);

}

})


   
$(".chtG_msgLock").click(()=>{
  



   
   if(chtG_pin == null) {
     
     $(".chtG_pinAuth_cont").slideDown(500);
     


     
   }
   
else {   
  
 // clientMsgWrapper[j].hide();
 chtG_clientMsg_lockArr.forEach(function (val,i,arr){
   
 val.show();
 })
 
 
chtG_clientMsg_lock_Hidearr.forEach(function(val,i,arr) {
  
val.hide(500);

})




//chtG_clientMsg_labelArr will be deleted by default but i need the value to hide the messages so that I can access it in textara


      

//$(".chtG_clientMsg_inputCheck").checked=false;
//$(".chtG_msgNav_counter").html(0);
//$(".chtG_clientMsg_inputCheck").trigger("change");

//chtG_clientMsg_labelArr.splice(0,chtG_clientMsg_labelArr.length)

$(".chtG_msgNav_counter").html(chtG_clientMsg_labelArr.length)            
}    
  
 
 





       
   })
  
    
    var poll_questionInput = $(".poll_questionBox input") 
 
 var wrapper = $("<div class='clientMsgWrapper poll_wrapper wrapper'>");
 
    //reactions for chtG
   
  var chtG_reactionsCont = $('<div class="chtG_reactionsCont"></div>');

 var chtG_reactionsBtn = $('<button>❣️</button><button>😯</button><button> 😂 </button><button>💕</button><button>🌹</button> <button>🔥</button> <button>💧</button> <button>😡</button>');
 
 $(".chtG_reactionsCont").css("display","none");
 chtG_reactionsCont.append(chtG_reactionsBtn);

chtG_reactionsCont.children().click(function() {
 // ////($(this).text())
 
 
 chtG_clientMsg_reaction.show(700)
  chtG_clientMsg_reaction.text($(this).text());
  
  
  chtG_clientMsg_seenStatus.hide(500)


var storedLabel_msgArr_counter = $(this).parent(".chtG_reactionsCont").siblings(".poll_wrapper").children(".dummy_clientMsg").children(".storedLabel_msgArr_counter").text();

//storedLabel_msgArr[storedLabel_msgArr_counter3]


storedLabel_msgArr[storedLabel_msgArr_counter].rcnVal = $(this).text();

////(storedLabel_msgArr[storedLabel_msgArr_counter-1].rcnVal)

storedLabel_msgArr[storedLabel_msgArr_counter].rcnVal_id = chtG_clientMsg_label_id;

//storedRxnVal_arr.push({"storedRcnVal":$(this).text(),"storedRxnId":chtG_clientMsg_label_id});
socket.emit("rxnVal",{rcnVal:$(this).text(),rxnId:chtG_clientMsg_label_id})  
 

localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr));
chtG_reactionsCont.hide(); 
  
})




//reactions for chtG end


   
   
   var chtG_clientMsg_labelNo = chtG_clientMsg_labelNo_counter;
   
 cont.append(chtG_clientMsg_label_idCont,chtG_clientMsg_inputCheck,chtG_clientMsg_removeCheck,wrapper,chtG_reactionsCont);
 
 
 
 var pollMsg_parent = $(`<div class="pollMsg_parent dummy_clientMsg" style="min-width:200px;">`);
  

var clientMsgX_down;
var clientMsgY_down;

cont.on("touchstart",function(e) {
 clientMsgX_down = e.touches[0].clientX;
 
 clientMsgY_down = e.touches[0].clientY
  
  
})

 cont.on("touchmove",function idFxn(e) {
   
  if(!clientMsgX_down || !clientMsgY_down) {
    return;
  }
   
 var clientMsgX_up = e.touches[0].clientX;
 
var clientMsgY_up = e.touches[0].clientY;

var xDiff = clientMsgX_down - clientMsgX_up;

var yDiff = clientMsgY_down- clientMsgY_up

if(Math.abs(xDiff) > Math.abs(yDiff)) {
 
 if(xDiff<0) {


$(".dummy_reply").show(500)


$(".chtG_headerContainer,.chtG_txtArea_container").show();

$(".dummy_replyMsg").html(`<div style='font-weight:bolder;'><i class = 'fa fa-bar-chart' style='color:grey;font-weight:bolder;'></i>${pollMsg_title.text()}</div>`) 
   
cont.css("margin-right",xDiff+"px")   

$(".chtG_txtArea").focus()

chtG_clientMsg_replyMsg_id = chtG_clientMsg_label_id;

return chtG_clientMsg_replyMsg_id;

 }
 
else  {
//left
//////()

$(".chtG_txtArea").focus();

 test3 = $(this).children(".clientMsgWrapper").children(".pollMsg_parent").children(".clientMsg")

 edit3 = $(this).children(".clientMsgWrapper").children(".pollMsg_parent").children(".chtG_clientMsg_edit")

storedEdit_label_msgArr_counter3 = $(this).children(".clientMsgWrapper").children(".pollMsg_parent").children(".storedLabel_msgArr_counter").text()


id3 = $(this).attr("id")

$(".chtG_txtArea").html(test3.html());

$(".edit").show();


$(".chtG_txtArea").keyup(function(){

if($('.edit').css("display")!=="none") {
if($(this).html()==test3.html())  {
  
$(".chtG_editSend").hide()  
  
}
  
  
else {
  
$(".chtG_editSend").show()  
  
}  
}

})






}







}

else {
  if (yDiff>0) {
  
chtG_reactionsCont.slideDown(300);

cont.css("margin-top","-10px")

//chtG_clientMsg_seenStatus.slideDown(300);

var s = setTimeout(()=>{
 chtG_reactionsCont.slideUp(800)
//chtG_clientMsg_seenStatus.slideUp(800);


},3000)

}

else {
chtG_reactionsCont.slideUp(800)
//chtG_clientMsg_seenStatus.slideUp(800)

}
}

   
 })

cont.on("touchend",function(e) {
 
cont.css({"margin-top":"10px","margin-right":"2px"}) 
 
 
})
 
 
 
 var chtG_clientMsg_reaction = $("<div class='chtG_clientMsg_reaction'></div><br />")

var chtG_clientMsg_replyMsg = $("<div class='chtG_clientMsg_replyMsg'><b style='color:green;'> Reply to > </b><b style='color:red;text-align:left;'>Ade</b><br /></div>")
 
 var chtG_clientMsg_replyMsg_content = $( "<a style='text-decoration:none;' href='#'><i style='opcity:1;' class='chtG_clientMsg_replyMsg_content'></i></a>")
 
 chtG_clientMsg_replyMsg.append(chtG_clientMsg_replyMsg_content)
 
 chtG_clientMsg_replyMsg_content.click(function (){
   ////($(this).attr("href"))
 })
 
chtG_clientMsg_reaction.click(function() {
  $(this).hide(500);
 // chtG_clientMsg_seenStatus.hide(500)
}) 
 
var chtG_clientMsg_seenStatus = $("<div class='chtG_clientMsg_seenStatus'>Seen</div>") 
 
 var clientMsg = $('<div  class="clientMsg allParent"></div>');
 
 //var chtG_clientMsg_timeCont = $("<div class='chtG_clientMsg_timeCont'></div>");
 
 
 var chtG_clientMsg_timeDate = new Date();
 
 var chtG_clientMsg_timeDate_hr = chtG_clientMsg_timeDate.getHours();
 
 var chtG_clientMsg_timeDate_mn = chtG_clientMsg_timeDate.getMinutes();


 var chtG_clientMsg_timeDate_s = chtG_clientMsg_timeDate.getSeconds();
 
var chtG_clientMsg_timeDate_ms = chtG_clientMsg_timeDate.getMilliseconds(); 
 

var chtG_clientMsg_timeDate_month = chtG_clientMsg_timeDate.getMonth()+1; 

var chtG_clientMsg_timeDate_year = chtG_clientMsg_timeDate.getUTCFullYear(); 

//get the Disappearing time
let disapperingTime = parseInt(chtG_settingsJson.disappear);


let currentTime = new Date();
let disappearingTime = parseInt(chtG_settingsJson.disappear);
let targetTime = new Date(currentTime.getTime());
targetTime.setDate(currentTime.getDate() + disappearingTime);

let process = targetTime.toISOString();




// When adding a message
  if (chtG_settingsJson.disappear > 0) {
    const disappearTime = Date.now() + chtG_settingsJson.disappear;
    chtG_disappearingMsg_arr.push({ "par": chtG_clientMsg_label_id, "nex": Date.parse(process)});
    localStorage.setItem("chtG_disappearingMsg_arr", JSON.stringify(chtG_disappearingMsg_arr));
  }


// When page loads



//save in local storage

 

// Function to add message to disappearing queue




// Function to remove message from stored messages


// Initialize interval to check for expired messages


 
 if(chtG_clientMsg_timeDate_mn < 10) {
   
 chtG_clientMsg_timeDate_mn = "0"+chtG_clientMsg_timeDate_mn;
   
 }
 

 

 var storedLabel_msgArr_counter3 = $("<sup class='storedLabel_msgArr_counter'></sup>");
 
 storedLabel_msgArr_counter3.text(storedLabel_msgArr_counter)
 
 var chtG_clientMsg_time = $("<sub class='chtG_clientMsg_time'></sub>")
 
 chtG_clientMsg_time.text(chtG_clientMsg_timeDate_hr+":"+chtG_clientMsg_timeDate_mn)
 
 
 
// chtG_clientMsg_timeCont.append(chtG_clientMsg_time);
 
// clientMsg.html($(".chtG_txtArea").html());
 


 

//off some events



var chtG_clientMsg_lockCont = $(`<div class="chtG_clientMsg_lockCont"><input class="child1" maxlength="1"  placeholder="1" /><input class="child2" maxlength="1" placeholder="2" id="0" /><input class="child3" maxlength="1" placeholder="3" id="1"/><input class="child4" maxlength="1" placeholder="4" id="2"/><input class="child5" maxlength="1" placeholder="5" id="3"/><input class="child6" maxlength="1" placeholder="6" id="4"/></div>`);
 


$(chtG_clientMsg_lockCont).children("input").on("keyup",function(){
  
var eq = $(this).attr("placeholder")

var parent =$(this).parent(".chtG_clientMsg_lockCont").parent(".poll_wrapper").parent().attr("id")



  if($(this).val().length>=1) {
    
  $(this).parent().children("input").eq(eq).focus();
  
}

else if($(this).val().length<=0)  {
  
  var a = parseInt($(this).attr("id"))

  
  $(this).parent().children("input").eq(a).focus();
}



if (chtG_clientMsg_lockCont.children("input").eq(0).val()+chtG_clientMsg_lockCont.children("input").eq(1).val()+chtG_clientMsg_lockCont.children("input").eq(2).val()+chtG_clientMsg_lockCont.children("input").eq(3).val()+chtG_clientMsg_lockCont.children("input").eq(4).val()+chtG_clientMsg_lockCont.children("input").eq(5).val() == chtG_pin) {
  
  pollMsg_parent.show();
 chtG_clientMsg_lockCont.hide();
 
$(".chtG_clientMsg_lockCont >input").val("");


}

$.each(chtG_clientMsg_lockArr,function(a,v) {
  
var index = v.indexOf(parent)


if(index!==-1) {
chtG_clientMsg_lockArr.splice(index,1)
}
 localStorage.setItem("chtG_clientMsg_lock",JSON.stringify(chtG_clientMsg_lockArr))
  
})


})



chtG_clientMsg_lockCont.hide()



var client_style = $('<div class="client_style"></div> <br /> <br />');
//clientMsg.append(chtG_clientMsg_time)
pollMsg_parent.append('<div class="unhideBtn" style ="display:none;"><i class="fa fa-eye">Unhide</i> </div>',chtG_clientMsg_reaction,chtG_clientMsg_replyMsg,chtG_clientMsg_seenStatus,clientMsg,storedLabel_msgArr_counter3,chtG_clientMsg_time,client_style );

if($(".dummy_replyMsg").text()!=="") {
   chtG_clientMsg_replyMsg.css("display","block");
   
 chtG_clientMsg_replyMsg_content.html($(".dummy_replyMsg").html())
 
 
 
chtG_clientMsg_replyMsg_content.attr("href","#a"+chtG_clientMsg_replyMsg_id) 
  
  $(".dummy_reply").hide();
  $(".dummy_replyMsg").empty()
 }
  
//////($(".chtG_msgBox_container").scrollX)
   
// $(".chtG_msgBox_container").scrollTop(document.querySelector(".chtG_msgBox_container").scrollHeight+30)

setTimeout(()=>{
if(pollMsg_parent.height()>= 150) {
  
  var a = pollMsg_parent.height();
var b = pollMsg_parent.width(); 
     pollMsg_parent.css({"transform":"scale(0.8,0.8)","margin-bottom":-0.1*a+"px","margin-top":-0.1*a+"px","margin-right":-0.06*b+"px","border-radius":"1.5rem","padding":"15px","tet-align":"center","border-bottom-right-radius":"0"})
 
 chtG_clientMsg_time.css({"right":"20px","font-size":"17px","bottom":"5px"})
 client_style.css({"top":"-7px","background-color":"red"})
 
$(chtG_clientMsg_reaction).css({"margin-left":"20px","margin-top":"20px"}) 
 
   }
   


   
   
},100)
//clientMsg.prepend(msgText.val());

//setting for chtG_msg

 
var chtG_msgSettingCont = $('<div class="chtG_msgSettingCont" ></div> ');     
  var chtG_msgSetting = $(' <div class="chtG_msgSetting" ><header style="display:flex;border-top-right-radius:1rem;border-top-left-radius:1rem;background:"><span style="width:40px;height:30px;border-right:4px solid #111;display:flex;justify-content:center;align-items:center;background:#545;margin-right:30%;border-top-left-radius:1rem;border-botom-left-radius:1rem" ><i class="fa fa-setting"></i></span> <span style="color:red;">Settings</span>  </header>'); 
 
 
   chtG_msgSettingCont.append(chtG_msgSetting);
  
 var chtG_msgSetting_listCont = $('  <div class="chtG_msgSetting_listCont" style="border:3px solid #111;border-bottom-left-radius:1rem;border-bottom-right-radius:1rem;backgound:#111;"></div>');
  
  chtG_msgSetting.append(chtG_msgSetting_listCont);
  
 
  
 var chtG_hideMsg_fnc = $(' <p class="chtG_hideMsg_fnc"> Hide Message</p>')
  

chtG_hideMsg_fnc.click(()=>{

$(".chtG_txtArea").keyup(function() {
   
   if($(this).text()===(chtG_pin)) {

if(wrapper.hide()==true) {
 wrapper.show();
 $(".chtG_clientMsg_lockCont > input").val(null);
}

else {
  wrapper.hide();
  $(".chtG_clientMsg_lockCont > input").val(null);
}

   }
 })

   
   if(chtG_pin == null) {
     
     $(".chtG_pinAuth_cont").slideToggle(500);
     
wrapper.hide(500);

$(".chtG_pinLock").click(()=>{

/*chtG_pin = $(".chtG_pinAuth_confirmInp").val();

////(`your pin is ${chtG_pin}`)
 
 $(".chtG_pinAuth_cont").slideToggle(); 
 
 */
 

    
      
clientMsg.eq(chtG_clientMsg_labelNo).hide();
  chtG_clientMsg_lockCont.eq(chtG_clientMsg_labelNo).show();
   
   $(this).trigger("dblclick")
 })    
     
   }
   
else {   
  pollMsg_parent.hide();
  chtG_clientMsg_lockCont.show();
  
  
}        
            
    })
  
 var chtG_delMsg_fnc = $('  <p class="chtG_delMsg_fnc"> Delete Message</p>');
    
   chtG_msgSetting_listCont.append(chtG_hideMsg_fnc,chtG_delMsg_fnc); 
    
 $("body").append(chtG_msgSettingCont)  
 chtG_msgSettingCont.hide()
   

wrapper.append(pollMsg_parent,chtG_clientMsg_lockCont);


$(".chtG_msgBox_container").append(chtG_clientMsg_labelDate,cont);     
chtG_msgSettingCont.click(()=>{
 chtG_msgSettingCont.slideUp(500);
})

 


$(".chtG_msgNav_back,.chtG_send").click(()=>{
  
  
  
  $(".poll_wrapper").css("background","transparent");
  for(var i=0; i<$(".chtG_clientMsg_inputCheck").length; i++) {
  
$(".chtG_clientMsg_inputCheck")[i].disabled = true; 
  
}

//chtG_clientMsg_hideArr =[];

 $(".chtG_clientMsg_inputCheck").hide();
  
  wrapper.on("dblclick",()=>{
   
   if(chtG_pin == null) {
     
     $(".chtG_pinAuth_cont").slideToggle(500);
     


/*$(".chtG_pinLock").click(()=>{

chtG_pin = $(".chtG_pinAuth_confirmInp").val();




////(`your pin is ${chtG_pin}`)


 $(".chtG_pinAuth_cont").slideUp(); 
 

    
      
$(this).trigger("dblclick")
   
 })    
 */    
   }
   
else {   
  pollMsg_parent.hide();
  chtG_clientMsg_lockCont.show();

  
}        
            
    })
})

  




allStoredMsgsA[allStoredMsgs_counter] = 0;

allStoredMsgsB[allStoredMsgs_counter] = storedLabel_msgArr_counter;

allStoredMsgs_counter++;

storedLabel_msgArr_counter++;


localStorage.setItem("allStoredMsgsA",JSON.stringify(allStoredMsgsA))

localStorage.setItem("allStoredMsgsB",JSON.stringify(allStoredMsgsB))

localStorage.setItem("storedLabel_msgArr_counter",JSON.stringify(storedLabel_msgArr_counter))

//localStorage.setItem("serverStoredLabel_msgArr_counter",JSON.stringify(serverStoredLabel_msgArr_counter))


localStorage.setItem("allStoredMsgs_counter",JSON.stringify(allStoredMsgs_counter))



localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr))

localStorage.setItem("imgFileStore",JSON.stringify(imgFileStore_arr))
  //////(chtG_msgBox_container.html())

  

$(".chtG_msgBox_container").css({"background":dummyChange_finalSelectJson.chatGroups,"background-repeat": "no-repeat","background-size": "cover","background-position":"center","margin-top":"0","flex":"1","overflow":"scroll"})

$(".pollMsg_parent").css({"background":dummyChange_finalSelectJson.clientMsg,"color":dummyChange_finalSelectJson.clientMsg_color})

$(".msgLink").css("color",dummyChange_finalSelectJson.clientMsg_color);
 
 
  
  var pollMsg_title = $(`<label class="pollMsg_title"><center><b>${poll_questionInput.val()}</b></center></label><hr style='color:grey;margin-top:0;'>`);
  
  var pollMsg_option = $(`<div class="pollMsg_option">`);
  
  
  
  
  
  var v=0;
    
  const inputs = $(".poll_questionBox input, .poll_optionBox .main, .poll_optionBox .sub");
  const isEmpty = inputs.filter(function() {
   if(this.value.trim() === "") {
    $(this).css({
    "outline-color": "red", "border-color": "red" });
   
     
     
   }
   
   else {
  if($(this).attr("class")!=="sub") {
     $(this).css({
    "outline-color": "blue", "border-color": "blue" });
  }  

//check if the option value was not repeated
if(optExist_val==0) { 
  
  //create the poll message
if($(this).parent().parent().attr("class")=="poll_optionBox") {

  v++;
  
  
  var pollMsg_optionDiv = $(`<div style="display:flex;align-items:center;"> `);
  
  var pollMsg_checkbox1 = $(`<input type="${pollMsg_inpType}" id="pollMsg_checkbox${pollMsg_Counter}${v}" name="pollMsg_option${pollMsg_Counter}" value="pollMsg_checkbox1" data-progress="30" />`);
   var pollMsg_content = $(`<div class="pollMsg_content"> <label for="pollMsg_checkbox${pollMsg_Counter}${v}"><p>${$(this).val()}</p> <div class="pollMsg_progressBar bar1"> <div class="pollMsg_progressBar_child bar1_child" style="width: 0%;"></div> <br />`);
pollMsg_option.append(pollMsg_optionDiv)
    pollMsg_optionDiv.append(pollMsg_checkbox1,pollMsg_content,"<br />");
  
 
  
    clientMsg.append(pollMsg_title,pollMsg_option);
    
   wrapper.append(pollMsg_parent);
   //cont.append(wrapper);
   
    $(".chtG_msgBox_container").append(cont)
  
//push all the option value to OPTION in poll_Arr
 poll_Arr.option.push($(this).val());
 poll_Arr.v.push(v)
 

$(this).val("");

}


}
  
   }  
  }).length > 0;

if(optExist_val==0) {
pollMsg_Counter++;
$(".chatGroups_container, .poll_parent").fadeToggle(500);

// push the question to poll_Arr
poll_Arr.poll_questionInput = poll_questionInput.val();

poll_Arr.pollMsg_Counter=pollMsg_Counter;
poll_Arr.pollMsg_inpType=pollMsg_inpType
poll_Arr.msgId = chtG_clientMsg_label_id;

socket.emit("poll_Value",{"val":clientMsg.html(), "valId":chtG_clientMsg_label_id,"replyId":chtG_clientMsg_replyMsg_id,"replyVal":chtG_clientMsg_replyMsg_content.html(),"replyTxt":chtG_clientMsg_replyMsg_content.text(),'sentTime':chtG_clientMsg_time.text(),"storedCounter":storedLabel_msgArr_counter3.text(),"storedEdit":"editChecker","rcnVal":chtG_clientMsg_reaction.text(),"rcnVal_id":chtG_clientMsg_label_id,"date":chtG_clientMsg_labelDate_span.text(),"parent":cont.attr("id"),"allStored_counter":allStoredMsgs_counter,"disappearDetails":0, "poll_questionInput":poll_Arr.poll_questionInput, "option":poll_Arr.option, "pollMsg_Counter":pollMsg_Counter, "pollMsg_inpType":poll_Arr.pollMsg_inpType, "msgId":poll_Arr.msgId, "v":poll_Arr.v, "type":"poll"})




}

$("body").append(poll_Arr.option)

storedLabel_msgArr.push({"val":clientMsg.html(), "valId":chtG_clientMsg_label_id,"replyId":chtG_clientMsg_replyMsg_id,"replyVal":chtG_clientMsg_replyMsg_content.html(),"replyTxt":chtG_clientMsg_replyMsg_content.text(),'sentTime':chtG_clientMsg_time.text(),"storedCounter":storedLabel_msgArr_counter3.text(),"storedEdit":"editChecker","rcnVal":chtG_clientMsg_reaction.text(),"rcnVal_id":chtG_clientMsg_label_id,"date":chtG_clientMsg_labelDate_span.text(),"parent":cont.attr("id"),"allStored_counter":allStoredMsgs_counter,"disappearDetails":0, "poll_questionInput":poll_Arr.poll_questionInput, "option":poll_Arr.option, "pollMsg_Counter":pollMsg_Counter, "pollMsg_inpType":poll_Arr.pollMsg_inpType, "msgId":poll_Arr.msgId, "v":poll_Arr.v, "type":"poll"});



 localStorage.setItem("allStoredMsgsA",JSON.stringify(allStoredMsgsA))
 
localStorage.setItem("pollMsg_Counter",JSON.stringify(pollMsg_Counter))

localStorage.setItem("allStoredMsgsB",JSON.stringify(allStoredMsgsB))

localStorage.setItem("storedLabel_msgArr_counter",JSON.stringify(storedLabel_msgArr_counter))

//localStorage.setItem("serverStoredLabel_msgArr_counter",JSON.stringify(serverStoredLabel_msgArr_counter))


localStorage.setItem("allStoredMsgs_counter",JSON.stringify(allStoredMsgs_counter))



localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr))

//localStorage.setItem("imgFileStore",JSON.stringify(imgFileStore_arr))

//clear previous option
poll_Arr.option = []


$(".chtG_msgBox_container").animate({scrollTop:$(".chtG_msgBox_container")[0].scrollHeight},{duration:1500,easing:"easeInOutQuint"}) 

});