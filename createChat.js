 $(".contactUser").click(function() {
   
var chatName = $(this).find(".contact_Name").text().trim();  

var chatNumber = $(this).find("#contactNumber").text().trim();
   
   $(".groupsForYou_cont").append(`
       <div class="groupsForYou">
   
   <div class="cG_cImg_cont"><img src="vaultLogo(2).png" />
   </div>
   <div class="cG_senderCont">
           <div style="display:flex;justify-content:space-between"><span style="color:white" >${$(this).find(".contact_Name").text()}</span><span id="id" style="display:none;"> ${chatNumber} </span><span style="color:cyan;#008996"></span> <span style="font-size:13px">10:15 AM</span></div>
               
               <span alternate class="cG_senderMsg_preview"> Chat with me to learn more about crypt text </span> 
               <span id="newMsg_alert"></span>
        
       </div>
       </div>
       `)
 
 
   
  
 
 var allCont = $(`<div id="allCont${chatNumber}" class="allCont" >`);
 alert(allCont.attr("id"))
var chtG_msgHide_list = $(`<div class="chtG_msgHide_list"  >`);
  
var chtG_msgHideNav_cont = $(`<div class="chtG_msgNav_cont">`);
 
 var chtG_msgRemove_navBack = $(`<button class="chtG_msgRemove_navBack"> <i class="fa fa-arrow-left"   ></i> </button> <button class="chtG_msgNav_counter" >0</button> `);
 
 var chtG_msgRemove_navBack_span = $(`<span style="text-align:right;position:absolute;right:10px;">`);
     
var chtG_msgRemove = $(`<button class="chtG_msgRemove" >Remove</button> `);

var chtG_msgHideDel = $(`<button class="chtG_msgDel"><i class="fa fa-trash"></i></button>`);
  
var chtG_msgHideShare = $(`<button class="fa fa-share"></button>`); 
  
var chtG_msgHideCopy = $(`<button class="fa fa-copy"></button>`);
        
chtG_msgHideNav_cont.append(chtG_msgRemove_navBack,chtG_msgRemove_navBack_span,chtG_msgRemove,chtG_msgHideDel,chtG_msgHideShare,chtG_msgHideCopy)
  
var hideList_btn = $(`<h3 align="center" class="hideList_btn" style="z-index:1">←Hide List</h3>`);  
     
var hideList_placeHolder = $(`<b align="center" id="hideList_placeHolder"  >No Msgs in hide list</b>`);
     
var chtG_msgHide_listContent = $(`<div class="chtG_msgHide_listContent"></div>`);

chtG_msgHide_list.append(chtG_msgHideNav_cont,hideList_btn,hideList_placeHolder,chtG_msgHide_listContent);
    
//poll 

var poll_parent = $(`<div class="poll_parent">`);
  
var poll_header = $(`<header class="poll_header">`);

var poll_backDiv = $(`<div style="width:50%;display:flex;justify-content:space-between;">`);

var poll_back = $(`<button class="fa fa-arrow-left poll_back"></button>`);

var poll_backSpan = $(`<span style="color:#6500ab;font-size:17px;font-weight:bolder;">Poll</span>`)

poll_backDiv.append(poll_back,poll_backSpan);

poll_header.append(poll_backDiv,"<hr />")  
 
var poll_questionBox = $(`<div class="poll_questionBox"> <strong>Question</strong>
            <br />`);
            
var poll_questionInput = $(`<input class="poll_questionInput" placeholder="Ask Your Question" />`);
      
poll_questionBox.append(poll_questionInput);
  
  
var poll_optionBox = $(`<div class="poll_optionBox"><strong >Options</strong><br />`);

var poll_optionInput_form = $(`<form >`);

var poll_optionInput = $(`<input class="poll_optionInput main" placeholder="+ Add Option" />
   <br />`);
          
var poll_optionInput2 = $(`<input class="poll_optionInput main" placeholder="+ Add Option" />`);

poll_optionInput_form.append(poll_optionInput,poll_optionInput2);

var pollMore = $(`<span>+ Add More</span>`);

poll_optionBox.append(poll_optionInput_form,pollMore, "<br />");
  
var mtplAns_swtchDiv = $(`<div style="display:flex;justify-content:space-between;align-items:center;"> <b> Click to allow multiple answers</b>`);

var mtplAns_swtch = $(`<div class="mtplAns_swtch"><button></button></div>`);
  
  mtplAns_swtchDiv.append(mtplAns_swtch);
  
var pollSubmit = $(`<center><input class="submit" type="submit" value="Submit"/></center>`);
     
poll_parent.append(poll_header,poll_questionBox,"<br />",poll_optionBox,"<br />",mtplAns_swtchDiv,pollSubmit)
  
  
var chatGroups_containerMain = $(`<main style="background:#1c1c1c">`);

var chatGroups_container = $(`<div class="chatGroups_container">`);

var chtG_navMenu_cont = $(`<div class="chtG_navMenu_cont" >`);

var chtG_navMenu = $(`<div class="chtG_navMenu" align="right"><h3 align="center">Menu</h3><hr>`);
     
var chtG_hideList_btn = $(`<button class="chtG_hideList_btn" style="font-size:4.1vw;display:none;">Hide List</button>  <hr>`);
        
var chtG_lockSettings = $(`<button class="chtG_lockSettings"style="font-size:4.1vw">Settings</button>`);

chtG_navMenu.append(chtG_hideList_btn,chtG_lockSettings);

chtG_navMenu_cont.append(chtG_navMenu)
        
var chtG_msgNav_cont = $(`<div class="chtG_msgNav_cont">`);
  
var chtG_msgNav_back = $(`<button class="chtG_msgNav_back"   >   <i class="fa fa-arrow-left"   ></i> </button>`);
 
var chtG_msgNav_counter = $(`<button class="chtG_msgNav_counter" >0</button>`);
    
var chtG_msgHide = $(`<button class="chtG_msgHide" style="disply:none;"><i class="fa fa-hide">Hide</i></button>`);

var chtG_msgSltAll = $(`<button class="chtG_msgSltAll" style="disply:none;"><i class="fa fa-square" aria-hidden="true" style="display:none"></i></button>`);

var chtG_msgRemove = $(`<button class="chtG_msgRemove" >Remove</button>`);  
  
var chtG_msgLock = $(`<button class="chtG_msgLock"><i class="fa fa-lock"></i></button>`);

var chtG_msgDel = $(`<button class="chtG_msgDel"><i class="fa fa-trash"></i></button>`);
  
var chtG_msgShare = $(`<button class="fa fa-share"></button>`);  

var copyMsgs = $(`<button id="copyMsgs" class="fa fa-copy"></button>`);
        
chtG_msgNav_cont.append(chtG_msgNav_back,chtG_msgNav_counter,chtG_msgHide,chtG_msgSltAll,chtG_msgRemove,chtG_msgLock,chtG_msgDel,chtG_msgShare,copyMsgs);
            
var chtG_headerContainer = $(`<div class="chtG_headerContainer ">`);
   
var chtG_header = $(`<header class="chtG_header" style="display:flex;justify-content:space-between;width:100vw;"   >`);

var chtG_back = $(`<button class="chtG_back"><i class="fa fa-arrow-left"></i></button>`); 


chtG_back.click(()=>{
//  allCont.slideToggle();
  allCont.add($("#logIn_andOthers")).slideToggle()
})


var chtG_nameDiv = $(`<div style="display:flex;width:80vw;align-items:center"><div style="width:40px;height:40px;border-radius:50%;margin-left:10px;"><img style="width:40px;height:40px;border-radius:50%;" src="cryptText(2).jpg" />
   </div>`)
var chtG_name = $(`<div class="chtG_name" style="margin-left:10px;margin-top:-10px"> <span>${chatName}</span></div>`);
    chtG_nameDiv.append(chtG_name)
var chtg_msgNav_more = $(`<button class="chtg_msgNav_more"><i class="fa fa-bars" ></i></button>`);
      
chtG_header.append(chtG_back,chtG_nameDiv,chtg_msgNav_more);
  
var chtG_typingStatus = $(`<div>
    <center style="color:white;opacity:0.8;font-size:4.3vw;text-align:center;" id="chtG_typingStatus"></center></div>`);
  
chtG_headerContainer.append(chtG_header,chtG_typingStatus)
        
//  <!-- group message box -->
  
var chtG_msgBox_container = $(`<div class="chtG_msgBox_container" id="chtG_msgBox_container"></div>`);
  
// <!----- group text area next, group msg box end  ------->

var dummy_reply = $(`<div class="dummy_reply">`);

var dummy_replyCancel = $(`<div class="dummy_replyCancel">×</div>`);

var dummy_replyTo = $(`<div style="color:yellow;margin-left:5px;margin-top:8px;"><b style="color:green;"><i>Reply To~~</i></b>Ade Boyles </div>`);
   
var dummy_replyMsg = $(`<div class="dummy_replyMsg" style="margin-left:5px;margin-bottom:6px;"></div>`);

dummy_reply.append(dummy_replyCancel,dummy_replyTo,dummy_replyMsg);
     
 var edit = $(`<div class="edit"><b>Edit</b>`);
 
var editCancel = $(`<div class="editCancel">×</div>`);

edit.append(editCancel);
  
var chtG_txtArea_container = $(`<div class="chtG_txtArea_container">`);
  
 var chtG_pay_container  = $(` <div style="width:250px;border:1px solid #111;border-radius:10px;background:#eee;display:none;">
  
  <label style="display:flex;border-bottom:1px solid rgba(0,0.1,0.2,0.3);padding:10px;align-items:center;margin:0 0 auto;"> <span style="text-align:center;width:80px">Available:</span> <span style="border:0;outline:none;width:100px;opacity:0.8;margin-left:10px;background:transparent;" placeholder="₦10,000" type="number">₦100,000</span> </label> 
   
 <label style="display:flex;border-bottom:1px solid rgba(0,0.1,0.2,0.3);padding:10px;align-items:center;margin:0 0 auto;"> <span style="text-align:center;width:80px">Amount(₦):</span> <input style="border:0;outline:none;width:100px;opacity:0.8;margin-left:10px;background:transparent;" placeholder="₦10,000" type="number"/> </label>
 


 <label style="display:flex;padding:10px;align-items:center"> <span style="text-align:center;width:80px" > Narration:</span> <input style="border:0;outline:none;width:100px;opacity:0.8;margin-left:10px;background:transparent" placeholder="Groceries"/> </label>
 
 </div>`);
   
var chtG_txtArea_containerDiv = $(`<div style="width:84vw;min-height:11.4vw;border-radius:7.1vw;bacground:rgba(0,0,0.2,0.7);position:relative;display:flex;align-items:center;z-index:2;padding:0vw 8.4vw 0vw 2.24vw;margin-left:2.8vw; border-right:0.84vw solid yellowgreen;">`);
     
var chtG_imgs = $(`<button class="chtG_imgs"><label class="fa fa-paperclip" style="font-size:20px;"></label></button>`);
    
var chtG_txtArea = $(`<div style="z-idex:0;" class="chtG_txtArea"  id="fn" placeholder="send msgs to all participants" contenteditable></div>`);

    
var chtG_functions = $(`<div class="chtG_functions">`);

var chtG_voiceChat = $(`<button class="chtG_voiceChat"><i class="fa fa-microphone"></i></button>`);
      
var chtG_videoChat = $(`<button class="chtG_videoChat"><label class="fa fa-circle"for="chtG_videoInput"></label></button>`);

var chtG_videoInput = $(`<input id="chtG_videoInput" type="file" />`);
      
var chtG_voiceCall = $(`<button class="leaveChtG chtG_voiceCall"><i class="fa fa-phone"></i></button>`);
      
var chtG_add_invFriends = $(`<button class=" chtG_add_invFriends"><i class="fa fa-arrow-up"></i></button>`);
     
var chtG_videoCall = $(`<button class="leaveChtG chtG_videoCall"><i class="fa fa-video-camera"></i></button>`);
      
var chtG_chatPrivately = $(`<button class="leaveChtG chtG_chatPrivately"><i class="fa fa-group"></i></button>`);
      
chtG_functions.append(chtG_voiceChat,chtG_videoChat,chtG_videoInput,chtG_voiceCall,chtG_add_invFriends,chtG_videoCall,chtG_chatPrivately);
  
var chtG_send = $(`<button class="chtG_send"><i class = "fa fa-send"></i></button>`);
  
var chtG_editSend = $(`<button class="chtG_editSend"><i class = "fa fa-send"></i></button>`);

chtG_txtArea_containerDiv.append(chtG_imgs,chtG_txtArea,chtG_pay_container,chtG_functions,chtG_send,chtG_editSend);  
  
chtG_txtArea_container.append(chtG_txtArea_containerDiv);       
    
var chtG_audioRec_iconCont = $(`<div class="chtG_audioRec_iconCont">`);
  
var chtG_audioRec_iconCont_center = $(`<center >`);

var chtG_audioRec_iconCont_div = $(`<div style="display:flex;justify-content:space-between;align-items:center;width:80%;color:#fff;"><sup class="fa fa-lock" style="position:absolute;top:0;left:0;color:white;padding:5px"></sup> <span class="box"style="width:80%;"></span> <small><b>00:00</b></small>`)
  
var pausedChtg_audioCont = $(`<div class="pausedChtg_audioCont"> <hr style="color:#111;width:60%;border:2px dotted #111"/><strong>00:00</strong>`);

chtG_audioRec_iconCont_div.append(pausedChtg_audioCont);
    
chtG_audioRec_iconCont_center.append(chtG_audioRec_iconCont_div);

var chtG_audioRec_iconCont_functionsCenter = $(`<center><br />`);

 var chtG_audioRec_iconCont_functions = $(`<div class="chtG_audioRec_iconCont_functions"> <button class="fa fa-trash" style="color:black;padding:10px;wdth:30px;heiht:30px;border-radius:20px;background:white;"></button>  <button class="fa fa-edit"></button>`);
 
 var chtG_voiceChat_send = $(`<button class="fa fa-stop chtG_voiceChat_send" style="padding:10px;border-radius:50%;background:white;color:red;"></button>`);
   
 chtG_audioRec_iconCont_functions.append(chtG_voiceChat_send); 
 
chtG_navMenu_cont.append(chtG_navMenu); 
           
chatGroups_container.append(chtG_navMenu_cont,chtG_msgNav_cont,chtG_headerContainer,chtG_msgBox_container,dummy_reply,edit,chtG_txtArea_container,chtG_audioRec_iconCont,)

chatGroups_containerMain.append(chatGroups_container)


var chatGroups_dummy_containerMain = $(`<main style="background:#1c1c1c;postion:relative;">`);

var chatGroups_dummy_container = $(`<div class="chatGroups_dummy_container">`);
            
var chGdummy_headerContainer = $(`<div class="chGdummy_headerContainer dummyChange_select0">`);
   
var chGdummy_header = $(`<header class="chGdummy_header"    >`);
      
var chGdummy_back = $(`<button class="chGdummy_back dummyChange_selecttback"><i class="fa fa-arrow-left"></i></button>`);  
  
var chGdummy_name = $(`<button  class="chGdummy_name dummyChange_select1" >Group Name</button>`);
      
var dummyChange_selecttmark = $(`<button class="chGdummy_msgNav_more dummyChange_selecttmark" ><i class="fa fa-mark" >✓</i></button>`);
      
var dummyChange_selecttmarkAll = $(`<button class="chGdummy_msgNav_more dummyChange_selecttmarkAll"  style="display:none;"><i class="fa fa-mark" style="color:red;" ><b>✓</b></i></button>`);

chGdummy_header.append(chGdummy_back,chGdummy_name,dummyChange_selecttmark,dummyChange_selecttmarkAll);
  
chGdummy_headerContainer.append(chGdummy_header);
  
var chGdummy_msgBox_container = $(`<div class="chGdummy_msgBox_container dummyChange_selectt">
    
 <div class="chGdummy_clientMsg_label">
     <div class="clientMsgWrapper">
         <div class="dummy_clientMsg dummyChange_selecttC">
             <div class="clientMsg dummyChange_select">This is a sample text of how the client side of the text will look like. <br /> Touch to change background and text color</div>
         </div>
     </div>
 </div>   
 
 <br />
 
 <div class="chGdummy_serverMsg_label">
     <div class="serverMsgWrapper">
         <div class="dummy_serverMsg dummyChange_selecttD">
             <div class="serverMsg dummyChange_select">This is a sample text of how the server side of the text will look like. <br /> Touch to change background and text color</div>
         </div>
     </div>
 </div>    
 

  </div>`);
  
//  <!----- group text area next, group msg box end  ------->
var chGdummy_txtArea_container = $(`<div class="chGdummy_txtArea_container dummyChange_selecttB">
   


   
   <div style="width:300px;min-height:40px;border-radius:25px;bacground:rgba(0,0,0.2,0.7);position:relative;display:flex;align-items:center;z-index:2;padding:0px 30px 0px 8px;margin-left:10px; border-right:3px solid yellowgreen;">
     
        <button class="chGdummy_imgs" ><label class="fa fa-image" for="chGdummy_imgsFile"></label></button>
       
   <div style="z-idex:0;" class="chGdummy_txtArea"  id="fn" placeholder="send msgs to all participants"></div>
    
    
    
    <div class="chGdummy_functions">
       <button class="chGdummy_voiceChat"><i class="fa fa-microphone"></i></button>
      
     <button class="chGdummy_videoChat"><label class="fa fa-circle"for="chGdummy_videoInput"></label></button>

      
      <button class="leavechGdummy chGdummy_voiceCall"><i class="fa fa-phone"></i></button> 
      
     <button class=" chGdummy_add_invFriends"><i class="fa fa-arrow-up"></i></button>
     
     
      <button class="leavechGdummy chGdummy_videoCall"><i class="fa fa-video-camera"></i></button> 
      
       <button class="leavechGdummy chGdummy_chatPrivately"><i class="fa fa-group"></i></button>
      
  </div>
<!--<button class="chGdummy_functions_allBtn"><i class="fa fa-plus" style="display:block;"></i></button>
-->

  <button class="chGdummy_send"><i class = "fa fa-send"></i></button>
  
    <button class="chGdummy_editSend"><i class = "fa fa-send"></i></button>
  </div>`);
  
chatGroups_dummy_container.append(chGdummy_headerContainer,chGdummy_msgBox_container,chGdummy_txtArea_container);

chatGroups_dummy_containerMain.append(chatGroups_dummy_container)

var containerFor_bg = $(`<div class="containerFor_bg">`);

var containerFor_bgChild = $(`<div style="background:white;padding:10px;border-radius:1rem;">`);
    
var containerFor_bgSub = $(`<div style="display:flex;flex-direction:right;justify-content:space-between;"><div style="display:flex;align-items:center;">Background</div>`);
 
var containerFor_bgBac = $(`<div class="containerFor_bgBac">`);

var color_palette = $(`<div class="color-palette">`);

//  <!-- Page 1 -->
var color_palettePage = $(`<div class="color-palettePage" >
   <input type="color" style="height:30px;width:30px;border:0;" />`);
   
var bg1 = $(`<button class="bg-1"></button>`);
var bg2 = $(`<button class="bg-2"></button>`);
var bg3 = $(`<button class="bg-3"></button>`);
var bg4 = $(`<button class="bg-4"></button>`);
var bg5 = $(`<button class="bg-5"></button>`);
var bg6 = $(`<button class="bg-6">`);
var bg7 = $(`<button class="bg-7">`);
var bg8 = $(`<button class="bg-8">`);
var bg9 = $(`<button class="bg-9">`);
var bg10 = $(`<button class="bg-10">`);
var bg11 = $(`<button class="bg-11">`);

color_palettePage.append(bg1,bg2,bg3,bg4,bg5,bg6,bg7,bg8,bg9,bg10,bg11)

//Page 2
var color_palettePage2 = $(`<div class="color-palettePage">`);

var bg13 = $(`<button class="bg-13">`);
var bg14 = $(`<button class="bg-14">`);
var bg15 = $(`<button class="bg-15">`);
var bg16 = $(`<button class="bg-16">`);
var bg17 = $(`<button class="bg-17">`);
var bg18 = $(`<button class="bg-18">`);
var bg19 = $(`<button class="bg-19">`);
var bg20 = $(`<button class="bg-20">`);
var bg21 = $(`<button class="bg-21">`);
var bg22 = $(`<button class="bg-22">`);
var bg23 = $(`<button class="bg-23">`);

var containerFor_bgBac_imgSlct = $(`<button ><input type="file" class="containerFor_bgBac_imgSlct" style="opacity:0;" /> </button>`);

color_palettePage2.append(bg13,bg14,bg15,bg16,bg17,bg18,bg19,bg20,bg21,bg22,bg23,containerFor_bgBac_imgSlct)

color_palette.append(color_palettePage,color_palettePage2)
  
containerFor_bgBac.append(color_palette);

containerFor_bgSub.append(containerFor_bgBac)

var containerFor_bgTxt_parent =  $(`<div style="display:flex;justify-content:space-between;"> <div style="display:flex;align-items:center;">Text Color</div>`);
 
var containerFor_bgTxt = $(`<div class="containerFor_bgTxt" style="display:block;border-right:2px dotted #111;border-bottom:2px dotted #111; padding:5px;"><input type="color" style="width:30px;height:30px;marin-right:10px;border:0;"/> 
<button style="width:30px;height:30px;margin-rght:10px;background:#453"></button>  <button style="width:30px;height:30px;background:#ff007b"></button>  <button style="width:30px;height:30px;#ff7b00"></button>   <button style="width:30px;height:30px;background:linear-gradient(to bottom,#2f4f7f,#333333)"></button>  <button style="width:30px;height:30px;background:linear-gradient(to bottom, #cd7f32,#fed700)"></button> <br /> <br /> <button style="width:30px;height:30px;margin-rght:10px;background:linear-gradient(to bottom, #a1c9f2,#ffb6c1)"></button>  <button style="width:30px;height:30px;background:linear-gradient(to bottom,#ff9900,#ff3737)"></button> <button style="width:30px;height:30px;background:linear-gradient(to bottom,#45a0e8,#03a9f4)"></button> <button style="width:30px;height:30px;background:red;background:linear-gradient(to bottom, #3b3f54,#228b22)"></button>  <button style="width:30px;height:30px;background:rgb(200,180,50)"></button> <button style="width:30px;height:30px;border-radius:50%;top:-25px;background:#111;color:#ccc;">•••</button>
</div>`);  

containerFor_bgTxt_parent.append(containerFor_bgTxt);
 
var containerFor_bgBack_div = $(`<div style="display:flex;justify-content:space-between;">`);

var containerFor_bgBack = $(`<button class="containerFor_bgBack" style="Backround:green;outline:none;border:0;">Back</button>`);

var containerFor_bgDone = $(`<button class="containerFor_bgDone" style="background:green;outline:none;border:0;coor:blue;">Done</button>`);

var containerFor_bgDefault = $(`<button class="containerFor_bgDefault" style="outline:none;border:0;">Default</button>`);

var containerFor_bgPrevious = $(`<button class="containerFor_bgPrevious" style="outline:none;boder:0;">Previous</button>`)

containerFor_bgBack_div.append(containerFor_bgBack,containerFor_bgDone,containerFor_bgDefault,containerFor_bgPrevious);
 
containerFor_bgChild.append(containerFor_bgSub,containerFor_bgTxt_parent,"<br />",containerFor_bgBack_div)

containerFor_bg.append(containerFor_bgChild)


var chtG_pinAuth_cont = $(`<div class="chtG_pinAuth_cont" >`);

var chtG_pinAuth_contBack = $(`<div class="chtG_pinAuth_contBack"><i class="fa fa-arrow-left"></i></div>`);

chtG_pinAuth_cont.append(chtG_pinAuth_contBack,"<br /><br />");
 
var chtG_createPrivate_pin = $(`<center> <h4 style="color:;border:0;background:grey;outline:none;font-size:bolder;border-radius:15px;padding:8px;width:80vw;"class="chtG_createPrivate_pin">Create Private Pin⟩</h4>
</center>`);

var chtG_pinAuth = $(`<div class="chtG_pinAuth" >`);
     
var chtG_pinAuth_sym = $(`<b class="chtG_pinAuth_sym" >Special Symbol: <input class="chtG_pinAuth_symInp" maxlength="2" style="text-align:center;"/> </b> <br />
 <br />`);
  
var chtG_pinAuth_enter = $(`<div class="chtG_pinAuth_enter"><b >Enter Pin :</b><b style="background:white;padding:10px;border-radius:2rem;border:1px solid grey;color:rey;"class="chtG_pinAuth_enterSym"><span ></span><input class="chtG_pinAuth_enterInp" maxlength=4 type="password"/></b></div>   <br /> 
  <br />`);
  
var chtG_pinAuth_confirm = $(`<div class="chtG_pinAuth_confirm"> <b>Confirm pin</b> <input class="chtG_pinAuth_confirmInp" maxlength=6/></div>`);
    
var chtG_pinLock = $(`<button class="chtG_pinLock" >Lock</button>`);

chtG_pinAuth.append(chtG_pinAuth_sym,chtG_pinAuth_enter,chtG_pinAuth_confirm,chtG_pinLock);
       
chtG_pinAuth_cont.append(chtG_pinAuth_contBack,"<br /><br />",chtG_createPrivate_pin,chtG_pinAuth)

var chtG_delAlert_cont = $(`<div class="chtG_delAlert_cont" >`);

var chtG_delAlert_contDiv = $(`<div style="background:rgba(0,0.1,0.2,0.3);width:60%;padding:10px;border-radius:1rem;box-shadow:1px 2px 3px #ccc,1px 2px 3px #ccc;">`);

chtG_delAlert_contHeader = $(`<header style="position:relative;padding:5px;">`);

var chtG_delAlert_contBack = $(`<button class="chtG_delAlert_contBack"><i class="fa fa-arrow-left"></i></button> <br /><span style="color:white;position:absolute;top:0;right:15px">Delete Messages</span>`);

chtG_delAlert_contHeader.append(chtG_delAlert_contBack);
       
var deleteForall = $(`<div style="text-align:right"><button style="padding:10px;border:0;border-bottom:2px solid #ccc;background:white;widh:100%;txt-align:left;border-radius:1rem" class="deleteForall">Delete For All</button>  
 </div>`);
 
var deleteForme = $(`<div style="text-align:right">
<button style="padding:10px;border:0;border-bottom:2px solid #ccc;idth:100%;background:green;color:white;text-alin:right;border-radius:1rem;"class="deleteForme">Delete For Me</button> 
</div>`);

chtG_delAlert_contDiv.append(chtG_delAlert_contHeader,deleteForall,"<br />",deleteForme);
   
chtG_delAlert_cont.append(chtG_delAlert_contDiv);





//<!-- Settings html -->
var settings_container = $(`<div class="settings-container">`);

var settings_header = $(`<div class="settings-header">`);

var chtG_msgSetting_back = $(`<i class="fa fa-arrow-left chtG_msgSetting_back"></i>`);

var chtG_msgSetting_txt = $(`<h2>Settings</h2>`);

var chtG_msgSetting_srch = $(`<i class="fa fa-search"></i>`);

settings_header.append(chtG_msgSetting_back,chtG_msgSetting_txt,chtG_msgSetting_srch)

var settings_body = $(`<div class="settings-body" style="overflow:scroll">`);

var colorChanger = $(`<div class = "settingOptions colorChanger">Color <input type="color" val="red" style="position:absolute;right:10px;" /><br />
<p>Set background color and text color</p></div><br />`);

var theme = $(`<div class = "settingOptions theme">Theme
<br />
<p>Set A Theme For This Chat. All Users In This Chat Will See This Theme</p>
</div>
<br />`);

var chtG_disappearingMsg = $(`<div class = "settingOptions chtG_disappearingMsg"><i class="fa fa-eye-closed"></i>Disappearing Messages <br />    <button class="settingOptions_lockToggle settingOptions_lockToggle_disappear"><b></b></button>
<p>Set the time you want your messages to get deleted</p>
</div>
<br />`);


var settingOptions_lockToggle_sound = $(`<div class = "settingOptions"> <label for="chtG_audioFile">Sound<input type="file" id="chtG_audioFile"/></label>
<br /> <button class="settingOptions_lockToggle settingOptions_lockToggle_sound"><b></b></button>
<p>Set a special music audio for this chat only</p>
</div>
<br />`);

var settingOptions_lockToggle = $(`<div class = "settingOptions"> Chat Lock <button class="settingOptions_lockToggle"><b></b></button>
<br />
<p>Lock and hide this chat</p>
</div>`);

settings_body.append(colorChanger,theme,chtG_disappearingMsg,settingOptions_lockToggle_sound,settingOptions_lockToggle);

settings_container.append(settings_header,settings_body);

// <!----- footer Nav ----->

var footerNav_container = $(`<div class="footerNav_container"><br />`);
        
var footerNav_parent = $(`<div class="footerNav_parent">`);

var footerNav_item1 = $(`<div class="footerNav_item">`);

var footerNav_iconWrapper1 = $(`<div class="footerNav_iconWrapper">`);

var chtG_imgsFile = $(`<button class="fa fa-image" style="background:transparent;border:0;color:#a8e;">
       <input id="chtG_imgsFile" type="file" accept="image/*" style="opacity:0;width:100%;height:100%;position:absolute;top:0;left:0;"/>
       </button>`);
       
footerNav_iconWrapper1.append(chtG_imgsFile);
;

footerNav_item1.append(footerNav_iconWrapper1,`<label>Gallery</label>`);

footerNav_item2 = $(`<div class="footerNav_item">`);

var footerNav_iconWrapper2 = $(`<div class="footerNav_iconWrapper"><i class="fa fa-camera" style="color:#a12;"></i></div><label>Camera</label>`);

footerNav_item2.append(footerNav_iconWrapper2);
          
footerNav_item3 = $(`<div class="footerNav_item">`);
var footerNav_iconWrapper3 = $(`<div class="footerNav_iconWrapper"><i class="fa fa-map-marker" style="color:#371;"></i></div><label>Location</label>`);
footerNav_item3.append(footerNav_iconWrapper3);

 // Contact
footerNav_item4 = $(`<div class="footerNav_item">`);
var footerNav_iconWrapper4 = $(`<div class="footerNav_iconWrapper"><i class="fa fa-user" style="color:#5ce;"></i></div><label>Contact</label>`);
footerNav_item4.append(footerNav_iconWrapper4);

// Document
footerNav_item5 = $(`<div class="footerNav_item">`);
var footerNav_iconWrapper5 = $(`<div class="footerNav_iconWrapper"><button class="fa fa-image" style="background:transparent;border:0;color:#048;"><input id="chtG_docFile" type="file" accept=".pdf, .doc, .txt, .html, .docx, .ppt" style="opacity:0;width:100%;height:100%;position:absolute;top:0;left:0;"/></button></div><label>Document</label>`);
footerNav_item5.append(footerNav_iconWrapper5);

// Audio
footerNav_item6 = $(`<div class="footerNav_item">`);
var footerNav_iconWrapper6 = $(`<div class="footerNav_iconWrapper"><button class="fa fa-headphones" style="background:transparent;border:0;color:#f50;"><input id="chtG_audFile" type="file" accept="audio/*" style="opacity:0;width:100%;height:100%;position:absolute;top:0;left:0;"/></button></div><label>Audio</label>`);
footerNav_item6.append(footerNav_iconWrapper6);

// Poll
footerNav_item7 = $(`<div class="footerNav_item poll_button">`);
var footerNav_iconWrapper7 = $(`<div class="footerNav_iconWrapper"><i class="fa fa-bar-chart" style="color:#eb0;"></i></div><label>Poll</label>`);
footerNav_item7.append(footerNav_iconWrapper7);

// Event
footerNav_item8 = $(`<div class="footerNav_item">`);
var footerNav_iconWrapper8 = $(`<div class="footerNav_iconWrapper"><i class="fa fa-calendar-plus-o" style="color:#f37;"></i></div><label>Event</label>`);
footerNav_item8.append(footerNav_iconWrapper8); 

footerNav_item9 = $(`<div class="footerNav_item">`);
var footerNav_iconWrapper9 = $(`<div class="footerNav_iconWrapper"><i class="fa fa-money-check-alt" style="color:#f37;"></i></div><label>Pay</label>`);
footerNav_item9.append(footerNav_iconWrapper9); 

footerNav_parent.append(footerNav_item1,footerNav_item2,footerNav_item3,footerNav_item4,footerNav_item5,footerNav_item6,footerNav_item7,footerNav_item8,footerNav_item9)
  
  footerNav_container.append(footerNav_parent)


var chtG_msgDisapper_main = $(`<div class="chtG_msgDisapper_main">`);

var chtG_msgDisapper_cont = $(`<div class="chtG_msgDisapper_cont">`);
  
var chtG_msgDisapper_back = $(`<center class="chtG_msgDisapper_back"><button style="width:50px;height:2px;background:#111;opacity:0.6;border:0;"></button></center>`);

var chtG_msgDisapper_contLabel = $(`<label ><input value="24" type = "checkbox" class="chtG_disappearingMsg_checkbox"/>  24 hours</label>
 
 <br />
 
<label><input type = "checkbox" class="chtG_disappearingMsg_checkbox" value="48"/> 48 hours</label>
   
  <br />

<label><input type = "checkbox" class="chtG_disappearingMsg_checkbox" value="7"/> 7 days</label>

<br />
<label><input type = "checkbox" class="chtG_disappearingMsg_checkbox" value="90" /> 90 days</label> 
 <br />
<label style="color:blue;"><input type = "checkbox" class="chtG_disappearingMsg_checkbox" value="0"  id="chtG_disappearingMsg_checkbox_off"/> Off</label> 

 
  </div>`);
  
  chtG_msgDisapper_cont.append(chtG_msgDisapper_back,`<div ><h5 style="font-weiht:bold;font-size:big;color:rgba(0,0.1,0.2,0.6);padding:10px 10px 10px 10px;">Make messages disappear for better privacy and security</h5>`,chtG_msgDisapper_contLabel);

chtG_msgDisapper_main.append(chtG_msgDisapper_cont)

footerNav_container.hide()
chtG_pinAuth_cont.hide();
chtG_delAlert_cont.hide();

allCont.append(poll_parent,chtG_msgHide_list,chatGroups_containerMain,chatGroups_dummy_containerMain,containerFor_bg,chtG_pinAuth_cont,chtG_delAlert_cont,settings_container,chtG_msgDisapper_main);

chatGroups_container.append(footerNav_container)

$("body").append(allCont)   



         




var chtG_disappearingMsg_val=JSON.parse(localStorage.getItem("chtG_disappearingMsg_val"))??0;

var chtG_disappearingMsg_arr =JSON.parse(localStorage.getItem("chtG_disappearingMsg_arr"))||[];
var chtG_settingsJson =JSON.parse(localStorage.getItem("chtG_settingsJson"))||{"bgcolor":"","txtcolor":"","disappear":0,"val":0,"stamp":0,"music":""}


   var dd=JSON.parse(localStorage.getItem("dd"))??"";
   
   var test3;
   var edit3;
   var storedEdit_label_msgArr_counter3;
   var id3;
   
//vShow is to know if to show the array after nav back has been click if only it was shown before but contextmenu made it to be shown
   var vShow = 0;

let chtG_clientMsgSelection_counter = 0;
   
var storedLabel_msgArr =JSON.parse(localStorage.getItem("storedMsgVal")) || []   

var storedRxnVal_arr = []   

var serverStoredLabel_msgArr = JSON.parse(localStorage.getItem("serverStoredMsgVal")) || [];

var imgFileStore_arr = JSON.parse(localStorage.getItem("imgFileStore")) || [];



var serverStoredRxnVal_arr = []


// assign numbers to the arrays, these numbers wilbbe used to locate allStoredMsgs array

var allStoredMsgsA = JSON.parse(localStorage.getItem("allStoredMsgsA")) || [];


var allStoredMsgsB = JSON.parse(localStorage.getItem("allStoredMsgsB")) || [];


//////(allStoredMsgsA)
var allStoredMsgs_counter =JSON.parse(localStorage.getItem("allStoredMsgs_counter"))??0;

var serverStoredLabel_msgArr_counter = JSON.parse(localStorage.getItem("serverStoredLabel_msgArr_counter"))??0;

var storedLabel_msgArr_counter = JSON.parse(localStorage.getItem("storedLabel_msgArr_counter"))??0;





  
   
   
  var ci=-1;   
 
 var chtG_inputCheck_iterator = ""
  
// var chtG_removeCheck_iterator = '' 
 var chtG_pin =JSON.parse(localStorage.getItem("chtG_pin"))
 
 allCont.find(".chtG_pinLock").click(()=>{

chtG_pin = JSON.parse(localStorage.getItem("chtG_pin"))??allCont.find(".chtG_pinAuth_confirmInp").val()

////("your pin is "+chtG_pin)
 
 allCont.find(".chtG_pinAuth_cont").slideDown(); 
 
 
localStorage.setItem("chtG_pin",JSON.stringify(chtG_pin)) 

    
      
//clientMsg[chtG_clientMsg_labelNo].hide();
 // chtG_clientMsg_lockCont[chtG_clientMsg_labelNo].show();
   
 //  $(this).trigger("dblclick")
 })       
       
 allCont.find(".chtG_pinAuth_symInp").keyup(function() {
   
  if($(this).val().length == 2) {
    
  allCont.find(".chtG_pinAuth_enter").slideDown(500);
  
  allCont.find(".chtG_pinAuth_enterSym > span").text($(this).val())
  allCont.find(".chtG_pinAuth_enterInp").focus() 
  
  
  
  }
   
   
 } )      
       
allCont.find(".chtG_pinAuth_enterInp").keyup(function() {
  
   //$(this).parent().css("background","grey")

if($(this).val().length == 4) {

allCont.find(".chtG_pinAuth_confirm").fadeToggle();  
  
  allCont.find(".chtG_pinAuth_confirmInp").focus();
  
  allCont.find(".chtG_pinAuth_confirmInp").attr("placeholder",allCont.find(".chtG_pinAuth_symInp").val().concat(allCont.find(".chtG_pinAuth_enterInp").val()));
} 
  
})


  

  
  
  
allCont.find(".chtG_pinAuth_confirmInp").keyup(function(){
    
 if(allCont.find(".chtG_pinAuth_confirmInp").val()==allCont.find(".chtG_pinAuth_enterSym").text()+allCont.find(".chtG_pinAuth_enterInp").val()){
     
   $(this).parent().css("background","yellowgreen");
allCont.find(".chtG_pinLock").show();

//,"false");
  
  
  
  
 }   
else {
  allCont.find(".chtG_pinLock").hide();
    $(this).parent().css("background","red")
}  



})


    allCont.find(".chtG_pinAuth_confirm > input,.chtG_pinAuth_enter > input").blur(function() {
        
 $(this).parent().css("background","transparent");     
    })
    



 allCont.find(".chtG_createPrivate_pin").click(()=>{
     
 
 allCont.find(".chtG_pinAuth").slideDown(500);
     
     
  allCont.find(".chtG_pinAuth_cont >center").hide(); 
 })

allCont.find(".chtG_pinAuth_contBack,.chtG_delAlert_contBack").click(()=>{
allCont.find(".chtG_pinAuth_cont,.chtG_delAlert_cont").slideUp(); 
})

var audioArrr = localStorage.getItem("audioArr");  
var fileType = localStorage.getItem("fileType")
var chtG_clientMsg_labelArr = [];
var chtG_clientMsg_labelHideArr_id =  JSON.parse(localStorage.getItem("chtG_clientMsg_labelHide_id"))||[]; 


var chtG_clientMsg_hideArr = [];   

var chtG_clientMsg_labelHideArr = [];

var chtG_clientMsg_removeArr = [];
var chtG_clientMsg_removeArr_id = []; 

var chtG_clientMsg_delArr = [];
var chtG_clientMsg_lockArr =JSON.parse(localStorage.getItem("chtG_clientMsg_lock"))||[];   
var chtG_clientMsg_lock_Hidearr =[];
     
   var chtG_clientMsg_labelNo_counter=-1
  

var chtG_clientMsg_replyMsg_id;
 
 var chtG_serverMsg_replyMsg_id;  
      
   
chtG_send.click(()=>{

  //////(allCont.find(".chtG_audioRange").parent().text());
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
 
 var chtG_clientMsg_label = $("<label class='chtG_clientMsg_label' ></label>")     
// allCont.find(".chtG_msgBox_container").prepend(chtG_clientMsg_labelDate);
 // this id will be used for reply msg where it will scroll to the message you replied
var chtG_clientMsg_label_idCont = $("<i style='display:none;'></i>") 
var chtG_clientMsg_label_id = Math.floor(Math.random() * (999999- 000000)) + 000000;
      
 chtG_clientMsg_label_idCont.append(chtG_clientMsg_label_id)
 
chtG_clientMsg_label.attr({"id":"a"+chtG_clientMsg_label_id});


 
 var chtG_clientMsg_inputCheck = $("<input type ='checkbox' class='chtG_clientMsg_inputCheck' disabled />");
 
var chtG_clientMsg_removeCheck = $("<input type ='checkbox' class='chtG_clientMsg_removeCheck' disabled />"); 
 
    
   var chtG_clientMsg_inputCheck_counter=0;
   
var chtG_clientMsg_removeCheck_counter = 0;

/* remove input check if I want to remove a hidden message*/









$(chtG_msgNav_back).add(chtG_send).click(()=>{

for(var i = 0; i<allCont.find(".chtG_clientMsg_inputCheck").length;i++) {
allCont.find(".chtG_clientMsg_inputCheck")[i].checked=false;



chtG_msgNav_counter.html(0);
//allCont.find(".chtG_clientMsg_inputCheck").trigger("change");
chtG_clientMsg_inputCheck_counter--;
    chtG_clientMsg_label.css("background-color","transparent");

chtG_clientMsg_hideArr = [];

 //  chtG_clientMsg_labelArr.pop(chtG_clientMsg_label);
    chtG_msgNav_counter.html(chtG_clientMsg_hideArr.length);

}

})


   
chtG_msgLock.click(()=>{
  



   
   if(chtG_pin == null) {
     
     chtG_pinAuth_cont.slideDown(500);
     


     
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


      

//allCont.find(".chtG_clientMsg_inputCheck").checked=false;
//chtG_msgNav_counter.html(0);
//allCont.find(".chtG_clientMsg_inputCheck").trigger("change");

//chtG_clientMsg_labelArr.splice(0,chtG_clientMsg_labelArr.length)

chtG_msgNav_counter.html(chtG_clientMsg_labelArr.length)            
}    
  
 
 





       
   })     
   var clientMsgWrapper = $('<div class="clientMsgWrapper wrapper"></div>');
 

   
   //reactions for chtG
   
  var chtG_reactionsCont = $('<div class="chtG_reactionsCont"></div>');

 var chtG_reactionsBtn = $('<button>❣️</button><button>😯</button><button> 😂 </button><button>💕</button><button>🌹</button> <button>🔥</button> <button>💧</button> <button>😡</button>');
 
 chtG_reactionsCont.css("display","none");
 chtG_reactionsCont.append(chtG_reactionsBtn);

chtG_reactionsCont.children().click(function() {
 // ////($(this).text())
 
 
 chtG_clientMsg_reaction.show(700)
  chtG_clientMsg_reaction.text($(this).text());
  
  
  chtG_clientMsg_seenStatus.hide(500)


var storedLabel_msgArr_counter = $(this).parent(".chtG_reactionsCont").siblings(".clientMsgWrapper").children(".dummy_clientMsg").children(".storedLabel_msgArr_counter").text();
//storedLabel_msgArr[storedLabel_msgArr_counter3]


storedLabel_msgArr[storedLabel_msgArr_counter].rcnVal = $(this).text();

////(storedLabel_msgArr[storedLabel_msgArr_counter-1].rcnVal)

storedLabel_msgArr[storedLabel_msgArr_counter].rcnVal_id = chtG_clientMsg_label_id;

//storedRxnVal_arr.push({"storedRcnVal":$(this).text(),"storedRxnId":chtG_clientMsg_label_id});
//socket.emit("rxnVal",{rcnVal:$(this).text(),rxnId:chtG_clientMsg_label_id})  
 

localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr));
chtG_reactionsCont.hide(); 
  
})




//reactions for chtG end


   
   
   var chtG_clientMsg_labelNo = chtG_clientMsg_labelNo_counter;
   
 chtG_clientMsg_label.append(chtG_clientMsg_label_idCont,chtG_clientMsg_inputCheck,chtG_clientMsg_removeCheck,clientMsgWrapper,chtG_reactionsCont);
 
var dummy_clientMsg = $("<div class='dummy_clientMsg'></div>") 

var clientMsgX_down;
var clientMsgY_down;

chtG_clientMsg_label.on("touchstart",function(e) {
 clientMsgX_down = e.touches[0].clientX;
 
 clientMsgY_down = e.touches[0].clientY
  
  
})

 chtG_clientMsg_label.on("touchmove",function idFxn(e) {
   
  if(!clientMsgX_down || !clientMsgY_down) {
    return;
  }
   
 var clientMsgX_up = e.touches[0].clientX;
 
var clientMsgY_up = e.touches[0].clientY;

var xDiff = clientMsgX_down - clientMsgX_up;

var yDiff = clientMsgY_down- clientMsgY_up

if(Math.abs(xDiff) > Math.abs(yDiff)) {
 
 if(xDiff<0) {


dummy_reply.show(500)


$(chtG_headerContainer).add(chtG_txtArea_container).show();

dummy_replyMsg.html(clientMsg.html())   
   
chtG_clientMsg_label.css("margin-right",xDiff+"px")   

chtG_txtArea.focus()

chtG_clientMsg_replyMsg_id = chtG_clientMsg_label_id;

return chtG_clientMsg_replyMsg_id;

 }
 
else if(xDiff>10) {
//left
//////()

chtG_txtArea.focus();

 test3 = $(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".clientMsg")

 edit3 = $(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".chtG_clientMsg_edit")

storedEdit_label_msgArr_counter3 = $(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".storedLabel_msgArr_counter").text()


id3 = $(this).attr("id")

chtG_txtArea.html(test3.html());

edit.show();


chtG_txtArea.keyup(function(){
//$("#chtG_typingStatus").html($(this).html())
if(edit.css("display")!=="none") {
if($(this).html()==test3.html())  {
  
chtG_editSend.hide()  
  
}
  
  
else {
  
chtG_editSend.show()  
  
}  
}

})



chtG_editSend.on("click",function(){
  
test3.html(chtG_txtArea.html())  
  
  
  
 test3.html(function(_, html) {
  const urlRegex = /\b(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9]+\.(com|net|io|html|org|gov|edu))\b/g;

  return html.replace(urlRegex, function(url) {
    const href = url.startsWith('http') ? url : `https://${url}`;
    
    return `<a class='msgLink' style='font-weight:bold;text-decoration:underline;border-radius:8px;padding:2px;max-width:100%;white-space:normal;word-wrap:break-word;text-shadow: 1px 1px 2px rgba(255,255,255,0.6);backgound:white' href='${href}'>${url}</a>`;
  });
});

// test3.html(text)
//allCont.find(".chtG_txtArea").html(test3.html());

//socket.emit("editVal",{val:test3.html(),id:id3})

//allCont.find(".chtG_clientMsg_edit").show();

edit.hide();
chtG_editSend.hide();
edit3.show(300)




storedLabel_msgArr[storedEdit_label_msgArr_counter3].val = test3.html();


storedLabel_msgArr[storedEdit_label_msgArr_counter3].storedEdit = 1;


localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr))

////(storedLabel_msgArr[storedLabel_msgArr_counter3].val )


setTimeout(()=>{
chtG_txtArea.html("");
},100)
  

  
 $(this).off("click")
  


  
})  



}







}

else {
  if (yDiff>0) {
  
chtG_reactionsCont.slideDown(300);

chtG_clientMsg_label.css("margin-top","-10px")

chtG_clientMsg_seenStatus.slideDown(300);

var s = setTimeout(()=>{
 chtG_reactionsCont.slideUp(800)
chtG_clientMsg_seenStatus.slideUp(800);


},3000)

}

else {
chtG_reactionsCont.slideUp(800)
chtG_clientMsg_seenStatus.slideUp(800)

}
}

   
 })

