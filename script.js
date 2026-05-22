const messages = [
  { text: "Oiga tengo algo que decirle", mine: false },
  { text: "Dígalo", mine: true },
  { text: "Menciónelo", mine: true },
  { text: "Tírelo", mine: true },

  { text: "Ok", mine: false },

  { text: "Xq escribe tanto", mine: true },
  { text: "Que hice", mine: true },
  { text: "A quien mate", mine: true },

  {
    text:
      "La vara está que desde hace un tiempo para acá usted se me empezó a gustar, pero osea no es para otra intención si no para no tenerlo guardado, yo sé cómo es usted y sé que nunca va a pasar nada es obvio pero no me gusta dejarme las cosas guardadas, y espero que esto no afecte en nada",
    mine: false
  },

  { text: "a", mine: true },
  { text: "Legal?", mine: true },
  { text: "Si", mine: false },
  { text: "Y man perdon, yo rompiendo amistades 😅", mine: false },
  { text: "Pero si le incómoda porfa dígamelo y le doy su espacio", mine: false },
  { text: "JAJAJAJAJJAJA", mine: true },
  { text: "Nombres tranqui", mine: true },
  { text: "Todo bien", mine: true },
  { text: "Nada mas quede", mine: true },
  { text: "Sorprendido", mine: true },
  { text: "Osea no me incomoda", mine: true },
  { text: "Pero no se si es de verdad o si es una broma", mine: true },
  { text: "No es broma porque desde hace uuuuu se lo dije a jorge", mine: false },
  { text: "a", mine: true },
  { text: "Es que legalmente si quede anonadado", mine: true },
  { text: "Muy sorprendido", mine: true },
  { text: "Bueno ya", mine: false },
  { text: "Olvídelo mejor 🤣", mine: false },
  { text: "Pero", mine: true },
  { text: "Con que se refiere a que sabe como soy yo y que nunca va a pasar nada?", mine: true },
  { text: "Porque no men usted es alguien muy cerrado y yo sé que jamás pasará nada, no siento que sea su tipo", mine: false },
  { text: "Peroooo yaaa", mine: false },
  { text: "Y por que asegura cosas asi de fácil?", mine: true },
  { text: "Es lo que supuse", mine: false },
  { text: "Y por que supone cosas asi?", mine: true },
  { text: "No deberia preguntarlo para después suponerlo?", mine: true },
  { text: "....", mine: true },
  { text: "....", mine: true },
  { text: "....", mine: true },
  { text: "Efectivamente, no debia suponerlo, me gustaba demasiado, me encantaba, todo de usted me gustaba muchisimo", mine: true },
 
 
 
  {
    text:
      "Hace 2 años no sabía que ese 'Legal?' iba a terminar siendola mejor cosa que me ha pasado",
    mine: true
  },
  {
    text:
      "Ese mensaje significo mas que cualquier otra cosa que me hayan dicho en mi vida, yo no lo creia, literalmente pense que jugabas conmigo, por eso llegue a ser seco, llegue a pensar que me estabas tomando el pelo, pero no, ese mensaje fue lo mejor que me ha pasado en mi vida, y no se si es por la forma en la que lo dijiste o por lo que significo para mi pero ese mensaje me hizo sentir cosas que nunca habia sentido por nadie, y me hizo darme cuenta de lo mucho que me gustabas, de lo mucho que siempre me gustaste",
    mine: true
  },
  {
    text:
      "Paso mayo y con mayo vino nuestro primer beso, siempre lo recordamos con risa por lo loco que fue, tal vez no fue el mejor pero para mi si fue el mas lindo e importante, fue el inicio de muchos besos que nos hemos dado",
    mine: true
  },
  {
    text:
      "Junio y Julio fueron meses dificiles, sabes lo que paso y lo mucho que tal vez llegamos a distanciarnos, pero a pesar de eso lo logramos, logramos pasar un reto, un reto que no fue para nada facil pero aprendimos demasiado ambos, y eso nos hizo mas fuertes, y nos hizo darnos cuenta de lo mucho que nos queremos, de lo mucho que queremos estar juntos, y de lo mucho que no queremos perdernos",
    mine: true
  },
  {
    text:
      "En agosto llego el momento mas especial, formalizamos, te convertiste en mi novia, y yo en tu novio, y fue el mejor momento de mi vida, ese día me sentí tan feliz, tan completo, tan amado, y tan querido, que no tengo palabras para describirlo, ese día se hizo realidad lo que siempre había soñado, y lo que siempre había querido, y lo que siempre había esperado, ese día se hizo realidad todo lo que siempre había querido para mi vida",
    mine: true
  },
  {
    text:
      "Desde ese dia han venido muchisimas cosas, muchisimas malas pero sobretodo muchisimas buenas, me enseñaste a amar, me enseñaste a soñar, por ti creo en el futuro, por ti estudio y por ti crezco todos los dias, no ha sido facil para ti, eso lo se, pero lo logramos juntos, y eso es lo que mas me importa, lo que mas me hace feliz, y lo que mas me hace sentir amado, el saber que a pesar de todo lo que hemos pasado, a pesar de todo lo que hemos vivido, a pesar de todo lo que hemos sufrido, seguimos juntos, seguimos amandonos, seguimos queriendonos, y seguimos luchando por nuestro amor",
    mine: true
  },
  {
    text:
      "Muchas veces se que has odiado este dia tan especial, pero se que a pesar de eso, a pesar de lo que sientes por este dia, a pesar de lo que piensas de este dia, a pesar de lo que crees de este dia, a pesar de lo que odias este dia, a pesar de todo eso, se que en el fondo sabes que este dia es especial, se que en el fondo sabes que este dia es importante, se que en el fondo sabes que este dia es unico, se que en el fondo sabes que este dia es irrepetible, se que en el fondo sabes que este dia es un dia para celebrar nuestro amor, y para celebrar nuestra historia, y para celebrar todo lo que hemos vivido juntos",
    mine: true
  },
  {
    text:
      "Asi que muchisimas gracias por ser tan valiente, por decirte lo que sientes por mi desde ese dia, gracias por eso mi princesa, por que desde ese dia se que soy el hombre mas afortunado del mundo",
    mine: true
  },
  {
    text:
      "Felices 2 años desde ese dia, que tal vez no sea especial para ti, pero siempre me gusta recordarte que, gracias a tu valentia, conseguimos esto, esto que vale tanto para ambos",
    mine: true
  },
  {
    text:
      "Nuestra relación es tan importante para mí porque contigo encontré algo real. No solo eres mi novia, eres mi tranquilidad, mi felicidad y alguien con quien quiero seguir creando recuerdos. Te amo tanto porque haces que incluso los días normales se sientan especiales, porque me haces sentir querido y porque desde que llegaste mi vida cambió para bien. Y aunque han pasado 2 años, sigo agradeciendo ese día en que te atreviste a decirme lo que sentías",
    mine: true
  },  
  {
    text:
      "Te amo mi princesa, y muchisimas gracias",
    mine: true
  },
  
];

const chat = document.getElementById("chat");

let index = 0;

function createMessage(text, mine) {
  const div = document.createElement("div");

  div.classList.add("message");
  div.classList.add(mine ? "mine" : "hers");

  if(text.length < 5){
    div.classList.add("small");
  }

  div.textContent = text;

  chat.appendChild(div);

  requestAnimationFrame(() => {
    chat.scrollTop = chat.scrollHeight;
  });
}

function showMessages() {
  if(index >= messages.length) return;

  createMessage(
    messages[index].text,
    messages[index].mine
  );

  index++;

  setTimeout(showMessages, 2000);
}

window.addEventListener("load", () => {
  setTimeout(showMessages, 900);
});