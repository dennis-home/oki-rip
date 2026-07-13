const {app, core} = require("photoshop");
const {executeAsModal} = core;

async function prepareArtwork(){
  await executeAsModal(async ()=>{
    if(app.documents.length===0){
      throw new Error("Geen document geopend.");
    }
    const doc = app.activeDocument;
    // Dupliceren
    const dup = await doc.duplicate();
    // TODO: Mirror via batchPlay
    // TODO: Grayscale via batchPlay
    // TODO: 1200 dpi via batchPlay
    document.getElementById("log").textContent =
      `Duplicaat gemaakt: ${dup.title}\nV1.1: BatchPlay placeholders actief.`;
  }, {commandName:"Prepare Artwork"});
}

document.getElementById("prepare").onclick = async ()=>{
 try{
   await prepareArtwork();
 }catch(e){
   document.getElementById("log").textContent=e.message;
 }
};
