/* CODEGRID · 二维码生成（本地 qrcode-generator 库） */
(function(){
'use strict';
var $=function(s){return document.querySelector(s)};
var FIELDS={
  text:'<div class="fld"><label>文本内容</label><textarea id="q1" rows="3" placeholder="输入任意文本"></textarea></div>',
  url:'<div class="fld"><label>网址</label><input type="text" id="q1" value="https://example.com" placeholder="https://..."></div>',
  wifi:'<div class="fld"><label>网络名称 SSID</label><input type="text" id="q1" value="MyWiFi"></div><div class="fld"><label>密码</label><input type="text" id="q2" value="12345678"></div><div class="fld"><label>加密方式</label><select id="q3"><option>WPA</option><option>WEP</option><option>nopass</option></select></div>',
  vcard:'<div class="fld"><label>姓名</label><input type="text" id="q1" value="张三"></div><div class="fld"><label>电话</label><input type="text" id="q2" value="13800138000"></div><div class="fld"><label>邮箱</label><input type="text" id="q3" value="hi@example.com"></div>'
};
var cur='text';
function switchFields(){$('#fields').innerHTML=FIELDS[cur];}
document.querySelectorAll('.tab').forEach(function(t){t.addEventListener('click',function(){
  document.querySelectorAll('.tab').forEach(function(x){x.classList.remove('active')});
  t.classList.add('active');cur=t.getAttribute('data-t');switchFields();
})});
switchFields();
function payload(){
  if(cur==='text'||cur==='url')return $('#q1').value;
  if(cur==='wifi')return 'WIFI:T:'+$('#q3').value+';S:'+$('#q1').value+';P:'+$('#q2').value+';;';
  return 'BEGIN:VCARD\nVERSION:3.0\nN:'+$('#q1').value+'\nTEL:'+$('#q2').value+'\nEMAIL:'+$('#q3').value+'\nEND:VCARD';
}
function draw(){
  var text=payload();if(!text){alert('请输入内容');return}
  try{
    var qr=qrcode(0,'M');qr.addData(text);qr.make();
    var mod=qr.getModuleCount();
    var size=parseInt($('#size').value),margin=parseInt($('#margin').value);
    var canvas=$('#qr');canvas.width=size;canvas.height=size;
    var ctx=canvas.getContext('2d');ctx.fillStyle=$('#bg').value;ctx.fillRect(0,0,size,size);ctx.fillStyle=$('#fg').value;
    var cell=size/(mod+margin*2);
    for(var r=0;r<mod;r++)for(var c=0;c<mod;c++)if(qr.isDark(r,c))ctx.fillRect((c+margin)*cell,(r+margin)*cell,Math.ceil(cell),Math.ceil(cell));
    $('#result').classList.add('show');
  }catch(e){alert('生成失败：'+e.message)}
}
$('#gen').addEventListener('click',draw);
$('#dl').addEventListener('click',function(){var a=document.createElement('a');a.download='codegrid.png';a.href=$('#qr').toDataURL();a.click()});
})();