chtG_clientMsg_label.on("touchend",function(e) {
 
chtG_clientMsg_label.css({"margin-top":"10px","margin-right":"2px"}) 
 
 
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
 
var chtG_clientMsg_edit =  $("<sup class='chtG_clientMsg_edit'>Edited</sup>")
 
 
var editChecker = 0; 

 var storedLabel_msgArr_counter3 = $("<sup class='storedLabel_msgArr_counter'></sup>");
 
 storedLabel_msgArr_counter3.text(storedLabel_msgArr_counter)
 
 var chtG_clientMsg_time = $("<sub class='chtG_clientMsg_time'></sub>")
 
 chtG_clientMsg_time.text(chtG_clientMsg_timeDate_hr+":"+chtG_clientMsg_timeDate_mn)
 
 
 
// chtG_clientMsg_timeCont.append(chtG_clientMsg_time);
 
 clientMsg.html(chtG_txtArea.html());
 


 
 
 chtG_txtArea.html(null);

//off some ebents



var chtG_clientMsg_lockCont = $(`<div class="chtG_clientMsg_lockCont"><input class="child1" maxlength="1"  placeholder="1" /><input class="child2" maxlength="1" placeholder="2" id="0" /><input class="child3" maxlength="1" placeholder="3" id="1"/><input class="child4" maxlength="1" placeholder="4" id="2"/><input class="child5" maxlength="1" placeholder="5" id="3"/><input class="child6" maxlength="1" placeholder="6" id="4"/></div>`);
 


$(chtG_clientMsg_lockCont).children("input").on("keyup",function(){
  
var eq = $(this).attr("placeholder")

var parent =$(this).parent(".chtG_clientMsg_lockCont").parent(".clientMsgWrapper").parent().attr("id")



  if($(this).val().length>=1) {
    
  $(this).parent().children("input").eq(eq).focus();
  
}

else if($(this).val().length<=0)  {
  
  var a = parseInt($(this).attr("id"))

  
  $(this).parent().children("input").eq(a).focus();
}



if (chtG_clientMsg_lockCont.children("input").eq(0).val()+chtG_clientMsg_lockCont.children("input").eq(1).val()+chtG_clientMsg_lockCont.children("input").eq(2).val()+chtG_clientMsg_lockCont.children("input").eq(3).val()+chtG_clientMsg_lockCont.children("input").eq(4).val()+chtG_clientMsg_lockCont.children("input").eq(5).val() == chtG_pin) {
  
  dummy_clientMsg.show();
 chtG_clientMsg_lockCont.hide();
 
chtG_clientMsg_lockCont.find("input").val("");


}

$.each(chtG_clientMsg_lockArr,function(a,v) {
  
var index = v.indexOf(parent)


if(index!==-1) {
chtG_clientMsg_lockArr.splice(index,1)
}
 localStorage.setItem("chtG_clientMsg_lock",JSON.stringify(chtG_clientMsg_lockArr))
  
})


chtG_clientMsg_label.on("touchstart",function(e) {
 clientMsgX_down = e.touches[0].clientX;
 
 clientMsgY_down = e.touches[0].clientY
  
  
})


 chtG_clientMsg_label.on("touchmove",function idFxn(e) {
   
  if(!clientMsgX_down || !clientMsgY_down) {
    return;
  }
   
 var clientMsgX_up = e.touches[0].clientX;
 
var clientMsgY_up = e.touches[0].clientY;

var xDiff = clientMsgX_down - clientMsgX_up;

var yDiff = clientMsgY_down- clientMsgY_up

if(Math.abs(xDiff) > Math.abs(yDiff)) {
 
 if(xDiff<0) {


dummy_reply.show(500)


chtG_headerContainer.find(chtG_txtArea_container).show();

dummy_replyMsg.html(clientMsg.html())   
   
chtG_clientMsg_label.css("margin-right",xDiff+"px")   

chtG_txtArea.focus()

chtG_clientMsg_replyMsg_id = chtG_clientMsg_label_id;

return chtG_clientMsg_replyMsg_id;

 }
 
else if(xDiff>10)  {
//left
//////()

chtG_txtArea.focus();

 test3 = $(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".clientMsg")

 edit3 = $(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".chtG_clientMsg_edit")

storedEdit_label_msgArr_counter3 = $(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".storedLabel_msgArr_counter").text()


id3 = $(this).attr("id")

chtG_txtArea.html(test3.html());

edit.show();


chtG_txtArea.keyup(function(){

if(edit.css("display")!=="none") {
if($(this).html()==test3.html())  {
  
chtG_editSend.hide()  
  
}
  
  
else {
  
chtG_editSend.show()  
  
}  
}

})



chtG_editSend.on("click",function(){
  
test3.html(chtG_txtArea.html())  
  
  
  
 test3.html(function(_, html) {
  const urlRegex = /\b(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9]+\.(com|net|io|html|org|gov|edu))\b/g;

  return html.replace(urlRegex, function(url) {
    const href = url.startsWith('http') ? url : `https://${url}`;
    
    return `<a class='msgLink' style='font-weight:bold;text-decoration:underline;border-radius:8px;padding:2px;max-width:100%;white-space:normal;word-wrap:break-word;text-shadow: 1px 1px 2px rgba(255,255,255,0.6);backgound:white' href='${href}'>${url}</a>`;
  });
});

// test3.html(text)
//allCont.find(".chtG_txtArea").html(test3.html());

//socket.emit("editVal",{val:test3.html(),id:id3})

//allCont.find(".chtG_clientMsg_edit").show();

edit.hide();
chtG_editSend.hide();
edit3.show(300)




storedLabel_msgArr[storedEdit_label_msgArr_counter3].val = test3.html();


storedLabel_msgArr[storedEdit_label_msgArr_counter3].storedEdit = 1;


localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr))

////(storedLabel_msgArr[storedLabel_msgArr_counter3].val )


setTimeout(()=>{
chtG_txtArea.html("");
},100)
  

  
 $(this).off("click")
  


  
})  



}







}

else {
  if (yDiff>0) {
  
chtG_reactionsCont.slideDown(300);

chtG_clientMsg_label.css("margin-top","-10px")

chtG_clientMsg_seenStatus.slideDown(300);

var s = setTimeout(()=>{
 chtG_reactionsCont.slideUp(800)
chtG_clientMsg_seenStatus.slideUp(800);


},3000)

}

else {
chtG_reactionsCont.slideUp(800)
chtG_clientMsg_seenStatus.slideUp(800)

}
}

   
 })

chtG_clientMsg_label.on("touchend",function(e) {
 
chtG_clientMsg_label.css({"margin-top":"10px","margin-right":"2px"}) 
 
 
})




})



