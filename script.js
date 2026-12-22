const app=document.getElementById('app'),head=document.getElementById('step');
const el=(tag,txt,box=app,cls='')=>{const e=document.createElement(tag);e.textContent=txt;e.className=cls;box.append(e);return e};
const btn=(txt,fn,box=app)=>{const b=el('button',txt,box);b.onclick=fn;return b};
let msg;
function page(num,title,intro){head.textContent=num?`Énigme ${num} sur 5`:'Cité des Tilleuls, Marseille';app.innerHTML='';el('h2',title);el('p',intro,app,'paper')}
function foot(hint){msg=el('p','');msg.id='msg';msg.setAttribute('aria-live','polite');if(hint)btn('Indice',()=>msg.textContent=hint)}
function win(text,next){app.innerHTML='';el('h2','Bien joué, Driss');el('p',text,app,'paper');btn('Continuer',next)}

function start(){page(0,'Les coups de 23 h 15','Tu es Driss, médiateur de quartier. Une pétition accuse Yanis, 17 ans, de cogner la nuit dans l’immeuble. La réunion a lieu ce soir. Découvre la vérité.');btn('Commencer',timeline)}

function timeline(){
 page(1,'Le dossier en désordre','Touche les événements du plus ancien au plus récent.');
 const good=['12 octobre : une tempête inonde les caves','13 octobre : un locataire signale une serrure arrachée','La nuit suivante : Mme Rossi entend les premiers coups','Décembre : la pétition contre Yanis circule'];
 let i=0;const box=el('div','',app,'col');
 [2,0,3,1].forEach(k=>{const b=btn(good[k],()=>{
  if(k!==i){msg.textContent='Pas encore. Lis bien les dates.';return}
  b.disabled=true;box.append(b);b.textContent=`${++i}. ${good[k]}`;
  if(i===4)win('Les coups commencent juste après la serrure cassée, bien avant que quiconque accuse Yanis.',alibi)},box)});
 foot('La pluie est venue avant le signalement.');
}
function alibi(){
 page(2,'Le soir qui change tout','Mme Rossi a noté des coups lundi 14, mercredi 16 et samedi 19 décembre. La mère de Yanis dit qu’il dormait à Aubagne le week-end du 19, et montre son ticket de car (samedi 17 h 02, retour dimanche). Quel soir prouve que les coups ne viennent pas de lui ?');
 const r=el('div','',app,'row');
 ['Lundi 14','Mercredi 16','Samedi 19'].forEach(d=>btn(d,()=>d==='Samedi 19'?win('Les coups ont eu lieu sans Yanis. Alors qui cogne ? Va voir à la cave.',cellar):msg.textContent='Ce soir-là, rien ne prouve qu’il était absent.',r));
 foot('Cherche le soir où Yanis n’était pas à Marseille.');
}
function cellar(){
 page(3,'La cave noire','Il fait noir et le mistral souffle. Prends un objet, puis touche l’endroit où l’utiliser.');
 let held='',lamp=false,found=false,seen=false;
 el('p','Objets');const inv=el('div','',app,'row');el('p','Endroits');const places=el('div','',app,'row');const out=el('p','Tu entends : BAM… BAM…',app,'paper');
 const item=name=>{const b=btn(name,()=>{held=name;[...inv.children].forEach(c=>c.classList.toggle('on',c===b))},inv)};
 btn('Étagère',()=>{if(!lamp){lamp=true;item('Lampe torche');out.textContent='Tu trouves une lampe torche.'}},places);
 btn('Recoin sombre',()=>{if(held!=='Lampe torche')out.textContent='On n’y voit rien.';else if(!found){found=true;item('Cale en bois');out.textContent='Une cale gravée « Y. ». Yanis s’en servait pour protéger le sommeil de sa petite sœur.'}},places);
 btn('Porte',()=>{
  if(held==='Lampe torche'){seen=true;out.textContent='La serrure est arrachée. À chaque rafale, la porte frappe le tuyau qui monte chez Mme Rossi.'}
  else if(held==='Cale en bois'&&seen)win('La porte est bloquée, le silence revient. Yanis descendait pour aider.',needs);
  else out.textContent=held?'Éclaire d’abord la porte pour comprendre.':'La porte claque dans le noir.'},places);
 foot('Étagère, puis recoin, puis regarde la porte avant de la caler.');
}
function needs(){
 page(4,'Derrière la colère','Avant la réunion, associe à chaque personne son besoin.');
 const who=[['Mme Rossi','Pouvoir dormir'],['Yanis','Être écouté'],['M. Durand','Se sentir en sécurité'],['La mère de Yanis','Que son fils soit lavé des soupçons']];
 const sels=who.map(([n])=>{const l=el('label',n+' ',app,'col'),s=el('select','',l);['Choisir…',...[2,0,3,1].map(k=>who[k][1])].forEach(t=>el('option',t,s));return s});
 btn('Vérifier',()=>{const ok=sels.filter((s,i)=>s.value===who[i][1]).length;ok===4?win('Tu as compris chacun. La réunion peut commencer.',meeting.bind(null,0)):msg.textContent=`${ok} besoin(s) sur 4 bien placé(s).`});
 foot('Pense à ce que chacun a à perdre.');
}
const talk=[
['M. Durand : « C’est le gamin ! Appelons la police ! »',['Vous avez tort.','Vous êtes épuisé par ces nuits. Regardons les faits ensemble.','Passons au vote.'],1],
['Yanis : « Personne ne m’écoute, de toute façon. »',['Raconte-nous pourquoi tu descendais à la cave.','Calme-toi d’abord.','Je vais parler à ta place.'],0],
['Mme Rossi : « Et qui va réparer ? »',['Yanis s’en chargera.','Ne vous inquiétez pas, je gère.','Écrivons que le bailleur répare, avec une date, et revoyons-nous.'],2]];
function meeting(q){
 if(q===talk.length){page(0,'La pétition est déchirée','Le bailleur répare vendredi. M. Durand s’excuse. Mme Rossi invite Yanis et sa sœur à goûter. À 23 h 15 : silence. Bravo, Driss.');btn('Rejouer',start);return}
 const [t,o,g]=talk[q];page(5,'La réunion',t);const box=el('div','',app,'col');
 o.forEach((a,i)=>btn(`« ${a} »`,()=>i===g?meeting(q+1):msg.textContent='La salle se crispe. Reste neutre et fais parler.',box));
 foot();
}
start();
