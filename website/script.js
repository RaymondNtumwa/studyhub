"use strict";
const categories=["Academic Research","AI & Robotics","Programming","Mathematics","University Resources","Productivity"];
const resources=[
["Academic Research","Google Scholar","Search scholarly literature.","https://scholar.google.com/"],
["Academic Research","arXiv","Explore research preprints.","https://arxiv.org/"],
["Academic Research","DOAJ","Discover open-access journals.","https://doaj.org/"],
["AI & Robotics","Hugging Face","Explore machine learning tools and models.","https://huggingface.co/"],
["AI & Robotics","ROS Documentation","Learn about robot software.","https://docs.ros.org/"],
["AI & Robotics","fast.ai","Study practical deep learning.","https://www.fast.ai/"],
["Programming","freeCodeCamp","Practice programming and software development.","https://www.freecodecamp.org/"],
["Programming","MDN Web Docs","Learn web technologies.","https://developer.mozilla.org/"],
["Programming","W3Schools","Explore coding tutorials.","https://www.w3schools.com/"],
["Mathematics","Khan Academy","Build mathematical foundations.","https://www.khanacademy.org/"],
["Mathematics","GeoGebra","Explore interactive mathematics.","https://www.geogebra.org/"],
["University Resources","MIT OpenCourseWare","Browse open university course materials.","https://ocw.mit.edu/"],
["University Resources","Uganda Christian University","Access the university's official website.","https://ucu.ac.ug/"],
["Productivity","Zotero","Organise academic references.","https://www.zotero.org/"],
["Productivity","Overleaf","Write academic documents using LaTeX.","https://www.overleaf.com/"]];
function filterResources(items,query="",category="All"){const q=query.trim().toLowerCase();return items.filter(r=>(category==="All"||r[0]===category)&&r.slice(0,3).some(s=>s.toLowerCase().includes(q)));}
if(typeof module!=="undefined")module.exports={resources,categories,filterResources};
if(typeof document!=="undefined"){
const $=id=>document.getElementById(id);let active="All";
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e}
function card(r){const e=el("article","resource");e.append(el("div","eyebrow",r[0]),el("h3","",r[1]),el("p","",r[2]));const a=el("a","","Open "+r[1]+" ↗");a.href=r[3];a.target="_blank";a.rel="noopener noreferrer";e.append(a);return e}
function render(){const list=filterResources(resources,$("search").value,active);$("resources").replaceChildren(...list.map(card));$("count").textContent=list.length+" resource"+(list.length===1?"":"s")+" found";$("empty").hidden=list.length!==0;for(const b of $("filters").children)b.setAttribute("aria-pressed",String(b.dataset.category===active));}
function select(c){active=c;render()}
function reset(){active="All";$("search").value="";render();$("search").focus()}
categories.forEach((c,i)=>{const b=el("button","category");b.type="button";b.append(el("small","","0"+(i+1)),el("strong","",c),el("span","","Discover resources ↗"));b.addEventListener("click",()=>{select(c);$("explore").scrollIntoView();$("search").focus({preventScroll:true})});$("categories").append(b)});
["All",...categories].forEach(c=>{const b=el("button","filter",c);b.type="button";b.dataset.category=c;b.addEventListener("click",()=>select(c));$("filters").append(b)});
$("search").addEventListener("input",render);$("reset").addEventListener("click",reset);$("clear").addEventListener("click",reset);$("university-list").append(...resources.filter(r=>r[0]==="University Resources").map(card));render();}