chtG_clientMsg_lockCont.hide()












/*allCont.find(".chtG_clientMsg_lock").blur(()=>{
allCont.find(".chtG_txtArea_container").show();  
})*/



var client_style = $('<div class="client_style"></div> <br /> <br />');
//clientMsg.append(chtG_clientMsg_time)
dummy_clientMsg.append('<div class="unhideBtn" style ="display:none;"><i class="fa fa-eye">Unhide</i> </div>',chtG_clientMsg_reaction,chtG_clientMsg_replyMsg,chtG_clientMsg_seenStatus,clientMsg,storedLabel_msgArr_counter3,chtG_clientMsg_edit,chtG_clientMsg_time,client_style );

if(dummy_replyMsg.text()!=="") {
   chtG_clientMsg_replyMsg.css("display","block");
   
 chtG_clientMsg_replyMsg_content.html(dummy_replyMsg.html())
 
 
 
chtG_clientMsg_replyMsg_content.attr("href","#a"+chtG_clientMsg_replyMsg_id) 
  
  dummy_reply.hide();
  dummy_replyMsg.empty()
 }
  
//////(allCont.find(".chtG_msgBox_container").scrollX)
   
// allCont.find(".chtG_msgBox_container").scrollTop(document.querySelector(".chtG_msgBox_container").scrollHeight+30)

setTimeout(()=>{
if(dummy_clientMsg.height()>= 150) {
  
  var a = dummy_clientMsg.height();
var b = dummy_clientMsg.width(); 
     dummy_clientMsg.css({"transform":"scale(0.8,0.8)","margin-bottom":-0.1*a+"px","margin-top":-0.1*a+"px","margin-right":-0.06*b+"px","border-radius":"1.5rem","padding":"15px","tet-align":"center","border-bottom-right-radius":"0"})
 
 chtG_clientMsg_time.css({"right":"20px","font-size":"17px","bottom":"5px"})
 client_style.css({"top":"-7px","background-color":"red"})
 
$(chtG_clientMsg_edit,chtG_clientMsg_reaction).css({"margin-left":"20px","margin-top":"20px"}) 
 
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

chtG_txtArea.keyup(function() {
   
   if($(this).text()===(chtG_pin)) {

if(clientMsgWrapper.hide()==true) {
 clientMsgWrapper.show();
 chtG_clientMsg_lockCont.find("input").val(null);
}

else {
  clientMsgWrapper.hide();
  chtG_clientMsg_lockCont.find("input").val(null);
}

   }
 })

   
   if(chtG_pin == null) {
     
     chtG_pinAuth_cont.slideToggle(500);
     
clientMsgWrapper.hide(500);

chtG_pinLock.click(()=>{

/*chtG_pin = allCont.find(".chtG_pinAuth_confirmInp").val();

////(`your pin is ${chtG_pin}`)
 
 allCont.find(".chtG_pinAuth_cont").slideToggle(); 
 
 */
 

    
      
clientMsg.eq(chtG_clientMsg_labelNo).hide();
  chtG_clientMsg_lockCont.eq(chtG_clientMsg_labelNo).show();
   
   $(this).trigger("dblclick")
 })    
     
   }
   
else {   
  dummy_clientMsg.hide();
  chtG_clientMsg_lockCont.show();
  
  
}        
            
    })
  
 var chtG_delMsg_fnc = $('  <p class="chtG_delMsg_fnc"> Delete Message</p>');
    
   chtG_msgSetting_listCont.append(chtG_hideMsg_fnc,chtG_delMsg_fnc); 
    
 allCont.append(chtG_msgSettingCont)  
 chtG_msgSettingCont.hide()
   

clientMsgWrapper.append(dummy_clientMsg,chtG_clientMsg_lockCont,"<div class='reshareCheck' > <i class='fa fa-exchange-alt'></i> </div>");


allCont.find(".chtG_msgBox_container").append(chtG_clientMsg_labelDate,chtG_clientMsg_label);  

chtG_msgSettingCont.click(()=>{
 chtG_msgSettingCont.slideUp(500);
})

 


$(chtG_msgNav_back).add(chtG_send).click(()=>{
  
  
  
  clientMsgWrapper.css("background","transparent");
  for(var i=0; i<allCont.find(".chtG_clientMsg_inputCheck").length; i++) {
  
allCont.find(".chtG_clientMsg_inputCheck")[i].disabled = true; 
  
}

//chtG_clientMsg_hideArr =[];

allCont.find(".chtG_clientMsg_inputCheck").hide();
  
  clientMsgWrapper.on("dblclick",()=>{
   
   if(chtG_pin == null) {
     
     allCont.find(".chtG_clientMsg_inputCheck").slideToggle(500);
     


/*allCont.find(".chtG_pinLock").click(()=>{

chtG_pin = allCont.find(".chtG_pinAuth_confirmInp").val();




////(`your pin is ${chtG_pin}`)


 allCont.find(".chtG_pinAuth_cont").slideUp(); 
 

    
      
$(this).trigger("dblclick")
   
 })    
 */    
   }
   
else {   
  dummy_clientMsg.hide();
  chtG_clientMsg_lockCont.show();

  
}        
            
    })
})




 
 
 //range     
  
 
  chtG_send.attr("disabled",true);
 chtG_send.hide()
 
chtG_msgBox_container.animate({scrollTop:chtG_msgBox_container[0].scrollHeight},{duration:1500,easing:"easeInOutQuint"}) 
 
 

  //socket.emit("msgValue",{val:clientMsg.html(), valId:chtG_clientMsg_label_id,replyId:chtG_clientMsg_replyMsg_id,replyVal:chtG_clientMsg_replyMsg_content.html(),replyTxt:chtG_clientMsg_replyMsg_content.text(),sentTime:chtG_clientMsg_time.text()})

  
storedLabel_msgArr.push({"val":clientMsg.html(), "valId":chtG_clientMsg_label_id,"replyId":chtG_clientMsg_replyMsg_id,"replyVal":chtG_clientMsg_replyMsg_content.html(),"replyTxt":chtG_clientMsg_replyMsg_content.text(),'sentTime':chtG_clientMsg_time.text(),"storedCounter":storedLabel_msgArr_counter3.text(),"storedEdit":editChecker,"rcnVal":chtG_clientMsg_reaction.text(),"rcnVal_id":chtG_clientMsg_label_id,"date":chtG_clientMsg_labelDate_span.text(),"parent":chtG_clientMsg_label.attr("id"),"allStored_counter":allStoredMsgs_counter,"disappearDetails":0,"type":"normal"});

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

  
  edit.hide(500)

            
  


  


 clientMsg.html(function(_, html) {
  const urlRegex = /\b(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9]+\.(com|net|io|html|org|gov|edu))\b/g;
  
  return html.replace(urlRegex, function(url) {
    const href = url.startsWith('http') ? url : `https://${url}`;
    return `<a class='msgLink' style='font-weight:bold;text-decoration:underline;border-radius:8px;padding:2px;max-width:100%;white-space:normal;word-wrap:break-word;text-shadow: 1px 1px 2px rgba(255,255,255,0.6);backgound:white' href='${href}'>${url}</a>`;
  });
});

  

  
 


  

  
//now push the new messages inti disappering cobtainer arrays  

  

  



  

  
 
     allCont.find(".dummyAudio").on('timeupdate', function(e) {
e.preventDefault();
e.stopPropagation();
var progressCircle = ($(this)[0].currentTime / $(this)[0].duration) * 360;
    $(this).siblings(".player-circle").css('background-image', `conic-gradient(#1c1c1c ${progressCircle}deg, #fff 0deg)`);
  var thus = $(this).siblings(".player-circle"); 
  
    

  
  
    
    
  });
 
 let playing = false;
 


  allCont.find(".player-circle").on('click',function(e) {
    e.preventDefault();
    e.stopPropagation();
    allCont.find(".chtG_txtArea").blur();
   
 //  playerCircle.css({"animation-play-state":"paused"}) 
    
    
    var a = $(this)
    var rect = $(this)[0].getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    var direction= Math.atan2(y - rect.height / 2, x - rect.width / 2) * (180 / Math.PI)+90
    

  
    if(direction<0) {
      direction = 360+direction
    }
    var progress = (direction / 360) * 100;
    
    
    
    a.css('background-image', `conic-gradient(#1c1c1c ${direction}deg, #fff 0deg)`);
   a.siblings(".dummyAudio")[0].currentTime = (progress / 100)*a.siblings(".dummyAudio")[0].duration;
  
    
    
  });

allCont.find(".player-circle").on('touchmove', function(e) {
   e.preventDefault();
    e.stopPropagation();
    var a = $(this);
    var rect = a[0].getBoundingClientRect();
    var x = e.touches[0].clientX - rect.left;
    var y = e.touches[0].clientY - rect.top;
    var direction = Math.atan2(y - rect.height / 2, x - rect.width / 2) * (180 / Math.PI) + 90;


    
    if(direction<0) {
      direction = 360+direction
    }
    var progress = (direction / 360) * 100;
    
    
    
    $(this).css('background-image', `conic-gradient(#1c1c1c ${direction}deg, #fff 0deg)`);
$(this).siblings(".dummyAudio")[0].currentTime = (progress / 100) * $(this).siblings(".dummyAudio")[0].duration
    
    
    

  }); 
 
 
 
  allCont.find(".dummyAudio").on('play', function() {
    
    $(this).siblings(".player-circle").css('background', 'radial-gradient(circle, green,#66cc00)');
  });


  allCont.find(".dummyAudio").on('ended', function() {
  $(this).siblings(".player-circle").css('transform', 'scale(1)');
    
  }); 
 
 
 // set the background of the message box to the chosen one
 



chtG_msgBox_container.css({"background":dummyChange_finalSelectJson.chatGroups,"background-repeat": "no-repeat","background-size": "cover","background-position":"center","margin-top":"0","flex":"1","overflow":"scroll"})

dummy_clientMsg.css({"background":dummyChange_finalSelectJson.clientMsg,"color":dummyChange_finalSelectJson.clientMsg_color})

msgLink.css("color",dummyChange_finalSelectJson.clientMsg_color);

  
})


   chtG_txtArea.keyup(function(){
   if(edit.css("display")=="none") {
   //  alert($(this).children().length)
     if($(this).text().trim().length==0&&$(this).children().length==0) {
       chtG_send.attr("disabled",true);
      
chtG_send.hide();     
      
     }
     

else {
  chtG_send.attr("disabled",false);
 chtG_send.show();
}     
}
   })
   
   
   
  
     
     
$("document").ready(()=>{
      
 

 
 chtG_txtArea.focus(()=>{
 
      chtG_functions.find(".leaveChtG").hide(1000);
 })
 
chtG_txtArea.keyup(()=>{

  chtG_txtArea.css("width","74.3vw")

if(chtG_txtArea.height()<77) {
  
chtG_functions.find(".leaveChtG").hide(100);
    
   chtG_videoChat.hide(100);


chtG_add_invFriends.hide(100)

//allCont.find(".chtG_send").addClass("chtG_send_toggle");
chtG_voiceChat.hide(100)


}


else if(chtG_txtArea.height()<40) {
  
chtG_voiceChat.removeClass("chtG_voiceChat_toggle");

chtG_videoChat.removeClass("chtG_videoChat_toggle");

chtG_add_invFriends.removeClass("chtG_add_invFriends_toggle");
chtG_send.removeClass("chtG_send_toggle");
chtG_functions.find(".leaveChtG").show(100);
}

else if(chtG_txtArea.height()>77) {
  
  chtG_videoChat.add(chtG_voiceChat).show()
  chtG_videoChat.addClass("chtG_videoChat_toggle");

chtG_voiceChat.addClass("chtG_voiceChat_toggle");

chtG_add_invFriends.addClass("chtG_add_invFriends_toggle");

chtG_send.addClass("chtG_send_toggle");
}
console.log(chtG_txtArea. css ("height"));
  
 })

chtG_txtArea.blur(()=> {
 chtG_txtArea.css("width","150px")
 
  
chtG_voiceChat.removeClass("chtG_voiceChat_toggle");

chtG_videoChat.removeClass("chtG_videoChat_toggle");

chtG_add_invFriends.removeClass("chtG_add_invFriends_toggle");
chtG_send.removeClass("chtG_send_toggle");
chtG_functions.find(".leaveChtG").show(100);
  chtG_add_invFriends.show()
  chtG_videoChat.add(chtG_voiceChat).show(100)
})

   //setting counter array of chtG_audioBtn to -1, will increase as we record more voices

var chtG_audioBtn_counterArray = -1;

var chtG_audioRange_counterArray = -1;


let startButton = $('#start-button');
  let stopButton = $('#stop-button');
  let loudnessContainer = $('#loudness-container');
//  let audio = $('#audio');
  
 let status = false;
  let loudnessData = [];
var recorder;

 allCont.find(".chtG_voiceChat").on("click",(e)=>{
  
  //  e.stopPropagation();
 // passive=true;
  e.preventDefault();
  
 
 //   // //////();
                
      if(navigator.mediaDevices || navigator.mediaDevices.getUserMedia()) {
     
  allCont.find(".chtG_txtArea_container").hide()
 allCont.find(".chtG_audioRec_iconCont").show();   
     
     
   var device = navigator.mediaDevices.getUserMedia({audio : true});
   
   
   
   
var items = [];   
   
   
   
   device.then(stream=>{
     
     var recorder_options = {mimeType: 'audio/webm;codecs=opus'};
     
     



 recorder = new MediaRecorder(stream, recorder_options);


    const audioContext = new AudioContext();
    const analyser = audioContext.createAnalyser();
    const microphone = audioContext.createMediaStreamSource(stream);
    microphone.connect(analyser);

    analyser.fftSize = 256;
    const bufferLength = analyser.frequencyBinCount;
    const data = new Uint8Array(bufferLength);
    let loudnes;

    function analyze() {
      requestAnimationFrame(analyze);
      analyser.getByteTimeDomainData(data);
      loudnes = 0;     
            
            for (let i = 0; i < bufferLength; i++) {         loudnes = Math.abs(data[i]);       }       loudnessData.push(loudnes);
return data;
    }

    analyze();



   recorder.ondataavailable = e => {
   
   items.push(e.data);
   }  

   
  
    recorder.onstop = e => {
      
   // increasing chtG_audioBtn_counterArray //
   
 //  chtG_audioBtn_counterArray++;
 //   chtG_audioRange_counterArray++;  
        
   var blob = new Blob(items,{type:"audio/webm" });
     var src = URL.createObjectURL(blob);
     

var audio = $(` <audio id="audio" src="${src}" class="dummyAudio" ></audio>`)

//items=[];

 var cont = $('<div style="backgrund-color:blue;display:inline-block;align-items:center;margin-right:10px;position:relative;"disabled></div>')
   var playerCircle = $('<div class="player-circle" id="player-circle" contenteditable="false"></div>')
  
 

          
 var playerCircleSpace = $('<span class="player-circleSpace" style="opaity:0;margn-left:-8px;widh:90px; heght:50px; backgrund:red;" contentditable="false">↓</span>')





  cont.prepend("<button style='opacity:0;' disabled contenteditable='false'>h</button>",playerCircle,audio)
  
  cont.append(playerCircleSpace);
  
  chtG_txtArea.append(cont)
  
 // allCont.append(dummyAudio)
  


  let playing = false;


    dummyAudio.on('timeupdate', function(e) {
e.preventDefault();
e.stopPropagation();
var progressCircle = ($(this)[0].currentTime / $(this)[0].duration) * 360;
    $(this).siblings(".player-circle").css('background-image', `conic-gradient(#1c1c1c ${progressCircle}deg, #fff 0deg)`);
  var thus = $(this).siblings(".player-circle"); 
  
    

  
  
    
    
  });

  player-circle.on('contextmenu',function(e) {
    e.preventDefault();
    e.stopPropagation();
    var thus = $(this)
    if (!playing) {
      $(this).siblings(".dummyAudio")[0].play();
      playing = true;
      $(this).addClass('playing');
      
      
  var audioContext = new AudioContext();
  var analyser = audioContext.createAnalyser();
  var source = audioContext.createMediaElementSource($(this).siblings(".dummyAudio")[0]);

  source.connect(analyser);
  analyser.connect(audioContext.destination);

  analyser.fftSize = 256;
  var frequencyData = new Uint8Array(analyser.frequencyBinCount);    
      
      
  function updateFrequencyData() {
    
    requestAnimationFrame(updateFrequencyData);
    analyser.getByteFrequencyData(frequencyData);
    var loudness = Math.max(...frequencyData) / 256;
    thus.css('transform', `scale(${1 + loudness / 10})`);

    var hue = Math.floor(loudness * 360);
   thus.css('borderColor', `hsl(${hue}, 100%, 50%)`);
    thus.css('boxShadow', `0 0 15px hsl(${hue}, 100%, 50%)`);
  }
  
  
  updateFrequencyData();      
      
    } else {
      $(this).siblings(".dummyAudio")[0].pause();
      playing = false;
      $(this).removeClass('playing');
    }
  });


  allCont.find(".player-circle").on('click',function(e) {
    e.preventDefault();
    e.stopPropagation();
    allCont.find(".chtG_txtArea").blur();
   
 //  playerCircle.css({"animation-play-state":"paused"}) 
    
    
    var a = $(this)
    var rect = $(this)[0].getBoundingClientRect();
    var x = e.clientX - rect.left;
    var y = e.clientY - rect.top;
    var direction= Math.atan2(y - rect.height / 2, x - rect.width / 2) * (180 / Math.PI)+90
    

  
    if(direction<0) {
      direction = 360+direction
    }
    var progress = (direction / 360) * 100;
    
    
    
    a.css('background-image', `conic-gradient(#1c1c1c ${direction}deg, #fff 0deg)`);
   a.siblings(".dummyAudio")[0].currentTime = (progress / 100)*a.siblings(".dummyAudio")[0].duration;
  
    
    
  });

allCont.find(".player-circle").on('touchmove', function(e) {
   e.preventDefault();
    e.stopPropagation();
    var a = $(this);
    var rect = a[0].getBoundingClientRect();
    var x = e.touches[0].clientX - rect.left;
    var y = e.touches[0].clientY - rect.top;
    var direction = Math.atan2(y - rect.height / 2, x - rect.width / 2) * (180 / Math.PI) + 90;


    
    if(direction<0) {
      direction = 360+direction
    }
    var progress = (direction / 360) * 100;
    
    
    
    $(this).css('background-image', `conic-gradient(#1c1c1c ${direction}deg, #fff 0deg)`);
$(this).siblings(".dummyAudio")[0].currentTime = (progress / 100) * $(this).siblings(".dummyAudio")[0].duration
    
    
    

  });





  allCont.find(".dummyAudio").on('play', function() {
    
    $(this).siblings(".player-circle").css('background', 'radial-gradient(circle, green,#66cc00)');
  });


  allCont.find(".dummyAudio").on('ended', function() {
  $(this).siblings(".player-circle").css('transform', 'scale(1)');
    
  });





playerCircleSpace.html(function(_,html) {
  
  return html.replace(/(↓)/g,function(e) {
  return `<a style='font-weight:bolder;text-decoration:none;' href='#'disabled>${e}</a>`
})
})






  chtG_txtArea.on("keyup",function(){
 
    if(!cont.html().includes("↓")) {

 playerCircle.remove();   

playerCircleSpace.remove();
  audio.remove()
}  



if(playerCircleSpace.text()[0]!=="↓") {
  
cont.append(playerCircleSpace.text()[0])

chtG_txtArea.blur()
playerCircleSpace.text(`↓`)

playerCircleSpace.html(function(_,html) {
  
  return html.replace(/(↓)/g,function(e) {
  return `<a style='font-weight:bolder;text-decoration:none;' href='#'disabled>${e}</a>`
})
})


}




})


    
  
  















  










    
  








  
}


    
      for (let i = 0; i < bufferLength; i++) {
      
   let loudnessBar = $('<div class="loudness-bar"></div>');    //loudnessBar.css("height","5px")
    allCont.find(".box").append(loudnessBar);  
      }
      
      


  var a = setInterval(() => {
  
  const volumes = analyze();
  
   for (let i = 0;i<allCont.find(".loudness-bar").length; i++) {
            const volume = volumes[i * Math.floor(volumes.length / allCont.find(".loudness-bar").length)];
            const barHeight = Math.floor((Math.abs(volume -allCont.find(".loudness-bar").length)) / allCont.find(".loudness-bar").length * 35);
            allCont.find(".loudness-bar").eq(i).css("height",`${barHeight}px`);
             
        $('.box').scrollLeft($('.box')[0].scrollWidth);
        
 $('.box').scrollTop($('.box')[0].scrollHeight);       
        
      
   }    
      
      
    }, 300); 
   
   
 recorder.start(); 
     
   
$("#play-pauseRec").on("click",function(){

if ($(this).attr("class")=="fa fa-play") {
  
  
  $(this).attr("class","fa fa-pause")
  
  recorder.resume()

}

else {
  
  
  $(this).attr("class","fa fa-play")
/*var blo = new Blob(items,{type:"audio/webm" });
     var src = URL.createObjectURL(blo);
     
allCont.find(".dummyRec_audio").attr("src",src)
*/
recorder.pause();
items = []
clearInterval(a);  
  
}


  
})

   
   allCont.find(".chtG_voiceChat_send").on("click",(e)=>{
    // e.preventDefault();
  // e.stopPropagation();
  
  recorder.stop()
  //  $("#play-pauseRec").attr("class","fa fa-pause")
  allCont.find(".chtG_txtArea_container").show()
  
  allCont.find(".chtG_audioRec_iconCont").hide()
   allCont.find(".chtG_txtArea").trigger("keyup");
 //  e.preventDefault();
   console.log("8");
 // if(recorder.state==="inactive")return;



 //  //// ($(this).html());
// clearInterval(a)
  
   
     
   })
   
   }) 
   
  


   
   
    }
   
   else {
    //   // //////("error")
   }
    
    
   })  

 
 
  
allCont.find(".button").blur(()=>{
 // //////(allCont.find(".button").text()); 
  allCont.find(".button").hide();
})
 
 })
 
   
  $("#chtG_videoInput").change(()=>{
  
  // //////()
  var file = $("#chtG_videoInput").prop("files")[0];
  
  var src = URL.createObjectURL(file);
  
   var chtG_videoCont = $('<div class="chtG_videoCont"> </div>');
    
   var chtG_video = $('<span class="chtG_video"></span>');
    
    chtG_videoCont.prepend(chtG_video)
    
        
 var chtG_videoPlayer = $('<video class="chtG_videoPlayer" src="" autoplay controls><b>try</b></video>');

chtG_video.append(chtG_videoPlayer)
        
        
    
  
  $(chtG_videoPlayer).attr("src",src);
 
allCont.find(".chtG_txtArea").append(chtG_videoCont)
  $(chtG_videoPlayer)[0].play()
 
 chtG_videoCont.focus();
     
   }) 

