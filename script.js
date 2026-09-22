const tramites = [
{
 id:"cartilla", title:"Cartilla Militar · Primera vez", category:"militar", icon:"🎖️",
 desc:"Alistamiento para obtener la Cartilla de Identidad del Servicio Militar Nacional.",
 audience:"Personas mexicanas que deben realizar el alistamiento.",
 cost:"Gratuito", appointment:"No se requiere cita según la ficha consultada.",
 place:"Junta Municipal o Alcaldía de Reclutamiento.",
 requirements:[
 "Acta de nacimiento certificada, con datos legibles y correctos, y copia.",
 "Comprobante de domicilio vigente, original y copia.",
 "Comprobante del grado máximo de estudios, original y copia.",
 "CURP, original y copia.",
 "Cuatro fotografías recientes de 35 × 45 mm con las características establecidas por SEDENA.",
 "Si eres remiso, puede requerirse una constancia de no registro."
 ],
 note:"SEDENA indica que el alistamiento se realiza del 2 de enero al 15 de octubre de cada año. Las características de las fotografías son específicas; revisa la fuente oficial antes de acudir.",
 official:"https://www.gob.mx/defensa/acciones-y-programas/cuales-son-los-requisitos-para-tramitar-la-cartilla-de-identidad-del-servicio-militar",
 mapQuery:"Junta Municipal de Reclutamiento México"
},
{
 id:"curp",title:"Consulta e impresión de CURP",category:"identidad",icon:"🪪",
 desc:"Consulta tu CURP con la clave o con tus datos de nacimiento.",
 audience:"Personas que necesitan consultar o imprimir su constancia CURP.",
 cost:"En línea",appointment:"No aplica.",
 place:"Servicio en línea de RENAPO.",
 requirements:["CURP, si ya la conoces; o nombre, apellidos, fecha de nacimiento, sexo y entidad federativa de nacimiento."],
 note:"La constancia puede descargarse e imprimirse desde el portal oficial.",
 official:"https://www.gob.mx/curp/",
 mapQuery:"módulo CURP México"
},
{
 id:"rfc",title:"Inscripción al RFC · Persona física",category:"fiscal",icon:"🧾",
 desc:"Obtén tu inscripción en el Registro Federal de Contribuyentes.",
 audience:"Personas físicas que necesitan inscribirse ante el SAT.",
 cost:"Sin costo de inscripción",appointment:"Presencial: con cita previa.",
 place:"Oficina del SAT de tu preferencia.",
 requirements:["CURP o, en ciertos casos, documento equivalente de nacionalidad o migratorio.","Para personas físicas mayores de edad, se presenta la solicitud en oficina del SAT con cita.","Los menores de edad tienen requisitos y modalidades específicas; revisa la ficha del SAT."],
 note:"El SAT señala modalidades específicas para menores de edad y para personas de 16 años o más que se inscriban por sueldos y salarios.",
 official:"https://wwwmat.sat.gob.mx/tramites/82714/realiza-tu-inscripcion-en-el-rfc-persona-fisica",
 mapQuery:"SAT oficina México"
},
{
 id:"pasaporte",title:"Pasaporte mexicano · Primera vez",category:"viajes",icon:"🛂",
 desc:"Consulta requisitos para solicitar el pasaporte ordinario mexicano.",
 audience:"Personas mexicanas que necesitan pasaporte.",
 cost:"Depende de la vigencia y tarifa oficial vigente.",appointment:"Se debe agendar cita para las modalidades indicadas por SRE.",
 place:"Oficinas de Pasaportes de la SRE u oficinas consulares, según el caso.",
 requirements:["Acreditar nacionalidad mexicana.","Presentar identificación oficial vigente, cuando corresponda.","Acudir personalmente y cumplir el proceso de cita y pago establecido por SRE.","Para menores de edad existen requisitos adicionales y comparecencia de quienes ejercen patria potestad o tutela."],
 note:"Los requisitos dependen de si es primera expedición, renovación y de la edad de la persona solicitante.",
 official:"https://www.gob.mx/pasaporte/",
 mapQuery:"Oficina de Pasaportes SRE México"
},
{
 id:"ine",title:"Credencial para votar · Primera vez",category:"identidad",icon:"🗳️",
 desc:"Inscripción al Padrón Electoral y obtención de la Credencial para Votar.",
 audience:"Personas mexicanas que cumplen los requisitos para inscribirse.",
 cost:"Gratuito",appointment:"El INE indica que debes ubicar tu módulo y hacer una cita.",
 place:"Módulo de Atención Ciudadana del INE.",
 requirements:["Acta de nacimiento o documento que acredite nacionalidad.","Identificación con fotografía.","Comprobante de domicilio.","Los documentos deben ser originales y sin tachaduras ni enmendaduras."],
 note:"En periodos electorales puede haber reglas especiales para quienes cumplen 18 años cerca de la elección. Consulta el sitio del INE.",
 official:"https://www.ine.mx/credencial/tramite-credencial-tipo/",
 mapQuery:"Módulo INE México"
},
{
 id:"acta",title:"Acta de nacimiento · Copia certificada",category:"documentos",icon:"📜",
 desc:"Consulta el servicio oficial para obtener una copia certificada de tu acta.",
 audience:"Personas que necesitan acreditar identidad o estado civil mediante acta.",
 cost:"Varía según entidad federativa.",appointment:"Generalmente puede solicitarse en línea o en oficinas, según la entidad.",
 place:"Portal oficial de actas o Registro Civil de la entidad.",
 requirements:["Datos de identidad y registro de nacimiento necesarios para localizar el acta.","Medio de pago cuando corresponda.","En casos especiales pueden solicitarse datos o documentos adicionales."],
 note:"El costo y la disponibilidad pueden variar por entidad federativa. Usa el portal oficial.",
 official:"https://www.gob.mx/ActaNacimiento/",
 mapQuery:"Registro Civil México"
},
{
 id:"curp-correccion",title:"Corrección o aclaración de CURP",category:"identidad",icon:"✏️",
 desc:"Información para corregir inconsistencias relacionadas con tu CURP.",
 audience:"Personas cuya CURP tiene datos incorrectos o inconsistencias.",
 cost:"Depende del procedimiento aplicable.",appointment:"Puede depender de la oficina que atienda el caso.",
 place:"Módulos de atención CURP / autoridad competente.",
 requirements:["Documento probatorio de identidad o nacionalidad, según el caso.","CURP o constancia con el dato a corregir.","Documentación adicional que solicite la autoridad según la inconsistencia."],
 note:"No todas las correcciones se resuelven de la misma forma. Confirma el caso con RENAPO.",
 official:"https://www.gob.mx/curp/",
 mapQuery:"módulo CURP RENAPO México"
},
{
 id:"cartilla-reposicion",title:"Reposición de Cartilla Militar",category:"militar",icon:"♻️",
 desc:"Solicita una reposición de la Cartilla de Identidad del Servicio Militar Nacional.",
 audience:"Personas que necesitan reponer su cartilla.",
 cost:"Puede depender del supuesto; verifica la ficha oficial.",appointment:"Consulta la oficina de reclutamiento correspondiente.",
 place:"Oficina de Reclutamiento de la Zona Militar o módulo central indicado por SEDENA.",
 requirements:["Acta de nacimiento, original y copia.","Identificación oficial con fotografía vigente, original y copia.","CURP, original y copia.","Copia de la cartilla o número de matrícula, cuando se cuente con ella."],
 note:"Si no conoces el número de matrícula, SEDENA indica acudir a la Junta donde se tramitó originalmente para solicitarlo.",
 official:"https://www.gob.mx/defensa/documentos/renueva-tu-cartilla-del-s-m-n",
 mapQuery:"Oficina de Reclutamiento Zona Militar México"
},
{
 id:"cartilla-resello",title:"Resello de Cartilla Militar",category:"militar",icon:"🔖",
 desc:"Trámite para el resello de la Cartilla de Identidad del Servicio Militar Nacional.",
 audience:"Mexicanos que cumplieron con el Servicio Militar Nacional y cumplen el supuesto de edad correspondiente.",
 cost:"No aplica según la ficha consultada.",appointment:"Consulta el módulo de atención correspondiente.",
 place:"Oficina de Reclutamiento de la Zona Militar o módulo indicado por SEDENA.",
 requirements:["Acta de nacimiento, original y copia.","CURP, original y copia.","Cartilla de Identidad del Servicio Militar Nacional liberada, original y copia."],
 note:"SEDENA señala el trámite para personas que cumplen 30 y 40 años de edad, según corresponda.",
 official:"https://www.gob.mx/defensa/documentos/resella-tu-cartilla-del-s-m-n",
 mapQuery:"Oficina de Reclutamiento Zona Militar México"
},
{
 id:"educacion",title:"Constancia / comprobante de estudios",category:"educacion",icon:"🎓",
 desc:"Guía para localizar el trámite de constancias o certificados de estudios.",
 audience:"Estudiantes y egresados.",
 cost:"Depende de la institución educativa.",
 appointment:"Depende de la institución.",
 place:"Control escolar de la institución educativa.",
 requirements:["Identificación o datos escolares del estudiante.","Matrícula o número de control, cuando corresponda.","Solicitud y pago, si la institución lo establece."],
 note:"Los requisitos cambian entre escuelas. Esta ficha sirve como orientación y debe confirmarse con control escolar.",
 official:"https://www.gob.mx/sep",
 mapQuery:"control escolar SEP México"
},
{
 id:"licencia",title:"Licencia de conducir",category:"documentos",icon:"🚗",
 desc:"Localiza la autoridad estatal que expide o renueva licencias.",
 audience:"Personas que cumplen los requisitos de su entidad federativa.",
 cost:"Varía por estado y tipo de licencia.",appointment:"Depende de la entidad.",
 place:"Módulo estatal de licencias / Secretaría de Movilidad o equivalente.",
 requirements:["Identificación oficial.","Comprobante de domicilio.","CURP u otros documentos que solicite la entidad.","Aprobación de exámenes o requisitos adicionales cuando correspondan."],
 note:"La licencia es un trámite estatal: los documentos, costos y edades mínimas cambian según la entidad.",
 official:"https://www.gob.mx/",
 mapQuery:"módulo licencias de conducir México"
},
{
 id:"e-firma",title:"e.firma · SAT",category:"fiscal",icon:"🔐",
 desc:"Información para solicitar o renovar tu certificado de e.firma ante el SAT.",
 audience:"Contribuyentes que requieren firma electrónica.",
 cost:"Trámite ante SAT.",appointment:"Revisa la disponibilidad de citas.",
 place:"Oficina del SAT.",
 requirements:["Identificación y documentación de identidad.","CURP y documentación fiscal aplicable.","Memoria USB para el proceso, cuando corresponda.","Otros requisitos establecidos por el SAT según el trámite."],
 note:"La e.firma tiene requisitos específicos. No uses listas de terceros como sustituto de la ficha del SAT.",
 official:"https://www.sat.gob.mx/personas/tramites-del-rfc",
 mapQuery:"SAT e.firma México"
}
];

