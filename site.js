const $ = selector => document.querySelector(selector);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const studies = [
  ['Chocolate Mint','cocoa','Dark cocoa with a cool mint finish.'],
  ['Blueberry Mint','berry','Blueberry sweetness with a refreshing mint note.'],
  ['Strawberry Mint','strawberry','Bright strawberry with a fresh mint finish.'],
  ['Citrus Rush','citrus','Orange zest and bright citrus.'],
  ['Grape Ignite','grape','Purple grape with a bold fruit note.'],
  ['Mint Flow','mint','Fresh mint with a cooling finish.']
];
const flavourImages = {
  cocoa: ['chocolate','Dark chocolate pieces with mint leaves','A cocoa-led concept with a gently bitter first impression and a cool mint finish.'],
  berry: ['blueberry','Blueberries and fresh mint','Soft blueberry sweetness opens the flavour. A cooler mint note follows, giving the berry a fresh finish.'],
  strawberry: ['strawberry','A close-up of ripe strawberries','Ripe strawberry leads with a bright, sweet note. Mint adds a cool contrast at the finish.'],
  citrus: ['citrus','An orange peel spiralling between fresh orange wedges','Orange zest gives this concept a fragrant opening. The tasting direction is juicy, tangy and bright.'],
  grape: ['grape','A bunch of purple grapes','A bold purple-grape note runs through this concept, with a rounded sweetness and a fruit-forward finish.'],
  mint: ['mint','Bright green mint leaves','Fresh mint is the focus from the first taste through the finish, with a clean, cooling character.']
};
const flavourDialog = $('#flavourDetail');
flavourDialog.querySelector('.close').onclick = () => flavourDialog.close();
const choices = $('#choices');
for (const [name,photo,note] of studies) {
  const button = document.createElement('button');
  const image = document.createElement('img');
  image.src = 'assets/study-'+photo+'.webp';
  image.alt = '';
  button.append(image,document.createTextNode(name));
  button.setAttribute('aria-pressed',String(!choices.children.length));
  button.setAttribute('aria-haspopup','dialog');
  button.setAttribute('aria-controls','flavourDetail');
  button.onclick = () => {
    for (const entry of choices.children) entry.setAttribute('aria-pressed',String(entry===button));
    $('#note').textContent = name+' — '+note;
    const [asset,alt,description] = flavourImages[photo];
    Object.assign($('#flavourPhoto'),{src:'assets/'+asset+'.webp',alt});
    $('#flavourTitle').textContent = name+'.';
    $('#tastingNotes').textContent = description;
    flavourDialog.showModal();
    flavourDialog.scrollTop = 0;
  };
  choices.append(button);
}
$('#note').textContent = studies[0][0]+' — '+studies[0][2];
const products = {
  strip:['Energy strips.','strip-use','A person holding a thin oral strip','A slim oral film designed to dissolve on the tongue. VOLT is testing how quickly it dissolves, how it feels and how the flavour finishes.'],
  gum:['Energy gum.','gum-use','A gum piece suspended in a cloud of powder','A portable, chewable energy format. VOLT is testing the texture, flavour release and chewing experience as the formulation develops.']
};
const detail = $('#detail');
for (const card of document.querySelectorAll('.format')) card.onclick = () => {
  const [name,photo,alt,copy] = products[card.dataset.format];
  $('#detailTitle').textContent=name;
  $('#detailText').textContent=copy;
  Object.assign($('#detailPhoto'),{src:'assets/'+photo+'.webp',alt});
  detail.showModal();
};
$('.close').onclick=()=>detail.close();
$('#tasteLink').onclick=()=>detail.close();
const film=$('#film');
let endTimer;
function playWelcome() {
  if (film.open || document.querySelector('dialog[open]')) return;
  film.showModal();
  endTimer = setTimeout(() => film.close(), reduced.matches ? 1300 : 5900);
}
$('#play').onclick = playWelcome;
playWelcome();

$('#skip').onclick=()=>film.close();
film.onclose=()=>clearTimeout(endTimer);
$('.cover').onpointermove=event=>{
  if(reduced.matches||event.pointerType!=='mouse') return;
  const rect=event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--turn',((event.clientX-rect.left)/rect.width-.5)*5+'deg');
};