/* images file script*/

$("#chtG_imgsFile").change(function(e){
  
  var imgFile= this.files[0]

var imgFileId = Math.floor(Math.random() * (999999- 000000)) + 000000;




//socket.emit("imgFile",{"file":imgFile,"id":imgFileId})

//var src = URL.createObjectURL(imgFile)
var reader = new FileReader();

reader.onload = function(e){
 var src=e.target.result

imgFileStore_arr.push({"file":e.target.result,"id":imgFileId})




var chtG_image = $('<img class="chtG_image" />');
   
  var random =  Math.floor(Math.random() * (999999- 000000)) + 000000
   

   chtG_image.attr({"src":src,"id":"imgFile"+imgFileId});



    allCont.find(".chtG_txtArea").append(chtG_image)
//    chtG_image.parent().append(`<h1>${chtG_image.attr("value")}</h1>`) 
//    allCont.append(chtG_imageSub_cont)
    
    allCont.find(".chtG_send").show()
   
}
reader.readAsDataURL(imgFile)
    $(this).val(null)


})

   
// prompt();
 // ////(allCont.find(".chtG_audioSlider_cont").text())       
/*setInterval(()=>{ 
 allCont.find(".chtG_clientMsg_lock4").focus(()=>{
   
 })
}) 
 */
 setInterval (()=>{
  allCont.find(".chtG_clientMsg_lockCont > input").focus(()=>{
 //allCont.find(".chtG_txtArea_container").hide(); 
 allCont.find(".chtG_clientMsg_lockCont").css("margin-bottom","50px");
 })
 
 allCont.find(".chtG_clientMsg_lockCont > input").blur(()=>{
 allCont.find(".chtG_clientMsg_lockCont").css("margin-bottom","30px");
 })
 
 },500)
 
allCont.find(".chtg_msgNav_more").hover(()=>{

allCont.find(".chtG_navMenu_cont").slideToggle();
allCont.find(".chtG_navMenu").slideDown(500);  
})

allCont.find(".chtG_hideList_btn").click(()=>{
allCont.find(".chatGroups_container,.chtG_msgHide_list").slideToggle();

chtG_msgHide_list.css("display","flex");

})
allCont.find(".chtG_msgHide_list > h3").click(()=>{
  allCont.find(".chatGroups_container,.chtG_msgHide_list").slideToggle();
})


 
 

allCont.find(".chtG_msgHide_addList").click(()=>{

allCont.find(".chtG_clientMsg_label").show()
        $.each(chtG_clientMsg_labelHideArr, function(a, v) {
   
          v.hide();
        });


allCont.find(".chatGroups_container").show(500);
   
chtG_msgHide_list.hide(300)
   
 //allCont.find(".chtG_headerContainer,.chtG_msgNav_cont").slideToggle();
 
 

  //chtG_msgSettingCont.slideDown(500)
 
// ////(chtG_clientMsg_hideArr.length + "Label" + allCont.find(".chtG_clientMsg_label").length)
 
 if (chtG_clientMsg_hideArr.length !== $allCont.find(".chtG_clientMsg_label").length) {
  
  allCont.find(".chtG_headerContainer,.chtG_msgNav_cont").slideToggle();
//clientMsgWrapper.css("background","#202023");

allCont.find(".chtG_clientMsg_inputCheck").show();

for(var i=0; i<allCont.find(".chtG_clientMsg_inputCheck").length; i++) {
  
allCont.find(".chtG_clientMsg_inputCheck")[i].disabled = false; 
  
}

allCont.find(".clientMsgWrapper").off("dblclick")

//clientMsgWrapper.css("backgroun-color","blue");

//chtG_clientMsg_inputCheck[chtG_clientMsg_labelNo].attr("checked")

/*allCont.find(".clientMsgWrapper").click(function(){

//chtG_msgNav_counterArr =1;

if($(this).css("background")=="transparent") {

  $(this).css("background","#202023");
  
 // chtG_msgNav_counterArr=0;
}

else {
  
$(this).css("background","transparent");
}
  
})*/
 
}
 
//clientMsgWrapper.css("background","#202023");

//allCont.find(".chtG_clientMsg_inputCheck").show();
   
 })









 
allCont.find(".dummy_replyCancel,.editCancel").click(function(){
 
 allCont.find(".dummy_replyMsg").empty();
//allCont.find(".dummy_reply").hide(500)  
 $(this).parent().hide(500);
 allCont.find(".chtG_txtArea").empty().blur();
allCont.find(".chtG_editSend").hide();
})  
  
allCont.find(".chtG_msgNav_cont").hide(); 
 
 
var clientMsg_boxX_down;
var clientMsg_boxY_down;

allCont.find(".chtG_msgBox_container").on("touchstart",function(e) {
 clientMsg_boxX_down = e.touches[0].clientX;
 
 clientMsg_boxY_down = e.touches[0].clientY
  
  
})


 allCont.find(".chtG_msgBox_container").on("touchmove",function(e) {
   
  if(!clientMsg_boxX_down || !clientMsg_boxY_down) {
    return;
  }
   
 var clientMsgX_up = e.touches[0].clientX;
 
var clientMsgY_up = e.touches[0].clientY;

var xDiff = clientMsg_boxX_down - clientMsgX_up;

var yDiff = clientMsg_boxY_down- clientMsgY_up

if(Math.abs(xDiff) > Math.abs(yDiff)) {
 
 if(xDiff<0) {




 }
 
else {

} 
}

else {
  if (yDiff>0) {
  
//allCont.find(".chtG_headerContainer,.chtG_txtArea_container").slideUp(500)

}

else {
//allCont.find(".chtG_headerContainer,.chtG_txtArea_container").slideDown(500)

}
}

   
 })

allCont.find(".chtG_msgBox_container").on("touchend",function(e) {
 
//chtG_clientMsg_label.css({"margin-top":"10px","margin-right":"2px"}) 
 
 
})
 
/* $("a").click(function(e){
   e.preventDefault();
   e.stopPropagation()
 })*/
 
 
 
 
 
 

 
 
   

   






//get local storage Value
$(function(){
const checkDisappearingMessages = () => {
    const currentTime = Date.now();
    for (let a = chtG_disappearingMsg_arr.length - 1; a >= 0; a--) {
      if (currentTime >= chtG_disappearingMsg_arr[a].nex) {
     
        // Update storedLabel_msgArr
        for (var i = storedLabel_msgArr.length - 1; i >= 0; i--) {
          if ($("#a" + chtG_disappearingMsg_arr[a].par).attr("id") == storedLabel_msgArr[i].parent) {
            storedLabel_msgArr[i].parent = "deleted";
            localStorage.setItem("storedMsgVal", JSON.stringify(storedLabel_msgArr));
          }
        }
        
           // Remove message
        $("#a" + chtG_disappearingMsg_arr[a].par).remove();
        
        // Remove from array and update local storage
        chtG_disappearingMsg_arr.splice(a, 1);
        localStorage.setItem("chtG_disappearingMsg_arr", JSON.stringify(chtG_disappearingMsg_arr));
      }
    }
  };

  // Run check every second
  setInterval(checkDisappearingMessages, 1000);

var allStoredMsgs = [storedLabel_msgArr,serverStoredLabel_msgArr]




  //  console.log('Name loaded:', nameArr);



for (var i=0;i<allStoredMsgs_counter;i++) {
//  alert(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]])
//////(allStoredMsgs_counter)
 if(allStoredMsgsA[i]==0) {
if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].parent!=="deleted" && allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].disappearDetails ==0 ) {
  if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].type=="normal") {
var chtG_clientMsg_labelDate = $("<div class='chtG_clientMsg_labelDate'></div>")
 var chtG_clientMsg_labelDate_span = $("<span class='chtG_clientMsg_labelDate_span'></span>") 
chtG_clientMsg_labelDate.append(chtG_clientMsg_labelDate_span) 

 chtG_clientMsg_labelDate_span.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].date);



  if(chtG_clientMsg_labelDate_span.text().length !==0) { 
   chtG_clientMsg_labelDate.show();
  }
else {
   chtG_clientMsg_labelDate.hide()  
}


  var chtG_clientMsg_label = $("<label class='chtG_clientMsg_label' ></label>")     
  


  
// allCont.find(".chtG_msgBox_container").prepend(chtG_clientMsg_labelDate);
 // this id will be used for reply msg where it will scroll to the message you replied
var chtG_clientMsg_label_idCont = $("<i class='chtG_clientMsg_label_idCont' style='display:none;'></i>") 
var chtG_clientMsg_label_id = $("<i class='chtG_clientMsg_label_id'></i>");

chtG_clientMsg_label_id.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].valId)
      
 chtG_clientMsg_label_idCont.append(chtG_clientMsg_label_id)
 
chtG_clientMsg_label.attr({"id":"a"+chtG_clientMsg_label_id.text(),"for":"b"+chtG_clientMsg_label_id.text()});
  
  
  
 var chtG_clientMsg_inputCheck = $("<input type ='checkbox' class='chtG_clientMsg_inputCheck' disabled />");
 
 
 chtG_clientMsg_inputCheck.attr("id","b"+chtG_clientMsg_label_id.text())
 
var chtG_clientMsg_removeCheck = $("<input type ='checkbox' class='chtG_clientMsg_removeCheck' disabled />"); 
 
    
   var chtG_clientMsg_inputCheck_counter=0;
   
var chtG_clientMsg_removeCheck_counter = 0;
  
var clientMsgWrapper = $('<div class="clientMsgWrapper wrapper"></div>');

var chtG_clientReactionsCont = $('<div class="chtG_reactionsCont"></div>');

 var chtG_reactionsBtn = $('<button>❣️</button><button>😯</button><button> 😂 </button><button>💕</button><button>🌹</button> <button>🔥</button> <button>💧</button> <button>😡</button>');
 
 allCont.find(".chtG_reactionsCont").css("display","none");
 chtG_clientReactionsCont.append(chtG_reactionsBtn);
 
//(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].rcnVal_id) 
 

// allCont.append(`<h1>${data.rcvdRcnVal}</h1>`) 
  
chtG_clientReactionsCont.children().click(function() {
 // ////($(this).text())
 
 
 $(this).parent(".chtG_reactionsCont").siblings(".clientMsgWrapper").children(".dummy_clientMsg").children(".chtG_clientMsg_reaction").css("display","flex")

   $(this).parent(".chtG_reactionsCont").siblings(".clientMsgWrapper").children(".dummy_clientMsg").children(".chtG_clientMsg_reaction").text($(this).text());
  
  $(this).parent(".chtG_reactionsCont").hide();

 $(this).parent(".chtG_reactionsCont").siblings(".chtG_clientMsg_seenStatus").hide(500)
  
  
 // ////($(this).text())
 
 

var storedLabel_msgArr_counter = $(this).parent(".chtG_reactionsCont").siblings(".clientMsgWrapper").children(".dummy_clientMsg").children(".storedLabel_msgArr_counter").text();

//alert(storedLabel_msgArr_counter)

//storedLabel_msgArr[storedLabel_msgArr_counter3]


storedLabel_msgArr[storedLabel_msgArr_counter].rcnVal = $(this).text();

////(storedLabel_msgArr[storedLabel_msgArr_counter-1].rcnVal)

storedLabel_msgArr[storedLabel_msgArr_counter].rcnVal_id = $(this).parent(".chtG_reactionsCont").siblings(".chtG_clientMsg_label_idCont").children(".chtG_clientMsg_label_id").text()

//storedRxnVal_arr.push({"storedRcnVal":$(this).text(),"storedRxnId":chtG_clientMsg_label_id});
//socket.emit("storedRxnVal",{rcnVal:$(this).text(),rxnId:$(this).parent(".chtG_reactionsCont").siblings(".chtG_clientMsg_label_idCont").children(".chtG_clientMsg_label_id").text(),counter3:storedLabel_msgArr_counter3.text()})  
 

localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr));
$(this).parent().hide(); 
  


  
})

 
 
 
 var chtG_clientMsg_reaction = $("<div class='chtG_clientMsg_reaction'></div><br />")


if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].rcnVal!=="") {
  
chtG_clientMsg_reaction.css("display","flex")


chtG_clientMsg_reaction.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].rcnVal);
  
}


 var chtG_clientMsg_replyMsg = $("<div class='chtG_clientMsg_replyMsg'><b style='color:green;'> Reply to > </b><b style='color:red;text-align:left;'>Ade</b><br /></div>")
 
 var chtG_clientMsg_replyMsg_content = $( "<a style='text-decoration:none;' href='#'><i style='opcity:1;' class='chtG_clientMsg_replyMsg_content'></i></a>")
 
 
 
 chtG_clientMsg_replyMsg.append(chtG_clientMsg_replyMsg_content)
 
 
 
 
 
 
var chtG_clientMsg_seenStatus = $("<div class='chtG_clientMsg_seenStatus'>Seen</div>") 
 var chtG_clientMsg_edit =  $("<sup class='chtG_clientMsg_edit'>Edited</sup>")
 
 
 
 if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].storedEdit == 1) {

 chtG_clientMsg_edit.css("display","block");  
   
   
 }
 
 
 var storedLabel_msgArr_counter3 = $("<sup class='storedLabel_msgArr_counter'></sup>");
 
 storedLabel_msgArr_counter3.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].storedCounter)
 var chtG_clientMsg_time = $("<sub class='chtG_clientMsg_time'></sub>")
 
 chtG_clientMsg_time.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].sentTime)
 var client_style = $('<div class="client_style"></div> <br /> <br />');
 var clientMsg = $('<div  class="clientMsg allParent"></div>');

clientMsg.html(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].val);
  
  
  


 
var chtG_clientMsg_lockCont = $(`<div class="chtG_clientMsg_lockCont"><input class="child1" maxlength="1"  placeholder="1" /><input class="child2" maxlength="1" placeholder="2" id="0" /><input class="child3" maxlength="1" placeholder="3" id="1"/><input class="child4" maxlength="1" placeholder="4" id="2"/><input class="child5" maxlength="1" placeholder="5" id="3"/><input class="child6" maxlength="1" placeholder="6" id="4"/></div>`);
 
allCont.find(".chtG_clientMsg_lock").blur(()=>{
allCont.find(".chtG_txtArea_container").show();  
})


chtG_clientMsg_lockCont.hide()
  
  
  var dummy_clientMsg = $("<div class='dummy_clientMsg'></div>") 

 chtG_clientMsg_label.append(chtG_clientMsg_label_idCont,chtG_clientMsg_inputCheck,chtG_clientMsg_removeCheck,clientMsgWrapper,chtG_clientReactionsCont); 
 
 
clientMsgWrapper.append(dummy_clientMsg,chtG_clientMsg_lockCont);  
 dummy_clientMsg.append('<div class="unhideBtn" style="display:none;"><i class="fa fa-eye" >Unhide</i></div>',chtG_clientMsg_reaction,chtG_clientMsg_replyMsg,chtG_clientMsg_seenStatus,clientMsg,client_style,storedLabel_msgArr_counter3,chtG_clientMsg_edit,chtG_clientMsg_time);  
 
allCont.find("#chtG_msgBox_container").append(chtG_clientMsg_labelDate,chtG_clientMsg_label)
 

 
 
 if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].replyTxt!=="") {

   chtG_clientMsg_replyMsg.css("display","block");
   
 chtG_clientMsg_replyMsg_content.html(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].replyVal)
 
chtG_clientMsg_replyMsg_content.attr("href","#a"+allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].replyId) 
  
}



chtG_clientMsg_label.on("touchstart",function(e) {
  
 clientMsgX_down = e.touches[0].clientX;
 
 clientMsgY_down = e.touches[0].clientY
 
  
})


 chtG_clientMsg_label.on("touchmove",function idFxn(e) {
   
  if(!clientMsgX_down || !clientMsgY_down) {
    return;
  }
   
 var clientMsgX_up = e.touches[0].clientX;
 
var clientMsgY_up = e.touches[0].clientY;

var xDiff = clientMsgX_down - clientMsgX_up;

var yDiff = clientMsgY_down- clientMsgY_up

if(Math.abs(xDiff) > Math.abs(yDiff)) {
 
 if(xDiff<0) {


allCont.find(".dummy_reply").show(500)
allCont.find(".chtG_txtArea").focus()

allCont.find(".chtG_headerContainer,.chtG_txtArea_container").show();

allCont.find(".dummy_replyMsg").html($(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".clientMsg").html()) 
   
chtG_clientMsg_label.css("margin-right",xDiff+"px")   


//////(allCont.find(".chtG_clientMsg_label_idCont").text())
chtG_clientMsg_replyMsg_id = $(this).children(".chtG_clientMsg_label_idCont").children(".chtG_clientMsg_label_id").text()

return chtG_clientMsg_replyMsg_id;

 }
 
 else if(xDiff>10) {
//left
//////()
allCont.find(".chtG_txtArea").focus();

 test3 = $(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".clientMsg")

edit3 = $(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".chtG_clientMsg_edit")

storedEdit_label_msgArr_counter3 = $(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".storedLabel_msgArr_counter").text()


id3 = $(this).attr("id")

allCont.find(".chtG_txtArea").html(test3.html());

allCont.find(".edit").show();


allCont.find(".chtG_txtArea").keyup(function(){

if($('.edit').css("display")!=="none") {
if($(this).html()==test3.html())  {
  
allCont.find(".chtG_editSend").hide()  
  
}
  
  
else {
  
allCont.find(".chtG_editSend").show()  
  
}  
}

})



allCont.find(".chtG_editSend").on("click",function(){  
 test3.html(allCont.find(".chtG_txtArea").html())   

test3.html(function(_, html) {
  const urlRegex = /\b(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9]+\.(com|net|io|html|org|gov|edu))\b/g;
  
  return html.replace(urlRegex, function(url) {
    const href = url.startsWith('http') ? url : `https://${url}`;
    return `<a class='msgLink' style='font-weight:bold;text-decoration:underline;border-radius:8px;padding:2px;max-width:100%;white-space:normal;word-wrap:break-word;text-shadow: 1px 1px 2px rgba(255,255,255,0.6);backgound:white' href='${href}'>${url}</a>`;
  });
});


// test3.html(allCont.find(".chtG_txtArea").html())
//allCont.find(".chtG_txtArea").html(test3.html());

//socket.emit("editVal",{val:test3.html(),id:id3})

//allCont.find(".chtG_clientMsg_edit").show();

allCont.find(".edit").hide();
allCont.find(".chtG_editSend").hide();
edit3.show(300)




storedLabel_msgArr[storedEdit_label_msgArr_counter3].val = test3.html();


storedLabel_msgArr[storedEdit_label_msgArr_counter3].storedEdit = 1;


localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr))

//////(storedLabel_msgArr[storedLabel_msgArr_counter3].val )


setTimeout(()=>{
allCont.find(".chtG_txtArea").html("");
},100)
  

  
  $(this).off("click")

  
 
  
})  



}

}