const categories=[
 ["all","Todos"],["identidad","Identidad"],["fiscal","Fiscal"],["documentos","Documentos"],
 ["militar","Servicio Militar"],["viajes","Viajes"],["educacion","Educación"]
];

const cards=document.getElementById("cards"), search=document.getElementById("searchInput");
const filter=document.getElementById("categoryFilter"), categoryRow=document.getElementById("categoryRow");
const modal=document.getElementById("modal"), modalContent=document.getElementById("modalContent");
const toast=document.getElementById("toast");

function renderCategories(active="all"){
 categoryRow.innerHTML=categories.map(([v,t])=>`<button class="cat-btn ${v===active?"active":""}" data-cat="${v}">${t}</button>`).join("");
 document.querySelectorAll(".cat-btn").forEach(b=>b.onclick=()=>{filter.value=b.dataset.cat;renderCards();renderCategories(b.dataset.cat)});
}
function renderCards(){
 const q=search.value.trim().toLowerCase(), cat=filter.value;
 const list=tramites.filter(t=>{
   const hay=[t.title,t.desc,t.category,t.audience,...t.requirements].join(" ").toLowerCase();
   return (cat==="all"||t.category===cat)&&(!q||hay.includes(q));
 });
 cards.innerHTML=list.map(t=>`
 <article class="card">
   <div class="card-top"><div class="icon">${t.icon}</div><span class="tag">${label(t.category)}</span></div>
   <h3>${t.title}</h3><p>${t.desc}</p>
   <div class="card-foot"><span>${t.cost}</span><button class="view" onclick="openTramite('${t.id}')">Ver requisitos →</button></div>
 </article>`).join("");
 document.getElementById("emptyState").hidden=list.length!==0;
 document.getElementById("countTramites").textContent=tramites.length;
}
function label(c){return ({identidad:"Identidad",fiscal:"Fiscal",documentos:"Documentos",militar:"Servicio Militar",viajes:"Viajes",educacion:"Educación"})[c]||c}
window.openTramite=function(id){
 const t=tramites.find(x=>x.id===id); if(!t)return;
 modalContent.innerHTML=`
 <div class="modal-title"><span class="tag">${label(t.category)}</span><h2>${t.icon} ${t.title}</h2><p>${t.desc}</p></div>
 <div class="meta"><span class="pill">💰 ${t.cost}</span><span class="pill">📅 ${t.appointment}</span></div>
 <div class="modal-section"><h3>¿Para quién es?</h3><p>${t.audience}</p></div>
 <div class="modal-section"><h3>Documentos y requisitos</h3><ol class="requirements">${t.requirements.map(x=>`<li>${x}</li>`).join("")}</ol></div>
 <div class="modal-section"><h3>¿Dónde se realiza?</h3><p>${t.place}</p>
   <a class="map-btn" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(t.mapQuery)}" target="_blank" rel="noopener">📍 Buscar oficina en Maps</a>
   <button class="map-btn" onclick="findNear('${t.mapQuery.replaceAll("'","")}')">📍 Usar mi ubicación</button>
 </div>
 <div class="modal-section"><h3>Nota</h3><p>${t.note}</p></div>
 <a class="official" href="${t.official}" target="_blank" rel="noopener">Consultar fuente oficial ↗</a>`;
 modal.classList.add("open");modal.setAttribute("aria-hidden","false");document.body.style.overflow="hidden";
}
document.querySelectorAll("[data-close]").forEach(x=>x.onclick=closeModal);
function closeModal(){modal.classList.remove("open");modal.setAttribute("aria-hidden","true");document.body.style.overflow=""}
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus()}});
search.addEventListener("input",renderCards);filter.addEventListener("change",()=>{renderCategories(filter.value);renderCards()});

function toastMsg(msg){toast.textContent=msg;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),3200)}
function findNear(query){
 if(!navigator.geolocation){toastMsg("Tu navegador no permite geolocalización.");return}
 toastMsg("Solicitando tu ubicación…");
 navigator.geolocation.getCurrentPosition(pos=>{
   const {latitude,longitude}=pos.coords;
   const url=`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}&query_place_id=&center=${latitude},${longitude}`;
   window.open(url,"_blank","noopener");
   toastMsg("Abriendo una búsqueda cercana en Google Maps.");
 },()=>toastMsg("No se pudo obtener la ubicación. Puedes usar el botón de Maps sin compartirla."));
}
document.getElementById("locationBtn").onclick=()=>findNear("oficinas de trámites México");
document.getElementById("nearMeBtn").onclick=()=>findNear("oficinas de trámites México");

renderCategories();renderCards();
