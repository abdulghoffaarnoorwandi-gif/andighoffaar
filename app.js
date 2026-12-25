"use strict";
const target = new Date("2027-01-24T10:00:00+07:00").getTime();
function updateCountdown() {
  const left = Math.max(0, Math.floor((target-Date.now())/1000));
  const vals = {days:Math.floor(left/86400),hours:Math.floor(left/3600)%24,minutes:Math.floor(left/60)%60,seconds:left%60};
  for (const [key,value] of Object.entries(vals)) document.getElementById(key).textContent=String(value).padStart(2,"0");
  if (Date.now() >= target) document.getElementById("countdown-note").textContent="It’s our engagement day!";
}
updateCountdown();setInterval(updateCountdown,1000);
const form=document.getElementById("rsvpForm"), count=document.getElementById("guestCount"), row=document.getElementById("guestRow"), statusEl=document.getElementById("formStatus"), submit=document.getElementById("submit");
const attendance=()=>form.querySelector('input[name="attendance"]:checked')?.value;
function updateCount(){
  const absent=attendance()==="Tidak hadir";
  row.hidden=absent;count.disabled=absent;count.value=absent?0:Math.max(1,Number(count.value)||1);
  document.getElementById("minus").disabled=Number(count.value)<=1;
  document.getElementById("plus").disabled=Number(count.value)>=5;
}
document.getElementById("minus").onclick=()=>{count.value=Math.max(1,Number(count.value)-1);updateCount()};
document.getElementById("plus").onclick=()=>{count.value=Math.min(5,Number(count.value)+1);updateCount()};
form.querySelectorAll('input[name="attendance"]').forEach(el=>el.addEventListener("change",updateCount));updateCount();
function say(text,kind=""){statusEl.textContent=text;statusEl.className="status "+kind}
form.addEventListener("submit",async event=>{
  event.preventDefault();if(!form.reportValidity()||submit.disabled)return;
  const payload={action:"rsvp",guestName:form.guestName.value.trim(),phone:form.phone.value.trim(),attendance:attendance(),guestCount:attendance()==="Hadir"?Number(count.value):0,message:form.message.value.trim()};
  if(!payload.guestName||!payload.phone){say("Mohon lengkapi nama dan nomor WhatsApp.","error");return}
  submit.disabled=true;submit.textContent="Mengirim…";say("Mohon tunggu sebentar.");
  try{
    await callApi(payload);
    say("Terima kasih! Konfirmasi kamu sudah tersimpan. ♡","success");
    form.reset();updateCount();
  }catch(err){
    const msg=String(err.message||err);
    say(msg.includes("config.js")?msg:"Konfirmasi belum dapat diverifikasi. Hubungi Andi & Siska untuk memastikan apakah RSVP sudah tersimpan sebelum mengirim ulang.","error");
  }finally{submit.disabled=false;submit.textContent="Kirim Konfirmasi ♡"}
});