else {
  if (yDiff>0) {
  
$(this).children(".chtG_reactionsCont").slideDown(300);

chtG_clientMsg_label.css("margin-top","-10px")

chtG_clientMsg_seenStatus.slideDown(300);

var s = setTimeout(()=>{
 chtG_clientReactionsCont.slideUp(800)
chtG_clientMsg_seenStatus.slideUp(800);


},3000)

}

else {
chtG_clientReactionsCont.slideUp(800)
chtG_clientMsg_seenStatus.slideUp(800)

}
}

   
 })

chtG_clientMsg_label.on("touchend",function(e) {
 
chtG_clientMsg_label.css({"margin-top":"10px","margin-right":"2px"}) 
 
 
})



if(dummy_clientMsg.height()>= 150) {
  
  var a = dummy_clientMsg.height();
var b = dummy_clientMsg.width()
     dummy_clientMsg.css({"transform":"scale(0.8,0.8)","margin-bottom":-0.1*a+"px","margin-top":-0.1*a+"px","margin-right":-0.06*b+"px","border-radius":"1.5rem","padding":"15px","tet-align":"center","border-bottom-right-radius":"0"})
// chtG_clientMsg_time.css({"bottom":"15px"})
chtG_clientMsg_time.css({"bottom":"15px"})
 
$(chtG_clientMsg_edit,chtG_clientMsg_reaction).css({"margin-left":"20px","margin-top":"20px"}) 
 
   }
    
clientMsg.html(function(_, html) {
  const urlRegex = /\b(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9]+\.(com|net|io|html|org|gov|edu))\b/g;
  
  return html.replace(urlRegex, function(url) {
    const href = url.startsWith('http') ? url : `https://${url}`;
    return `<a class='msgLink' style='font-weight:bold;text-decoration:underline;border-radius:8px;padding:2px;max-width:100%;white-space:normal;word-wrap:break-word;text-shadow: 1px 1px 2px rgba(255,255,255,0.6);backgound:white' href='${href}'>${url}</a>`;
  });
});

}


  
   
 

// <!--reloaded poll script-->

else if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].type=="poll") {

  var chtG_clientMsg_labelDate = $("<div class='chtG_clientMsg_labelDate'></div>")
 var chtG_clientMsg_labelDate_span = $("<span class='chtG_clientMsg_labelDate_span'></span>") 
chtG_clientMsg_labelDate.append(chtG_clientMsg_labelDate_span) 

 chtG_clientMsg_labelDate_span.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].date);

  if(chtG_clientMsg_labelDate_span.text().length !==0) { 
   chtG_clientMsg_labelDate.show();
  }
else {
   chtG_clientMsg_labelDate.hide()  
}

var cont = $("<label class='chtG_clientMsg_label' ></label>")     
  


  
var chtG_clientMsg_label_idCont = $("<i class='chtG_clientMsg_label_idCont' style='display:none;'></i>") 
var chtG_clientMsg_label_id = $("<i class='chtG_clientMsg_label_id'></i>");

chtG_clientMsg_label_id.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].valId)
 chtG_clientMsg_label_idCont.append(chtG_clientMsg_label_id)

cont.attr({"id":"a"+chtG_clientMsg_label_id.text(),"for":"b"+chtG_clientMsg_label_id.text()});
  

  
 var chtG_clientMsg_inputCheck = $("<input type ='checkbox' class='chtG_clientMsg_inputCheck' disabled />");
 
 
 chtG_clientMsg_inputCheck.attr("id","b"+chtG_clientMsg_label_id.text())
 
var chtG_clientMsg_removeCheck = $("<input type ='checkbox' class='chtG_clientMsg_removeCheck' disabled />"); 
 
    
   var chtG_clientMsg_inputCheck_counter=0;
   
var chtG_clientMsg_removeCheck_counter = 0;
 
  
    var poll_questionInput = allCont.find(".poll_questionBox input") 
 
 var wrapper = $("<div class='clientMsgWrapper poll_wrapper wrapper'>");
 
    //reactions for chtG
   
  var chtG_reactionsCont = $('<div class="chtG_reactionsCont"></div>');

 var chtG_reactionsBtn = $('<button>❣️</button><button>😯</button><button> 😂 </button><button>💕</button><button>🌹</button> <button>🔥</button> <button>💧</button> <button>😡</button>');
 
 allCont.find(".chtG_reactionsCont").css("display","none");
 chtG_reactionsCont.append(chtG_reactionsBtn);
chtG_reactionsCont.children().click(function() {
 // ////($(this).text())
 
 
 chtG_pollMsg_reaction.show(700)
  chtG_pollMsg_reaction.text($(this).text());
  
  
  chtG_clientMsg_seenStatus.hide(500)


var storedLabel_msgArr_counter = $(this).parent(".chtG_reactionsCont").siblings(".wrapper").children(".pollMsg_parent").children(".storedLabel_msgArr_counter").text();

//storedLabel_msgArr[storedLabel_msgArr_counter3]


storedLabel_msgArr[storedLabel_msgArr_counter].rcnVal = $(this).text();

////(storedLabel_msgArr[storedLabel_msgArr_counter-1].rcnVal)

storedLabel_msgArr[storedLabel_msgArr_counter].rcnVal_id = $(this).parent(".chtG_reactionsCont").siblings(".chtG_clientMsg_label_idCont").children(".chtG_clientMsg_label_id").text();

//storedRxnVal_arr.push({"storedRcnVal":$(this).text(),"storedRxnId":chtG_clientMsg_label_id});
//socket.emit("rxnVal",{rcnVal:$(this).text(),rxnId:chtG_clientMsg_label_id})  
 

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


allCont.find(".dummy_reply").show(500)


allCont.find(".chtG_headerContainer,.chtG_txtArea_container").show();

allCont.find(".dummy_replyMsg").html(`<div style='font-weight:bolder;'><i class = 'fa fa-bar-chart' style='color:grey;font-weight:bolder;'></i>${$(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".clientMsg").children(".pollMsg_title").text()}</div>`)   
   
cont.css("margin-right",xDiff+"px")   

allCont.find(".chtG_txtArea").focus()

chtG_clientMsg_replyMsg_id = $(this).children(".chtG_clientMsg_label_idCont").children(".chtG_clientMsg_label_id").text()


return chtG_clientMsg_replyMsg_id;

 }
 







}

else {
  if (yDiff>0) {
  
  
$(this).children(".chtG_reactionsCont").slideDown(300);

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
 
 
 
 var chtG_pollMsg_reaction = $("<div class='chtG_clientMsg_reaction'></div><br />")
 
 if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].rcnVal!=="") {
  
chtG_pollMsg_reaction.css("display","flex")


chtG_pollMsg_reaction.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].rcnVal);
  
}

var chtG_clientMsg_replyMsg = $("<div class='chtG_clientMsg_replyMsg'><b style='color:green;'> Reply to > </b><b style='color:red;text-align:left;'>Ade</b><br /></div>")
 
 var chtG_clientMsg_replyMsg_content = $( "<a style='text-decoration:none;' href='#'><i style='opcity:1;' class='chtG_clientMsg_replyMsg_content'></i></a>")
 
 chtG_clientMsg_replyMsg.append(chtG_clientMsg_replyMsg_content)
 
 chtG_clientMsg_replyMsg_content.click(function (){
   ////($(this).attr("href"))
 })
 
chtG_pollMsg_reaction.click(function() {
  $(this).hide(500);
 // chtG_clientMsg_seenStatus.hide(500)
}) 
 
var chtG_clientMsg_seenStatus = $("<div class='chtG_clientMsg_seenStatus'>Seen</div>") 
 
 var clientMsg = $('<div  class="clientMsg allParent"></div>');

var storedLabel_msgArr_counter3 = $("<sup class='storedLabel_msgArr_counter'></sup>");
 
 storedLabel_msgArr_counter3.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].storedCounter)
 
var chtG_pollMsg_time = $("<sub class='chtG_clientMsg_time'></sub>")
 
 chtG_pollMsg_time.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].sentTime)
var chtG_clientMsg_lockCont = $(`<div class="chtG_clientMsg_lockCont"><input class="child1" maxlength="1"  placeholder="1" /><input class="child2" maxlength="1" placeholder="2" id="0" /><input class="child3" maxlength="1" placeholder="3" id="1"/><input class="child4" maxlength="1" placeholder="4" id="2"/><input class="child5" maxlength="1" placeholder="5" id="3"/><input class="child6" maxlength="1" placeholder="6" id="4"/></div>`);
 

allCont.find(".chtG_clientMsg_lock").blur(()=>{
allCont.find(".chtG_txtArea_container").show();  
})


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
 
allCont.find(".chtG_clientMsg_lockCont >input").val("");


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
pollMsg_parent.append('<div class="unhideBtn" style ="display:none;"><i class="fa fa-eye">Unhide</i> </div>',chtG_pollMsg_reaction,chtG_clientMsg_replyMsg,chtG_clientMsg_seenStatus,clientMsg,chtG_pollMsg_time,client_style,storedLabel_msgArr_counter3 );

if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].replyTxt!=="") {

   chtG_clientMsg_replyMsg.css("display","block");
   
 chtG_clientMsg_replyMsg_content.html(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].replyVal)
 
chtG_clientMsg_replyMsg_content.attr("href","#a"+allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].replyId) 
  
}




wrapper.append(pollMsg_parent,chtG_clientMsg_lockCont);



allCont.find(".chtG_msgBox_container").append(chtG_clientMsg_labelDate,cont);

  
  var pollMsg_title = $(`<label class="pollMsg_title"><center><b>${allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].poll_questionInput}</b></center></label><hr style='color:grey;margin-top:0;'>`);
  
  var pollMsg_option = $(`<div class="pollMsg_option">`);
 

     for(var num in allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].option) {  

  
  
  var pollMsg_optionDiv = $(`<div style="display:flex;align-items:center;"> `);
  
  var pollMsg_checkbox1 = $(`<input type="${allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].pollMsg_inpType}" id="clientPollMsg_checkboxRld${allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].pollMsg_Counter}${allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].v[num]}" name="clientPollMsg_option${allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].pollMsg_Counter}" value="pollMsg_checkbox1" data-progress="30" />`);
   var pollMsg_content = $(`<div class="pollMsg_content"> <label for="clientPollMsg_checkboxRld${allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].pollMsg_Counter}${allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].v[num]}"><p>${allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].option[num]}</p> <div class="pollMsg_progressBar bar1"> <div class="pollMsg_progressBar_child bar1_child" style="width: 0%;"></div> <br />`);
    pollMsg_optionDiv.append(pollMsg_checkbox1,pollMsg_content,"<br />");
 pollMsg_option.append(pollMsg_optionDiv) 
 
 clientMsg.append(pollMsg_title,pollMsg_option);
  

//   wrapper.append(pollMsg_parent);
   
   //cont.append(wrapper);
   
    allCont.find(".chtG_msgBox_container").append(cont)
} 


if(pollMsg_parent.height()>= 150) {
  
  var a = pollMsg_parent.height();
var b = pollMsg_parent.width(); 
     pollMsg_parent.css({"transform":"scale(0.8,0.8)","margin-bottom":-0.1*a+"px","margin-top":-0.1*a+"px","margin-right":-0.06*b+"px","border-radius":"1.5rem","padding":"15px","tet-align":"center","border-bottom-right-radius":"0"})
 
 chtG_pollMsg_time.css({"right":"20px","font-size":"17px","bottom":"5px"})
 client_style.css({"top":"-7px","background-color":"red"})
 
$(chtG_pollMsg_reaction).css({"margin-left":"20px","margin-top":"20px"}) 
 
   }

}

}


else if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].disappearDetails!==0 ) {
  allCont.find(".chtG_msgBox_container").append(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].disappearDetails)
}



}



 else {
   
   if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].parent!=="deleted" && allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].disappearDetails ==0 ){
//allCont.append(`<h1>${allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].val}</h1>`)

var chtG_serverMsg_labelDate = $("<div class='chtG_clientMsg_labelDate'></div>")
 var chtG_serverMsg_labelDate_span = $("<span class='chtG_clientMsg_labelDate_span'></span>") 
chtG_serverMsg_labelDate.append(chtG_serverMsg_labelDate_span) 

 

 
 chtG_serverMsg_labelDate_span.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].date);




  if(chtG_serverMsg_labelDate_span.text().length !==0) { 
   chtG_serverMsg_labelDate.show();
  }
else {
   chtG_serverMsg_labelDate.hide()  
}
 


  var chtG_serverMsg_label = $("<label class='chtG_serverMsg_label' ></label>")     
  
  

// allCont.find(".chtG_msgBox_container").prepend(chtG_serverMsg_labelDate);
 // this id will be used for reply msg where it will scroll to the message you replied
var chtG_serverMsg_label_idCont = $("<i class='chtG_serverMsg_label_idCont' style='display:none;'></i>") 
var chtG_serverMsg_label_id = $("<i class='chtG_serverMsg_label_id'></i>");

chtG_serverMsg_label_id.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].valId)




 chtG_serverMsg_label_idCont.append(chtG_serverMsg_label_id)
 
chtG_serverMsg_label.attr({"id":"a"+chtG_serverMsg_label_id.text(),"for":"b"+chtG_serverMsg_label_id.text()});
  
 var chtG_serverMsg_inputCheck = $("<input type ='checkbox' class='chtG_clientMsg_inputCheck' disabled />");
 

chtG_serverMsg_inputCheck.attr("id","b"+chtG_serverMsg_label_id.text()) 
 
var chtG_serverMsg_removeCheck = $("<input type ='checkbox' class='chtG_clientMsg_removeCheck' disabled />"); 
 
    
   var chtG_clientMsg_inputCheck_counter=0;
   
var chtG_clientMsg_removeCheck_counter = 0;
 
  
  
  //    //("££"+chtG_serverMsg_label.attr("id"))  
  
  
// allCont.find(".chtG_msgBox_container").append(chtG_serverMsg_label)
  
  
var serverMsgWrapper = $('<div class="serverMsgWrapper wrapper"></div>');

var chtG_serverReactionsCont = $('<div class="chtG_reactionsCont"></div>');

 var chtG_reactionsBtn = $('<button>❣️</button><button>😯</button><button> 😂 </button><button>💕</button><button>🌹</button> <button>🔥</button> <button>💧</button> <button>😡</button>');
 
 
 chtG_serverReactionsCont.append(chtG_reactionsBtn);
 
 //(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].rcnVal)
 
 

 
chtG_serverReactionsCont.children().click(function() {
 // ////($(this).text())
 
 
 $(this).parent(".chtG_reactionsCont").siblings(".serverMsgWrapper").children(".dummy_serverMsg").children(".chtG_serverMsg_reaction").css("display","flex")

   $(this).parent(".chtG_reactionsCont").siblings(".serverMsgWrapper").children(".dummy_serverMsg").children(".chtG_serverMsg_reaction").text($(this).text());
  
  $(this).parent(".chtG_reactionsCont").hide();

 $(this).parent(".chtG_reactionsCont").siblings(".chtG_serverMsg_seenStatus").hide(500)

var serverStoredLabel_msgArr_counter = $(this).parent(".chtG_reactionsCont").siblings(".serverMsgWrapper").children(".dummy_serverMsg").children(".storedLabel_msgArr_counter").text();
  
  
  $(this).parent().hide();
  
  
  
    //socket.emit("storedServerRxnVal",{serverRcnVal:$(this).text(),serverRxnId:$(this).parent(".chtG_reactionsCont").siblings(".chtG_serverMsg_label_idCont").children(".chtG_serverMsg_label_id").text(),counter3:storedLabel_msgArr_counter3.text()})  



serverStoredLabel_msgArr[serverStoredLabel_msgArr_counter].rcnVal = $(this).text();


serverStoredLabel_msgArr[serverStoredLabel_msgArr_counter].rcnVal_id = $(this).parent(".chtG_reactionsCont").siblings(".chtG_serverMsg_label_idCont").children(".chtG_serverMsg_label_id").text()




localStorage.setItem("serverStoredMsgVal",JSON.stringify(serverStoredLabel_msgArr));
  
})

 
 
 
 var chtG_serverMsg_reaction = $("<div class='chtG_serverMsg_reaction'></div><br />")

if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].rcnVal!=="") {
   chtG_serverMsg_reaction.css("display","flex")
 chtG_serverMsg_reaction.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].rcnVal);
  
 }
 
 var chtG_serverMsg_replyMsg = $("<div class='chtG_serverMsg_replyMsg'><b style='color:green;'> Reply to > </b><b style='color:red;text-align:left;'>Ade</b><br /></div>")
 
 var chtG_serverMsg_replyMsg_content = $( "<a style='text-decoration:none;' href='#'><i style='opcity:1;' class='chtG_serverMsg_replyMsg_content'></i></a>")
 
 
 
 chtG_serverMsg_replyMsg.append(chtG_serverMsg_replyMsg_content)
 
 
 
 
 
 
var chtG_serverMsg_seenStatus = $("<div class='chtG_serverMsg_seenStatus'>Seen</div>") 
 var chtG_clientMsg_edit =  $("<sup class='chtG_clientMsg_edit' style='left:0;color:white;'>Edited</sup>")
 
 if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].storedEdit == 1) {

 chtG_clientMsg_edit.css("display","block");  
   
   
 }
 
  var storedLabel_msgArr_counter3 = $("<sup class='storedLabel_msgArr_counter'></sup>");
 
 storedLabel_msgArr_counter3.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].storedCounter)
 
 
 var chtG_serverMsg_time = $("<sub class='chtG_serverMsg_time'></sub>")
 
 chtG_serverMsg_time.text(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].sentTime)
 var server_style = $('<div class="server_style"></div> <br /> <br />');
 var serverMsg = $('<div  class="serverMsg allParent"></div>');

serverMsg.html(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].val);
 
//allCont.append(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].val)
  
  var dummy_serverMsg = $("<div class='dummy_serverMsg'></div>") 

 chtG_serverMsg_label.append(chtG_serverMsg_label_idCont,chtG_serverMsg_removeCheck,chtG_serverMsg_inputCheck,serverMsgWrapper,chtG_serverReactionsCont); 
 
 
serverMsgWrapper.append(dummy_serverMsg);  
 dummy_serverMsg.append(chtG_serverMsg_reaction,chtG_serverMsg_replyMsg,chtG_serverMsg_seenStatus,serverMsg,server_style,storedLabel_msgArr_counter3,chtG_clientMsg_edit,chtG_serverMsg_time);  
 
allCont.find(".chtG_msgBox_container").append(chtG_serverMsg_labelDate,chtG_serverMsg_label)

 if(!$(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].replyVal).is(":empty")) {
 
  
  
  chtG_serverMsg_replyMsg.css("display","block");
   
 chtG_serverMsg_replyMsg_content.html(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].replyVal)
 
chtG_serverMsg_replyMsg_content.attr("href","#a"+allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].replyId) 
  
 /* allCont.find(".dummy_reply").hide();
  allCont.find(".dummy_replyMsg").empty()*/
}



chtG_serverMsg_label.on("touchstart",function(e) {
  
 serverMsgX_down = e.touches[0].clientX;
 
 serverMsgY_down = e.touches[0].clientY
 
  
})


 chtG_serverMsg_label.on("touchmove",function idFxn(e) {
   
  if(!serverMsgX_down || !serverMsgY_down) {
    return;
  }
   
 var serverMsgX_up = e.touches[0].clientX;
 
var serverMsgY_up = e.touches[0].clientY;

var xDiff = serverMsgX_down - serverMsgX_up;

var yDiff = serverMsgY_down- serverMsgY_up

if(Math.abs(xDiff) > Math.abs(yDiff)) {
 
 if(xDiff<0) {


allCont.find(".dummy_reply").show(500)
allCont.find(".chtG_txtArea").focus()

allCont.find(".chtG_headerContainer,.chtG_txtArea_container").show();

allCont.find(".dummy_replyMsg").html($(this).children(".serverMsgWrapper").children(".dummy_serverMsg").children(".serverMsg").html()) 
   
chtG_serverMsg_label.css("margin-right",xDiff+"px")   


//////(allCont.find(".chtG_serverMsg_label_idCont").text())
chtG_clientMsg_replyMsg_id = $(this).children(".chtG_serverMsg_label_idCont").children(".chtG_serverMsg_label_id").text()

return chtG_serverMsg_replyMsg_id;

 }
 
else {

} 
}

else {
  if (yDiff>0) {
  
$(this).children(".chtG_reactionsCont").slideDown(300);

$(this).css("margin-top","-10px")

$(this).children(".chtG_serverMsg_seenStatus").slideDown(300);

var s = setTimeout(()=>{
 $(this).children(".chtG_serverReactionsCont").slideUp(800)

$(this).children(".chtG_serverMsg_seenStatus").slideUp(800);


},3000)

}

else {
$(this).children(".chtG_serverReactionsCont").slideUp(800)
$(this).children(".chtG_serverMsg_seenStatus").slideUp(800)

}
}

   
 })

chtG_serverMsg_label.on("touchend",function(e) {
 
$(this).css({"margin-top":"10px","margin-right":"2px"}) 
 
 
})



if(dummy_serverMsg.height()>= 150) {
  
  var a = dummy_serverMsg.height();
  
var b= dummy_serverMsg.width();
    
     dummy_serverMsg.css({"transform":"scale(0.8,0.8)","margin-bottom":-0.1*a+"px","margin-top":-0.1*a+"px","margin-left":-0.06*b+"px","border-radius":"1.5rem","padding":"15px","tet-align":"center","border-bottom-left-radius":"0","position":"relative"})
 chtG_serverMsg_time.css({"right":"20px","font-size":"17px","bottom":"5px"})
//chtG_clientMsg_time.css({"bottom":"15px"})
 chtG_clientMsg_edit.css("font-size","15px")
$(chtG_clientMsg_edit,chtG_serverMsg_reaction).css({"margin-left":"20px","margin-top":"20px","opacity":"0.7","font-size":"17px"}) 
 
   }
   


   
   




   
 



  


    
    
  
serverMsg.html(function(_, html) {
  return html.replace(/(?!<a\s*)\b(?!http)(\w+\.\w+\.\w+)(?!\s*<\/a>)/g, function(e) {
    if (!e.startsWith("http")) {
      return `<a style='font-weight:bolder;text-decoration:none' href='https://${e}'>${e}</a>`;
    }
    else {
      return `<a style='font-weight:bolder;text-decoration:none' href='${e}'>${e}</a>`;
}
  });
});



/*
text.replaceWith(text.text().replace(url,(e)=>{

return `<a style='color:#f5f5dc' href=${e}>${e}</a>`
  
})) 

*/  
   
 }

else if(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].disappearDetails!==0 ) {
  allCont.find(".chtG_msgBox_container").append(allStoredMsgs[allStoredMsgsA[i]][allStoredMsgsB[i]].disappearDetails)
}



}
  
}

setTimeout(()=>{
allCont.find(".chtG_msgBox_container").animate({scrollTop:allCont.find(".chtG_msgBox_container")[0].scrollHeight},{duration:1500,easing:"easeInOutQuint"}) 

},0.000005)

imgFileStore_arr.forEach((v,i,a)=>{

//alert(v.file)


$("#imgFile"+v.id).attr("src",v.file);


  
  
})
  
var ar= [...chtG_clientMsg_lockArr];

ar.forEach(id => {
$("#" + id).children(".clientMsgWrapper")
.children(".dummy_clientMsg,.dummy_serverMsg").hide()
.end().children(".chtG_clientMsg_lockCont").show()

$("#" + id).off("touchmove touchstart touchend")  

});


if(chtG_settingsJson.stamp!==0) {
//alert(chtG_settingsJson.stamp)
   allCont.find(".settingOptions_lockToggle_disappear").addClass("settingOptions_lockToggle_click")
   
for(var i=0;i<allCont.find(".chtG_disappearingMsg_checkbox").length;i++) {
//alert(allCont.find(".chtG_disappearingMsg_checkbox").eq(i).val())  
if(allCont.find(".chtG_disappearingMsg_checkbox").eq(i).val()==chtG_settingsJson.val) { 

   allCont.find(".chtG_disappearingMsg_checkbox").eq(i).prop("checked",true)
   
   allCont.find(".chtG_disappearingMsg_checkbox").eq(i).prop("disabled",true)  

}
   }
   
   
}

