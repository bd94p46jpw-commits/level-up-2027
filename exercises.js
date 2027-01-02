// Biblioteca de ejercicios: [nombre, principales, secundarios, material, consejo, por tiempo]
window.EXERCISES=[
// glúteos e isquios
['Hip thrust en máquina','gluteos','isquios cuadriceps','Máquina','Barbilla recogida y aprieta el glúteo arriba sin arquear la espalda.'],
['Hip thrust con barra','gluteos','isquios cuadriceps','Barra','Espalda alta en el banco y tibias verticales arriba.'],
['Puente de glúteos','gluteos','isquios','Peso corporal','Empuja con los talones y mantén un segundo arriba.'],
['Patada de glúteo en máquina','gluteos','isquios','Máquina','Mueve solo la cadera, sin girar ni arquear la zona lumbar.'],
['Patada de glúteo en polea','gluteos','isquios','Polea','Tronco firme y pierna atrás sin impulso.'],
['Abducción de cadera','gluteos','','Máquina','Abre controlando y no dejes caer el peso al volver.'],
['Aducción de cadera','aductores','','Máquina','Recorrido completo y sin rebotes.'],
['Peso muerto rumano con mancuernas','isquios gluteos','lumbar antebrazo','Mancuernas','Cadera atrás, espalda neutra y pesas pegadas a las piernas.'],
['Peso muerto rumano con barra','isquios gluteos','lumbar antebrazo','Barra','Rodillas semiflexionadas; baja hasta notar el estiramiento.'],
['Peso muerto','gluteos isquios','lumbar cuadriceps espalda antebrazo','Barra','Barra pegada al cuerpo y espalda neutra todo el recorrido.'],
['Curl femoral sentado','isquios','gemelos','Máquina','Cadera pegada al asiento y vuelta lenta.'],
['Curl femoral tumbado','isquios','gemelos','Máquina','No despegues la cadera del banco.'],
['Buenos días','isquios','gluteos lumbar','Barra','Empieza con poco peso y lleva la cadera atrás.'],
// pierna
['Sentadilla con barra','cuadriceps gluteos','aductores lumbar abdomen','Barra','Pies firmes, rodillas en la línea de los pies.'],
['Sentadilla en Smith','cuadriceps gluteos','aductores','Smith','Adelanta un poco los pies y baja controlando.'],
['Sentadilla goblet','cuadriceps gluteos','abdomen','Mancuernas','Pecho alto y codos entre las rodillas.'],
['Sentadilla hack','cuadriceps','gluteos','Máquina','Espalda apoyada y baja todo lo que controles.'],
['Sentadilla búlgara','gluteos cuadriceps','aductores isquios','Mancuernas','Inclina un poco el tronco para sentir más el glúteo.'],
['Zancadas','cuadriceps gluteos','isquios aductores','Mancuernas','Paso largo y rodilla delantera estable.'],
['Subida al cajón','gluteos cuadriceps','isquios','Mancuernas','Empuja con la pierna de arriba, sin saltar.'],
['Prensa horizontal','cuadriceps','gluteos aductores','Máquina','No bloquees las rodillas al estirar.'],
['Prensa inclinada','cuadriceps gluteos','aductores','Máquina','Zona lumbar siempre apoyada.'],
['Prensa a una pierna','gluteos cuadriceps','isquios aductores','Máquina','Pie algo alto para dar más trabajo al glúteo.'],
['Extensión de cuádriceps','cuadriceps','','Máquina','Sube sin impulso y baja despacio.'],
['Elevación de gemelos de pie','gemelos','','Máquina','Estira abajo y pausa arriba.'],
['Elevación de gemelos sentado','gemelos','','Máquina','Recorrido completo, sin rebotar.'],
// espalda
['Jalón al pecho','espalda','biceps antebrazo','Polea','Lleva los codos hacia las costillas.'],
['Dominadas asistidas','espalda','biceps antebrazo','Máquina','Baja hasta estirar los brazos con control.'],
['Remo inclinado en Smith','espalda','biceps lumbar antebrazo','Smith','Tronco inclinado y barra hacia el ombligo.'],
['Remo con barra','espalda','biceps lumbar antebrazo','Barra','Espalda neutra y sin tirones.'],
['Remo con mancuerna','espalda','biceps antebrazo','Mancuernas','Apoya una mano y lleva el codo hacia la cadera.'],
['Remo en polea baja','espalda','biceps antebrazo','Polea','Pecho alto y junta las escápulas.'],
['Pullover en polea','espalda','triceps abdomen','Polea','Brazos casi estirados y costillas abajo.'],
['Face pull','hombros','espalda','Polea','Tira hacia la frente abriendo los codos.'],
['Hiperextensiones','lumbar','gluteos isquios','Banco','Sube hasta alinear el cuerpo, sin pasarte.'],
// pecho
['Press de banca','pecho','triceps hombros','Barra','Escápulas juntas y pies firmes. Con peso alto, pide ayuda.'],
['Press de pecho en máquina','pecho','triceps hombros','Máquina','Agarres a la altura del pecho.'],
['Press inclinado con mancuernas','pecho','hombros triceps','Mancuernas','Banco a unos 30 grados.'],
['Aperturas en contractora','pecho','hombros','Máquina','Codos algo flexionados y movimiento amplio.'],
['Flexiones','pecho','triceps hombros abdomen','Peso corporal','Cuerpo en línea; apoya rodillas si lo necesitas.'],
// hombros
['Press de hombros en Smith','hombros','triceps pecho','Smith','Barra por delante y costillas abajo.'],
['Press de hombros con mancuernas','hombros','triceps','Mancuernas','No arquees la zona lumbar al empujar.'],
['Press de hombros en máquina','hombros','triceps','Máquina','Ajusta el asiento para empezar a la altura de las orejas.'],
['Elevaciones laterales','hombros','','Mancuernas','Sube hasta la altura de los hombros, sin balanceo.'],
['Elevaciones frontales','hombros','pecho','Mancuernas','Sube controlando, sin echar el cuerpo atrás.'],
['Pájaros','hombros','espalda','Mancuernas','Tronco inclinado y abre con los codos.'],
// brazos
['Curl con mancuernas','biceps','antebrazo','Mancuernas','Codos quietos junto al cuerpo.'],
['Curl martillo','biceps antebrazo','','Mancuernas','Palmas mirándose durante todo el recorrido.'],
['Curl con barra','biceps','antebrazo','Barra','Sin impulso de cadera.'],
['Curl en polea','biceps','antebrazo','Polea','Baja lento hasta estirar.'],
['Extensión de tríceps en polea','triceps','','Polea','Codos pegados y estira del todo.'],
['Extensión de tríceps sobre la cabeza','triceps','','Mancuernas','Codos apuntando arriba.'],
['Fondos en banco','triceps','hombros pecho','Banco','Baja solo hasta donde el hombro esté cómodo.'],
// abdomen
['Elevación de piernas tumbada','abdomen','','Peso corporal','Zona lumbar pegada al suelo.'],
['Crunch bicicleta','abdomen','','Peso corporal','Gira desde el tronco, sin tirar del cuello.'],
['Toques de talón','abdomen','','Peso corporal','Hombros levantados y flexión lateral.'],
['Crunch en polea','abdomen','','Polea','Enrolla el tronco, sin mover la cadera.'],
['Dead bug','abdomen','','Peso corporal','Lumbar pegada y movimiento lento.'],
['Plancha alta','abdomen','hombros triceps','Peso corporal','Glúteos apretados y cuerpo en línea.',1],
['Plancha lateral','abdomen','gluteos hombros','Peso corporal','Cadera alta y codo bajo el hombro.',1],
['Plancha baja','abdomen','hombros gluteos','Peso corporal','No dejes caer la cadera.',1]
].map(([name,p,s,equip,tip,timed])=>({name,p:p.split(' '),s:s?s.split(' '):[],equip,tip,timed:!!timed}));

// dibujos disponibles
window.EXERCISE_IMAGES={'Toques de talón':'ex-talon.webp','Press de hombros en Smith':'ex-press-smith.webp','Remo inclinado en Smith':'ex-remo-smith.webp','Elevaciones laterales':'ex-laterales.webp','Curl con mancuernas':'ex-curl.webp','Curl martillo':'ex-martillo.webp','Extensión de tríceps en polea':'ex-triceps.webp','Peso muerto rumano con mancuernas':'ex-rumano.webp','Hip thrust en máquina':'ex-hip-thrust.webp','Prensa a una pierna':'ex-prensa-una.webp','Curl femoral sentado':'ex-femoral.webp','Aducción de cadera':'ex-aduccion.webp','Abducción de cadera':'ex-abduccion.webp','Prensa horizontal':'ex-prensa-horizontal.webp','Extensión de cuádriceps':'ex-extension.webp','Patada de glúteo en máquina':'ex-patada.webp','Elevación de piernas tumbada':'ex-piernas.webp','Crunch bicicleta':'ex-bicicleta.webp','Plancha alta':'ex-plancha-alta.webp','Plancha lateral':'ex-plancha-lateral.webp'};
