
const {app, core}=require("photoshop");
const {executeAsModal}=core;
const log=(m)=>document.getElementById("log").textContent=m;

async function prepareArtwork(){
 await executeAsModal(async()=>{
   if(app.documents.length===0) throw new Error("Geen document geopend.");
   const dup=await app.activeDocument.duplicate();
   log(`Duplicaat: ${dup.title}\nV1.4 basis gereed.`);
 },{commandName:"Prepare"});
}

function checkDoc(){
 if(app.documents.length===0){log("Geen document geopend.");return;}
 const d=app.activeDocument;
 log(`Document: ${d.title}\nBreedte: ${d.width}\nHoogte: ${d.height}`);
}

function mirrorPlaceholder(){
 log("Mirror BatchPlay wordt geïmplementeerd in V1.5.");
}

document.getElementById("prepare").onclick=()=>prepareArtwork().catch(e=>log(e.message));
document.getElementById("check").onclick=checkDoc;
document.getElementById("mirrorBtn").onclick=mirrorPlaceholder;