else {
$("#chtG_disappearingMsg_checkbox_off").prop("checked",true)

$("#chtG_disappearingMsg_checkbox_off").prop("disabled",true)
}   

//set background

allCont.find(".chtG_headerContainer").css("background",dummyChange_finalSelectJson.header)

allCont.find(".chtG_name").css({"background":dummyChange_finalSelectJson.grpName,"color":dummyChange_finalSelectJson.grpName_color})


allCont.find(".chtG_msgBox_container").css({"background":dummyChange_finalSelectJson.chatGroups,"background-repeat": "no-repeat","background-size": "cover","background-position":"center","margin-top":"0","flex":"1","overflow":"scroll"})




allCont.find(".dummy_clientMsg").css({"background":dummyChange_finalSelectJson.clientMsg,"color":dummyChange_finalSelectJson.clientMsg_color})

allCont.find(".msgLink").css("color",dummyChange_finalSelectJson.clientMsg_color);


allCont.find(".dummy_serverMsg").css({"background":dummyChange_finalSelectJson.serverMsg,"color":dummyChange_finalSelectJson.serverMsg_color})

allCont.find(".chtG_txtArea_container").css("background",dummyChange_finalSelectJson.footer)


//append messgages that were hidden


var chtG_clientMsg_labelHideArr_id_itrator="";
  $.each(chtG_clientMsg_labelHideArr_id, function(a, v) {
    
//  alert(v.html())              
 chtG_clientMsg_labelHideArr_id_itrator+=$(`#${v}`).html()

//var $elem = $(v)
$(`#${v}`).hide(1500)
    
$(`#${v}`).find(".unhideBtn").show()

   
  })  

allCont.find(".chtG_msgHide_listContent").html(chtG_clientMsg_labelHideArr_id_itrator)
  


  








//alert(audioArrr)


let hh = audioArrr;
//alert(hh.type)

var url = URL.createObjectURL(audioArrr);
//alert(url)
   var chtG_audio = $('<audio class="chtG_audio" controls autoplay="true"></audio>');
   chtG_audio.attr({"src":url});
  //  chtG_audioCont.append(chtG_audio) 


//alert(audioArrr)
    
    allCont.find(".chtG_txtArea").append(chtG_audio)
//    audioArrr=buffer






    



 
  
  
  
})



  


  



//received edit val




chtG_msgNav_back.on("click",function(){





allCont.find(".chtG_msgNav_cont,.chtG_headerContainer").slideToggle(); 
  
//  chtG_msgRemove.hide();
 
 allCont.find(".chtG_msgHide").show();

//chtG_clientMsg_labelArr = [];

for(var i=0;i<=allCont.find(".chtG_clientMsg_inputCheck").length;i++) {

if(allCont.find(".chtG_clientMsg_inputCheck").eq(i).is(":checked"))  {
  
  chtG_clientMsg_labelArr = chtG_clientMsg_labelArr.filter(function(e) {
return !e.is(allCont.find(".chtG_clientMsg_inputCheck").eq(i).parent())  

}) 
}
  
}


allCont.find(".chtG_clientMsg_removeCheck,.chtG_clientMsg_inputCheck").prop({"checked":false,"disabled":true}).hide(500)

chtG_clientMsgSelection_counter=0;

chtG_msgNav_counter.text(chtG_clientMsgSelection_counter)


chtG_msgBox_container.animate({scrollTop:chtG_msgBox_container[0].scrollHeight},{duration:1500,easing:"easeInOutQuint"}) 



allCont.find(".chtG_clientMsg_label,.chtG_serverMsg_label").css("background","transparent")

allCont.find(".serverMsgWrapper").css({"margin-left":"0","transition-duration":".5s"})


allCont.find(".chtG_clientMsg_label,.chtG_serverMsg_label").on("touchmove touchstart touchend")

allCont.find(".wrapper").on("dblclick")

//allCont.find(".chtG_clientMsg_inputCheck").trigger("change")
//allCont.find(".chtG_msgNav_back").trigger("click");

//allCont.find(".chtG_clientMsg_removeCheck"). hide();
 
 

  
 allCont.find(".chtG_clientMsg_label,.chtG_serverMsg_label").on("touchstart",function(e) {
 clientMsgX_down = e.touches[0].clientX;
 
 clientMsgY_down = e.touches[0].clientY
  
  
})


allCont.find(".chtG_clientMsg_label,.chtG_serverMsg_label").on("touchmove",function idFxn(e) {
   
  if(!clientMsgX_down || !clientMsgY_down) {
    return;
  }
   
 var clientMsgX_up = e.touches[0].clientX;
 
var clientMsgY_up = e.touches[0].clientY;

var xDiff = clientMsgX_down - clientMsgX_up;

var yDiff = clientMsgY_down- clientMsgY_up

if(Math.abs(xDiff) > Math.abs(yDiff)) {
 
 if(xDiff<0) {

$(this).css("margin-right",-xDiff+"%")   
allCont.find(".dummy_reply").show(500)


allCont.find(".chtG_headerContainer,.chtG_txtArea_container").show();

allCont.find(".dummy_replyMsg").html($(this).children(".clientMsgWrapper,.serverMsgWrapper").children(".dummy_clientMsg,.dummy_serverMsg").children(".clientMsg,.serverMsg").html())   
   


allCont.find(".chtG_txtArea").focus()

chtG_clientMsg_replyMsg_id= $(this).children(".chtG_clientMsg_label_idCont,.chtG_serverMsg_label_idCont").text();

return chtG_clientMsg_replyMsg_id;

 }
 
else  {
//left
//////()
allCont.find(".chtG_txtArea").focus();

 test3 = $(this).children(".clientMsgWrapper,.serverMsgWrapper").children(".dummy_clientMsg,dummy_serverMsg").children(".clientMsg,.serverMsg")

edit3 = $(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".chtG_clientMsg_edit")

 storedEdit_label_msgArr_counter3 = $(this).children(".clientMsgWrapper").children(".dummy_clientMsg").children(".storedLabel_msgArr_counter").text()


id3 = $(this).attr("id")

allCont.find(".chtG_txtArea").html(test3.html());

allCont.find(".edit").show();


allCont.find(".chtG_txtArea").keyup(function(){

if($('.edit').css("display")!=="none") {
if($(this).html()==test3.html())  {
  
allCont.find(".chtG_editSend").hide()  
  
}
  
  
else {
  
allCont.find(".chtG_editSend").show()  
  
}  
}

})



allCont.find(".chtG_editSend").on("click",function(){
  
 test3.html(allCont.find(".chtG_txtArea").html())  

test3.html(function(_, html) {
  const urlRegex = /\b(https?:\/\/[^\s]+|www\.[^\s]+|[a-zA-Z0-9]+\.(com|net|io|html|org|gov|edu))\b/g;

  return html.replace(urlRegex, function(url) {
    const href = url.startsWith('http') ? url : `https://${url}`;
    
    return `<a class='msgLink' style='font-weight:bold;text-decoration:underline;border-radius:8px;padding:2px;max-width:100%;white-space:normal;word-wrap:break-word;text-shadow: 1px 1px 2px rgba(255,255,255,0.6);backgound:white' href='${href}'>${url}</a>`;
  });
});

// test3.html(allCont.find(".chtG_txtArea").html())
//allCont.find(".chtG_txtArea").html(test3.html());

//socket.emit("editVal",{val:test3.html(),id:id3})

//allCont.find(".chtG_clientMsg_edit").show();

allCont.find(".edit").hide();
allCont.find(".chtG_editSend").hide();
edit3.show(300)




storedLabel_msgArr[storedEdit_label_msgArr_counter3].val = test3.html();


storedLabel_msgArr[storedEdit_label_msgArr_counter3].storedEdit = 1;


localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr))

////(storedLabel_msgArr[storedLabel_msgArr_counter3].val )


setTimeout(()=>{
allCont.find(".chtG_txtArea").html("");
},100)
  

  
 $(this).off("click")
  

  
  
})  



}







}

else {
  if (yDiff>0) {
  
$(this).children(".chtG_reactionsCont,.chtG_serverReactionsCont").slideDown(300);

$(this).css("margin-top","-10px")

//chtG_clientMsg_seenStatus.slideDown(300);

var s = setTimeout(()=>{
 $(this).children(".chtG_reactionsCont,.chtG_serverReactionsCont").slideUp(800)
$(this).children(".chtG_clientMsg_seenStatus,.chtG_serverMsg_seenStatus").slideUp(800);


},3000)

}

else {
$(this).children(".chtG_reactionsCont").slideUp(800)
$(this).children(".chtG_clientMsg_seenStatus").slideUp(800)

}
}

   
 })

allCont.find(".chtG_clientMsg_label,.chtG_serverMsg_label").on("touchend",function(e) {
 
$(this).css({"margin-top":"10px","margin-right":"2px"}) 
 
 
}) 
  
  
})
  
  
  
  


allCont.find(".chtG_msgHide_removeList").on("click",function(){
  //chtG_msgSettingCont.slideDown(500)
  //()
  
  allCont.find(".chtG_headerContainer,.chtG_msgNav_cont").slideToggle(500);
 allCont.find(".chtG_msgNavBack").show();
  
 // allCont.find(".chtG_msgNav_back").hide();
allCont.find(".chatGroups_container,.chtG_msgHide_list").toggle(500)
  
  
  chtG_msgRemove.show()
  
  allCont.find(".chtG_msgHide").toggle(500)

//hidd all label msgs

allCont.find(".chtG_clientMsg_label,.chtG_serverMsg_label").hide()
  
$.each(chtG_clientMsg_labelArr,function(a,v) {
v.show(500)
})


$.each(chtG_clientMsg_labelHideArr_id,function(a,v) {
$(`#${v}`).show(500)
})

chtG_msgNav_back.click(()=>{
allCont.find(".chtG_clientMsg_label,.chtG_serverMsg_label").show()
 $.each(chtG_clientMsg_labelArr,function(a,v) {
v.hide()
}) 
$.each(chtG_clientMsg_labelHideArr_id,function(a,v) {
$(`#${v}`).hide()
})





})




allCont.find(".chtG_clientMsg_removeCheck").show();

for(var i=0; i<allCont.find(".chtG_clientMsg_inputCheck").length; i++) {
  
allCont.find(".chtG_clientMsg_removeCheck")[i].disabled = false; 
  
}

allCont.find(".wrapper").off("dblclick")



allCont.find(".chtG_serverMsg_label,.chtG_clientMsg_label").off("touchmove touchstart touchend")



$(this).css("backgroun-color","blue");

allCont.find(".serverMsgWrapper").css("margin-left","20px")



 
}) 







allCont.find(".chtG_msgBox_container").on("change",".chtG_clientMsg_inputCheck",function(){


var parent = $(this).parent()
var parentId = $(this).parent().attr("id");
//alert($(this).parent().attr("class"));
//var closest_clientMsg = $(this).closest(".allParent")

if($(this).is(":checked")){


chtG_clientMsg_labelArr.push(parent);
chtG_clientMsg_labelHideArr_id.push(parentId);


chtG_clientMsg_delArr.push(parent)
//ci++;

//$(this).text(ci)
//$(this).parent().append(i)  
 //chtG_clientMsg_hideArr.push(parent); 
 // alert(chtG_clientMsg_hideArr.length)
//chtG_clientMsg_lock_Hidearr.push(clientMsg)



//chtG_clientMsg_lockArr.push(chtG_clientMsg_lockCont);




$(this).parent().css("background-color","rgba(08,16,16,0.7)");

chtG_clientMsgSelection_counter++;

}

else {
chtG_clientMsg_labelArr = chtG_clientMsg_labelArr.filter(function(e) {
return !e.is(parent)  

}) 


chtG_clientMsg_labelHideArr_id = chtG_clientMsg_labelHideArr_id.filter(function(e) {
return e!==parentId

}) 




chtG_clientMsg_delArr = chtG_clientMsg_delArr.filter(function(e) {
return !e.is(parent)  

}) 


$(this).parent().css("background-color","transparent");
//  (parent) || chtG_clientMsg_delArr.indexOf(parent)

/*
if(index!==-1) {
  chtG_clientMsg_labelArr.splice(index,1)

chtG_clientMsg_delArr.splice(index,1)



}*/
chtG_clientMsgSelection_counter--; 


}

chtG_msgNav_counter.text(chtG_clientMsgSelection_counter);
//alert(chtG_clientMsg_hideArr.length)


})


allCont.find(".chtG_msgBox_container").on("change",".chtG_clientMsg_removeCheck",function(){


var parent = $(this).parent()
var parentId = $(this).parent().attr("id")
//alert(allCont.find(".chtG_clientMsg_inputCheck").siblings(".chtG_clientMsg_label").attr("class"));
//var closest_clientMsg = $(this).closest(".allParent")

if($(this).is(":checked")){

chtG_clientMsg_removeArr.push(parent);
chtG_clientMsg_removeArr_id.push(parentId);

chtG_clientMsg_delArr.push(parent)
//ci++;

//$(this).text(ci)
//$(this).parent().append(i)  
 //chtG_clientMsg_hideArr.push(parent); 
 // alert(chtG_clientMsg_hideArr.length)
//chtG_clientMsg_lock_Hidearr.push(clientMsg)



//chtG_clientMsg_lockArr.push(chtG_clientMsg_lockCont);
$(this).parent().css("background-color","rgba(08,16,16,0.7)");

chtG_clientMsgSelection_counter++;

}

else {
chtG_clientMsg_removeArr = chtG_clientMsg_removeArr.filter(function(e) {
return !e.is(parent)  

}) 


chtG_clientMsg_removeArr_id = chtG_clientMsg_removeArr_id.filter(function(e) {
return e!==parentId;

}) 

chtG_clientMsg_delArr = chtG_clientMsg_delArr.filter(function(e) {
return !e.is(parent)  

}) 

chtG_clientMsgSelection_counter--; 


}

chtG_msgNav_counter.text(chtG_clientMsgSelection_counter);
//alert(chtG_clientMsg_hideArr.length)
$(this).parent().css("background","transparent")

})



allCont.find(".chtG_msgHide").click(() => {
  if (chtG_pin === null) {
    allCont.find(".chtG_pinAuth_cont").slideDown(500);
    return;
  }

  const hiddenMessages = [];
  $.each(chtG_clientMsg_labelArr, (index, value) => {
    const $elem = $(value);
    hiddenMessages.push($elem.html());
    $elem.hide(1500);
    $elem.find(".unhideBtn, .showAllBtn").show();
  });

  chtG_clientMsgSelection_counter = 0;
  chtG_clientMsg_delArr = [];

  // Update the hidden message list
  allCont.find(".chtG_msgHide_listContent").html(hiddenMessages.join(""));

  // Update UI
  allCont.find(".chtG_clientMsg_inputCheck")
    .prop({ checked: false, disabled: false })
    .hide();
  allCont.find(".serverMsgWrapper").css("margin-left", "0px");

  // Save hidden message IDs to local storage
  localStorage.setItem("chtG_clientMsg_labelHide_id", JSON.stringify(chtG_clientMsg_labelHideArr_id));

  // Update message counter
  chtG_msgNav_counter.text(chtG_clientMsgSelection_counter);
});
   
allCont.find(".chtG_msgDel").click(()=>{
  allCont.find(".chtG_delAlert_cont").slideDown(500)
 
 
 $.each(chtG_clientMsg_delArr,function(a,v) {
  
if(v.attr("class")=="chtG_serverMsg_label") {
  allCont.find(".deleteForall").hide()
}

else {
  allCont.find(".deleteForall").show()  
}
  
})
 
 allCont.find(".deleteForme").click(()=>{
   var i;
 if(chtG_clientMsgSelection_counter!==0) {
   
$.each(chtG_clientMsg_delArr, function(a, v) {


for(var i = storedLabel_msgArr.length -1; i>=0; i--) {
  
  
  if(v.attr("id")==storedLabel_msgArr[i].parent) {
 
    
storedLabel_msgArr[i].parent = "deleted";



 

 localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr));
}




}

for(var i = serverStoredLabel_msgArr.length -1; i>=0; i--) {
 if(v.attr("id")==serverStoredLabel_msgArr[i].parent) {
 
    
serverStoredLabel_msgArr[i].parent = "deleted";



 

 localStorage.setItem("serverStoredMsgVal",JSON.stringify(serverStoredLabel_msgArr));
} 
  
}
    

v.children(".clientMsgWrapper").children(".dummy_clientMsg").children(".clientMsg").text("You deleted this message")





})




      chtG_clientMsgSelection_counter = 0;
      
//remove from local storage      
      
 chtG_clientMsg_labelArr = chtG_clientMsg_labelArr.filter(function(e) {
  
return !chtG_clientMsg_delArr.some(function(t) {
 return e.is(t);
})

})

  $.each(chtG_clientMsg_labelArr, function(a, v) {
 i+=v.html();

      chtG_clientMsgSelection_counter = 0;


      
   
  })  
            allCont.find(".chtG_msgHide_listContent").html(i); 
 
  


      
      chtG_msgNav_counter.text(chtG_clientMsgSelection_counter);
    

allCont.find(".chtG_clientMsg_inputCheck,.chtG_clientMsg_removeCheck").hide()
//chtG_clientMsg_labelArr=[];
chtG_clientMsg_delArr=[];
}
 
  
allCont.find(".chtG_msgNav_back").trigger("click") 
 
   
allCont.find(".chtG_delAlert_contBack").trigger("click")
   
 }) 
 
allCont.find(".deleteForall").click(()=>{
   var i;
 if(chtG_clientMsgSelection_counter!==0) {
   
$.each(chtG_clientMsg_delArr, function(a, v) {


for(var i = storedLabel_msgArr.length -1; i>=0; i--) {
  
  
  if(v.attr("id")==storedLabel_msgArr[i].parent) {
 
    
storedLabel_msgArr[i].parent = "deleted";



 

 localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr));
}




}

for(var i = serverStoredLabel_msgArr.length -1; i>=0; i--) {
 if(v.attr("id")==serverStoredLabel_msgArr[i].parent) {
 
    
serverStoredLabel_msgArr[i].parent = "deleted";



 

 localStorage.setItem("serverStoredMsgVal",JSON.stringify(serverStoredLabel_msgArr));
} 
  
}
    
//socket.emit("delVal",{"id":v.attr("id")})

v.hide(1500).remove()




})
      chtG_clientMsgSelection_counter = 0;
      
//remove from local storage      
      
 chtG_clientMsg_labelArr = chtG_clientMsg_labelArr.filter(function(e) {
  
return !chtG_clientMsg_delArr.some(function(t) {
 return e.is(t);
})

})

  $.each(chtG_clientMsg_labelArr, function(a, v) {
 i+=v.html();

      chtG_clientMsgSelection_counter = 0;


      
   
  })  
            allCont.find(".chtG_msgHide_listContent").html(i); 
 
  


      
      chtG_msgNav_counter.text(chtG_clientMsgSelection_counter);
    

allCont.find(".chtG_clientMsg_inputCheck,.chtG_clientMsg_removeCheck").hide()
//chtG_clientMsg_labelArr=[];
chtG_clientMsg_delArr=[];
}
 
  
allCont.find(".chtG_msgNav_back").trigger("click") 
 
   
allCont.find(".chtG_delAlert_contBack").trigger("click")
   
 })  
  
})  
   
   
 
 chtG_msgRemove.click(() => {
  // Show removed messages
  $.each(chtG_clientMsg_removeArr, (index, value) => {
    if (value.length) {
      value.show();
    }
  });

  $.each(chtG_clientMsg_removeArr_id, (index, id) => {
    const $elem = $(`#${id}`);
    if ($elem.length) {
      $elem.show();
    }
  });

  // Filter out removed messages from arrays
  chtG_clientMsg_labelArr = chtG_clientMsg_labelArr.filter((elem) => {
    return !chtG_clientMsg_removeArr.some((removedElem) => elem.is(removedElem));
  });

  chtG_clientMsg_labelHideArr_id = chtG_clientMsg_labelHideArr_id.filter((id) => {
    return !chtG_clientMsg_removeArr_id.includes(id);
  });

  // Update local storage
  localStorage.setItem("chtG_clientMsg_labelHide_id", JSON.stringify(chtG_clientMsg_labelHideArr_id));

  // Update hidden message list
  const remainingHiddenMessages = [];
  $.each(chtG_clientMsg_labelArr, (index, value) => {
    remainingHiddenMessages.push(value.html());
  });
  allCont.find(".chtG_msgHide_listContent").html(remainingHiddenMessages.join(""));

  // Reset counters and arrays
  chtG_clientMsgSelection_counter = 0;
  chtG_clientMsg_delArr = [];
  chtG_clientMsg_removeArr = [];

  // Trigger back button click
  allCont.find(".chtG_msgNav_back").trigger("click");
});
   
   
  chtG_msgRemove_navBack.click(()=>{

allCont.find(".chtG_msgNav_cont,.hideList_btn").slideToggle(); 
  
//  chtG_msgRemove.hide();
 
 allCont.find(".chtG_msgHide").show();

//chtG_clientMsg_labelArr = [];


allCont.find(".chtG_clientMsg_removeCheck,.chtG_clientMsg_inputCheck").prop("checked",false)

allCont.find(".chtG_msgHide_list,.chatGroups_container").toggle(1500)

allCont.find(".chtG_clientMsg_inputCheck").trigger("change")
//allCont.find(".chtG_msgNav_back").trigger("click");

allCont.find(".chtG_clientMsg_removeCheck"). hide();
 
 
}) 
   
   
   
   
   
//copyMsgsfunction
$("#copyMsgs").click(()=>{

var embeddedArr=""; //this will embedd all the text in labelarr as one 

chtG_clientMsg_labelArr.forEach(function(v,i,a){

allCont.find("*").filter(function() {
 
//  return $(this).html()===v
  if($(this).html()==v.html()) {
  embeddedArr +=$(this).children(".wrapper").children(".dummy_clientMsg,.dummy_serverMsg").children(".clientMsg,.serverMsg").html()+"  "
 // alert(embeddedArr+"##")
  }
      
    })



  
  
  
})
//alert(embeddedArr)
if(embeddedArr!==undefined) {
navigator.clipboard.writeText(embeddedArr).then(()=>  alert("copied!"))
embeddedArr = "";  
}


})
   

 //clear reply msg target href history  

var de = allCont.find(".chtG_clientMsg_replyMsg_content,.chtG_serverMsg_replyMsg_content").parent()


//display hidden msgs when passwprd is typed

allCont.find(".chtG_txtArea").keyup(function() {
  

//socket.emit("typingSts","Ade Boyles is typing...")  
  
  
  if($(this).text()==chtG_pin){

allCont.find(".chtG_hideList_btn").toggle()

$.each(chtG_clientMsg_labelArr, function(a, v) {
  if(v.hide()==true&&allCont.find(".chtG_hideList_btn").hide()==true) {
 v.show(1500)   
 allCont.find(".chtG_hideList_btn").css("display","block")
}

else {
  v.hide(1500)
  allCont.find(".chtG_hideList_btn").css("display","none")
}
  

  })
 
 
$.each(chtG_clientMsg_labelHideArr_id, function(a, v) {
 $(`#${v}`).toggle(1500)   

  

  })

 
  
allCont.find(".chtG_msgBox_container").animate({scrollTop:allCont.find(".chtG_msgBox_container")[0].scrollHeight},{duration:1500,easing:"easeInOutQuint"})   
  
  }
 })

allCont.find(".chtG_txtArea").keydown(function() {
  //socket.emit("typingSts","")  
})
 //lock function
 
 allCont.find(".chtG_msgBox_container").on("dblclick",".clientMsgWrapper,.serverMsgWrapper",function(){
  
  if($(this).children(".chtG_clientMsg_lockCont").is(":hidden")) { 
var conform = confirm("Do You Want To Lock This Message");


if(conform==true) {
   if(chtG_pin == null) {
     
     allCont.find(".chtG_pinAuth_cont").slideDown(500);
     
   }
   
else {   
 $(this).children(".dummy_clientMsg,.dummy_serverMsg").hide();

$(this).children(".chtG_clientMsg_lockCont").show();
  
  
$(this).parent(".chtG_clientMsg_label").off("touchmove touchstart touchend")  
  


 chtG_clientMsg_lockArr.push($(this).parent().attr("id")) 



 localStorage.setItem("chtG_clientMsg_lock",JSON.stringify(chtG_clientMsg_lockArr))
// alert(chtG_clientMsg_lockArr) 
}        
}   
}


    })
 


