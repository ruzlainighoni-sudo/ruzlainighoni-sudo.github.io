"use strict";
const P=(file,alt,caption)=>({file,alt,caption});
const photos={
 socket:P("socket","White switched three-pin Type G wall socket","A switched wall socket of the type commonly found in Malaysia."),
 cable:P("cable","Electrical cable with damaged outer insulation and exposed inner conductors","Examine the cable in the photograph."),
 extension:P("burnt-extension","Multiway extension socket with severe scorching and melted parts","Examine the extension lead in the photograph."),
 wall:P("burnt-wall","Wall socket with a dark scorched area and a damaged plug nearby","Examine the wall socket in the photograph."),
 joint:P("joint","Improvised taped cable joint with coloured wires visible","Examine the cable joint in the photograph."),
 plug:P("plug","Open three-pin plug with fuse and coloured internal conductors","An unplugged Type G plug viewed internally. Recognise the fuse and conductors; do not open live equipment."),
 board:P("board","Distribution board containing labelled RCCB and MCB devices","A real distribution board with protective devices. Never remove its cover yourself."),
 mcb:P("mcb","Miniature circuit breaker with operating lever","A miniature circuit breaker (MCB), which protects against overcurrent."),
 rccb:P("rccb","Residual current circuit breaker with test button and lever","A residual current circuit breaker (RCCB). The animation models residual current detection."),
 sw:P("switch","White wall light switch","A familiar wall switch. The animation uses an isolated low-voltage model."),
 conductor:P("conductor","Cross-sections of real stranded metallic conductors","Stranded conductors used to carry electrical current."),
 tower:P("tower","High voltage transmission towers and overhead lines","Real transmission infrastructure carrying power over long distances."),
 thermal:P("thermal","Infrared thermogram of electrical installation","A thermal image of electrical equipment. The model below illustrates heat generation, not measured temperatures."),
 generator:P("generator","Small physical AC generator teaching apparatus connected to a meter","An AC generator teaching apparatus showing how motion can produce electricity."),
 solar:P("solar","Two photovoltaic solar modules","Actual photovoltaic modules convert light to electrical energy."),
 station:P("station","Industrial power station with stacks and cooling equipment","A real power generation facility. The animation illustrates the selected technology, not this particular facility."),
 house:P("house","House exterior","A household electricity consumer."),
 factory:P("factory","Industrial production facility","A typical industrial electricity consumer."),
 meter:P("meter","Handheld digital multimeter with black and red leads","Recognise the display, selector and test leads. Practise only the virtual low-voltage experiment."),
 resistors:P("resistors","Axial resistors with coloured bands and wire leads","Real resistors, used to limit current and control voltage."),
 capacitor:P("capacitor","Electrolytic capacitor with marked voltage and polarity","A real capacitor. In a DC supply, a suitable capacitor can reduce ripple."),
 scope:P("scope","Oscilloscope display showing a sinusoidal waveform","A typical oscilloscope waveform; the simulation below gives the calculated teaching waveform."),
 transformer:P("transformer","Physical demonstration transformer with visible windings and core","A real teaching transformer. The animation makes its magnetic coupling visible."),
 socketdamage:P("socket-damage","Scorched three-pin plug and cable reel socket","Look closely at the electrical accessory."),
 burntboard:P("burnt-board","Severely scorched electrical distribution equipment","A real example of electrical fire damage.")
};
const hazardPhotos=[photos.socket,photos.cable,photos.extension,photos.wall,photos.joint,photos.socketdamage];
function equipmentFor(scene,v){
 switch(scene){
 case "material":return photos.conductor;
 case "circuit":return photos.resistors;
 case "meter":return photos.meter;
 case "charge":return photos.conductor;
 case "acdc":return v.m?photos.generator:photos.meter;
 case "frequency":return photos.scope;
 case "three":return photos.factory;
 case "rectify":return photos.capacitor;
 case "plant":return v.m===5?photos.solar:photos.station;
 case "hydro":return photos.generator;
 case "solar":return photos.solar;
 case "dispatch":return photos.station;
 case "transmission":case "grid":return photos.tower;
 case "transformer":return photos.transformer;
 case "sync":return photos.scope;
 case "thermal":return photos.thermal;
 case "distribution":return v.m?photos.factory:photos.board;
 case "parallel":return photos.sw;
 case "protection":return v.m===0?photos.mcb:v.m===1?photos.rccb:photos.board;
 case "energy":return photos.house;
 case "hazard":return hazardPhotos[v.m];
 case "overload":return photos.extension;
 case "leak":return photos.rccb;
 case "emergency":return [photos.plug,photos.burntboard,photos.cable][v.m];
 default:return null;
 }
}
let currentPhoto="";
function updateEquipment(scene,v){
 const figure=document.getElementById("equipment-photo"), info=equipmentFor(scene,v), primary=scene==="hazard";
 document.getElementById("machine").hidden=primary;
 document.getElementById("play").hidden=primary;
 document.getElementById("visual-title").textContent=primary?"Inspect the real equipment":"Animated visual model";
 document.getElementById("visual-hint").textContent=primary?"Look closely at the photograph, then select your observation. Do not touch or test the equipment.":"Animation is slowed or simplified to make the concept visible. Readings are calculated in the model.";
 figure.hidden=!info;figure.classList.toggle("primary-photo",primary);
 if(!info){figure.replaceChildren();currentPhoto="";return;}
 const id=info.file+primary;
 if(currentPhoto!==id){
  const img=document.createElement("img");img.src="../photos/"+info.file+".webp";img.alt=info.alt;
  const caption=document.createElement("figcaption");caption.textContent=primary?"Inspection photograph "+(v.m+1)+" of "+hazardPhotos.length+".":info.caption;
  figure.replaceChildren(img,caption);currentPhoto=id;
 }
}
