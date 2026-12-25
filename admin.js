"use strict";
const adminForm=document.getElementById("login"), token=document.getElementById("token"), output=document.getElementById("adminStatus"), box=document.getElementById("summary"), metrics=document.getElementById("metrics"), guestRows=document.getElementById("guestRows"), load=document.getElementById("load");
adminForm.addEventListener("submit",async event=>{
 event.preventDefault();box.hidden=true;metrics.replaceChildren();guestRows.replaceChildren();load.disabled=true;output.textContent="Memuat data…";
 try{
  const data=await callApi({action:"adminSummary",token:token.value});
  const labels={responses:"Total RSVP",attendingResponses:"Konfirmasi hadir",attendingPeople:"Jumlah orang hadir",notAttending:"Berhalangan"};
  for(const [key,label] of Object.entries(labels)){const div=document.createElement("div"),strong=document.createElement("strong");strong.textContent=String(data.summary[key]??0);div.append(strong,document.createTextNode(label));metrics.append(div)}
  for(const guest of data.guests){const tr=document.createElement("tr");let date=guest.timestamp;const parsed=new Date(date);if(!Number.isNaN(parsed.getTime()))date=new Intl.DateTimeFormat("id-ID",{dateStyle:"short",timeStyle:"short",timeZone:"Asia/Jakarta"}).format(parsed);for(const value of [date,guest.name,guest.phone,guest.attendance,guest.count,guest.message]){const td=document.createElement("td");td.textContent=String(value??"");tr.append(td)}guestRows.append(tr)}
  box.hidden=false;output.textContent="Data terbaru berhasil dimuat.";
 }catch(error){output.textContent=String(error.message||error);token.value=""}
 finally{load.disabled=false}
});