allCont.find(".chtG_msgBox_container").on("keyup",".chtG_clientMsg_lockCont>input",function(){
  
var eq = $(this).attr("placeholder")

var parent =$(this).parent(".chtG_clientMsg_lockCont").parent(".clientMsgWrapper").parent().attr("id")



  if($(this).val().length>=1) {
    
  $(this).parent().children("input").eq(eq).focus();
  
}

else if($(this).val().length<=0)  {
  
  var a = parseInt($(this).attr("id"))

  
  $(this).parent().children("input").eq(a).focus();
}


if ($(this).parent().children("input").eq(0).val()+$(this).parent().children("input").eq(1).val()+$(this).parent().children("input").eq(2).val()+$(this).parent().children("input").eq(3).val()+$(this).parent().children("input").eq(4).val()+$(this).parent().children("input").eq(5).val() == chtG_pin) {
  
  $(this).parent().siblings(".dummy_clientMsg").show(1500);

$(this).parent().hide(1500);
 
$(this).siblings().val("");
$(this).val("");


$.each(chtG_clientMsg_lockArr,function(a,v) {
  
var index = v.indexOf(parent)


if(index!==-1) {
chtG_clientMsg_lockArr.splice(index,1)
}
 localStorage.setItem("chtG_clientMsg_lock",JSON.stringify(chtG_clientMsg_lockArr))
  
})

      
 
//allCont.find(".chtG_clientMsg_lockCont >input").val("");
  
}



})








allCont.find(".chtG_lockSettings,.chtG_msgSetting_back").click(function() {
  
allCont.find(".chatGroups_container,.settings-container").slideToggle(500)
  
  
})

allCont.find(".chtG_disappearingMsg").click(function() {
  
allCont.find(".chtG_msgDisapper_main").toggle(); 
//allCont.find(".chtG_msgDisapper_cont").hide().slideUp(500)  
  
})


allCont.find(".chtG_msgDisapper_cont").on("touchstart",function(e) {
 clientMsgX_down = e.touches[0].clientX;
 
 clientMsgY_down = e.touches[0].clientY
  
  
})


allCont.find(".chtG_msgDisapper_cont").on("touchmove",function idFxn(e) {
   
  if(!clientMsgX_down || !clientMsgY_down) {
    return;
  }
   
 var clientMsgX_up = e.touches[0].clientX;
 
var clientMsgY_up = e.touches[0].clientY;

var xDiff = clientMsgX_down - clientMsgX_up;

var yDiff = clientMsgY_down- clientMsgY_up

if(Math.abs(xDiff) > Math.abs(yDiff)) {
 
 if(xDiff<0) {}
 
else  {}







}

else {
  if (yDiff<0) {
$(this).parent().hide()
  }

}

   
 })

allCont.find(".chtG_msgDisapper_cont").on("touchend",function(e) {
 
$(this).css({"margin-top":"10px","margin-right":"2px"}) 
 
 
}) 

allCont.find(".chtG_disappearingMsg_checkbox").on("change",function () {

chtG_disappearingMsg_arr=[];

if($(this).is(":checked")) {

let difference;
let chtG_settingsJsonStamp;

  var chtG_disappearMsg_timeDate = new Date();
 
 var chtG_disappearMsg_timeDate_hr = chtG_disappearMsg_timeDate.getHours();
 
 var chtG_disappearMsg_timeDate_mn = chtG_disappearMsg_timeDate.getMinutes();
 
 if(chtG_disappearMsg_timeDate_mn < 10) {
   
 chtG_disappearMsg_timeDate_mn = "0"+chtG_disappearMsg_timeDate_mn;
   
 }
 
 
 
 
 if(chtG_disappearingMsg_val!==undefined) {
for (var i=0;i<=allCont.find(".chtG_disappearingMsg_checkbox").length;i++) {


if(allCont.find(".chtG_disappearingMsg_checkbox").eq(i).val()==chtG_disappearingMsg_val) {
  
  allCont.find(".chtG_disappearingMsg_checkbox").eq(i).prop("checked",false)
//  alert($(this).val())
} 

}
}



allCont.find(".chtG_msgDisapper_main").slideToggle(300)


if($(this).val() !==chtG_disappearingMsg_val||chtG_disappearingMsg_val!==""){
  
  if($(this).val()==0) {
    difference=0;
chtG_settingsJsonStamp=0;    
    
allCont.find(".chtG_msgBox_container").append(`<center style="color:yellow"><h5 style="width:50%;background-color:rgba(25,25,35,1);border-radius:10px;padding:5px;">You off the message timer <br /> <small style ="color:grey;">${chtG_disappearMsg_timeDate_hr+":"+chtG_disappearMsg_timeDate_mn}</small></h5></center>`);


storedLabel_msgArr.push({"disappearDetails":`<center style="color:yellow"><h5 style="width:50%;background-color:rgba(25,25,35,1);border-radius:10px;padding:5px;">You off the message timer <br /> <small style ="color:grey;">${chtG_disappearMsg_timeDate_hr+":"+chtG_disappearMsg_timeDate_mn}</small></h5></center>`})

//socket.emit("disappearVal",{"disappearDetails":`<center style="color:yellow"><h5 style="width:50%;background-color:rgba(25,25,35,1);border-radius:10px;padding:5px;">Ade off the message timer <br /> <small style ="color:grey;">${chtG_disappearMsg_timeDate_hr+":"+chtG_disappearMsg_timeDate_mn}</small></h5></center>`})

allStoredMsgsA[allStoredMsgs_counter] = 0;

allStoredMsgsB[allStoredMsgs_counter] = storedLabel_msgArr_counter;

allStoredMsgs_counter++;

storedLabel_msgArr_counter++;


localStorage.setItem("allStoredMsgsA",JSON.stringify(allStoredMsgsA))

localStorage.setItem("allStoredMsgsB",JSON.stringify(allStoredMsgsB))

localStorage.setItem("storedLabel_msgArr_counter",JSON.stringify(storedLabel_msgArr_counter))



localStorage.setItem("allStoredMsgs_counter",JSON.stringify(allStoredMsgs_counter))



localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr))



allCont.find(".settingOptions_lockToggle_disappear").removeClass("settingOptions_lockToggle_click")


}

else {
  let stamp;
  
  
  if($(this).val()=="24"||$(this).val()=="48") {
   stamp ="hours" 



difference = (parseInt($(this).val())/24)

//alert(currentTime-difference+"@@")
   
   
  }
  
  else {
 stamp="days"   


difference =parseInt($(this).val())
  }
  
  
allCont.find(".chtG_msgBox_container").append(`<center style="color:yellow"><h5 style="width:50%;background-color:rgba(25,25,35,1);border-radius:2.9vw;padding:0.7vh 1.4vwp 0.7vh 1.4vw;">You updated the message timer to ${$(this).val()} ${stamp} <br /> <small style ="color:grey;">${chtG_disappearMsg_timeDate_hr+":"+chtG_disappearMsg_timeDate_mn}</small></h5></center>`)
 
 
storedLabel_msgArr.push({"disappearDetails":`<center style="color:yellow"><h5 style="width:50%;background-color:rgba(25,25,35,1);border-radius:10px;padding:5px;">You updated the message timer to ${$(this).val()} ${stamp} <br /> <small style ="color:grey;">${chtG_disappearMsg_timeDate_hr+":"+chtG_disappearMsg_timeDate_mn}</small></h5></center>`})


//socket.emit("disappearVal",{"disappearDetails":`<center style="color:yellow"><h5 style="width:50%;background-color:rgba(25,25,35,1);border-radius:10px;padding:5px;">Ade updated the message timer to ${$(this).val()} ${stamp} <br /> <small style ="color:grey;">${chtG_disappearMsg_timeDate_hr+":"+chtG_disappearMsg_timeDate_mn}</small></h5></center>`})

 
allStoredMsgsA[allStoredMsgs_counter] = 0;

allStoredMsgsB[allStoredMsgs_counter] = storedLabel_msgArr_counter;

allStoredMsgs_counter++;

storedLabel_msgArr_counter++;


localStorage.setItem("allStoredMsgsA",JSON.stringify(allStoredMsgsA))

localStorage.setItem("allStoredMsgsB",JSON.stringify(allStoredMsgsB))

localStorage.setItem("storedLabel_msgArr_counter",JSON.stringify(storedLabel_msgArr_counter))



localStorage.setItem("allStoredMsgs_counter",JSON.stringify(allStoredMsgs_counter))



localStorage.setItem("storedMsgVal",JSON.stringify(storedLabel_msgArr))


 allCont.find(".settingOptions_lockToggle_disappear").addClass("settingOptions_lockToggle_click")
} 
}



chtG_disappearingMsg_val = $(this).val();


chtG_settingsJson.disappear =difference;
chtG_settingsJson.val = $(this).val();


chtG_settingsJson.stamp=chtG_settingsJsonStamp

  
allCont.find(".chtG_disappearingMsg_checkbox").prop("disabled",false)
  
  $(this).prop("disabled",true)
  
} 


else {
  chtG_settingsJson.disappear=0
  chtG_settingsJson.stamp=0;
  chtG_settingsJson.val = 0
}

localStorage.setItem("chtG_disappearingMsg_val",JSON.stringify(chtG_disappearingMsg_val))

localStorage.setItem("chtG_settingsJson",JSON.stringify(chtG_settingsJson))


})  







colorChanger.click(function() {
  
 chtG_msgSetting_back.trigger("click")
  chatGroups_dummy_container.css("display","flex");


chGdummy_headerContainer.css("background",dummyChange_finalSelectJson.header)

chGdummy_name.css({"background":dummyChange_finalSelectJson.grpName,"color":dummyChange_finalSelectJson.grpName_color})


allCont.find(".chGdummy_msgBox_container").css({"background":dummyChange_finalSelectJson.chatGroups,"background-repeat": "no-repeat","background-size": "cover","background-position":"center","margin-top":"0","flex":"1","overflow":"scroll"})


allCont.find(".dummy_clientMsg").css({"background":dummyChange_finalSelectJson.clientMsg,"color":dummyChange_finalSelectJson.clientMsg_color})

allCont.find(".msgLink").css("color",dummyChange_finalSelectJson.clientMsg_color);

allCont.find(".dummy_serverMsg").css({"background":dummyChange_finalSelectJson.serverMsg,"color":dummyChange_finalSelectJson.serverMsg_color})

allCont.find(".chGdummy_txtArea_container").css("background",dummyChange_finalSelectJson.footer)



  
  
})


allCont.find(".theme").click(function() {
  
 allCont.find(".chtG_msgSetting_back").trigger("click")
  allCont.find(".chatGroups_dummy_container").css("display","flex");
allCont.find(".dummyChange_selecttmark,.dummyChange_selecttmarkAll").toggle();

allCont.find(".chGdummy_headerContainer").css("background",dummyChange_finalSelectJson.header)

allCont.find(".chGdummy_name").css({"background":dummyChange_finalSelectJson.grpName,"color":dummyChange_finalSelectJson.grpName_color})


allCont.find(".chGdummy_msgBox_container").css({"background":dummyChange_finalSelectJson.chatGroups,"background-repeat": "no-repeat","background-size": "cover","background-position":"center","margin-top":"0","flex":"1","overflow":"scroll"})


allCont.find(".dummy_clientMsg").css({"background":dummyChange_finalSelectJson.clientMsg,"color":dummyChange_finalSelectJson.clientMsg_color})

allCont.find(".msgLink").css("color",dummyChange_finalSelectJson.clientMsg_color);


allCont.find(".dummy_serverMsg").css({"background":dummyChange_finalSelectJson.serverMsg,"color":dummyChange_finalSelectJson.serverMsg_color})

allCont.find(".chGdummy_txtArea_container").css("background",dummyChange_finalSelectJson.footer)


var chtG_disappearMsg_timeDate = new Date();
 
 var chtG_disappearMsg_timeDate_hr = chtG_disappearMsg_timeDate.getHours();
 
 var chtG_disappearMsg_timeDate_mn = chtG_disappearMsg_timeDate.getMinutes();

if (chtG_disappearMsg_timeDate_mn<10) {
  chtG_disappearMsg_timeDate_mn= "0"+chtG_disappearMsg_timeDate_mn;
}

allCont.find(".chtG_msgBox_container").append(`<center style="color:yellow">

<div style="border-radius:5px;color:white;width:157px;font-size:6px;color:white;font-weight:bolder ;background:rgba(0,0.1,0.2,0.3);box-shadow:1px 2px 1px 2px grey;">

<p style="display:flex;margin-bottom:5px;justify-content:center;align-items:center;backgound:rgba(0,0.1,0.2,0.3) ;">You updated the Theme to...
   
     <br />
     
<button style="width:25px;height:25px;border-radius:50%;background:${dummyChange_finalSelectJson.header}; border:0;"></button>
     <br />
<button style="width:15px;height:15px;border-radius:50%;background:${dummyChange_finalSelectJson.clientMsg}; border:0;"></button>
     <br />
<button style="width:25px;height:25px;border-radius:50%;background:${dummyChange_finalSelectJson.chatGroups}; border:0;"></button>
</p> 
   <hr> 
      <small style ="color:white;backgound:rgba(0,0.1,0.2,0.3);display:block;font-size:10px;">${chtG_disappearMsg_timeDate_hr+":"+chtG_disappearMsg_timeDate_mn}</small>
      </div>
      <br />
    </center>`)
  
  
})




let selectedElement;
let selectedElement_color
let selectedElement_bg
let selectedElementDefault;
let selectedElementDefault_color;
let selectedElementFinal = $("<input />")
let selectedElementFinal_color = $("<input />")

let dummyChange_selectJson = {"header":"rgba(8,17,35,1)","grpName":"","grpName_color":"white","chatGroups":"rgba(8,17,35,0.8)","footer":"rgba(8,17,35,1)","clientMsg":"rgba(25,25,35,0.6)","clientMsg_color":"white","serverMsg":"rgba(255, 120, 0,0.7)","serverMsg_color":"black"}


let dummyChange_finalSelectJson = JSON.parse(localStorage.getItem("dummyChange_finalSelectJson"))||{"header":"#1a1a1a","grpName":"","grpName_color":"white","chatGroups":"url('cryptText(2).jpg')","footer":"#1a1a1a","clientMsg":"white","clientMsg_color":"#111","serverMsg":"rgba(255, 120, 0,0.7)","serverMsg_color":"black"}


  allCont.find(".dummyChange_select0").click(function(e){
e.preventDefault();
e.stopPropagation();

allCont.find(".containerFor_bg").css({"display":"flex","transition-duration":"1.5s"})

allCont.find(".containerFor_bgSave").click(function() {
    $(this).parent("center").parent().parent().css("display","none")
})



 selectedElement = $(this);
 
 selectedElement_color = $(this).css("color")
 
 selectedElement_bg = $(this).css("background");
 selectedElementDefault = dummyChange_selectJson.header
 
selectedElementDefault_color = ""; 
 
 selectedElementFinal.val("header")
 
selectedElementFinal_color.val(""); 
//    selectedElement.parent().css("background",$(this).val())   

 // selectedElement.parent().css("color",$(this).val()+"#faf")
   
   
   })
   
 
 allCont.find(".dummyChange_select1").click(function(e){
   
e.preventDefault();
e.stopPropagation();
      

allCont.find(".containerFor_bg").css({"display":"flex","transition-duration":"1.5s"})

allCont.find(".containerFor_bgSave").click(function() {
    $(this).parent("center").parent().parent().css("display","none")
})



 selectedElement = $(this)

 selectedElement_color = $(this).css("color")
 
 selectedElement_bg = $(this).css("background")
selectedElementDefault = dummyChange_selectJson.grpName

selectedElementDefault_color = dummyChange_selectJson.grpName_color

 selectedElementFinal.val("grpName")
 
selectedElementFinal_color.val("grpName_color");

//    selectedElement.parent().css("background",$(this).val())   

 // selectedElement.parent().css("color",$(this).val()+"#faf")
   
   
   })  

allCont.find(".dummyChange_selectt").click(function(e){
      

allCont.find(".containerFor_bg").css({"display":"flex","transition-duration":"1.5s"})

allCont.find(".containerFor_bgSave").click(function() {
    $(this).parent("center").parent().parent().css("display","none")
})



 selectedElement= $(this)

 selectedElement_color = $(this).css("color")
 
 selectedElement_bg = $(this).css("background")
 
selectedElementDefault = dummyChange_selectJson.chatGroups 
selectedElementDefault_color = ""; 

 selectedElementFinal.val("chatGroups")
 
selectedElementFinal_color.val("")

 
//    selectedElement.parent().css("background",$(this).val())   

 // selectedElement.parent().css("color",$(this).val()+"#faf")
   
//selectedElement ="";   
   })
      

allCont.find(".dummyChange_selecttB").click(function(e){
      

allCont.find(".containerFor_bg").css({"display":"flex","transition-duration":"1.5s"})

allCont.find(".containerFor_bgSave").click(function() {
    $(this).parent("center").parent().parent().css("display","none")
})



 selectedElement= $(this);

selectedElement_color = $(this).css("color")
 
 selectedElement_bg = $(this).css("background")

selectedElementDefault = dummyChange_selectJson.footer;
 
selectedElementDefault_color = "";

 selectedElementFinal.val("footer")
 
selectedElementFinal_color.val("");


//    selectedElement.parent().css("background",$(this).val())   

 // selectedElement.parent().css("color",$(this).val()+"#faf")
   
   
   })

allCont.find(".dummyChange_selecttC").click(function(e){
      
e.preventDefault();
e.stopPropagation();

allCont.find(".containerFor_bg").css({"display":"flex","transition-duration":"1.5s"})

allCont.find(".containerFor_bgSave").click(function() {
    $(this).parent("center").parent().parent().css("display","none")
})



 selectedElement= $(this);

selectedElement_color = $(this).css("color")
 
 selectedElement_bg = $(this).css("background")
 
selectedElementDefault = dummyChange_selectJson.clientMsg;
 
selectedElementDefault_color = dummyChange_selectJson.clientMsg_color; 
 
  selectedElementFinal.val("clientMsg")
 
selectedElementFinal_color.val("clientMsg_color"); 
 
//    selectedElement.parent().css("background",$(this).val())   

 // selectedElement.parent().css("color",$(this).val()+"#faf")
   
   
   })


allCont.find(".dummyChange_selecttD").click(function(e){
      
e.preventDefault();
e.stopPropagation();
allCont.find(".containerFor_bg").css({"display":"flex","transition-duration":"1.5s"})

allCont.find(".containerFor_bgSave").click(function() {
    $(this).parent("center").parent().parent().css("display","none")
})



 selectedElement= $(this);

selectedElement_color = $(this).css("color")
 
 selectedElement_bg = $(this).css("background")
 
selectedElementDefault = dummyChange_selectJson.serverMsg;
 
selectedElementDefault_color =""; 
 
 selectedElementFinal.val("serverMsg")
 
selectedElementFinal_color.val("")

//    selectedElement.parent().css("background",$(this).val())   

 // selectedElement.parent().css("color",$(this).val()+"#faf")
   
   
   })


allCont.find(".containerFor_bgTxt").children("button").on("click",function() {

 selectedElement.css("color",$(this).css("background-color"))
 
//allCont.find(".chGdummy_msgBox_container").css("color",$(this).css("background-color"))
  
    
})

allCont.find(".containerFor_bgTxt").children("input").on("change",function() {

 
//alert($(this).css("background-color")) 
 selectedElement.css("color",$(this).val())  
    dummyChange_selectJson.chatGroups.css("color",$(this).val())
})


allCont.find(".color-palettePage").children("button:not(:last)").on("click",function() {

 selectedElement.css("background",$(this).css("background"))
 
// allCont.find(".chGdummy_msgBox_container").css("background",$(this).css("background-color")) 
    
})

allCont.find(".containerFor_bgBac_imgSlct").on("change", function(e) {
  const imgFile = this.files[0];
  const reader = new FileReader();

  reader.onload = () => {
    const src = reader.result;
    $(this).parent().css("background-image", `url(${src})`);
    selectedElement.css("background", $(this).parent().css("background"));
  };

  reader.readAsDataURL(imgFile);
  $(this).val(null);
});


let currentPalette = 1;




allCont.find(".color-palettePage").children("input").on("change",function() {

//alert(selectedElement.html())
//alert($(this).css("background-color")) 
 selectedElement.css("background",$(this).val())  
 
//allCont.find(".chGdummy_msgBox_container").css("background",$(this).val()) 
    
})
 
containerFor_bgBack.click(function(){

$(this).parent("div").parent().parent().css("display","none"); 

//selectedElement.css("background",dummyStored_selectedJson.background)

selectedElement.css({"color":selectedElement_color,"background":selectedElement_bg})
  
})


containerFor_bgDone.click(function(){

$(this).parent("div").parent().parent().css("display","none"); 



//${selectedElementFinal.val()}`

if(selectedElementFinal.val() =="header") {
dummyChange_finalSelectJson.header = selectedElement.css("background")

}

else if(selectedElementFinal.val()=="grpName") {
dummyChange_finalSelectJson.grpName= selectedElement.css("background")

dummyChange_finalSelectJson.grpName_color = selectedElement.css("color")
}

else if(selectedElementFinal.val()=="chatGroups") {
dummyChange_finalSelectJson.chatGroups= selectedElement.css("background")

}

else if(selectedElementFinal.val()=="clientMsg") {
dummyChange_finalSelectJson.clientMsg= selectedElement.css("background")

dummyChange_finalSelectJson.clientMsg_color = selectedElement.css("color")
}

else if(selectedElementFinal.val()=="serverMsg") {
dummyChange_finalSelectJson.serverMsg= selectedElement.css("background")

dummyChange_finalSelectJson.serverMsg_color = selectedElement.css("color")
}

else if(selectedElementFinal.val()=="footer") {
dummyChange_finalSelectJson.footer= selectedElement.css("background")

}


//localStorage.setItem("dummyChange_finalSelectJson",JSON.stringify(dummyChange_finalSelectJson))

})   


containerFor_bgDefault.click(function(){

$(this).parent("div").parent().parent().css("display","none"); 

//selectedElement.css("background",dummyStored_selectedJson.background)



$(this).parent("div").parent().parent().css("display","none"); 



//${selectedElementFinal.val()}`





if(selectedElement.html()==allCont.find(".chGdummy_txtArea_container").html() || selectedElement.html()==allCont.find(".chGdummy_headerContainer").html()) {
 selectedElement.css({"background-color":selectedElementDefault}) 
}

else {
selectedElement.css({"color":selectedElementDefault_color,"background":selectedElementDefault,"background-repeat": "no-repeat","background-size": "cover","background-position":"center","margin-top":"0","flex":"1","overflow":"scroll"})
}



if(selectedElementFinal.val() =="header") {
dummyChange_finalSelectJson.header = selectedElement.css("background")

}

else if(selectedElementFinal.val()=="grpName") {
dummyChange_finalSelectJson.grpName= selectedElement.css("background")

dummyChange_finalSelectJson.grpName_color = selectedElement.css("color")
}

else if(selectedElementFinal.val()=="chatGroups") {
dummyChange_finalSelectJson.chatGroups= selectedElement.css("background")

}

else if(selectedElementFinal.val()=="clientMsg") {
dummyChange_finalSelectJson.clientMsg= selectedElement.css("background")

dummyChange_finalSelectJson.clientMsg_color = selectedElement.css("color")
}

else if(selectedElementFinal.val()=="serverMsg") {
dummyChange_finalSelectJson.serverMsg= selectedElement.css("background")

dummyChange_finalSelectJson.serverMsg_color = selectedElement.css("color")
}

else if(selectedElementFinal.val()=="footer") {
dummyChange_finalSelectJson.footer= selectedElement.css("background")

}

})



dummyChange_selecttmark.click(function(e){
  e.preventDefault();
e.stopPropagation();

//selectedElement.css("background",dummyStored_selectedJson.background)


allCont.find(".chtG_headerContainer").css("background",dummyChange_finalSelectJson.header)

allCont.find(".chtG_name").css({"background":dummyChange_finalSelectJson.grpName,"color":dummyChange_finalSelectJson.grpName_color})


allCont.find(".chtG_msgBox_container").css({"background":dummyChange_finalSelectJson.chatGroups,"background-repeat": "no-repeat","background-size": "cover","background-position":"center","margin-top":"0","flex":"1","overflow":"scroll"})

allCont.find(".dummy_clientMsg").css({"background":dummyChange_finalSelectJson.clientMsg,"color":dummyChange_finalSelectJson.clientMsg_color})

allCont.find(".msgLink").css("color",dummyChange_finalSelectJson.clientMsg_color);


allCont.find(".dummy_serverMsg").css({"background":dummyChange_finalSelectJson.serverMsg,"color":dummyChange_finalSelectJson.serverMsg_color})

allCont.find(".chtG_txtArea_container").css("background",dummyChange_finalSelectJson.footer)





allCont.find(".chatGroups_dummy_container").css("display","none");


  
  
localStorage.setItem("dummyChange_finalSelectJson",JSON.stringify(dummyChange_finalSelectJson))
  

})


dummyChange_selecttmarkAll.click(function(e){
e.preventDefault();
e.stopPropagation();

//selectedElement.css("background",dummyStored_selectedJson.background)


allCont.find(".chtG_headerContainer").css("background",dummyChange_finalSelectJson.header)

allCont.find(".chtG_name").css({"background":dummyChange_finalSelectJson.grpName,"color":dummyChange_finalSelectJson.grpName_color})


allCont.find(".chtG_msgBox_container").css({"background":dummyChange_finalSelectJson.chatGroups,"background-repeat": "no-repeat","background-size": "cover","background-position":"center","margin-top":"0","flex":"1","overflow":"scroll"})

allCont.find(".dummy_clientMsg").css({"background":dummyChange_finalSelectJson.clientMsg,"color":dummyChange_finalSelectJson.clientMsg_color})

allCont.find(".msgLink").css("color",dummyChange_finalSelectJson.clientMsg_color);


allCont.find(".dummy_serverMsg").css({"background":dummyChange_finalSelectJson.serverMsg,"color":dummyChange_finalSelectJson.serverMsg_color})

allCont.find(".chtG_txtArea_container").css("background",dummyChange_finalSelectJson.footer)





allCont.find(".chatGroups_dummy_container").css("display","none");


  

//socket.emit("finalSelectJson",dummyChange_finalSelectJson)  
  
  
  
localStorage.setItem("dummyChange_finalSelectJson",JSON.stringify(dummyChange_finalSelectJson))



  

})

chGdummy_back.click(function(e) {

e.preventDefault();
e.stopPropagation();

allCont.find(".chatGroups_dummy_container").css("display","none");

  
})





$("#chtG_audioFile").change(function(e){
  
  var audFile= e.target.files[0]
alert(audFile)
var audFileId = Math.floor(Math.random() * (999999- 000000)) + 000000;





//var src = URL.createObjectURL(audFile)
var reader = new FileReader();
reader.onload = function(e){
 var buffer=e.target.result
 var blob = new Blob([buffer],{type:audFile.type})
 
//alert(audFile.name)
//var blob = new Blob([src],{type:"application/octet-stream"})

var src = URL.createObjectURL(blob)

//var chtG_audioCont = $('<div class="chtG_audioCont"> </div>');
    
   var chtG_audio = $('<audio class="chtG_audio" controls autoplay="true"></audio>');
   chtG_audio.attr({"src":`${src}`});
  //  chtG_audioCont.append(chtG_audio) 


//alert(src)
    
    allCont.find(".chtG_txtArea").append(chtG_audio)
//    audioArrr=buffer
    localStorage.setItem("fileType",audFile.type)
}
reader.readAsArrayBuffer(audFile)
  //  $(this).val(null)
  
localStorage.setItem("audioArr",audFile)

})







chtG_msgSltAll.click(function() {
  const $checkboxIcon = $(this).children();
  const isAllSelected = $checkboxIcon.hasClass("fa-square");

  $checkboxIcon.toggleClass("fa-square fa-check-square");

  if (isAllSelected) {
    allCont.find(".chtG_clientMsg_inputCheck").each(function() {
  const $element = $(this);
  const $parent = $element.parent();
  const $parentId = $parent.attr("id");

  if (!chtG_clientMsg_labelHideArr_id.includes($parentId)) {
    $element.prop("checked", true);
    $parent.css("background-color", "rgba(08,16,16,0.7)");
    [chtG_clientMsg_labelArr, chtG_clientMsg_delArr].forEach(arr => arr.push($parent));
    chtG_clientMsg_labelHideArr_id.push($parentId);
    chtG_clientMsgSelection_counter=allCont.find(".chtG_clientMsg_inputCheck:checked").length-1
  }
});
  } 

 else {
allCont.find(".chtG_clientMsg_inputCheck:checked").each(function() {
  const $element = $(this);
  const $parent = $element.parent();
  const $parentId = $parent.attr("id");

  $element.prop("checked", false);
  chtG_clientMsg_labelArr = chtG_clientMsg_labelArr.filter(e => !e.is($parent));
  chtG_clientMsg_labelHideArr_id = chtG_clientMsg_labelHideArr_id.filter(e => e !== $parentId);
  chtG_clientMsg_delArr = chtG_clientMsg_delArr.filter(e => !e.is($parent));
  $parent.css("background-color", "transparent");
  chtG_clientMsgSelection_counter=chtG_clientMsgSelection_counter=allCont.find(".chtG_clientMsg_inputCheck:checked").length
});

 } 



 
chtG_msgNav_counter.text(chtG_clientMsgSelection_counter) 
 
});

chtG_msgNav_back.click(()=>{
chtG_msgSltAll.children().attr("class","fa fa-square")

allCont.find(".chtG_clientMsg_inputCheck:checked").each(function() {
  const $element = $(this);
  const $parent = $element.parent();
  const $parentId = $parent.attr("id");

  $element.prop("checked", false);
  chtG_clientMsg_labelArr = chtG_clientMsg_labelArr.filter(e => !e.is($parent));
  chtG_clientMsg_labelHideArr_id = chtG_clientMsg_labelHideArr_id.filter(e => e !== $parentId);
  chtG_clientMsg_delArr = chtG_clientMsg_delArr.filter(e => !e.is($parent));
  $parent.css("background-color", "transparent");
  chtG_clientMsgSelection_counter=allCont.find(".chtG_clientMsg_inputCheck:checked").length
});

})


//remove the "no msgs in hide list" placeholder

setInterval(()=>{
 
if(allCont.find(".chtG_msgHide_listContent").children().length<=0) {
 allCont.find(".chtG_msgHide_listContent").siblings("#hideList_placeHolder").show();
}

else {
   allCont.find(".chtG_msgHide_listContent").siblings("#hideList_placeHolder").hide();
}

})



$(allCont).on("click",".unhideBtn",function(){
 
 var parent = $(this).parent().parent().parent()

var parentId = parent.attr("id")
  

chtG_clientMsg_removeArr.push(parent);
chtG_clientMsg_removeArr_id.push(parentId);

chtG_clientMsg_delArr.push(parent)


  $.each(chtG_clientMsg_removeArr, (index, value) => {
    if (value.length) {
      value.show();
    }
  });

  $.each(chtG_clientMsg_removeArr_id, (index, id) => {
    const $elem = $(`#${id}`);
    if ($elem.length) {
      $elem.show();
    }
  });

  // Filter out removed messages from arrays
  chtG_clientMsg_labelArr = chtG_clientMsg_labelArr.filter((elem) => {
    return !chtG_clientMsg_removeArr.some((removedElem) => elem.is(removedElem));
  });

  chtG_clientMsg_labelHideArr_id = chtG_clientMsg_labelHideArr_id.filter((id) => {
    return !chtG_clientMsg_removeArr_id.includes(id);
  });

  // Update local storage
  localStorage.setItem("chtG_clientMsg_labelHide_id", JSON.stringify(chtG_clientMsg_labelHideArr_id));

  // Update hidden message list
  const remainingHiddenMessages = [];
  $.each(chtG_clientMsg_labelArr, (index, value) => {
    remainingHiddenMessages.push(value.html());
  });
  allCont.find(".chtG_msgHide_listContent").html(remainingHiddenMessages.join(""));

  // Reset counters and arrays
  chtG_clientMsgSelection_counter = 0;
  chtG_clientMsg_delArr = [];
  chtG_clientMsg_removeArr = [];

  // Trigger back button click
$(this).fadeOut(500)
  
})
   
setTimeout(()=>{
},1000)  


var chtG_imageSub_cont = $("<div class='chtG_imageSub_cont'> </div>");

var chtG_imageSub_contChild = $("<img class='chtG_imageSub_contChild'/>");


chtG_imageSub_cont.append(chtG_imageSub_contChild);



chatGroups_container.append(chtG_imageSub_cont)  


chtG_imgs.click(function() {

 footerNav_container.show(300);
 
 footerNav_container.click(function() {
   $(this).hide()
 })

})


  // <!--- Poll script --->
 
 
  
//name  a variable to determine if the message was not repeated..
  var optExist_val;  
 
 //name a variable to hold the option type
 var pollMsg_inpType = "radio"

//name a variable that will nunber the poll messages as a group
  var pollMsg_Counter = JSON.parse(localStorage.getItem("pollMsg_Counter"))??0;
  
//save the poll messages here temporarily and emit it when submit is clicked  
var poll_Arr = {poll_questionInput:"",option:[],pollMsg_Counter:"",pollMsg_inpType:"",msgId:"",v:[]}
  
  
  
$(footerNav_item7).add(poll_back).click(()=>{
$(chatGroups_container).add(poll_parent).fadeToggle(500);
    
    
  })


footerNav_item9.click(()=>{
  
  $(chtG_txtArea).add(chtG_pay_container).fadeToggle(500);
  
})
  
 
  
  $(poll_parent).find(pollMore).click(()=>{
    
    poll_optionBox.find(poll_optionInput_form).append(`          <input class="poll_optionInput sub" placeholder="+ Add Option" />`)
    
  })
  
  mtplAns_swtch.click(function() {
 
 if($(this).attr("class") == "mtplAns_swtch" ) {
   
 $(this).addClass("mtplAns_swtchToggle");
 pollMsg_inpType = "checkbox"
 }

else {
  $(this).removeClass("mtplAns_swtchToggle");
  pollMsg_inpType = "radio"
}

  })


/*=====================
             ========
          =================*/

  
  

$(poll_questionBox).find("input").add($(poll_optionBox).find(".main")).keyup(function(){
  
  if($(this).val()=="") {
$(this).css({"outline-color":"red","border-color":"red"})
  }

else {
  $(this).css({"outline-color":"#6500ab","border-color":"#6500ab"})
}
  
 // OPTION_VALUEauthenticationArr.push($(this).val());

})  
  
  //|•|---Authentication for the option input box to avoid repetition of options value---

allCont.find(".poll_optionBox input").on("input",function() {
  const $this = $(this);
  
  const inputValue = $this.val().trim();
  const existingOptions = $(poll_optionBox).find("input").not(this).map((_, el) => el.value.trim()).get();
  const $errorMessage = $this.siblings("br,span.error-message");

  if (existingOptions.includes(inputValue) && inputValue !== "") {
    if (!$errorMessage.length) {
      $this.after("<br /><span class='error-message' style='color:red;font-size:12px;'>The option already exists</span>");
    optExist_val = 1;
    }
  } else {
    $errorMessage.remove();
    optExist_val =0;
  }
});




pollSubmit.on("click", function() {
   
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

chtG_msgNav_back.add(chtG_send).click(()=>{

for(var i = 0; i<allCont.find(".chtG_clientMsg_inputCheck").length;i++) {
allCont.find(".chtG_clientMsg_inputCheck")[i].checked=false;



chtG_msgNav_counter.html(0);
//allCont.find(".chtG_clientMsg_inputCheck").trigger("change");
chtG_clientMsg_inputCheck_counter--;
    chtG_clientMsg_label.css("background-color","transparent");

chtG_clientMsg_hideArr = [];

 //  chtG_clientMsg_labelArr.pop(chtG_clientMsg_label);
    chtG_msgNav_counter.html(chtG_clientMsg_hideArr.length);

}

})


   
allCont.find(".chtG_msgLock").click(()=>{
  



   
   if(chtG_pin == null) {
     
     allCont.find(".chtG_pinAuth_cont").slideDown(500);
     


     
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


      

//allCont.find(".chtG_clientMsg_inputCheck").checked=false;
//chtG_msgNav_counter.html(0);
//allCont.find(".chtG_clientMsg_inputCheck").trigger("change");

//chtG_clientMsg_labelArr.splice(0,chtG_clientMsg_labelArr.length)

chtG_msgNav_counter.html(chtG_clientMsg_labelArr.length)            
}    
  
 
 





       
   })
  
    
    var poll_questionInput = allCont.find(".poll_questionBox input") 
 
 var wrapper = $("<div class='clientMsgWrapper poll_wrapper wrapper'>");
 
    //reactions for chtG
   
  var chtG_reactionsCont = $('<div class="chtG_reactionsCont"></div>');

 var chtG_reactionsBtn = $('<button>❣️</button><button>😯</button><button> 😂 </button><button>💕</button><button>🌹</button> <button>🔥</button> <button>💧</button> <button>😡</button>');
 
 allCont.find(".chtG_reactionsCont").css("display","none");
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
//socket.emit("rxnVal",{rcnVal:$(this).text(),rxnId:chtG_clientMsg_label_id})  
 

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


allCont.find(".dummy_reply").show(500)


allCont.find(".chtG_headerContainer,.chtG_txtArea_container").show();

allCont.find(".dummy_replyMsg").html(`<div style='font-weight:bolder;'><i class = 'fa fa-bar-chart' style='color:grey;font-weight:bolder;'></i>${pollMsg_title.text()}</div>`) 
   
cont.css("margin-right",xDiff+"px")   

allCont.find(".chtG_txtArea").focus()

chtG_clientMsg_replyMsg_id = chtG_clientMsg_label_id;

return chtG_clientMsg_replyMsg_id;

 }
 
else  {
//left
//////()

allCont.find(".chtG_txtArea").focus();

 test3 = $(this).children(".clientMsgWrapper").children(".pollMsg_parent").children(".clientMsg")

 edit3 = $(this).children(".clientMsgWrapper").children(".pollMsg_parent").children(".chtG_clientMsg_edit")

storedEdit_label_msgArr_counter3 = $(this).children(".clientMsgWrapper").children(".pollMsg_parent").children(".storedLabel_msgArr_counter").text()


id3 = $(this).attr("id")

allCont.find(".chtG_txtArea").html(test3.html());

allCont.find(".edit").show();


allCont.find(".chtG_txtArea").keyup(function(){

if($('.edit').css("display")!=="none") {
if($(this).html()==test3.html())  {
  
allCont.find(".chtG_editSend").hide()  
  
}
  
  
else {
  
allCont.find(".chtG_editSend").show()  
  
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
 
// clientMsg.html(allCont.find(".chtG_txtArea").html());
 


 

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
 
allCont.find(".chtG_clientMsg_lockCont >input").val("");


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

if(allCont.find(".dummy_replyMsg").text()!=="") {
   chtG_clientMsg_replyMsg.css("display","block");
   
 chtG_clientMsg_replyMsg_content.html(allCont.find(".dummy_replyMsg").html())
 
 
 
chtG_clientMsg_replyMsg_content.attr("href","#a"+chtG_clientMsg_replyMsg_id) 
  
  allCont.find(".dummy_reply").hide();
  allCont.find(".dummy_replyMsg").empty()
 }
  
//////(allCont.find(".chtG_msgBox_container").scrollX)
   
// allCont.find(".chtG_msgBox_container").scrollTop(document.querySelector(".chtG_msgBox_container").scrollHeight+30)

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

allCont.find(".chtG_txtArea").keyup(function() {
   
   if($(this).text()===(chtG_pin)) {

if(wrapper.hide()==true) {
 wrapper.show();
 allCont.find(".chtG_clientMsg_lockCont > input").val(null);
}

else {
  wrapper.hide();
  allCont.find(".chtG_clientMsg_lockCont > input").val(null);
}

   }
 })

   
   if(chtG_pin == null) {
     
     allCont.find(".chtG_pinAuth_cont").slideToggle(500);
     
wrapper.hide(500);

allCont.find(".chtG_pinLock").click(()=>{

/*chtG_pin = allCont.find(".chtG_pinAuth_confirmInp").val();

////(`your pin is ${chtG_pin}`)
 
 allCont.find(".chtG_pinAuth_cont").slideToggle(); 
 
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
    
 allCont.append(chtG_msgSettingCont)  
 chtG_msgSettingCont.hide()
   

wrapper.append(pollMsg_parent,chtG_clientMsg_lockCont);


allCont.find(".chtG_msgBox_container").append(chtG_clientMsg_labelDate,cont);     
chtG_msgSettingCont.click(()=>{
 chtG_msgSettingCont.slideUp(500);
})

 


allCont.find(".chtG_msgNav_back,.chtG_send").click(()=>{
  
  
  
  allCont.find(".poll_wrapper").css("background","transparent");
  for(var i=0; i<allCont.find(".chtG_clientMsg_inputCheck").length; i++) {
  
allCont.find(".chtG_clientMsg_inputCheck")[i].disabled = true; 
  
}

//chtG_clientMsg_hideArr =[];

 allCont.find(".chtG_clientMsg_inputCheck").hide();
  
  wrapper.on("dblclick",()=>{
   
   if(chtG_pin == null) {
     
     allCont.find(".chtG_pinAuth_cont").slideToggle(500);
     


/*allCont.find(".chtG_pinLock").click(()=>{

chtG_pin = allCont.find(".chtG_pinAuth_confirmInp").val();




////(`your pin is ${chtG_pin}`)


 allCont.find(".chtG_pinAuth_cont").slideUp(); 
 

    
      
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

  

allCont.find(".chtG_msgBox_container").css({"background":dummyChange_finalSelectJson.chatGroups,"background-repeat": "no-repeat","background-size": "cover","background-position":"center","margin-top":"0","flex":"1","overflow":"scroll"})

allCont.find(".pollMsg_parent").css({"background":dummyChange_finalSelectJson.clientMsg,"color":dummyChange_finalSelectJson.clientMsg_color})

allCont.find(".msgLink").css("color",dummyChange_finalSelectJson.clientMsg_color);
 
 
  
  var pollMsg_title = $(`<label class="pollMsg_title"><center><b>${poll_questionInput.val()}</b></center></label><hr style='color:grey;margin-top:0;'>`);
  
  var pollMsg_option = $(`<div class="pollMsg_option">`);
  
  
  
  
  
  var v=0;
    
  const inputs = allCont.find(".poll_questionBox input, .poll_optionBox .main, .poll_optionBox .sub");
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
   
    allCont.find(".chtG_msgBox_container").append(cont)
  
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
allCont.find(".chatGroups_container, .poll_parent").fadeToggle(500);

// push the question to poll_Arr
poll_Arr.poll_questionInput = poll_questionInput.val();

poll_Arr.pollMsg_Counter=pollMsg_Counter;
poll_Arr.pollMsg_inpType=pollMsg_inpType
poll_Arr.msgId = chtG_clientMsg_label_id;

//socket.emit("poll_Value",{"val":clientMsg.html(), "valId":chtG_clientMsg_label_id,"replyId":chtG_clientMsg_replyMsg_id,"replyVal":chtG_clientMsg_replyMsg_content.html(),"replyTxt":chtG_clientMsg_replyMsg_content.text(),'sentTime':chtG_clientMsg_time.text(),"storedCounter":storedLabel_msgArr_counter3.text(),"storedEdit":"editChecker","rcnVal":chtG_clientMsg_reaction.text(),"rcnVal_id":chtG_clientMsg_label_id,"date":chtG_clientMsg_labelDate_span.text(),"parent":cont.attr("id"),"allStored_counter":allStoredMsgs_counter,"disappearDetails":0, "poll_questionInput":poll_Arr.poll_questionInput, "option":poll_Arr.option, "pollMsg_Counter":pollMsg_Counter, "pollMsg_inpType":poll_Arr.pollMsg_inpType, "msgId":poll_Arr.msgId, "v":poll_Arr.v, "type":"poll"})




}

allCont.append(poll_Arr.option)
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


allCont.find(".chtG_msgBox_container").animate({scrollTop:allCont.find(".chtG_msgBox_container")[0].scrollHeight},{duration:1500,easing:"easeInOutQuint"}) 

});





$(allCont).on("touchstart",".chtG_image",function(e) {
 
  e.stopPropagation();
  e.preventDefault();


allCont.find(`.chtG_imageSub_cont`).addClass("active");

allCont.find(`.chtG_imageSub_contChild`).attr("src",$(this).attr("src"))

}).on("touchend",function(){
  

allCont.find(".chtG_imageSub_cont").removeClass("active")  
  
})

$(allCont).on("contextmenu",".clientMsgWrapper",function(e){
  //chtG_msgSettingCont.slideDown(500)
  //()
  e.preventDefault();
  e.stopPropagation();
  chtG_headerContainer.add(chtG_msgNav_cont).slideToggle();
  
  chtG_msgRemove.hide()
  
  
//clientMsgWrapper.css("background","#202023");

allCont.find(".chtG_clientMsg_inputCheck").show();

for(var i=0; i<allCont.find(".chtG_clientMsg_inputCheck").length; i++) {
  
allCont.find(".chtG_clientMsg_inputCheck")[i].disabled = false; 
  
}

clientMsgWrapper.off("dblclick")

//$("label").off("touchstart")

chtG_serverMsg_label.add(chtG_clientMsg_label).off("touchmove touchstart touchend")



$(this).css("backgroun-color","blue");

allCont.find(".serverMsgWrapper").css("margin-left","20px")


$.each(chtG_clientMsg_labelArr,function(a,v) {
  v.hide(1500)
})

//chtG_clientMsg_inputCheck[chtG_clientMsg_labelNo].attr("checked")

/*allCont.find(".clientMsgWrapper").click(function(){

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

$(allCont).on('contextmenu',".player-circle",function(e) {
    e.preventDefault();
    e.stopPropagation();
    var thus = $(this)
    if (!playing) {
      $(this).siblings(".dummyAudio")[0].play();
      playing = true;
      $(this).addClass('playing');
      
      
  var audioContext = new AudioContext();
  var analyser = audioContext.createAnalyser();
  var source = audioContext.createMediaElementSource($(this).siblings(".dummyAudio")[0]);

  source.connect(analyser);
  analyser.connect(audioContext.destination);

  analyser.fftSize = 256;
  var frequencyData = new Uint8Array(analyser.frequencyBinCount);    
      
      
  function updateFrequencyData() {
    
    requestAnimationFrame(updateFrequencyData);
    analyser.getByteFrequencyData(frequencyData);
    var loudness = Math.max(...frequencyData) / 256;
    thus.css('transform', `scale(${1 + loudness / 10})`);

    var hue = Math.floor(loudness * 360);
   thus.css('borderColor', `hsl(${hue}, 100%, 50%)`);
    thus.css('boxShadow', `0 0 15px hsl(${hue}, 100%, 50%)`);
  }
  
  
  updateFrequencyData();      
      
    } else {
      $(this).siblings(".dummyAudio")[0].pause();
      playing = false;
      $(this).removeClass('playing');
    }
  });
  
window.history.go(-1)
allCont.hide()



})

$(document).on("click",".groupsForYou", function() {
 
 var id = $(this).find("#id").text().trim();
 
 $(`#allCont${id},#logIn_andOthers`).slideToggle();
   
 
})

$(document).on("click",".reshareCheck",function() {
  
 $(".allCont,#reshareMain").slideToggle();
 $("#reshareMsg").html($(this).parent().parent().html())
  
})

