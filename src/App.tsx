import { motion } from 'framer-motion'
import { useEffect, useMemo, useRef, useState } from 'react'
import AppShell from './components/AppShell'
import BeadTrail from './components/BeadTrail'
import PrayerCard from './components/PrayerCard'
import RosaryRail from './components/RosaryRail'
import { RosaryProgress, type BeadState } from './components/RosaryProgress'
import Splash from './components/Splash'
import cruzPng from './assets/cruz.png'
import banderaVaticanoJpg from './assets/bandera-vaticano.jpg'
import misteriosDolorososJpg from './assets/misterios-dolorosos.jpg'
import misteriosGloriososJpg from './assets/misterios-gloriosos.jpg'
import misteriosGozososJpg from './assets/misterios-gozosos.jpg'
import misteriosLuminososJpg from './assets/misterios-luminosos.jpg'
import oracionHuertoJpg from './assets/oracion-huerto.jpg'
import flagelacionJpg from './assets/flagelacion.jpg'
import coronacionJpg from './assets/coronacion.jpg'
import cruzACuestasJpg from './assets/cruz-a-cuestas.jpg'
import crucifixionJpg from './assets/crucifixion.jpg'
import resurreccionJpg from './assets/Resurrecion.jpg'
import ascencionJpg from './assets/ascencion.jpg'
import pentecostesJpg from './assets/pentecostes.jpg'
import asuncionVirgenJpg from './assets/asuncion-virgen.jpg'
import coronacionVirgenJpg from './assets/coronacion-virgen.jpg'
import bautismoJpg from './assets/bautismo.jpg'
import bodasDeCanaJpg from './assets/bodas-de-cana.jpg'
import reinoDiosJpg from './assets/reino-Dios.jpg'
import transfiguracionJpg from './assets/transfiguracion.jpg'
import eucaristiaJpg from './assets/Eucaristia.jpg'
import anunciacionJpg from './assets/anunciacion.jpg'
import visitaJpg from './assets/visita.jpg'
import nacimientoJpg from './assets/Nacimiento.jpg'
import presentacionTemploJpg from './assets/presentacion-templo.jpg'
import perdidoHalladoTemploJpg from './assets/perdido-hallado-templo.jpg'
import divinaMisericordiaJpg from './assets/DivinaMisericordia.jpg'
import sieteDoloresJpg from './assets/virgen-dolorosa.jpg'
import egiptoJpg from './assets/egipto.jpg'
import divinaMisericordiaHuertoJpg from './assets/divinamicericordia-huerto.jpg'
import divinaMisericordiaFlagelacionJpg from './assets/divinamicericordia-flagelacion.jpg'
import divinaMisericordiaCoronacionJpg from './assets/divinamicericordia-coronacion.jpg'
import divinaMisericordiaCruzCuestasJpg from './assets/divinamicericordia-cruzcuestas.jpg'
import divinaMisericordiaCruzJpg from './assets/divinamicericordia-cruz.jpg'
import { getMysteryOfDay, MYSTERIES, MYSTERY_NAMES, type MysteryId } from './data/mystery'
import { steps, buildStepsV2, buildStepsSingleDecade, PADRE_NUESTRO, AVE_MARIA, GLORIA as GLORIA_V2, ORACION_FATIMA } from './data/prayerSteps'
import { resolveFlow, persistFlowAssignment } from './flow'
import { V2_ORDINALES, V2_MYSTERY_ADJ, V2_WEEKDAYS, v2SegmentOf, v2RemainingMin } from './v2shared'
import RosaryV2Desktop from './components/v2/RosaryV2Desktop'
import { AVE_MARIA_TEXT, AVE_MARIA_LATIN_TEXT, PADRE_NUESTRO_TEXT, PATER_NOSTER_TEXT, GLORIA_LATIN_TEXT, SIGNUM_CRUCIS_PARAGRAPHS, CREDO_LATIN_PARAGRAPHS, OUR_FATHER_EN_TEXT, HAIL_MARY_EN_TEXT, GLORY_BE_EN_TEXT, SIGN_OF_CROSS_EN_PARAGRAPHS, APOSTLES_CREED_EN_PARAGRAPHS, ORATIO_FATIMAE_LATIN_TEXT, FATIMA_PRAYER_EN_TEXT } from './data/intencionesDelPapa'
import { letaniasVirgen } from './data/letaniasVirgen'
import { letaniasVirgenEn } from './data/letaniasVirgenEn'
import {
  GLORIOUS_1_EN_MEDITACIONES, GLORIOUS_2_EN_MEDITACIONES, GLORIOUS_3_EN_MEDITACIONES, GLORIOUS_4_EN_MEDITACIONES, GLORIOUS_5_EN_MEDITACIONES,
  SORROWFUL_1_EN_MEDITACIONES, SORROWFUL_2_EN_MEDITACIONES, SORROWFUL_3_EN_MEDITACIONES, SORROWFUL_4_EN_MEDITACIONES, SORROWFUL_5_EN_MEDITACIONES,
  JOYFUL_1_EN_MEDITACIONES, JOYFUL_2_EN_MEDITACIONES, JOYFUL_3_EN_MEDITACIONES, JOYFUL_4_EN_MEDITACIONES, JOYFUL_5_EN_MEDITACIONES,
  LUMINOUS_1_EN_MEDITACIONES, LUMINOUS_2_EN_MEDITACIONES, LUMINOUS_3_EN_MEDITACIONES, LUMINOUS_4_EN_MEDITACIONES, LUMINOUS_5_EN_MEDITACIONES,
} from './data/meditacionesEn'

const REZA_SD_TEXT = 'Amada Madre María, cuyo Corazón sufrió más de lo soportable por nosotros, enséñanos a sufrir contigo y con amor, y a aceptar todos los sufrimientos que Dios considere necesario enviarnos. Suframos, y que nuestro sufrimiento sólo lo conozca Dios, como el tuyo y el de Jesús. No permitas que mostremos nuestro sufrimiento al mundo, para que importe más y sirva para expiar los pecados del mundo. Tú, Madre, que sufriste con el Salvador del mundo, te ofrecemos nuestro sufrimiento, y el sufrimiento del mundo, porque somos tus hijos. Une esos dolores a los tuyos y a los del Señor Jesucristo, y luego ofrécelos a Dios Padre. Eres una Madre más grande que todo.'

const SIETE_DOLORES_DATA = [
  {
    titulo: 'La Profecía de Simeón',
    cita: 'Lc 2, 34-35',
    meditacion: 'Simeón los bendijo y dijo a María, su madre: «He aquí que este niño está destinado a la caída y al levantamiento de muchos en Israel, y a ser un signo que será contradicho (y a ti mismo te atravesará una espada) para que se revelen los pensamientos de muchos corazones».',
    oracion: 'Virgen María: por las lágrimas que derramaste y el dolor que sentiste cuando Simeón te anunció que una espada de dolor atravesaría tu alma por los sufrimientos de Jesús, y en cierto modo, te manifestó que tu participación en nuestra redención como corredentora sería a base de sufrimiento; te acompañamos en este dolor. Y, por los méritos del mismo, haz que seamos dignos hijos tuyos y sepamos imitar tus virtudes.',
  },
  {
    titulo: 'La Huida a Egipto',
    cita: 'Mt 2, 13-14',
    meditacion: '"Levántate, toma contigo al niño y a su madre y huye a Egipto; quédate allí hasta que yo te avise, porque Herodes va a buscar al niño para matarlo." Él se levantó, tomó consigo al niño y a su madre, de noche, y se retiró a Egipto.',
    oracion: 'Virgen María: por las lágrimas que derramaste y el dolor que sentiste cuando tuviste que huir precipitadamente tan lejos, pasando grandes sufrimientos, sobre todo al ser tu Hijo tan pequeño; que ya al poco de nacer, era perseguido de muerte el que precisamente había venido a traernos vida eterna; te acompañamos en este dolor. Y, por los méritos del mismo, haz que sepamos huir siempre de las tentaciones del demonio.',
  },
  {
    titulo: 'La Pérdida del Niño Jesús en el Templo',
    cita: 'Lc 2, 43-45',
    meditacion: 'Al regresar ellos, el niño Jesús se quedó en Jerusalén sin que se dieran cuenta sus padres. Creyendo que estaba en la caravana, caminaron una jornada; y se pusieron a buscarlo entre los parientes y conocidos. Al no encontrarlo, volvieron a Jerusalén en su busca.',
    oracion: 'Virgen María: por las lágrimas que derramaste y el dolor que sentiste al perder a tu Hijo; tres días buscándolo angustiada; pensando qué le habría podido ocurrir en una edad en que todavía dependía de tu cuidado y de San José; te acompañamos en este dolor. Y, por los méritos del mismo, haz que los jóvenes no se pierdan por malos caminos.',
  },
  {
    titulo: 'El Encuentro de María con Jesús en el Calvario',
    cita: 'Lc 23, 27-28',
    meditacion: 'Le seguía una gran multitud del pueblo y de mujeres que se golpeaban el pecho y lo lloraban. Jesús se volvió hacia ellas y les dijo: "Hijas de Jerusalén, no lloréis por mí; llorad más bien por vosotras y por vuestros hijos."',
    oracion: REZA_SD_TEXT,
  },
  {
    titulo: 'María al pie de la Cruz',
    cita: 'Jn 19, 25-27',
    meditacion: 'Junto a la cruz de Jesús estaban su madre, y la hermana de su madre, y María Magdalena. Jesús, al ver a su madre y junto a ella al discípulo a quien amaba, dijo a su madre: "Mujer, ahí tienes a tu hijo." Luego dijo al discípulo: "Ahí tienes a tu madre."',
    oracion: REZA_SD_TEXT,
  },
  {
    titulo: 'Jesús bajado de la Cruz',
    cita: 'Jn 19, 32-34',
    meditacion: 'Llegaron a Jesús y, viendo que ya había muerto, no le quebraron las piernas, sino que uno de los soldados le atravesó el costado con una lanza, y al instante brotó sangre y agua. El que lo vio da testimonio, y su testimonio es verdadero.',
    oracion: REZA_SD_TEXT,
  },
  {
    titulo: 'El Entierro de Jesús',
    cita: 'Jn 19, 41-42',
    meditacion: 'Había un huerto en el lugar donde le habían crucificado, y en el huerto un sepulcro nuevo en el que todavía no habían puesto a nadie. Allí, pues, depositaron a Jesús, por ser el día de la Preparación de los judíos y porque el sepulcro estaba cerca.',
    oracion: REZA_SD_TEXT,
  },
]

const PRIMER_MISTERIO_MEDITACIONES = [
  '“En verdad os digo, quedaréis tristes, pero vuestra tristeza se volverá en gozo.”',
  '“Volveré de nuevo, y se alegrará vuestro corazón, y nadie os quitará vuestra alegría.”',
  '“Muy de mañana, las mujeres fueron al sepulcro, con aromas que habían preparado.”',
  '“Un ángel bajó del cielo, e hizo rodar la piedra del sepulcro y se sentó sobre ella.”',
  '“Sé que buscáis a Jesús, el Crucificado: no está aquí.”',
  '“Ha resucitado de entre los muertos. Venid y ved el lugar en donde lo habían colocado.”',
  '“Él os precederá en Galilea; allí lo veréis.”',
  '“Ellas abandonaron el sepulcro llenas de gozo.”',
  '“Yo soy la resurrección y la vida. El que cree en mí, aunque haya muerto, vivirá.”',
  '“El que vive y cree en mí, no morirá para siempre.”',
]

const SEGUNDO_MISTERIO_MEDITACIONES = [
  '“Jesús llevó a sus discípulos hasta cerca de Betania, y levantando sus manos, los bendijo.”',
  '“Les dijo: Me ha sido dado todo el poder en el cielo y en la tierra.”',
  '“Id a todas las naciones y haced discípulos.”',
  '“Bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo.”',
  '“Enseñándoles a cumplir todo lo que os he mandado.”',
  '“El que crea y se bautice se salvará.”',
  '“El que no crea será condenado.”',
  '“Yo estaré con vosotros hasta el fin del mundo.”',
  '“Dicho esto, fue levantado en presencia de ellos, y una nube lo ocultó a sus ojos.”',
  '"El Señor Jesús subió al cielo y está a la derecha del Padre."',
]

const TERCER_MISTERIO_MEDITACIONES = [
  '"El día de Pentecostés, se encontraban todos juntos en un mismo lugar."',
  '"De repente, vino del cielo un ruido, como una ráfaga de viento impetuoso, que llenó toda la casa."',
  '"Vieron aparecer unas como lenguas de fuego, que se posaron sobre cada uno de ellos."',
  '"Todos se llenaron del Espíritu Santo, y hablaban de las maravillas de Dios."',
  '"Había en Jerusalén muchos hombres piadosos, venidos de todas las naciones."',
  '"Pedro, presentándose con los Once, levantó la voz."',
  '"Les dijo: Arrepentíos y hacéos bautizar, y recibiréis el don del Espíritu Santo."',
  '"Los que acogieron sus palabras se hicieron bautizar, y aquel día se juntaron unos tres mil."',
  '"Envía tu Espíritu y serán creados, y se renovará la faz de la tierra."',
  '"Ven, Espíritu Santo, llena los corazones de tus fieles y enciende en ellos el fuego de tu amor."',
]

const CUARTO_MISTERIO_MEDITACIONES = [
  '"Levántate, amada mía, hermosa mía, y ven.”',
  '"¿Quién es esta que surge como aurora, hermosa como la luna y resplandeciente como el sol?”',
  '"Muéstrame tu semblante y déjame oír tu voz.”',
  '"Desbordo de gozo con el Señor, porque me ha vestido con un traje de gala.”',
  '"Venid a ver las obras del Señor, las maravillas que hace en la tierra.”',
  '"Ya no te llamarán abandonada, te llamarán favorita, porque el Señor te prefiere a ti.”',
  '"Me alegro con mi Dios: me ha envuelto con un manto de triunfo.”',
  '"Bendita eres, hija del Altísimo, más que todas las mujeres de la tierra.”',
  '"Tú eres la gloria de Jerusalén, la alegría de Israel, y el honor de nuestra raza.”',
  '"Tu alabanza estará, siempre, en boca de todos.”',
]

const QUINTO_MISTERIO_MEDITACIONES = [
  '"Yo haré derivar hacia ella, como un río, la paz."',
  '"Ha aparecido, en el cielo, una señal prodigiosa: una mujer, vestida de sol, y la luna bajo sus pies."',
  '"El que siga sus caminos encontrará el favor de Dios."',
  '"Jamás se ocultará, y todos los hombres alabarán el poder de Dios."',
  '"Te doy las gracias de todo corazón, proclamando tus maravillas."',
  '"Abridme las puertas del triunfo, y entraré para dar gracias a Dios."',
  '"Cantaré a mi Dios un cántico nuevo: Tú eres grande y glorioso."',
  '"Gloria a Dios para siempre, goce el Señor con sus obras."',
  '"En Caná enseñó María el camino para conseguir la gracia: Haced lo que Él os diga."',
  '"Salve, Madre de Misericordia, protégenos contra todo mal."',
]

// Misterios Dolorosos
const DOLOROSO_1_MEDITACIONES = [
  '"Jesús fue con ellos a un huerto, llamado Getsemaní."',
  '"Les dijo: Mi alma está triste hasta la muerte; quedaos aquí y velad conmigo."',
  '"Adelantándose un poco, cayó rostro en tierra, orando."',
  '"Padre mío, si es posible, pase de mí este cáliz."',
  '"Pero no sea como yo quiero, sino como quieres Tú."',
  '"Vino a sus discípulos y los halló dormidos."',
  '"Velad y orad para que no entréis en tentación."',
  '"El espíritu está pronto, pero la carne es débil."',
  '"Se le apareció un ángel del cielo que le confortaba."',
  '"Entró en agonía, y su sudor se hizo como gotas de sangre."',
]

const DOLOROSO_2_MEDITACIONES = [
  '"Pilato tomó a Jesús y lo mandó azotar."',
  '"Él fue traspasado por nuestras iniquidades."',
  '"Fue molido por nuestros pecados."',
  '"El castigo, precio de nuestra paz, cayó sobre Él."',
  '"Y en sus llagas hemos sido curados."',
  '"Se ofreció porque Él mismo lo quiso."',
  '"Como cordero llevado al matadero, no abrió la boca."',
  '"Maltratado, se humillaba y no abría la boca."',
  '"Por las fatigas de su alma, verá luz."',
  '"Él cargó con los pecados de muchos."',
]

const DOLOROSO_3_MEDITACIONES = [
  '"Los soldados, tejiendo una corona de espinas, se la pusieron en la cabeza."',
  '"Y le vistieron un manto de púrpura."',
  '"Y le decían: ¡Salve, Rey de los judíos!"',
  '"Y le daban bofetadas."',
  '"Pilato salió y les dijo: Aquí os lo traigo fuera."',
  '"Jesús salió fuera llevando la corona de espinas y el manto de púrpura."',
  '"Pilato les dijo: He aquí el hombre."',
  '"No tenía apariencia ni belleza para que lo mirásemos."',
  '"Despreciado y abandonado de los hombres."',
  '"Varón de dolores y experimentado en el sufrimiento."',
]

const DOLOROSO_4_MEDITACIONES = [
  '"Llevando su propia cruz, salió hacia el Calvario."',
  '"Le seguía una gran multitud del pueblo y de mujeres."',
  '"Jesús les dijo: Hijas de Jerusalén, no lloréis por mí."',
  '"Llorad más bien por vosotras y por vuestros hijos."',
  '"Obligaron a un tal Simón de Cirene a llevar la cruz."',
  '"El que quiera venir en pos de mí, niéguese a sí mismo."',
  '"Tome su cruz cada día y sígame."',
  '"Si el grano de trigo no cae en tierra y muere, queda solo."',
  '"Pero si muere, da mucho fruto."',
  '"El que ama su vida la perderá."',
]

const DOLOROSO_5_MEDITACIONES = [
  '"Llegados al lugar llamado Calvario, lo crucificaron."',
  '"Jesús decía: Padre, perdónalos, porque no saben lo que hacen."',
  '"Uno de los malhechores le decía: Acuérdate de mí cuando llegues a tu Reino."',
  '"Jesús le dijo: Hoy estarás conmigo en el Paraíso."',
  '"Viendo a su Madre y al discípulo, dijo: Mujer, ahí tienes a tu hijo."',
  '"Y al discípulo: Ahí tienes a tu Madre."',
  '"Jesús exclamó: Dios mío, Dios mío, ¿por qué me has abandonado?"',
  '"Tengo sed."',
  '"Todo está consumado."',
  '"Padre, en tus manos encomiendo mi espíritu."',
]

// Misterios Gozosos
const GOZOSO_1_MEDITACIONES = [
  '"El ángel Gabriel fue enviado a una virgen llamada María."',
  '"El ángel le dijo: Alégrate, llena de gracia, el Señor está contigo."',
  '"No temas, María, porque has hallado gracia delante de Dios."',
  '"Concebirás y darás a luz un hijo, y le pondrás por nombre Jesús."',
  '"El Espíritu Santo vendrá sobre ti."',
  '"Por eso el Santo que nacerá será llamado Hijo de Dios."',
  '"María dijo: He aquí la esclava del Señor."',
  '"Hágase en mí según tu palabra."',
  '"Y el Verbo se hizo carne y habitó entre nosotros."',
  '"Y hemos visto su gloria, gloria del Unigénito del Padre."',
]

const GOZOSO_2_MEDITACIONES = [
  '"María fue a la montaña, a una ciudad de Judá."',
  '"Entró en casa de Zacarías y saludó a Isabel."',
  '"Al oír Isabel el saludo de María, el niño saltó en su seno."',
  '"Isabel quedó llena del Espíritu Santo."',
  '"Bendita tú entre las mujeres, y bendito el fruto de tu vientre."',
  '"¿De dónde a mí que la madre de mi Señor venga a mí?"',
  '"Bienaventurada la que ha creído."',
  '"María dijo: Proclama mi alma la grandeza del Señor."',
  '"Se alegra mi espíritu en Dios, mi Salvador."',
  '"Desde ahora me felicitarán todas las generaciones."',
]

const GOZOSO_3_MEDITACIONES = [
  '"José y María subieron a Belén para empadronarse."',
  '"Estando allí, se cumplieron los días de su parto."',
  '"Dio a luz a su hijo primogénito."',
  '"Lo envolvió en pañales y lo acostó en un pesebre."',
  '"Porque no había lugar para ellos en la posada."',
  '"Había en la región unos pastores que velaban sus rebaños."',
  '"Un ángel del Señor se les apareció."',
  '"Les dijo: Os anuncio una gran alegría: os ha nacido un Salvador."',
  '"Gloria a Dios en las alturas y paz en la tierra."',
  '"Fueron aprisa y encontraron a María, a José y al niño."',
]

const GOZOSO_4_MEDITACIONES = [
  '"Cuando se cumplieron los días de la purificación, lo llevaron a Jerusalén."',
  '"Para presentarlo al Señor."',
  '"Había un hombre llamado Simeón, justo y piadoso."',
  '"Esperaba la consolación de Israel."',
  '"Tomó al niño en brazos y bendijo a Dios."',
  '"Ahora, Señor, puedes dejar ir a tu siervo en paz."',
  '"Porque han visto mis ojos tu salvación."',
  '"Luz para iluminar a las naciones y gloria de tu pueblo Israel."',
  '"Simeón les bendijo y dijo a María su madre."',
  '"Una espada atravesará tu alma."',
]

const GOZOSO_5_MEDITACIONES = [
  '"Cuando Jesús tenía doce años, subieron a Jerusalén."',
  '"Al regresar, el niño Jesús se quedó en Jerusalén."',
  '"No lo echaron de menos sus padres."',
  '"Al cabo de tres días lo encontraron en el templo."',
  '"Sentado entre los maestros, escuchándolos y preguntándoles."',
  '"Todos estaban asombrados de su inteligencia y respuestas."',
  '"Su madre le dijo: Hijo, ¿por qué nos has hecho esto?"',
  '"Jesús les dijo: ¿No sabíais que debo ocuparme de los asuntos de mi Padre?"',
  '"Bajó con ellos y les estaba sujeto."',
  '"María guardaba todas estas cosas en su corazón."',
]

// Misterios Luminosos
const LUMINOSO_1_MEDITACIONES = [
  '"Jesús vino de Galilea al Jordán, para ser bautizado por Juan."',
  '"Juan se resistía diciendo: Soy yo quien necesita ser bautizado por ti."',
  '"Jesús le respondió: Conviene que cumplamos toda justicia."',
  '"Bautizado Jesús, salió del agua."',
  '"Se abrieron los cielos."',
  '"Vio al Espíritu de Dios que bajaba como paloma."',
  '"Y venía sobre Él."',
  '"Se oyó una voz del cielo que decía."',
  '"Este es mi Hijo amado."',
  '"En quien me complazco."',
]

const LUMINOSO_2_MEDITACIONES = [
  '"Se celebraba una boda en Caná de Galilea."',
  '"Estaba allí la madre de Jesús."',
  '"También fue invitado Jesús con sus discípulos."',
  '"Faltó el vino, y la madre de Jesús le dijo: No tienen vino."',
  '"Jesús le respondió: «Mujer, ¿qué tenemos que ver nosotros? Mi hora no ha llegado todavía»"',
  '"Pero su madre dijo a los sirvientes: «Hagan todo lo que él les diga»"',
  '"Jesús dijo a los sirvientes: «Llenen de agua estas tinajas». Y las llenaron hasta el borde."',
  '"«Saquen ahora, agregó Jesús, y lleven al encargado del banquete». Así lo hicieron."',
  '"El encargado probó el agua cambiada en vino."',
  '"Este fue el primer signo de Jesús, y manifestó su gloria."',
]

const LUMINOSO_3_MEDITACIONES = [
  '"Jesús recorría toda Galilea, predicando el Evangelio del Reino."',
  '"Decía: Convertíos, porque está cerca el Reino de los Cielos."',
  '"Bienaventurados los pobres de espíritu."',
  '"Bienaventurados los limpios de corazón, porque ellos verán a Dios."',
  '"Bienaventurados los misericordiosos."',
  '"Bienaventurados los que trabajan por la paz."',
  '"Vosotros sois la luz del mundo."',
  '"Brille así vuestra luz ante los hombres."',
  '"Amad a vuestros enemigos y orad por los que os persiguen."',
  '"Sed perfectos como vuestro Padre celestial es perfecto."',
]

const LUMINOSO_4_MEDITACIONES = [
  '"Jesús tomó consigo a Pedro, Santiago y Juan."',
  '"Los llevó a un monte alto, aparte."',
  '"Se transfiguró delante de ellos."',
  '"Su rostro resplandeció como el sol."',
  '"Sus vestidos se volvieron blancos como la luz."',
  '"Se les aparecieron Moisés y Elías conversando con Él."',
  '"Pedro dijo: Señor, bueno es estarnos aquí."',
  '"Una nube luminosa los cubrió."',
  '"Una voz desde la nube dijo: Este es mi Hijo amado, escuchadlo."',
  '"Los discípulos cayeron rostro en tierra, llenos de temor."',
]

const LUMINOSO_5_MEDITACIONES = [
  '"Jesús tomó pan, lo bendijo, lo partió y lo dio a sus discípulos."',
  '"Dijo: Tomad, comed, esto es mi Cuerpo."',
  '"Tomó el cáliz, dio gracias y se lo dio."',
  '"Dijo: Bebed todos de él."',
  '"Porque esta es mi Sangre de la Alianza."',
  '"Que será derramada por muchos para remisión de los pecados."',
  '"Haced esto en memoria mía."',
  '"Yo soy el pan de vida."',
  '"El que come mi carne y bebe mi sangre tiene vida eterna."',
  '"Yo le resucitaré en el último día."',
]

// Biblical citations for each mystery
const CITAS_BIBLICAS: Record<string, Record<number, string>> = {
  gozosos: {
    1: 'Lc. 1, 26-38',
    2: 'Lc. 1, 29-45',
    3: 'Lc. 2, 1-7',
    4: 'Lc. 2, 22-24. 33-35',
    5: 'Lc. 2, 41-51',
  },
  luminosos: {
    1: 'Mt. 3, 13-17',
    2: 'Jn. 2, 1-12',
    3: 'Lc. 4, 14-21; Mc. 1, 14-15',
    4: 'Lc. 9, 28-36; Mt. 17, 1-9',
    5: 'Mt. 26, 26-29; Mc. 14, 22-25',
  },
  dolorosos: {
    1: 'Mt. 26, 36-46; Mc. 14, 32-37',
    2: 'Jn. 19, 1; Mc. 15, 13-15',
    3: 'Jn. 19, 2-7; Mc. 15, 16-20',
    4: 'Jn. 19, 16-17; Mt. 27, 21-22; Lc. 23, 26-32',
    5: 'Jn. 19, 18-36; Mc. 15, 23-39; Lc. 23, 33-38',
  },
  gloriosos: {
    1: 'Jn. 20, 1-10; Mt. 28, 1-8; Mc. 16, 5-7',
    2: 'Lc. 24, 50-53; Mc. 16, 19; Hech. 1, 8-11',
    3: 'Hech. 1, 12-14; Hech 2, 1-4',
    4: 'Jn. 14, 1-3; Lc. 1, 37',
    5: 'Lc. 1, 46-55',
  },
}

// Per-mystery meditation arrays (one line per Hail Mary), used by both the v1
// card view and the v2 decade screen.
const MEDITACIONES_ES: Record<string, Record<number, string[]>> = {
  gloriosos: { 1: PRIMER_MISTERIO_MEDITACIONES, 2: SEGUNDO_MISTERIO_MEDITACIONES, 3: TERCER_MISTERIO_MEDITACIONES, 4: CUARTO_MISTERIO_MEDITACIONES, 5: QUINTO_MISTERIO_MEDITACIONES },
  dolorosos: { 1: DOLOROSO_1_MEDITACIONES, 2: DOLOROSO_2_MEDITACIONES, 3: DOLOROSO_3_MEDITACIONES, 4: DOLOROSO_4_MEDITACIONES, 5: DOLOROSO_5_MEDITACIONES },
  gozosos:   { 1: GOZOSO_1_MEDITACIONES, 2: GOZOSO_2_MEDITACIONES, 3: GOZOSO_3_MEDITACIONES, 4: GOZOSO_4_MEDITACIONES, 5: GOZOSO_5_MEDITACIONES },
  luminosos: { 1: LUMINOSO_1_MEDITACIONES, 2: LUMINOSO_2_MEDITACIONES, 3: LUMINOSO_3_MEDITACIONES, 4: LUMINOSO_4_MEDITACIONES, 5: LUMINOSO_5_MEDITACIONES },
}
const MEDITACIONES_EN: Record<string, Record<number, string[]>> = {
  gloriosos: { 1: GLORIOUS_1_EN_MEDITACIONES, 2: GLORIOUS_2_EN_MEDITACIONES, 3: GLORIOUS_3_EN_MEDITACIONES, 4: GLORIOUS_4_EN_MEDITACIONES, 5: GLORIOUS_5_EN_MEDITACIONES },
  dolorosos: { 1: SORROWFUL_1_EN_MEDITACIONES, 2: SORROWFUL_2_EN_MEDITACIONES, 3: SORROWFUL_3_EN_MEDITACIONES, 4: SORROWFUL_4_EN_MEDITACIONES, 5: SORROWFUL_5_EN_MEDITACIONES },
  gozosos:   { 1: JOYFUL_1_EN_MEDITACIONES, 2: JOYFUL_2_EN_MEDITACIONES, 3: JOYFUL_3_EN_MEDITACIONES, 4: JOYFUL_4_EN_MEDITACIONES, 5: JOYFUL_5_EN_MEDITACIONES },
  luminosos: { 1: LUMINOUS_1_EN_MEDITACIONES, 2: LUMINOUS_2_EN_MEDITACIONES, 3: LUMINOUS_3_EN_MEDITACIONES, 4: LUMINOUS_4_EN_MEDITACIONES, 5: LUMINOUS_5_EN_MEDITACIONES },
}
function meditacionAt(idioma: 'es' | 'en', mysteryId: string, misterioNum: number, aveIndex: number): string | null {
  const arr = (idioma === 'en' ? MEDITACIONES_EN : MEDITACIONES_ES)[mysteryId]?.[misterioNum]
  if (!arr || arr.length === 0) return null
  return arr[Math.min(Math.max(aveIndex, 0), arr.length - 1)]
}

// Deep links for reviewing v2 screens directly: ?flow=v2&screen=inicio|decena|cierre|final
// ('ajustes' opens the settings menu and is handled in an effect).
function v2DeepLinkScreen(): Screen | null {
  try {
    const q = new URLSearchParams(window.location.search)
    if (q.get('flow') !== 'v2') return null
    const s = q.get('screen')
    if (!s) return null
    const list = buildStepsV2()
    const idx = (id: string) => Math.max(0, list.findIndex((st) => st.id === id))
    if (s === 'inicio') return { kind: 'step', stepIndex: 0, sequenceIndex: 0 }
    if (s === 'decena') return { kind: 'step', stepIndex: idx('primer-misterio'), sequenceIndex: 0 }
    if (s === 'cierre') return { kind: 'step', stepIndex: idx('la-salve'), sequenceIndex: 0 }
    if (s === 'final') return { kind: 'done' }
  } catch { /* noop */ }
  return null
}

type Screen =
  | { kind: 'splash' }
  | { kind: 'step'; stepIndex: number; sequenceIndex: number }
  | { kind: 'done' }
  | { kind: 'standalone'; prayerId: 'letanias' | 'salve' | 'divina-misericordia' | 'siete-dolores'; stepIndex: number }

export default function App() {
  const [mystery, setMystery] = useState(() => getMysteryOfDay())
  const [isManuallySelected, setIsManuallySelected] = useState(false)

  // Resolved once per session; drives both the step list and the flow_version param.
  const flowResolution = useMemo(() => resolveFlow(), [])
  const flowVersion = flowResolution.version

  // ── v2 flow settings (only read when flowVersion === 'v2') ────────────────
  const readBool = (key: string, dflt: boolean) => {
    if (typeof window === 'undefined') return dflt
    try {
      const raw = window.localStorage.getItem(key)
      if (raw === '1') return true
      if (raw === '0') return false
      return dflt
    } catch { return dflt }
  }
  // "Rezar solo una decena": a one-decade flow that always uses the v2 UI and is
  // tagged rosary_type 'decena' so it stays out of the full-rosary funnel.
  const [singleDecade, setSingleDecade] = useState(false)
  const singleDecadeRef = useRef(false)
  const [inicioTradicional, setInicioTradicional] = useState<boolean>(() => readBool('rv_v2_inicio_tradicional', false))
  const [fatimaJaculatoria, setFatimaJaculatoria] = useState<boolean>(() => readBool('rv_v2_fatima', false))
  const [ofrecerLetanias, setOfrecerLetanias] = useState<boolean>(() => readBool('rv_v2_letanias', true))
  const [ofrecerPapa, setOfrecerPapa] = useState<boolean>(() => readBool('rv_v2_papa', true))
  useEffect(() => { try { localStorage.setItem('rv_v2_inicio_tradicional', inicioTradicional ? '1' : '0') } catch { /* noop */ } }, [inicioTradicional])
  useEffect(() => { try { localStorage.setItem('rv_v2_fatima', fatimaJaculatoria ? '1' : '0') } catch { /* noop */ } }, [fatimaJaculatoria])
  useEffect(() => { try { localStorage.setItem('rv_v2_letanias', ofrecerLetanias ? '1' : '0') } catch { /* noop */ } }, [ofrecerLetanias])
  useEffect(() => { try { localStorage.setItem('rv_v2_papa', ofrecerPapa ? '1' : '0') } catch { /* noop */ } }, [ofrecerPapa])

  const activeSteps = useMemo(() => {
    if (singleDecade) return buildStepsSingleDecade()
    // v2 trims the opening to a single step; the rest of the flow is shared.
    return flowVersion === 'v2' ? buildStepsV2({ inicioTradicional }) : steps
  }, [flowVersion, inicioTradicional, singleDecade])

  // Whether to render the redesigned v2 UI: the resolved flow, or the single-decade
  // sub-flow (which is a v2 experience regardless of the A/B bucket).
  const useV2Ui = flowVersion === 'v2' || singleDecade

  const [screen, setScreen] = useState<Screen>(() => {
    if (typeof window !== 'undefined' && window.location.pathname.endsWith('/divinamisericordia')) {
      return { kind: 'standalone', prayerId: 'divina-misericordia', stepIndex: 0 }
    }
    if (typeof window !== 'undefined' && window.location.pathname.endsWith('/sietedolores')) {
      return { kind: 'standalone', prayerId: 'siete-dolores', stepIndex: 0 }
    }
    const deep = typeof window !== 'undefined' ? v2DeepLinkScreen() : null
    if (deep) return deep
    return { kind: 'splash' }
  })
  const [isFadingOut, setIsFadingOut] = useState(false)
  const pendingRef = useRef<Screen | null>(null)
  const timeoutRef = useRef<number | null>(null)
  // Analytics: milestones already fired for the current rosary run (avoid duplicates on back/forward)
  const firedMilestonesRef = useRef<Set<string>>(new Set())
  const includedLitanyRef = useRef<boolean>(false)
  // Analytics: latest in-progress location, read by the abandon handler on tab hide
  const abandonInfoRef = useRef<{ step: string; mystery: string } | null>(null)
  // Analytics: prevents rosary_abandon from firing more than once per attempt
  const abandonFiredRef = useRef<boolean>(false)
  // Analytics: true between rosary_start and rosary_complete — abandon only fires
  // for a genuine in-progress attempt (never for standalone reading or post-complete)
  const attemptActiveRef = useRef<boolean>(false)
  // Analytics: step reported by the last rosary_abandon, reused by rosary_resume
  const abandonedStepRef = useRef<string | null>(null)
  // Analytics: one-shot guard so rosary_resume fires at most once per abandon
  const resumeFiredRef = useRef<boolean>(false)
  // Analytics: timestamp (ms) when the current rosary attempt started
  const rosaryStartTimeRef = useRef<number | null>(null)
  // Analytics: type of the active rosary ('santo_rosario' | 'coronilla' | 'siete_dolores' | 'letanias')
  const rosaryTypeRef = useRef<string | null>(null)
  const [showPrayerExpanded, setShowPrayerExpanded] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    try {
      const raw = window.localStorage.getItem('rv_prayer_expanded')
      if (raw === '1') return true
      if (raw === '0') return false
      return false
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('rv_prayer_expanded', showPrayerExpanded ? '1' : '0')
    } catch {
      return
    }
  }, [showPrayerExpanded])

  const [showMeditaciones, setShowMeditaciones] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true
    try {
      const raw = window.localStorage.getItem('rv_show_meditaciones')
      if (raw === '0') return false
      return true
    } catch {
      return true
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('rv_show_meditaciones', showMeditaciones ? '1' : '0')
    } catch {
      return
    }
  }, [showMeditaciones])

  const [v2PapaOpen, setV2PapaOpen] = useState(false)
  const [v2PadreOpen, setV2PadreOpen] = useState(false)

  const [idioma, setIdioma] = useState<'es' | 'en'>(() => {
    if (typeof window === 'undefined') return 'es'
    try {
      const raw = window.localStorage.getItem('rv_idioma')
      if (raw === 'en') return 'en'
      if (raw === 'es' || raw === 'la') return 'es'
      // No saved preference: detect from browser language
      const lang = navigator.language ?? ''
      if (lang.startsWith('en')) return 'en'
      return 'es'
    } catch {
      return 'es'
    }
  })

  // Analytics: mirrors idioma state so the abandon closure always reads the latest value
  const idiomaRef = useRef(idioma)
  useEffect(() => {
    idiomaRef.current = idioma
    try {
      window.localStorage.setItem('rv_idioma', idioma)
    } catch {
      return
    }
  }, [idioma])

  const [latinPrayers, setLatinPrayers] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false
    try {
      // Migrate legacy 'la' idioma setting
      if (window.localStorage.getItem('rv_idioma') === 'la') return true
      return window.localStorage.getItem('rv_latin_prayers') === '1'
    } catch {
      return false
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem('rv_latin_prayers', latinPrayers ? '1' : '0')
    } catch {
      return
    }
  }, [latinPrayers])

  const [textSize, setTextSize] = useState<number>(() => {
    const saved = localStorage.getItem('rv-text-size')
    return saved ? parseInt(saved, 10) : 2
  })

  useEffect(() => {
    const sizes = ['18px', '20px', '24px', '28px']
    document.documentElement.style.setProperty('--rv-prayer-size', sizes[textSize - 1])
    try { localStorage.setItem('rv-text-size', String(textSize)) } catch { /* noop */ }
  }, [textSize])

  function prayerText(itemId: string | undefined, originalText: string | undefined): string {
    if (!itemId || !originalText) return originalText ?? ''
    if (latinPrayers) {
      if (itemId === 'padre-nuestro') return PATER_NOSTER_TEXT
      if (itemId.startsWith('avemaria-')) return AVE_MARIA_LATIN_TEXT
      if (itemId === 'gloria') return GLORIA_LATIN_TEXT
      if (itemId === 'fatima') return ORATIO_FATIMAE_LATIN_TEXT
      return originalText
    }
    if (idioma === 'en') {
      if (itemId === 'padre-nuestro') return OUR_FATHER_EN_TEXT
      if (itemId.startsWith('avemaria-')) return HAIL_MARY_EN_TEXT
      if (itemId === 'gloria') return GLORY_BE_EN_TEXT
      if (itemId === 'fatima') return FATIMA_PRAYER_EN_TEXT
      return originalText
    }
    return originalText
  }

  // Review deep link ?flow=v2&screen=ajustes opens the settings menu on mount.
  const [globalMenuOpen, setGlobalMenuOpen] = useState(() => {
    try {
      const q = new URLSearchParams(window.location.search)
      return q.get('flow') === 'v2' && q.get('screen') === 'ajustes'
    } catch { return false }
  })
  const [menuMysteriesOpen, setMenuMysteriesOpen] = useState(false)
  const [menuPrayersOpen, setMenuPrayersOpen] = useState(false)
  const [menuSettingsOpen, setMenuSettingsOpen] = useState(true)

  useEffect(() => {
    if (screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia') {
      document.title = 'Coronilla de la Divina Misericordia - Rosario Virtual'
    } else if (screen.kind === 'standalone' && screen.prayerId === 'siete-dolores') {
      document.title = 'Rosario de los Siete Dolores - Rosario Virtual'
    } else {
      document.title = 'Rosario Virtual - Reza el Rosario y la Coronilla de la Divina Misericordia'
    }
  }, [screen])

  useEffect(() => {
    const isDivinaMisericordia = screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia'
    const isSieteDolores = screen.kind === 'standalone' && screen.prayerId === 'siete-dolores'
    const currentPath = window.location.pathname
    const onDivinaPath = currentPath.endsWith('/divinamisericordia')
    const onSieteDoloresPath = currentPath.endsWith('/sietedolores')

    if (isDivinaMisericordia && !onDivinaPath) {
      const base = currentPath.replace(/\/$/, '').replace(/\/sietedolores$/, '')
      window.history.pushState(null, '', `${base}/divinamisericordia`)
    } else if (isSieteDolores && !onSieteDoloresPath) {
      const base = currentPath.replace(/\/$/, '').replace(/\/divinamisericordia$/, '')
      window.history.pushState(null, '', `${base}/sietedolores`)
    } else if (!isDivinaMisericordia && !isSieteDolores && (onDivinaPath || onSieteDoloresPath)) {
      const base = currentPath.replace(/\/divinamisericordia$/, '').replace(/\/sietedolores$/, '') || '/'
      window.history.pushState(null, '', base)
    }
  }, [screen])

  useEffect(() => {
    const handler = () => {
      if (window.location.pathname.endsWith('/divinamisericordia')) {
        setScreen({ kind: 'standalone', prayerId: 'divina-misericordia', stepIndex: 0 })
      } else if (window.location.pathname.endsWith('/sietedolores')) {
        setScreen({ kind: 'standalone', prayerId: 'siete-dolores', stepIndex: 0 })
      } else {
        setScreen({ kind: 'splash' })
      }
    }
    window.addEventListener('popstate', handler)
    return () => window.removeEventListener('popstate', handler)
  }, [])

  // Analytics: a direct deep link to /divinamisericordia or /sietedolores sets the
  // screen via useState (not navigate), so it never fired rosary_start. Emit it once
  // on mount so these landings are counted like any other attempt and their abandons
  // line up with a start.
  useEffect(() => {
    if (screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia') {
      startAttempt('coronilla')
    } else if (screen.kind === 'standalone' && screen.prayerId === 'siete-dolores') {
      startAttempt('siete_dolores')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // v2 desktop: spacebar sums an Ave María / advances a step.
  useEffect(() => {
    if (!useV2Ui) return
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space' && e.key !== ' ') return
      const t = e.target as HTMLElement | null
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.isContentEditable)) return
      if (screen.kind === 'step') { e.preventDefault(); advance() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useV2Ui, screen])

  // Analytics: keep the latest in-progress location so the abandon handler can report it
  useEffect(() => {
    if (screen.kind === 'step') {
      abandonInfoRef.current = {
        step: activeSteps[screen.stepIndex]?.id ?? String(screen.stepIndex),
        mystery: mystery.label,
      }
    } else if (screen.kind === 'standalone') {
      abandonInfoRef.current = {
        step: `${screen.prayerId}:${screen.stepIndex}`,
        mystery: screen.prayerId,
      }
    } else {
      abandonInfoRef.current = null
    }
  }, [screen, activeSteps, mystery.label])

  // Analytics: report where the user left when they actually close/leave mid-prayer.
  //
  // Why not plain visibilitychange:
  //   On Android WebView and iOS in-app browsers (Facebook/Instagram) the page loses
  //   visibility on every notification, screen lock, or brief app-switch — triggering
  //   the old handler 3-4 times per session even when the user returns immediately.
  //
  // Strategy:
  //   • pagehide  — fires on real navigation/tab close; send immediately.
  //   • visibilitychange (debounced 60 s) — catches WebView suspensions where pagehide
  //     never fires; the 60-second delay filters out brief switches and reflective
  //     pauses. If the user returns before 60 s, the timer is cancelled (no abandon).
  //   • attemptActiveRef — abandon only fires for a genuine in-progress attempt
  //     (set by rosary_start, cleared by rosary_complete); never post-complete or
  //     while just reading a standalone prayer.
  //   • abandonFiredRef — one-shot guard, reset only when a new rosary_start fires.
  //   • rosary_resume — if the user comes back after an abandon was already sent,
  //     emit a resume with the same step so false abandons can be netted out.
  useEffect(() => {
    let debounceTimer: number | null = null

    function fireAbandon() {
      if (!attemptActiveRef.current) return
      if (abandonFiredRef.current) return
      const info = abandonInfoRef.current
      if (!info) return
      abandonFiredRef.current = true
      abandonedStepRef.current = info.step
      resumeFiredRef.current = false
      const startTime = rosaryStartTimeRef.current
      const sessionDuration = startTime !== null
        ? Math.floor((Date.now() - startTime) / 1000)
        : -1
      trackEvent('rosary_abandon', {
        rosary_abandon_step: info.step,
        mystery_name: info.mystery,
        session_duration_at_abandon: sessionDuration,
        language: idiomaRef.current,
      })
    }

    function fireResumeIfNeeded() {
      if (!abandonFiredRef.current || resumeFiredRef.current) return
      resumeFiredRef.current = true
      trackEvent('rosary_resume', {
        rosary_abandon_step: abandonedStepRef.current ?? abandonInfoRef.current?.step ?? 'unknown',
        mystery_name: abandonInfoRef.current?.mystery ?? 'unknown',
        language: idiomaRef.current,
      })
    }

    const onPageHide = () => {
      if (debounceTimer !== null) { window.clearTimeout(debounceTimer); debounceTimer = null }
      fireAbandon()
    }

    const onVisibility = () => {
      if (document.visibilityState === 'hidden') {
        debounceTimer = window.setTimeout(fireAbandon, 60_000)
      } else {
        if (debounceTimer !== null) { window.clearTimeout(debounceTimer); debounceTimer = null }
        fireResumeIfNeeded()
      }
    }

    window.addEventListener('pagehide', onPageHide)
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      window.removeEventListener('pagehide', onPageHide)
      document.removeEventListener('visibilitychange', onVisibility)
      if (debounceTimer !== null) window.clearTimeout(debounceTimer)
    }
    // Mount-once listener setup; trackEvent is a stable closure over refs.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function trackEvent(name: string, params: Record<string, string | number>) {
    if (name === 'rosary_complete') {
      attemptActiveRef.current = false
      try { localStorage.removeItem('rv_rosary_in_progress') } catch { /* noop */ }
    }
    // Centralized params on every rezo event. Spreading params last lets a caller
    // override the defaults (e.g. rosary_start passes its own rosary_type).
    const enriched = {
      flow_version: flowVersion,
      rosary_type: rosaryTypeRef.current ?? 'unknown',
      ...params,
    }
    if (typeof gtag === 'function') {
      gtag('event', name, enriched)
    }
  }

  const beadsModel = (() => {
    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'siete-dolores' &&
      screen.stepIndex >= 2 && screen.stepIndex <= 4
    ) {
      const beadKinds: Array<'large' | 'normal'> = ['normal', 'normal', 'normal']
      return {
        total: 3,
        completed: screen.stepIndex - 2,
        currentIndex: screen.stepIndex - 2,
        beadKinds,
      }
    }

    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'siete-dolores' &&
      screen.stepIndex >= 6 && screen.stepIndex <= 82
    ) {
      const prayerInDolor = (screen.stepIndex - 6) % 11
      if (prayerInDolor >= 2 && prayerInDolor <= 9) {
        const beadInDolor = prayerInDolor - 2
        const beadKinds: Array<'large' | 'normal'> = [
          'large',
          ...Array.from({ length: 7 }, (): 'normal' => 'normal'),
        ]
        return {
          total: beadKinds.length,
          completed: beadInDolor,
          currentIndex: beadInDolor,
          beadKinds,
        }
      }
    }

    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'divina-misericordia' &&
      screen.stepIndex >= 4 &&
      screen.stepIndex <= 58
    ) {
      const beadInDecade = (screen.stepIndex - 4) % 11
      const beadKinds: Array<'large' | 'normal'> = [
        'large',
        ...(Array.from({ length: 10 }, () => 'normal') as 'normal'[]),
      ]
      return {
        total: beadKinds.length,
        completed: beadInDecade,
        currentIndex: beadInDecade,
        beadKinds,
      }
    }

    if (screen.kind !== 'step') return null
    const step = activeSteps[screen.stepIndex]
    if (!step) return null

    if (step.kind === 'sequence') {
      // The Fatima prayer is said on the chain, not on a bead — keep it out of the trail
      const beadItems = step.sequence.items.filter((i) => i.id !== 'fatima')
      return {
        total: beadItems.length,
        completed: Math.min(screen.sequenceIndex, beadItems.length),
        currentIndex: Math.min(screen.sequenceIndex, beadItems.length - 1),
        beadKinds: beadItems.map((i) => i.bead ?? 'normal'),
      }
    }

    return null
  })()

  function CrossIcon({
    glow,
    size,
  }: {
    glow: boolean
    size: 'large' | 'small' | 'medium'
  }) {
    const dims =
      size === 'large'
        ? { wrap: 'h-28', img: 'h-24' }
        : size === 'small'
          ? { wrap: 'h-12', img: 'h-10' }
          : { wrap: 'h-16', img: 'h-14' }

    return (
      <div
        className={
          `flex w-full items-center justify-center ${dims.wrap}` +
          (glow ? ' rv-cross-glow' : '')
        }
        aria-hidden="true"
      >
        <img
          src={cruzPng}
          alt=""
          className={`${dims.img} w-auto opacity-90`}
          draggable={false}
        />
      </div>
    )
  }

  function computeNext(prev: Screen): Screen {
    if (prev.kind === 'splash') return { kind: 'step', stepIndex: 0, sequenceIndex: 0 }
    if (prev.kind === 'done') return prev
    if (prev.kind === 'standalone') {
      const maxIndex =
        prev.prayerId === 'letanias'
          ? letaniasVirgen.items.length - 1
          : prev.prayerId === 'divina-misericordia'
            ? 63
            : prev.prayerId === 'siete-dolores'
              ? 86
              : 5
      if (prev.prayerId === 'divina-misericordia') {
        const completedDecadeEnds = [14, 25, 36, 47, 58]
        if (completedDecadeEnds.includes(prev.stepIndex)) {
          const decadeNumber = completedDecadeEnds.indexOf(prev.stepIndex) + 1
          trackEvent('rosary_progress', { step_number: decadeNumber, mystery_name: 'Coronilla de la Divina Misericordia' })
        }
      }
      if (prev.prayerId === 'siete-dolores') {
        const completedDolorEnds = [16, 27, 38, 49, 60, 71, 82]
        if (completedDolorEnds.includes(prev.stepIndex)) {
          const dolorNumber = completedDolorEnds.indexOf(prev.stepIndex) + 1
          trackEvent('rosary_progress', { step_number: dolorNumber, mystery_name: 'Rosario de los Siete Dolores' })
        }
      }
      if (prev.stepIndex >= maxIndex) {
        if (prev.prayerId === 'divina-misericordia') {
          trackEvent('rosary_complete', { type: 'coronilla', mystery_name: 'Coronilla de la Divina Misericordia' })
        }
        if (prev.prayerId === 'siete-dolores') {
          trackEvent('rosary_complete', { type: 'siete_dolores', mystery_name: 'Rosario de los Siete Dolores' })
        }
        return { kind: 'splash' }
      }
      return { kind: 'standalone', prayerId: prev.prayerId, stepIndex: prev.stepIndex + 1 }
    }

    const step = activeSteps[prev.stepIndex]
    if (!step) return { kind: 'done' }

    if (step.kind === 'sequence') {
      const nextSequenceIndex = prev.sequenceIndex + 1
      if (nextSequenceIndex < step.sequence.items.length) {
        return { kind: 'step', stepIndex: prev.stepIndex, sequenceIndex: nextSequenceIndex }
      }
      const misterioIds = ['primer-misterio', 'segundo-misterio', 'tercer-misterio', 'cuarto-misterio', 'quinto-misterio']
      if (misterioIds.includes(step.id)) {
        trackEvent('rosary_progress', { step_number: misterioIds.indexOf(step.id) + 1, mystery_name: mystery.label })
      }
      const nextStepIndex = prev.stepIndex + 1
      if (nextStepIndex >= activeSteps.length) {
        return { kind: 'done' }
      }
      return { kind: 'step', stepIndex: nextStepIndex, sequenceIndex: 0 }
    }

    const nextStepIndex = prev.stepIndex + 1
    if (nextStepIndex >= activeSteps.length) {
      return { kind: 'done' }
    }
    return { kind: 'step', stepIndex: nextStepIndex, sequenceIndex: 0 }
  }

  function computePrev(prev: Screen): Screen {
    if (prev.kind === 'splash') return prev
    if (prev.kind === 'done') return { kind: 'step', stepIndex: activeSteps.length - 1, sequenceIndex: 0 }
    if (prev.kind === 'standalone') {
      if (prev.stepIndex <= 0) return { kind: 'splash' }
      return { kind: 'standalone', prayerId: prev.prayerId, stepIndex: prev.stepIndex - 1 }
    }

    const step = activeSteps[prev.stepIndex]
    if (!step) return { kind: 'splash' }

    if (step.kind === 'sequence' && prev.sequenceIndex > 0) {
      return { kind: 'step', stepIndex: prev.stepIndex, sequenceIndex: prev.sequenceIndex - 1 }
    }

    const prevStepIndex = prev.stepIndex - 1
    if (prevStepIndex < 0) return { kind: 'splash' }

    const prevStep = activeSteps[prevStepIndex]
    if (!prevStep) return { kind: 'splash' }

    if (prevStep.kind === 'sequence') {
      return {
        kind: 'step',
        stepIndex: prevStepIndex,
        sequenceIndex: Math.max(0, prevStep.sequence.items.length - 1),
      }
    }

    return { kind: 'step', stepIndex: prevStepIndex, sequenceIndex: 0 }
  }

  // Analytics: begin a tracked rosary attempt and emit rosary_start. Used from
  // navigate() (splash → prayer) and from the URL-landing effect below, so a
  // deep link to /divinamisericordia or /sietedolores is counted like any start.
  function startAttempt(type: 'santo_rosario' | 'coronilla' | 'siete_dolores' | 'decena') {
    abandonFiredRef.current = false
    resumeFiredRef.current = false
    abandonedStepRef.current = null
    attemptActiveRef.current = true
    rosaryStartTimeRef.current = Date.now()
    rosaryTypeRef.current = type

    // A/B: lock in the bucket the first time this person actually starts a rezo.
    if (flowResolution.persistOnStart) persistFlowAssignment(flowVersion)

    const isReconnected = (() => {
      try { return localStorage.getItem('rv_rosary_in_progress') === '1' } catch { return false }
    })()
    try { localStorage.setItem('rv_rosary_in_progress', '1') } catch { /* noop */ }

    const mysteryName =
      type === 'coronilla' ? 'Coronilla de la Divina Misericordia'
        : type === 'siete_dolores' ? 'Rosario de los Siete Dolores'
          : mystery.label

    trackEvent('rosary_start', {
      type,
      rosary_type: type,
      mystery_name: mysteryName,
      is_reconnected: isReconnected ? 1 : 0,
      language: idiomaRef.current,
    })
  }

  function navigate(next: Screen) {
    if (pendingRef.current || isFadingOut) return

    if (screen.kind === 'splash') {
      firedMilestonesRef.current.clear()
      includedLitanyRef.current = false
      if (next.kind === 'step') {
        startAttempt(singleDecadeRef.current ? 'decena' : 'santo_rosario')
      } else if (next.kind === 'standalone' && next.prayerId === 'divina-misericordia') {
        startAttempt('coronilla')
      } else if (next.kind === 'standalone' && next.prayerId === 'siete-dolores') {
        startAttempt('siete_dolores')
      } else if (next.kind === 'standalone' && next.prayerId === 'letanias') {
        rosaryTypeRef.current = 'letanias'
        trackEvent('litany_start', { litany_source: 'menu' })
      }
    }

    // Santo Rosario milestones — fired on arrival so they don't depend on a final tap
    if (next.kind === 'step') {
      const nextId = activeSteps[next.stepIndex]?.id
      const fireOnce = (key: string, name: string, params: Record<string, string | number>) => {
        if (firedMilestonesRef.current.has(key)) return
        firedMilestonesRef.current.add(key)
        trackEvent(name, params)
      }
      if (nextId === 'primer-misterio' && !singleDecadeRef.current) {
        // Opening just finished, before the 1st mystery (v1: inicio + Credo +
        // intenciones; v2: the single inicio step). step_number:0 separates
        // "lost in the opening" from "lost in the first decade" in the funnel.
        // The single-decade flow has no opening, so it never fires this.
        fireOnce('initial-prayers', 'rosary_progress', { step_number: 0, mystery_name: mystery.label })
      } else if (nextId === 'la-salve') {
        // The 5th mystery just finished — the meaningful "prayed the rosary" milestone
        fireOnce('mysteries', 'rosary_mysteries_complete', { mystery_name: mystery.label })
      } else if (nextId === 'antes-de-finalizar') {
        // v1 only (v2 has no separate closing-choice step; see the 'done' branch).
        fireOnce('closing', 'rosary_reached_closing', { mystery_name: mystery.label })
      } else if (nextId === 'letanias') {
        includedLitanyRef.current = true
        fireOnce('litany', 'rosary_closing_choice', { choice: 'litania', mystery_name: mystery.label })
        fireOnce('litany-start', 'litany_start', { litany_source: 'rosario', mystery_name: mystery.label })
      } else if (nextId === 'cierre-final') {
        // v1: the rosary completes at the very end, after the litany choice.
        if (flowVersion === 'v1') {
          fireOnce('complete', 'rosary_complete', {
            type: 'santo_rosario',
            mystery_name: mystery.label,
            included_litany: includedLitanyRef.current ? 'yes' : 'no',
          })
        }
      }
    }

    // v2: the rosary completes when the Cierre (Salve) is done, before the Final
    // screen. The litany/Pope extras are offered after this, so they can't change
    // whether the rosary counted as complete.
    if (next.kind === 'done' && (flowVersion === 'v2' || singleDecadeRef.current)) {
      if (!firedMilestonesRef.current.has('complete')) {
        firedMilestonesRef.current.add('complete')
        // rosary_type (centralized) is 'decena' for the single-decade flow, so the
        // funnel can exclude it from full-rosary completions.
        trackEvent('rosary_complete', { type: rosaryTypeRef.current ?? 'santo_rosario', mystery_name: mystery.label })
      }
    }

    pendingRef.current = next
    setIsFadingOut(true)

    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    timeoutRef.current = window.setTimeout(() => {
      const target = pendingRef.current
      pendingRef.current = null
      setScreen(target ?? next)
      setIsFadingOut(false)
    }, 300)
  }

  function advance() {
    navigate(computeNext(screen))
  }

  function restart() {
    pendingRef.current = null
    if (timeoutRef.current) window.clearTimeout(timeoutRef.current)
    setIsFadingOut(false)
    firedMilestonesRef.current.clear()
    includedLitanyRef.current = false
    singleDecadeRef.current = false
    setSingleDecade(false)
    setScreen({ kind: 'splash' })
  }

  // Home → "Rezar solo una decena": first mystery of the day, then the Final.
  function startSingleDecade() {
    singleDecadeRef.current = true
    setSingleDecade(true)
    firedMilestonesRef.current.clear()
    navigate({ kind: 'step', stepIndex: 0, sequenceIndex: 0 })
  }

  // v2: optional prayers offered on the Final screen (the rosary already counted
  // as complete). Litany reuses the existing standalone; the Pope intention is a
  // small inline panel (Our Father + Hail Mary + Gloria) so it needs no new route.
  function startLitanyFromFinal() {
    trackEvent('litany_start', { litany_source: 'rosario' })
    navigate({ kind: 'standalone', prayerId: 'letanias', stepIndex: 0 })
  }
  function openPapaIntentions() {
    trackEvent('papa_intentions_start', { source: 'rosario' })
    setV2PapaOpen(true)
  }

  function stepIndexById(id: string) {
    return activeSteps.findIndex((s) => s.id === id)
  }

  function goToStepId(id: string) {
    const idx = stepIndexById(id)
    if (idx < 0) return
    navigate({ kind: 'step', stepIndex: idx, sequenceIndex: 0 })
  }

  function back() {
    navigate(computePrev(screen))
  }

  const inCardHamburger = (
    <button
      type="button"
      onClick={(e) => { e.stopPropagation(); setGlobalMenuOpen(true) }}
      className="absolute right-3 top-3 z-10 p-2 text-[var(--rv-ink-muted)] hover:text-[var(--rv-ink)]"
      aria-label={idioma === 'en' ? 'Menu' : 'Menú'}
    >
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
      </svg>
    </button>
  )

  // ── Desktop step view helpers ──────────────────────────────────
  const mysteryStepImages: Record<MysteryId, string[]> = {
    gozosos:   [anunciacionJpg, visitaJpg, nacimientoJpg, presentacionTemploJpg, perdidoHalladoTemploJpg],
    dolorosos: [oracionHuertoJpg, flagelacionJpg, coronacionJpg, cruzACuestasJpg, crucifixionJpg],
    gloriosos: [resurreccionJpg, ascencionJpg, pentecostesJpg, asuncionVirgenJpg, coronacionVirgenJpg],
    luminosos: [bautismoJpg, bodasDeCanaJpg, reinoDiosJpg, transfiguracionJpg, eucaristiaJpg],
  }
  // Optional panoramic crop per mystery for the v2 mobile decade (imagen_mobile).
  // When absent we fall back to the normal scene image with object-fit: cover.
  const mysteryStepImagesMobile: Partial<Record<MysteryId, (string | undefined)[]>> = {}
  const v2DecadeImage = (num: number): string =>
    mysteryStepImagesMobile[mystery.id]?.[num - 1] ?? mysteryStepImages[mystery.id][num - 1]

  const desktopContextImage = (() => {
    if (screen.kind !== 'step') return cruzPng
    const si = screen.stepIndex
    if (si >= 3 && si <= 7) return mysteryStepImages[mystery.id][si - 3]
    return cruzPng
  })()

  const desktopSectionLabel = (() => {
    if (screen.kind !== 'step') return ''
    const si = screen.stepIndex
    if (si <= 2) return idioma === 'en' ? 'Before the Mysteries' : 'Antes de los Misterios'
    if (si >= 3 && si <= 7) {
      const nums = ['I', 'II', 'III', 'IV', 'V']
      return `${idioma === 'en' ? 'Mystery' : 'Misterio'} ${nums[si - 3]}`
    }
    return idioma === 'en' ? 'Closing' : 'Final'
  })()

  // What to show in the desktop center column
  const desktopCenterContent = (() => {
    if (screen.kind !== 'step') return null
    const step = activeSteps[screen.stepIndex]
    if (!step) return null

    if (step.kind === 'text') {
      const title =
        step.id === 'credo' && latinPrayers ? 'Credo' :
        step.id === 'credo' && idioma === 'en' ? "Apostles' Creed" :
        step.id === 'la-salve' && idioma === 'en' ? 'Hail Holy Queen' :
        step.title ?? ''
      const paras =
        latinPrayers && step.id === 'inicio' ? SIGNUM_CRUCIS_PARAGRAPHS :
        idioma === 'en' && step.id === 'inicio' ? SIGN_OF_CROSS_EN_PARAGRAPHS :
        latinPrayers && step.id === 'credo' ? CREDO_LATIN_PARAGRAPHS :
        idioma === 'en' && step.id === 'credo' ? APOSTLES_CREED_EN_PARAGRAPHS :
        step.paragraphs
      return { kind: 'text' as const, title, paras, stepId: step.id }
    }

    const item = step.sequence.items[screen.sequenceIndex]
    const rawText = prayerText(item?.id, item?.text)
    const prayerName =
      item?.id === 'padre-nuestro' ? (idioma === 'en' ? 'Our Father' : 'Padre Nuestro') :
      item?.id?.startsWith('avemaria-') ? (idioma === 'en' ? 'Hail Mary' : 'Ave María') :
      item?.id === 'gloria' ? (idioma === 'en' ? 'Glory Be' : 'Gloria al Padre') :
      item?.id === 'fatima' ? (idioma === 'en' ? 'Fatima Prayer' : 'Oración de Fátima') :
      item?.id?.startsWith('letania') ? (idioma === 'en' ? 'Litany of the Virgin Mary' : 'Letanías a la Virgen María') :
      (item?.id ?? '')

    // Meditation text (avemaria beads inside mystery decades only)
    const isMisterioSeq = step.id.includes('misterio')
    const isAveMariaMisterioSeq = isMisterioSeq && !!item?.id?.startsWith('avemaria-')
    const misterioNum = step.id === 'primer-misterio' ? 1
      : step.id === 'segundo-misterio' ? 2
      : step.id === 'tercer-misterio' ? 3
      : step.id === 'cuarto-misterio' ? 4
      : step.id === 'quinto-misterio' ? 5 : 0
    // The Fátima prayer closes the decade; it isn't tied to the mystery scene, so no citation there.
    const cita = isMisterioSeq && misterioNum > 0 && item?.id !== 'fatima' ? (CITAS_BIBLICAS[mystery.id]?.[misterioNum] ?? '') : ''
    const meditationText = (() => {
      if (!isAveMariaMisterioSeq) return null
      const match = item?.id?.match(/avemaria-(\d+)/)
      const idx = match?.[1] ? Number(match[1]) : NaN
      if (!Number.isFinite(idx) || idx < 1) return null
      const mysteryNum = step.id === 'primer-misterio' ? 1
        : step.id === 'segundo-misterio' ? 2
        : step.id === 'tercer-misterio' ? 3
        : step.id === 'cuarto-misterio' ? 4
        : step.id === 'quinto-misterio' ? 5 : 0
      if (mysteryNum === 0) return null
      const meditacionesEs: Record<string, Record<number, string[]>> = {
        gloriosos: { 1: PRIMER_MISTERIO_MEDITACIONES, 2: SEGUNDO_MISTERIO_MEDITACIONES, 3: TERCER_MISTERIO_MEDITACIONES, 4: CUARTO_MISTERIO_MEDITACIONES, 5: QUINTO_MISTERIO_MEDITACIONES },
        dolorosos: { 1: DOLOROSO_1_MEDITACIONES, 2: DOLOROSO_2_MEDITACIONES, 3: DOLOROSO_3_MEDITACIONES, 4: DOLOROSO_4_MEDITACIONES, 5: DOLOROSO_5_MEDITACIONES },
        gozosos:   { 1: GOZOSO_1_MEDITACIONES, 2: GOZOSO_2_MEDITACIONES, 3: GOZOSO_3_MEDITACIONES, 4: GOZOSO_4_MEDITACIONES, 5: GOZOSO_5_MEDITACIONES },
        luminosos: { 1: LUMINOSO_1_MEDITACIONES, 2: LUMINOSO_2_MEDITACIONES, 3: LUMINOSO_3_MEDITACIONES, 4: LUMINOSO_4_MEDITACIONES, 5: LUMINOSO_5_MEDITACIONES },
      }
      const meditacionesEn: Record<string, Record<number, string[]>> = {
        gloriosos: { 1: GLORIOUS_1_EN_MEDITACIONES, 2: GLORIOUS_2_EN_MEDITACIONES, 3: GLORIOUS_3_EN_MEDITACIONES, 4: GLORIOUS_4_EN_MEDITACIONES, 5: GLORIOUS_5_EN_MEDITACIONES },
        dolorosos: { 1: SORROWFUL_1_EN_MEDITACIONES, 2: SORROWFUL_2_EN_MEDITACIONES, 3: SORROWFUL_3_EN_MEDITACIONES, 4: SORROWFUL_4_EN_MEDITACIONES, 5: SORROWFUL_5_EN_MEDITACIONES },
        gozosos:   { 1: JOYFUL_1_EN_MEDITACIONES, 2: JOYFUL_2_EN_MEDITACIONES, 3: JOYFUL_3_EN_MEDITACIONES, 4: JOYFUL_4_EN_MEDITACIONES, 5: JOYFUL_5_EN_MEDITACIONES },
        luminosos: { 1: LUMINOUS_1_EN_MEDITACIONES, 2: LUMINOUS_2_EN_MEDITACIONES, 3: LUMINOUS_3_EN_MEDITACIONES, 4: LUMINOUS_4_EN_MEDITACIONES, 5: LUMINOUS_5_EN_MEDITACIONES },
      }
      const arr = (idioma === 'en' ? meditacionesEn : meditacionesEs)[mystery.id]?.[mysteryNum]
      if (!arr || idx > arr.length) return null
      return arr[idx - 1]
    })()

    return {
      kind: 'sequence' as const,
      prayerName,
      sequenceTitle: step.sequence.title ?? '',
      text: rawText,
      total: step.sequence.items.length,
      current: screen.sequenceIndex,
      meditationText: showMeditaciones ? meditationText : null,
      cita,
    }
  })()

  // Mystery progress for the right column dots
  // Fill model for the desktop rosary graphic (Col 3).
  // Loop = 5 decades × [1 Our Father (index %11===0) + 10 Hail Mary]. A decade maps
  // to step 3..7 with sequenceIndex 0..11 (0 = Our Father, 1..10 = Hail Mary, 11 = Glory).
  const rosaryModel = (() => {
    const loop: BeadState[] = Array(55).fill('todo')

    if (screen.kind === 'done') {
      loop.fill('done')
    } else if (screen.kind === 'step') {
      for (let di = 0; di < 5; di++) {
        const stepIdx = di + 3
        const base = di * 11
        if (screen.stepIndex > stepIdx) {
          for (let k = 0; k < 11; k++) loop[base + k] = 'done'
        } else if (screen.stepIndex === stepIdx) {
          const s = screen.sequenceIndex
          loop[base] = s >= 1 ? 'done' : 'active' // Our Father
          for (let j = 1; j <= 10; j++) {
            loop[base + j] = s > j ? 'done' : s === j ? 'active' : 'todo'
          }
        }
      }
    }

    // Pendant fills upward from the cross, matching the opening prayers:
    //   Cross      = Credo            → step 1
    //   Our Father = intenciones seq 0 (large bead next to the cross)
    //   3 Ave María= intenciones seq 1,2,3
    //   Medal      = Gloria, seq 4
    // Everything (including the cross) starts as outline during the Sign of the Cross (step 0).
    // tail is ordered top→bottom: [small, small, small, largeOurFather(nearest cross)]
    let cross: BeadState = 'todo'
    const tail: BeadState[] = ['todo', 'todo', 'todo', 'todo']
    let medal: BeadState = 'todo'

    if (screen.kind === 'done') {
      cross = 'done'; tail[0] = tail[1] = tail[2] = tail[3] = 'done'; medal = 'done'
    } else if (screen.kind === 'step') {
      const si = screen.stepIndex
      if (si >= 1) cross = 'done' // Credo onward
      if (si > 2) {
        tail[0] = tail[1] = tail[2] = tail[3] = 'done'; medal = 'done'
      } else if (si === 2) {
        const s = screen.sequenceIndex // 0=Our Father, 1..3=Ave María, 4=Gloria
        tail[3] = 'done'                          // Our Father (nearest cross)
        tail[2] = s >= 1 ? 'done' : 'todo'
        tail[1] = s >= 2 ? 'done' : 'todo'
        tail[0] = s >= 3 ? 'done' : 'todo'
        medal = s >= 4 ? 'done' : 'todo'
      }
    }

    return { loop, medal, tail, cross }
  })()

  // Fill model for the Divine Mercy chaplet (prayed on a normal rosary).
  // steps 4..58 map directly onto the 55 loop beads (5 × [Eternal Father + 10 beads]).
  const dmModel = (() => {
    const loop: BeadState[] = Array(55).fill('todo')
    let cross: BeadState = 'todo'
    const tail: BeadState[] = ['todo', 'todo', 'todo', 'todo']
    let medal: BeadState = 'todo'

    if (screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia') {
      const si = screen.stepIndex
      if (si > 58) {
        loop.fill('done')
      } else if (si >= 4) {
        const cur = si - 4
        for (let k = 0; k < 55; k++) loop[k] = k < cur ? 'done' : k === cur ? 'active' : 'todo'
      }
      if (si >= 1) cross = 'done' // after the Sign of the Cross
      if (si >= 4) {
        tail[0] = tail[1] = tail[2] = tail[3] = 'done'; medal = 'done'
      } else {
        // opening prayers (Creed, Hail Mary, Glory Be) fill the pendant upward
        if (si >= 2) tail[3] = 'done'
        if (si >= 3) tail[2] = 'done'
      }
    }

    return { loop, medal, tail, cross }
  })()

  // Fill model for the Seven Sorrows chaplet.
  // 7 dolores × 8 beads (1 PN + 7 AM) = 56 → capped at 55 (last dolor has 7 AM).
  // Large beads every 8th position (i % 8 === 0) = the Padre Nuestro of each dolor.
  const sdModel = (() => {
    const loop: BeadState[] = Array(55).fill('todo')
    let cross: BeadState = 'todo'
    const tail: BeadState[] = ['todo', 'todo', 'todo', 'todo']
    let medal: BeadState = 'todo'

    if (screen.kind === 'standalone' && screen.prayerId === 'siete-dolores') {
      const si = screen.stepIndex
      if (si >= 1) cross = 'done'
      if (si >= 3) tail[2] = 'done'
      if (si >= 4) tail[1] = 'done'
      if (si >= 5) tail[0] = 'done'
      if (si >= 6) medal = 'done'

      if (si >= 83) {
        loop.fill('done')
        medal = 'done'
        tail[0] = tail[1] = tail[2] = 'done'
      } else if (si >= 6 && si <= 82) {
        const dolorIdx = Math.floor((si - 6) / 11)
        const prayerInDolor = (si - 6) % 11

        // Mark all completed dolores as done
        for (let k = 0; k < Math.min(dolorIdx * 8, 55); k++) loop[k] = 'done'

        const base = dolorIdx * 8
        if (prayerInDolor <= 2) {
          // scripture, reza, padre nuestro → large bead active
          if (base < 55) loop[base] = 'active'
        } else if (prayerInDolor >= 3 && prayerInDolor <= 9) {
          if (base < 55) loop[base] = 'done'
          const aveBead = base + (prayerInDolor - 2)
          for (let k = base + 1; k < aveBead && k < 55; k++) loop[k] = 'done'
          if (aveBead < 55) loop[aveBead] = 'active'
        } else {
          for (let k = base; k < Math.min(base + 8, 55); k++) loop[k] = 'done'
        }
      }
    }

    return { loop, medal, tail, cross }
  })()

  const coverImgSrc = {
    gloriosos: misteriosGloriososJpg,
    dolorosos: misteriosDolorososJpg,
    gozosos: misteriosGozososJpg,
    luminosos: misteriosLuminososJpg,
  }[mystery.id]

  const mysteryLabelEn = {
    gozosos: 'Joyful Mysteries',
    dolorosos: 'Sorrowful Mysteries',
    gloriosos: 'Glorious Mysteries',
    luminosos: 'Luminous Mysteries',
  }[mystery.id]

  const todayLabel = useMemo(() => {
    const d = new Date()
    const dayNames = idioma === 'en'
      ? ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
      : ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado']
    const monthNames = idioma === 'en'
      ? ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
      : ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre']
    return `${dayNames[d.getDay()].toUpperCase()} · ${d.getDate()} ${monthNames[d.getMonth()].toUpperCase()}`
  }, [idioma])

  const bottomAction = (() => {
    const labelStart = idioma === 'en' ? 'Begin' : 'Iniciar'
    const labelBack = idioma === 'en' ? 'Back to start' : 'Volver al inicio'
    const labelFinish = idioma === 'en' ? 'Finish' : 'Finalizar'
    const labelNext = idioma === 'en' ? 'Next' : 'Siguiente'
    if (screen.kind === 'splash') return { label: labelStart, onClick: advance }
    if (screen.kind === 'done') return { label: labelBack, onClick: restart }
    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'divina-misericordia' &&
      screen.stepIndex === 63
    ) {
      return { label: labelFinish, onClick: advance }
    }
    if (
      screen.kind === 'standalone' &&
      screen.prayerId === 'siete-dolores' &&
      screen.stepIndex === 86
    ) {
      return { label: labelFinish, onClick: advance }
    }
    return { label: labelNext, onClick: advance }
  })()

  // ── v2 redesigned mobile flow ───────────────────────────────────────────
  // Re-skin of the same step machine: every tap is still advance()/back(), so
  // analytics and the v1 tests are untouched. Returns null for screens it does
  // not own (splash/standalone) so the shared render handles them.
  const v2ProgressBar = (segment: number, fraction: number) => (
    <div className="flex items-center gap-1.5" aria-hidden="true">
      {Array.from({ length: 7 }).map((_, i) => {
        const fill = i < segment ? 1 : i === segment ? Math.max(0.08, Math.min(fraction, 1)) : 0
        return (
          <div key={i} className="h-1.5 flex-1 overflow-hidden rounded-full bg-[rgba(178,152,95,0.22)]">
            <div className="h-full rounded-full bg-[#8a6d2f]" style={{ width: `${fill * 100}%` }} />
          </div>
        )
      })}
    </div>
  )
  const v2MysteryAdj = V2_MYSTERY_ADJ[mystery.id]
  const v2Ordinales = V2_ORDINALES
  const v2WeekdayNames = V2_WEEKDAYS

  function renderV2Mobile() {
    if (screen.kind !== 'step' && screen.kind !== 'done') return null

    // Shared bottom bar
    const bottomBar = (primary: { label: string; onClick: () => void; testid?: boolean }, showBack: boolean) => (
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--rv-border)] bg-white px-4 pb-6 pt-4">
        <div className="mx-auto flex max-w-xl items-stretch gap-3">
          {showBack ? (
            <button
              type="button"
              onClick={back}
              className="rounded-2xl border border-[var(--rv-border)] px-7 py-4 text-[18px] text-[var(--rv-ink)] hover:bg-[rgba(26,26,26,0.04)]"
            >
              Atrás
            </button>
          ) : null}
          <button
            type="button"
            onClick={primary.onClick}
            data-testid={primary.testid ? 'prayer-advance' : undefined}
            className="flex-1 rounded-2xl bg-[#8a6d2f] px-6 py-4 text-[20px] font-semibold text-white hover:bg-[#785d28]"
          >
            {primary.label}
          </button>
        </div>
      </div>
    )

    if (screen.kind === 'done') {
      const elapsed = rosaryStartTimeRef.current
        ? Math.max(1, Math.round((Date.now() - rosaryStartTimeRef.current) / 60000))
        : 20
      const tomorrow = getMysteryOfDay(new Date(Date.now() + 86_400_000))
      const tmwDay = v2WeekdayNames[new Date(Date.now() + 86_400_000).getDay()]
      return (
        <div className="pb-40">
          {v2ProgressBar(7, 1)}
          <div className="mt-10 flex flex-col items-center text-center">
            <div className="flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#8a6d2f]">
              <svg width="34" height="34" viewBox="0 0 24 24" fill="none"><path d="M5 13l4 4L19 7" stroke="#8a6d2f" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <h1 className="mt-6 text-[34px] font-medium">{singleDecade ? 'Rezaste una decena' : 'Rezaste el Santo Rosario'}</h1>
            <p className="mt-2 text-[18px] text-[var(--rv-ink-muted)]">{mystery.label} · {elapsed} {elapsed === 1 ? 'minuto' : 'minutos'}</p>
          </div>

          {!singleDecade && (ofrecerLetanias || ofrecerPapa) ? (
            <div className="mx-auto mt-10 max-w-xl">
              <p className="mb-3 text-[17px] text-[var(--rv-ink-muted)]">Si quieres, puedes sumar:</p>
              {ofrecerLetanias ? (
                <button type="button" onClick={startLitanyFromFinal} className="mb-3 flex w-full items-center justify-between rounded-2xl border border-[var(--rv-border)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]">
                  <span><span className="block text-[20px] font-medium">Letanías de la Virgen</span><span className="block text-[15px] text-[var(--rv-ink-muted)]">Unos 5 minutos</span></span>
                  <span className="text-[#8a6d2f]">›</span>
                </button>
              ) : null}
              {ofrecerPapa ? (
                <button type="button" onClick={openPapaIntentions} className="flex w-full items-center justify-between rounded-2xl border border-[var(--rv-border)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]">
                  <span><span className="block text-[20px] font-medium">Por las intenciones del Papa</span><span className="block text-[15px] text-[var(--rv-ink-muted)]">Padre nuestro, Ave María y Gloria · para la indulgencia</span></span>
                  <span className="text-[#8a6d2f]">›</span>
                </button>
              ) : null}
              {v2PapaOpen ? (
                <div className="mt-4 rounded-2xl border border-[var(--rv-border)] bg-white/60 p-5">
                  {[['Padre nuestro', prayerText('padre-nuestro', PADRE_NUESTRO)], ['Ave María', prayerText('avemaria-1', AVE_MARIA)], ['Gloria', prayerText('gloria', GLORIA_V2)]].map(([t, body]) => (
                    <div key={t} className="mb-4">
                      <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">{t}</div>
                      <p className="mt-1 whitespace-pre-line text-[17px] leading-relaxed">{body}</p>
                    </div>
                  ))}
                  <button type="button" onClick={() => setV2PapaOpen(false)} className="mt-1 rounded-xl border border-[var(--rv-border)] px-5 py-2.5 text-[16px]">Listo</button>
                </div>
              ) : null}
            </div>
          ) : null}

          {!singleDecade ? <p className="mt-10 text-center text-[16px] text-[var(--rv-ink-muted)]">Mañana, {tmwDay}: {tomorrow.label}</p> : null}
          {bottomBar({ label: 'Terminar', onClick: restart }, false)}
        </div>
      )
    }

    // screen.kind === 'step'
    const step = activeSteps[screen.stepIndex]
    if (!step) return null
    const segment = v2SegmentOf(step.id)
    const misterioNum = segment >= 1 && segment <= 5 ? segment : 0

    // Opening (inicio / credo / intenciones)
    if (segment === 0) {
      const remaining = v2RemainingMin(0, 0)
      return (
        <div className="pb-40">
          {v2ProgressBar(0, 0.5)}
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-[18px] font-medium">Oraciones iniciales</span>
            <span className="text-[16px] text-[var(--rv-ink-muted)]">Faltan unos {remaining} min</span>
          </div>
          <div className="mt-5 rounded-3xl border border-[var(--rv-border)] bg-white/55 p-6">
            <div className="mb-4 flex justify-center text-[var(--rv-ink)]">
              <svg width="30" height="42" viewBox="0 0 24 34" fill="none"><path d="M12 2v30M4 11h16" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
            </div>
            {step.kind === 'text' && step.id === 'inicio' ? (
              <div className="flex flex-col gap-5" style={{ fontSize: 'var(--rv-prayer-size)' }}>
                <div>
                  <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">Señal de la Cruz</div>
                  <p className="mt-1 leading-relaxed">{step.paragraphs[0]} {step.paragraphs[1]}</p>
                </div>
                <div>
                  <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">Invocación</div>
                  <p className="mt-1 whitespace-pre-line leading-relaxed">{step.paragraphs[2]}</p>
                </div>
                <div>
                  <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">Gloria</div>
                  <p className="mt-1 whitespace-pre-line leading-relaxed">{step.paragraphs[3]}</p>
                </div>
              </div>
            ) : step.kind === 'text' ? (
              <div className="flex flex-col gap-3" style={{ fontSize: 'var(--rv-prayer-size)' }}>
                {step.title ? <h2 className="text-center text-[26px] font-medium">{step.title}</h2> : null}
                {step.paragraphs.map((p, i) => <p key={i} className="whitespace-pre-line leading-relaxed">{p}</p>)}
              </div>
            ) : (
              <div className="flex flex-col gap-3" style={{ fontSize: 'var(--rv-prayer-size)' }}>
                <div className="text-center">
                  <div className="text-[22px] font-medium">{step.sequence.title}</div>
                  {step.sequence.intro ? <div className="mt-1 text-[16px] text-[var(--rv-ink-muted)]">{step.sequence.intro}</div> : null}
                </div>
                <p className="whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>
                  {prayerText(step.sequence.items[screen.sequenceIndex]?.id, step.sequence.items[screen.sequenceIndex]?.text)}
                </p>
              </div>
            )}
          </div>
          {(() => {
            const nextIsMystery = v2SegmentOf(activeSteps[screen.stepIndex + 1]?.id) !== 0
            const onLastItem = step.kind === 'text' || screen.sequenceIndex >= step.sequence.items.length - 1
            const label = nextIsMystery && onLastItem ? 'Ir al primer misterio' : 'Continuar'
            return bottomBar({ label, onClick: advance, testid: true }, true)
          })()}
        </div>
      )
    }

    // Cierre (la-salve): Salve + final sign of the cross
    if (segment === 6) {
      return (
        <div className="pb-40">
          {v2ProgressBar(6, 1)}
          <div className="mt-3 flex items-baseline justify-between">
            <span className="text-[18px] font-medium">Cierre</span>
            <span className="text-[16px] text-[var(--rv-ink-muted)]">Falta 1 min</span>
          </div>
          <div className="mt-5 rounded-3xl border border-[var(--rv-border)] bg-white/55 p-6">
            <div className="text-center text-[13px] font-semibold uppercase tracking-[0.12em] text-[#8a6d2f]">Para terminar</div>
            <h2 className="mt-2 text-center text-[30px] font-medium">La Salve</h2>
            <div className="mt-4 flex flex-col gap-3" style={{ fontSize: 'var(--rv-prayer-size)' }}>
              {(step.kind === 'text' ? step.paragraphs : []).map((p, i) => (
                <p key={i} className="whitespace-pre-line leading-relaxed">{p}</p>
              ))}
              <p className="mt-2 leading-relaxed">En el nombre del Padre, del Hijo y del Espíritu Santo. Amén.</p>
            </div>
          </div>
          {bottomBar({ label: 'Amén', onClick: advance, testid: true }, true)}
        </div>
      )
    }

    // Decade (segment 1..5). v2 decade items: avemaria-1..10 (seq 0..9), gloria (seq 10).
    const seqIdx = screen.sequenceIndex
    const atGloria = seqIdx >= 10
    const beadsFilled = Math.min(seqIdx, 10)
    const fraction = beadsFilled / 10
    const remaining = v2RemainingMin(segment, fraction)
    const title = MYSTERY_NAMES[mystery.id].es[misterioNum - 1]
    const cita = CITAS_BIBLICAS[mystery.id]?.[misterioNum] ?? ''
    const meditation = showMeditaciones ? meditacionAt(idioma, mystery.id, misterioNum, beadsFilled) : null
    const nextLabel = misterioNum < 5 ? 'Siguiente misterio' : 'Ir al cierre'

    return (
      <div className="pb-44">
        {v2ProgressBar(segment, fraction)}
        <div className="mt-3 flex items-baseline justify-between">
          <span className="text-[18px] font-medium">Misterio {misterioNum} de 5</span>
          <span className="text-[16px] text-[var(--rv-ink-muted)]">Faltan unos {remaining} min</span>
        </div>
        <p className="mt-4 text-center text-[16px] font-semibold uppercase tracking-[0.12em] text-[#8a6d2f]">{v2Ordinales[misterioNum - 1]} MISTERIO {v2MysteryAdj}</p>
        <h2 className="mt-1 text-center text-[30px] font-medium leading-tight">{title}</h2>
        {cita ? <p className="mt-1 text-center text-[18px] text-[#9a3b2f]">{cita}</p> : null}
        <img src={v2DecadeImage(misterioNum)} alt={title} className="mt-4 h-[180px] w-full rounded-2xl border border-[var(--rv-border)] object-cover" draggable={false} />
        {meditation ? <p className="mt-4 text-center text-[18px] italic leading-relaxed text-[var(--rv-ink-muted)]">{meditation}</p> : null}

        <button type="button" onClick={() => setV2PadreOpen(v => !v)} className="mt-5 flex w-full items-center justify-between rounded-2xl border border-[var(--rv-border)] px-5 py-3.5 text-left">
          <span className="text-[19px] font-medium">Padre nuestro</span>
          <span className="text-[15px] text-[var(--rv-ink-muted)]">{v2PadreOpen ? 'Ocultar' : 'Toca para leer'}</span>
        </button>
        {v2PadreOpen ? <p className="mt-2 whitespace-pre-line rounded-2xl bg-white/50 px-5 py-4 leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('padre-nuestro', PADRE_NUESTRO)}</p> : null}

        {atGloria ? (
          <div className="mt-4 rounded-2xl border border-[var(--rv-border)] bg-white/55 p-5">
            <div className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">Gloria</div>
            <p className="mt-1 whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('gloria', GLORIA_V2)}</p>
            {fatimaJaculatoria ? (
              <>
                <div className="mt-4 text-[13px] font-semibold uppercase tracking-[0.08em] text-[#8a6d2f]">Oración de Fátima</div>
                <p className="mt-1 whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('fatima', ORACION_FATIMA)}</p>
              </>
            ) : null}
          </div>
        ) : (
          <div className="mt-4 rounded-2xl border border-[var(--rv-border)] bg-white/55 p-5">
            <div className="text-[19px] font-medium">Ave María</div>
            <p className="mt-1 whitespace-pre-line leading-relaxed" style={{ fontSize: 'var(--rv-prayer-size)' }}>{prayerText('avemaria-1', AVE_MARIA)}</p>
          </div>
        )}

        <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[var(--rv-border)] bg-white px-4 pb-6 pt-3">
          <div className="mx-auto max-w-xl">
            <div className="mb-3 flex items-center justify-center gap-2">
              {Array.from({ length: 10 }).map((_, i) => (
                <span key={i} data-testid={i < beadsFilled ? 'v2-bead-filled' : undefined} className={'h-3.5 w-3.5 rounded-full border ' + (i < beadsFilled ? 'border-[#8a6d2f] bg-[#8a6d2f]' : 'border-[rgba(178,152,95,0.5)]')} />
              ))}
            </div>
            <button
              type="button"
              onClick={advance}
              data-testid="prayer-advance"
              className="w-full rounded-2xl bg-[#8a6d2f] px-6 py-4 text-[20px] font-semibold text-white hover:bg-[#785d28]"
            >
              {atGloria ? nextLabel : 'Amén'}
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <>
    {/* ── Desktop v2 Layout (3 columns) ───────────────────────── */}
    {useV2Ui && (screen.kind === 'step' || screen.kind === 'done') ? (() => {
      const dStep = screen.kind === 'step' ? activeSteps[screen.stepIndex] : undefined
      const dSeg = screen.kind === 'done' ? 7 : v2SegmentOf(dStep?.id)
      const dNum = dSeg >= 1 && dSeg <= 5 ? dSeg : 0
      const dBeads = screen.kind === 'step' ? Math.min(screen.sequenceIndex, 10) : 0
      const dElapsed = rosaryStartTimeRef.current ? Math.max(1, Math.round((Date.now() - rosaryStartTimeRef.current) / 60000)) : 20
      const dTomorrow = getMysteryOfDay(new Date(Date.now() + 86_400_000))
      return (
        <RosaryV2Desktop
          kind={screen.kind}
          stepIndex={screen.kind === 'step' ? screen.stepIndex : 0}
          sequenceIndex={screen.kind === 'step' ? screen.sequenceIndex : 0}
          activeSteps={activeSteps}
          mysteryId={mystery.id}
          mysteryLabel={mystery.label}
          coverImg={coverImgSrc}
          cita={dNum > 0 ? (CITAS_BIBLICAS[mystery.id]?.[dNum] ?? '') : ''}
          meditation={dNum > 0 && showMeditaciones ? meditacionAt(idioma, mystery.id, dNum, dBeads) : null}
          elapsed={dElapsed}
          showMeditaciones={showMeditaciones}
          fatimaJaculatoria={fatimaJaculatoria}
          ofrecerLetanias={ofrecerLetanias}
          ofrecerPapa={ofrecerPapa}
          singleDecade={singleDecade}
          prayerText={prayerText}
          onAdvance={advance}
          onBack={back}
          onGoToStepId={goToStepId}
          onRestart={restart}
          onStartLitany={startLitanyFromFinal}
          onOpenPapa={openPapaIntentions}
          papaOpen={v2PapaOpen}
          onClosePapa={() => setV2PapaOpen(false)}
          tomorrowLabel={dTomorrow.label}
          tomorrowDay={V2_WEEKDAYS[new Date(Date.now() + 86_400_000).getDay()]}
        />
      )
    })() : null}

    {/* ── Desktop Splash Layout ────────────────────────────── */}
    {screen.kind === 'splash' ? (
      <div className="fixed inset-0 z-30 hidden md:flex bg-[var(--rv-paper)]">

        {/* Left: full-height cover image */}
        <div className="relative h-full w-[45%] flex-shrink-0 overflow-hidden">
          <img
            src={coverImgSrc}
            alt={idioma === 'en' ? mysteryLabelEn : mystery.label}
            className="absolute inset-0 h-full w-full object-cover"
            draggable={false}
          />
          <div className="absolute bottom-5 left-6 text-[11px] uppercase tracking-[0.12em] text-white/60">
            {idioma === 'en' ? mysteryLabelEn : mystery.label}
          </div>
        </div>

        {/* Right: editorial content */}
        <div className="flex flex-1 flex-col overflow-hidden">

          {/* Header */}
          <div className="flex flex-shrink-0 items-center justify-between px-12 pb-5 pt-8">
            <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b2985f]">
              {idioma === 'en' ? 'The Holy Rosary' : 'Rosario Meditado'}
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setMenuSettingsOpen(true); setMenuMysteriesOpen(false); setMenuPrayersOpen(false); setGlobalMenuOpen(true) }}
                className="border border-[var(--rv-ink)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)] transition-colors"
              >
                {idioma === 'en' ? 'Settings' : 'Ajustes'}
              </button>
              <button
                type="button"
                onClick={() => setGlobalMenuOpen(true)}
                className="border border-[var(--rv-ink)] px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)] transition-colors"
              >
                {idioma === 'en' ? 'Menu' : 'Menú'}
              </button>
            </div>
          </div>

          {/* Rule */}
          <div className="mx-12 flex-shrink-0 border-t border-[var(--rv-border)]" />

          {/* Main content — vertically centred */}
          <div className="flex flex-1 flex-col justify-center gap-7 overflow-hidden px-12">

            {/* Date */}
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rv-ink-muted)]">
              {todayLabel}
            </div>

            {/* Mystery title */}
            <h1 className="text-[62px] font-medium leading-[1.05] tracking-[-0.01em]">
              {idioma === 'en' ? mysteryLabelEn : mystery.label}
            </h1>

            {/* 5-mystery columns */}
            <div className="flex divide-x divide-[var(--rv-border)] border-b border-t border-[var(--rv-border)]">
              {MYSTERY_NAMES[mystery.id][idioma].map((name, i) => (
                <div key={i} className="flex-1 px-5 py-6 first:pl-0">
                  <div className="mb-2.5 text-[13px] font-semibold uppercase tracking-[0.12em] text-[#b2985f]">
                    {['I', 'II', 'III', 'IV', 'V'][i]}
                  </div>
                  <div className="text-[20px] leading-snug">{name}</div>
                </div>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-8">
              <button
                type="button"
                onClick={advance}
                className="border border-[#b2985f] bg-[#b2985f] px-10 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#a08850]"
              >
                {idioma === 'en' ? 'Begin' : 'Comenzar'}
              </button>
              <button
                type="button"
                onClick={() => { setMenuMysteriesOpen(true); setMenuSettingsOpen(false); setMenuPrayersOpen(false); setGlobalMenuOpen(true) }}
                className="text-[14px] text-[var(--rv-ink-muted)] underline transition-colors hover:text-[var(--rv-ink)]"
              >
                {idioma === 'en' ? 'Choose another set in Menu' : 'Elegir otro misterio en el Menú'}
              </button>
            </div>

            <div className="flex items-center gap-6 text-[14px] text-[var(--rv-ink-muted)]">
              <span>{idioma === 'en' ? '5 mysteries · about 20 minutes' : '5 misterios · unos 20 minutos'}</span>
              <button
                type="button"
                onClick={startSingleDecade}
                className="underline underline-offset-4 transition-colors hover:text-[var(--rv-ink)]"
              >
                {idioma === 'en' ? 'Pray just one decade · 4 min' : 'Rezar solo una decena · 4 min'}
              </button>
            </div>

          </div>
        </div>
      </div>
    ) : null}

    {/* ── Desktop End Layout ──────────────────────────────────── */}
    {screen.kind === 'done' && !useV2Ui ? (
      <div className="fixed inset-0 z-30 hidden flex-col bg-[var(--rv-paper)] md:flex">
        {/* Top bar */}
        <div className="flex flex-shrink-0 items-center justify-between border-b border-[var(--rv-border)] px-8 py-3">
          <div className="flex items-center gap-3">
            <span className="text-[20px] font-semibold text-[#b2985f]">Rosario Virtual</span>
            <span className="text-[var(--rv-border)]">|</span>
            <span className="text-[20px] text-[var(--rv-ink-muted)]">
              {idioma === 'en' ? mysteryLabelEn : mystery.label}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setGlobalMenuOpen(true)}
            className="border border-[var(--rv-ink)] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
          >
            {idioma === 'en' ? 'Menu' : 'Menú'}
          </button>
        </div>

        {/* Centred closing message */}
        <div className="flex flex-1 flex-col items-center justify-center px-12 text-center">
          <img src={cruzPng} alt="" draggable={false} className="mb-10 h-[180px] w-auto object-contain opacity-90" />
          <p className="mb-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b2985f]">
            {idioma === 'en' ? mysteryLabelEn : mystery.label}
          </p>
          <h1 className="mb-6 text-[62px] font-medium leading-[1.05] tracking-[-0.01em]">
            {idioma === 'en' ? 'The End' : 'Fin'}
          </h1>
          <p className="mb-12 max-w-[520px] text-[22px] leading-relaxed text-[var(--rv-ink-muted)]">
            {idioma === 'en'
              ? 'May the Lord grant you perseverance and peace.'
              : 'Que el Señor te conceda perseverancia y paz.'}
          </p>
          <button
            type="button"
            onClick={restart}
            className="border border-[#b2985f] bg-[#b2985f] px-10 py-3.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:bg-[#a08850]"
          >
            {idioma === 'en' ? 'Back to start' : 'Volver al inicio'}
          </button>
        </div>
      </div>
    ) : null}

    {/* ── Desktop Step Layout (3 columns) ─────────────────────── */}
    {screen.kind === 'step' && !useV2Ui ? (
      <div className="fixed inset-0 z-30 hidden flex-col bg-[var(--rv-paper)] md:flex">

        {/* Top bar */}
        <div className="flex flex-shrink-0 items-center justify-between border-b border-[var(--rv-border)] px-8 py-3">
          <div className="flex items-center gap-3">
            <span className="text-[20px] font-semibold text-[#b2985f]">
              Rosario Virtual
            </span>
            <span className="text-[var(--rv-border)]">|</span>
            <span className="text-[20px] text-[var(--rv-ink-muted)]">
              {idioma === 'en' ? mysteryLabelEn : mystery.label}
            </span>
          </div>
          <div className="flex items-center gap-4">
            {desktopCenterContent?.kind === 'sequence' ? (
              <span className="text-[13px] text-[var(--rv-ink-muted)]">
                {desktopCenterContent.current + 1} of {desktopCenterContent.total}
              </span>
            ) : null}
            <button
              type="button"
              onClick={() => setGlobalMenuOpen(true)}
              className="border border-[var(--rv-ink)] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
            >
              {idioma === 'en' ? 'Menu' : 'Menú'}
            </button>
          </div>
        </div>

        {/* Three columns */}
        <div className="flex flex-1 overflow-hidden">

          {/* ── Col 1: Context panel (mystery image + section steps) ── */}
          <div className="flex w-[480px] flex-shrink-0 flex-col overflow-y-auto border-r border-[var(--rv-border)]">
            <div className="p-8 pb-4">
              {desktopContextImage === cruzPng ? (
                <img
                  src={desktopContextImage}
                  alt=""
                  draggable={false}
                  className="mx-auto h-[320px] w-auto max-w-full object-contain"
                />
              ) : (
                <img
                  src={desktopContextImage}
                  alt=""
                  draggable={false}
                  className="w-full rounded border border-[var(--rv-border)] object-cover"
                  style={{ maxHeight: '380px', objectPosition: 'center top' }}
                />
              )}
            </div>
            <div className="px-8 pt-1 text-[11px] font-semibold uppercase tracking-[0.12em] text-[#b2985f]">
              {desktopSectionLabel}
            </div>
            {/* High-level section navigation */}
            <div className="mt-2 flex-1 px-8 pb-6">
              {[
                { label: idioma === 'en' ? 'Opening' : 'Inicio', num: null, range: [0, 1] as [number, number] },
                { label: idioma === 'en' ? "Pope's Intentions" : 'Intenciones del Papa', num: null, range: [2, 2] as [number, number] },
                { label: MYSTERY_NAMES[mystery.id][idioma][0], num: 'I', range: [3, 3] as [number, number] },
                { label: MYSTERY_NAMES[mystery.id][idioma][1], num: 'II', range: [4, 4] as [number, number] },
                { label: MYSTERY_NAMES[mystery.id][idioma][2], num: 'III', range: [5, 5] as [number, number] },
                { label: MYSTERY_NAMES[mystery.id][idioma][3], num: 'IV', range: [6, 6] as [number, number] },
                { label: MYSTERY_NAMES[mystery.id][idioma][4], num: 'V', range: [7, 7] as [number, number] },
                { label: idioma === 'en' ? 'Closing' : 'Cierre', num: null, range: [8, 11] as [number, number] },
              ].map((section, i) => {
                const si = screen.kind === 'step' ? screen.stepIndex : -1
                const isCurrent = si >= section.range[0] && si <= section.range[1]
                const isDone = si > section.range[1]
                const num = section.num
                return (
                  <div
                    key={i}
                    className={`flex items-start gap-3 border-l-2 py-3 pl-3 ${isCurrent ? 'border-[#b2985f]' : 'border-transparent'}`}
                  >
                    {num ? (
                      <span className="w-6 flex-shrink-0 text-[13px] text-[#b2985f]">{num}</span>
                    ) : (
                      <span className="w-6 flex-shrink-0" />
                    )}
                    <span className={`text-[18px] leading-snug ${
                      isCurrent ? 'font-semibold text-[var(--rv-ink)]' :
                      isDone ? 'text-[var(--rv-ink-muted)]' :
                      'text-[var(--rv-ink-muted)]'
                    }`}>
                      {section.label}
                      {isDone ? <span className="ml-1 text-[#b2985f]">✓</span> : null}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* ── Col 2: Prayer text (center) ─────────────────────── */}
          <div className="flex flex-1 flex-col overflow-hidden">
            <motion.div
              key={`desktop-step-${screen.kind === 'step' ? screen.stepIndex : 0}-${screen.kind === 'step' ? screen.sequenceIndex : 0}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: isFadingOut ? 0 : 1, y: isFadingOut ? -8 : 0 }}
              transition={{ duration: isFadingOut ? 0.3 : 0.2, ease: 'easeOut' }}
              className="flex-1 overflow-y-auto px-16 py-12"
            >

              {desktopCenterContent?.kind === 'text' ? (
                <>
                  {desktopCenterContent.stepId === 'antes-de-finalizar' ? (
                    <div className="flex flex-col gap-4 max-w-xl">
                      <h2 className="text-[36px] font-medium">{idioma === 'en' ? 'Before we finish' : 'Antes de finalizar'}</h2>
                      <hr className="border-[var(--rv-border)]" />
                      <button
                        type="button"
                        onClick={() => goToStepId('letanias')}
                        className="flex items-center justify-between rounded-xl border border-[rgba(178,152,95,0.3)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]"
                      >
                        <span className="text-[18px]">{idioma === 'en' ? 'Litany of the Virgin Mary' : 'Letanías a la Virgen María'}</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </button>
                      <button
                        type="button"
                        onClick={() => goToStepId('cierre-final')}
                        className="flex items-center justify-between rounded-xl border border-[rgba(178,152,95,0.3)] px-5 py-4 text-left hover:bg-[rgba(178,152,95,0.06)]"
                      >
                        <span className="text-[18px]">{idioma === 'en' ? 'Skip and Finish' : 'Saltear y Finalizar'}</span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M9 6l6 6-6 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                      </button>
                    </div>
                  ) : (
                    <div className="max-w-2xl">
                      <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rv-ink-muted)]">
                        {desktopSectionLabel}
                      </p>
                      {desktopCenterContent.title ? (
                        <h2 className="mb-6 text-[42px] font-medium leading-tight">
                          {desktopCenterContent.title}
                        </h2>
                      ) : null}
                      <hr className="mb-8 border-[var(--rv-border)]" />
                      {desktopCenterContent.paras.map((p, i) => (
                        <p key={i} className="mb-5 text-justify text-[20px] leading-relaxed whitespace-pre-line">
                          {p}
                        </p>
                      ))}
                    </div>
                  )}
                </>
              ) : desktopCenterContent?.kind === 'sequence' ? (
                desktopCenterContent.meditationText ? (
                  /* Contemplation-first: the mystery meditation is the focus, the
                     Hail Mary prayer supports it underneath */
                  <div className="max-w-2xl">
                    <div className="mb-7">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#b2985f]">
                        {desktopSectionLabel} · {desktopCenterContent.sequenceTitle}
                      </p>
                      {desktopCenterContent.cita ? (
                        <p className="mt-1.5 text-[15px] text-[var(--rv-rubric)]">{desktopCenterContent.cita}</p>
                      ) : null}
                    </div>
                    <p className="whitespace-pre-line text-[38px] font-medium italic leading-[1.28] text-[var(--rv-ink)]">
                      {desktopCenterContent.meditationText}
                    </p>
                    <hr className="my-9 border-[var(--rv-border)]" />
                    <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rv-ink-muted)]">
                      {desktopCenterContent.prayerName}
                    </p>
                    {desktopCenterContent.text.split('\n\n').filter(Boolean).map((p, i) => (
                      <p key={i} className="mb-5 whitespace-pre-line text-justify text-[20px] leading-relaxed text-[var(--rv-ink-muted)]">
                        {p}
                      </p>
                    ))}
                  </div>
                ) : (
                  /* Prayer-first: Our Father, Glory Be, or meditations turned off */
                  <div className="max-w-2xl">
                    <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rv-ink-muted)]">
                      {desktopSectionLabel} · {desktopCenterContent.sequenceTitle}
                    </p>
                    <h2 className={`text-[42px] font-medium leading-tight ${desktopCenterContent.cita ? 'mb-2' : 'mb-6'}`}>
                      {desktopCenterContent.prayerName}
                    </h2>
                    {desktopCenterContent.cita ? (
                      <p className="mb-6 text-[15px] text-[var(--rv-rubric)]">{desktopCenterContent.cita}</p>
                    ) : null}
                    <hr className="mb-8 border-[var(--rv-border)]" />
                    {desktopCenterContent.text.split('\n\n').filter(Boolean).map((p, i) => (
                      <p key={i} className="mb-5 whitespace-pre-line text-justify text-[20px] leading-relaxed">
                        {p}
                      </p>
                    ))}
                  </div>
                )
              ) : null}

            </motion.div>

            {/* Bottom navigation */}
            <div className="flex flex-shrink-0 items-center gap-5 border-t border-[var(--rv-border)] px-16 py-5">
              <button
                type="button"
                onClick={() => navigate(computePrev(screen))}
                className="flex items-center gap-2 border border-[var(--rv-border)] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
              >
                ← {idioma === 'en' ? 'Back' : 'Anterior'}
              </button>
              <button
                type="button"
                onClick={advance}
                className="flex items-center gap-2 border border-[#b2985f] bg-[#b2985f] px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] text-white hover:bg-[#a08850]"
              >
                {idioma === 'en' ? 'Continue' : 'Continuar'} →
              </button>
              <span className="text-[13px] text-[var(--rv-ink-muted)]">
                {idioma === 'en' ? 'or click anywhere · space' : 'o hacé click · espacio'}
              </span>
            </div>
          </div>

          {/* ── Col 3: Rosary progress graphic ────────────────────── */}
          <div className="flex w-[480px] flex-shrink-0 flex-col overflow-y-auto border-l border-[var(--rv-border)] px-10 py-8">
            <RosaryProgress
              loop={rosaryModel.loop}
              medal={rosaryModel.medal}
              tail={rosaryModel.tail}
              cross={rosaryModel.cross}
              onAdvance={advance}
              onBack={() => navigate(computePrev(screen))}
              centerEyebrow={idioma === 'en' ? mysteryLabelEn : mystery.label}
              centerLabel={
                screen.kind === 'step' && screen.stepIndex >= 3 && screen.stepIndex <= 7
                  ? MYSTERY_NAMES[mystery.id][idioma][screen.stepIndex - 3]
                  : undefined
              }
            />
          </div>

        </div>
      </div>
    ) : null}

    {/* ── Desktop Divine Mercy Layout (3 columns) ─────────────── */}
    {screen.kind === 'standalone' && screen.prayerId === 'divina-misericordia' ? (() => {
      const si = screen.stepIndex
      const t = (es: string, en: string) => (idioma === 'en' ? en : es)
      const credoEsParas =
        (activeSteps.find((s): s is Extract<typeof s, { kind: 'text' }> => s.kind === 'text' && s.id === 'credo')?.paragraphs) ?? []
      const decadeImages = [
        divinaMisericordiaHuertoJpg,
        divinaMisericordiaFlagelacionJpg,
        divinaMisericordiaCoronacionJpg,
        divinaMisericordiaCruzCuestasJpg,
        divinaMisericordiaCruzJpg,
      ]

      let sectionLabel = t('Inicio', 'Opening')
      let title = ''
      let paras: string[] = []
      let image = divinaMisericordiaJpg
      let note: string | null = null

      if (si === 0) {
        title = t('Coronilla de la Divina Misericordia', 'Chaplet of Divine Mercy')
        paras = latinPrayers ? SIGNUM_CRUCIS_PARAGRAPHS : idioma === 'en' ? SIGN_OF_CROSS_EN_PARAGRAPHS
          : ['Por la señal de la Santa Cruz, de nuestros enemigos, líbranos Señor, Dios nuestro.', 'En el nombre del Padre, del Hijo y del Espíritu Santo. Amén.']
      } else if (si === 1) {
        title = latinPrayers ? 'Credo' : t('Credo', "Apostles' Creed")
        paras = latinPrayers ? CREDO_LATIN_PARAGRAPHS : idioma === 'en' ? APOSTLES_CREED_EN_PARAGRAPHS : credoEsParas
      } else if (si === 2) {
        title = t('Ave María', 'Hail Mary')
        paras = [(latinPrayers ? AVE_MARIA_LATIN_TEXT : idioma === 'en' ? HAIL_MARY_EN_TEXT : AVE_MARIA_TEXT)]
      } else if (si === 3) {
        title = latinPrayers ? 'Glória Patri' : t('Gloria', 'Glory Be')
        paras = [latinPrayers ? GLORIA_LATIN_TEXT : idioma === 'en' ? GLORY_BE_EN_TEXT
          : 'Gloria al Padre, y al Hijo, y al Espíritu Santo.\nComo era en el principio, ahora y siempre,\npor los siglos de los siglos.\n\nAmén.']
      } else if (si >= 4 && si <= 58) {
        const beadStep = si - 4
        const decadeIdx = Math.floor(beadStep / 11)
        const beadInDecade = beadStep % 11
        sectionLabel = `${t('Decena', 'Decade')} ${['I', 'II', 'III', 'IV', 'V'][decadeIdx]}`
        if (beadInDecade === 0) {
          title = t('Padre Eterno', 'Eternal Father')
          image = divinaMisericordiaJpg
          paras = [t(
            'Padre Eterno, te ofrezco el Cuerpo y Sangre, el Alma y la Divinidad de Tu Amadísimo Hijo y Señor Nuestro Jesucristo, en propiciación de nuestros pecados y los del mundo entero.',
            'Eternal Father, I offer Thee the Body and Blood, Soul and Divinity of Thy dearly beloved Son, Our Lord Jesus Christ, in atonement for our sins and those of the whole world.',
          )]
        } else {
          title = t('Por Su Dolorosa Pasión', 'For the Sake of His Sorrowful Passion')
          image = decadeImages[decadeIdx]
          note = `${beadInDecade}/10`
          paras = [t(
            'Por Su Dolorosa Pasión, ten misericordia de nosotros y del mundo entero.',
            'For the sake of His sorrowful Passion, have mercy on us and on the whole world.',
          )]
        }
      } else if (si >= 59 && si <= 61) {
        sectionLabel = t('Cierre', 'Closing')
        title = t('Santo Dios', 'Holy God')
        note = `${si - 58}/3`
        paras = [t(
          'Santo Dios, Santo Fuerte, Santo Inmortal,\nten misericordia de nosotros y del mundo entero.',
          'Holy God, Holy Mighty One, Holy Immortal One,\nhave mercy on us and on the whole world.',
        )]
      } else if (si === 62) {
        sectionLabel = t('Cierre', 'Closing')
        title = t('Oración final', 'Closing Prayer')
        paras = [t(
          'Oh Sangre y Agua que brotasteis del Corazón de Jesús como una fuente de misericordia para nosotros, en Vos confío.',
          'O Blood and Water, which gushed forth from the Heart of Jesus as a fount of mercy for us, I trust in Thee.',
        )]
      } else {
        sectionLabel = t('Cierre', 'Closing')
        title = t('En el nombre del Padre', 'In the Name of the Father')
        paras = [t(
          'En el nombre del Padre, del Hijo y del Espíritu Santo.',
          'In the name of the Father, and of the Son, and of the Holy Spirit.',
        )]
      }

      const dmSections = [
        { label: t('Inicio', 'Opening'), num: null as string | null, range: [0, 3] as [number, number] },
        { label: t('Primera Decena', 'First Decade'), num: 'I', range: [4, 14] as [number, number] },
        { label: t('Segunda Decena', 'Second Decade'), num: 'II', range: [15, 25] as [number, number] },
        { label: t('Tercera Decena', 'Third Decade'), num: 'III', range: [26, 36] as [number, number] },
        { label: t('Cuarta Decena', 'Fourth Decade'), num: 'IV', range: [37, 47] as [number, number] },
        { label: t('Quinta Decena', 'Fifth Decade'), num: 'V', range: [48, 58] as [number, number] },
        { label: t('Cierre', 'Closing'), num: null as string | null, range: [59, 63] as [number, number] },
      ]

      return (
        <div className="fixed inset-0 z-30 hidden flex-col bg-[var(--rv-paper)] md:flex">
          {/* Top bar */}
          <div className="flex flex-shrink-0 items-center justify-between border-b border-[var(--rv-border)] px-8 py-3">
            <div className="flex items-center gap-3">
              <span className="text-[20px] font-semibold text-[#b2985f]">Rosario Virtual</span>
              <span className="text-[var(--rv-border)]">|</span>
              <span className="text-[20px] text-[var(--rv-ink-muted)]">
                {t('Coronilla de la Divina Misericordia', 'Chaplet of Divine Mercy')}
              </span>
            </div>
            <button
              type="button"
              onClick={() => setGlobalMenuOpen(true)}
              className="border border-[var(--rv-ink)] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
            >
              {t('Menú', 'Menu')}
            </button>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Col 1: context image + section nav */}
            <div className="flex w-[480px] flex-shrink-0 flex-col overflow-y-auto border-r border-[var(--rv-border)]">
              <div className="p-8 pb-4">
                <img
                  src={image}
                  alt=""
                  draggable={false}
                  className="w-full rounded border border-[var(--rv-border)] bg-white/40 object-contain"
                  style={{ maxHeight: '380px' }}
                />
              </div>
              <div className="mt-2 flex-1 px-8 pb-6">
                {dmSections.map((section, i) => {
                  const isCurrent = si >= section.range[0] && si <= section.range[1]
                  const isDone = si > section.range[1]
                  return (
                    <div
                      key={i}
                      className={`flex items-start gap-3 border-l-2 py-3 pl-3 ${isCurrent ? 'border-[#b2985f]' : 'border-transparent'}`}
                    >
                      {section.num ? (
                        <span className="w-6 flex-shrink-0 text-[13px] text-[#b2985f]">{section.num}</span>
                      ) : (
                        <span className="w-6 flex-shrink-0" />
                      )}
                      <span className={`text-[18px] leading-snug ${isCurrent ? 'font-semibold text-[var(--rv-ink)]' : 'text-[var(--rv-ink-muted)]'}`}>
                        {section.label}
                        {isDone ? <span className="ml-1 text-[#b2985f]">✓</span> : null}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Col 2: prayer text */}
            <div
              className="flex flex-1 flex-col justify-center overflow-y-auto px-16 py-10 cursor-pointer"
              onClick={advance}
            >
              <motion.div
                key={`dm-${si}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: isFadingOut ? 0 : 1, y: isFadingOut ? -8 : 0 }}
                transition={{ duration: isFadingOut ? 0.3 : 0.2, ease: 'easeOut' }}
                className="max-w-2xl"
              >
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rv-ink-muted)]">
                  {sectionLabel}
                </p>
                <h2 className="mb-2 text-[42px] font-medium leading-tight">{title}</h2>
                {note ? (
                  <p className="mb-4 text-[15px] font-semibold text-[var(--rv-rubric)]">{note}</p>
                ) : null}
                <hr className="mb-8 border-[var(--rv-border)]" />
                {paras.map((p, i) => (
                  <p key={i} className="mb-5 whitespace-pre-line text-justify text-[20px] leading-relaxed">
                    {p}
                  </p>
                ))}
              </motion.div>
            </div>

            {/* Col 3: chaplet progress graphic */}
            <div className="flex w-[480px] flex-shrink-0 flex-col overflow-y-auto border-l border-[var(--rv-border)] px-10 py-8">
              <RosaryProgress
                loop={dmModel.loop}
                medal={dmModel.medal}
                tail={dmModel.tail}
                cross={dmModel.cross}
                onAdvance={advance}
                onBack={() => navigate(computePrev(screen))}
                centerEyebrow={t('Divina Misericordia', 'Divine Mercy')}
                centerLabel={si >= 4 && si <= 58 ? sectionLabel : undefined}
              />
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="flex flex-shrink-0 items-center gap-5 border-t border-[var(--rv-border)] px-16 py-5">
            <button
              type="button"
              onClick={() => navigate(computePrev(screen))}
              className="flex items-center gap-2 border border-[var(--rv-border)] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
            >
              ← {t('Anterior', 'Back')}
            </button>
            <button
              type="button"
              onClick={advance}
              className="flex items-center gap-2 border border-[#b2985f] bg-[#b2985f] px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] text-white hover:bg-[#a08850]"
            >
              {si >= 63 ? t('Finalizar', 'Finish') : t('Continuar', 'Continue')} →
            </button>
            <span className="text-[13px] text-[var(--rv-ink-muted)]">
              {t('o hacé click · espacio', 'or click anywhere · space')}
            </span>
          </div>
        </div>
      )
    })() : null}

    {/* ── Desktop Siete Dolores Layout (3 columns) ─────────────── */}
    {screen.kind === 'standalone' && screen.prayerId === 'siete-dolores' ? (() => {
      const si = screen.stepIndex
      const dolorNums = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
      const dolorOrdinales = ['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto', 'Sexto', 'Séptimo']
      const sdImages = [
        presentacionTemploJpg,
        egiptoJpg,
        perdidoHalladoTemploJpg,
        cruzACuestasJpg,
        crucifixionJpg,
        crucifixionJpg,
        crucifixionJpg,
      ]

      let sdSectionLabel = 'Inicio'
      let sdTitle = ''
      let sdParas: string[] = []
      let sdNote: string | null = null
      let sdCita: string | null = null
      let sdResponse: string | null = null
      let sdImage = sieteDoloresJpg

      if (si === 0) {
        sdTitle = 'Rosario de los Siete Dolores'
        sdParas = ['Por la señal de la Santa Cruz, de nuestros enemigos, líbranos Señor, Dios nuestro.', 'En el nombre del Padre, del Hijo y del Espíritu Santo. Amén.']
      } else if (si === 1) {
        sdTitle = 'Oración Inicial'
        sdParas = [
          'Dios mío, te ofrezco esta corona de los dolores principales de María, para mayor gloria vuestra, y para venerar a María Santísima, meditando y compartiendo en Ella sus dolores. Alcánzame la gracia del perdón de mis culpas y una verdadera disposición para obtener las gracias prometidas a los que se ocupan en este santo ejercicio.',
        ]
      } else if (si === 2) {
        sdTitle = 'Acto de Contrición'
        sdParas = ['Señor mío, Jesucristo, me arrepiento profundamente de todos mis pecados. Humildemente suplico tu perdón y por medio de tu gracia concédeme ser verdaderamente merecedor de tu amor, por los méritos de tu Pasión y Muerte y por los dolores de tu Madre santísima.']
      } else if (si >= 3 && si <= 5) {
        sdTitle = 'Ave María'
        sdNote = `${si - 2}/3`
        sdParas = [AVE_MARIA_TEXT]
      } else if (si >= 6 && si <= 82) {
        const dolorIdx = Math.floor((si - 6) / 11)
        const prayerInDolor = (si - 6) % 11
        const dolor = SIETE_DOLORES_DATA[dolorIdx]
        sdImage = sdImages[dolorIdx]
        sdSectionLabel = `${dolorNums[dolorIdx]}° Dolor`
        if (prayerInDolor === 0) {
          sdTitle = dolor.titulo
          sdCita = dolor.cita
          sdParas = [dolor.meditacion]
        } else if (prayerInDolor === 1) {
          sdTitle = `Oración ${dolorOrdinales[dolorIdx]} Dolor`
          sdParas = [dolor.oracion]
        } else if (prayerInDolor === 2) {
          sdTitle = 'Padre Nuestro'
          sdNote = dolor.titulo
          sdParas = [latinPrayers ? PATER_NOSTER_TEXT : PADRE_NUESTRO_TEXT]
        } else if (prayerInDolor >= 3 && prayerInDolor <= 9) {
          sdTitle = 'Ave María'
          sdNote = `${prayerInDolor - 2}/7`
          sdParas = [AVE_MARIA_TEXT]
        } else {
          sdTitle = 'Invocación'
          sdParas = ['Corazón doloroso, Inmaculado y Dulcísimo de María.']
          sdResponse = 'R/ Ruega por nosotros.'
        }
      } else if (si === 83) {
        sdSectionLabel = 'Cierre'
        sdTitle = 'Oración Final'
        sdParas = ['Reina de los Mártires, cuyo corazón fue atravesado por la espada del dolor, por los dolores que sufriste en la tierra y por los méritos de los sufrimientos de tu Hijo, alcánzanos una contrición profunda de nuestras culpas, la perseverancia en el bien y la gracia de una muerte santa.']
      } else {
        sdSectionLabel = 'Cierre'
        sdTitle = 'Jaculatoria'
        sdNote = `${si - 83}/3`
        sdParas = ['María, que fuiste concebida sin pecado y sufriste por nosotros, ruega por nosotros.']
      }

      const sdMenuSections = [
        { label: 'Inicio', num: null as string | null, range: [0, 5] as [number, number] },
        { label: SIETE_DOLORES_DATA[0].titulo, num: 'I', range: [6, 16] as [number, number] },
        { label: SIETE_DOLORES_DATA[1].titulo, num: 'II', range: [17, 27] as [number, number] },
        { label: SIETE_DOLORES_DATA[2].titulo, num: 'III', range: [28, 38] as [number, number] },
        { label: SIETE_DOLORES_DATA[3].titulo, num: 'IV', range: [39, 49] as [number, number] },
        { label: SIETE_DOLORES_DATA[4].titulo, num: 'V', range: [50, 60] as [number, number] },
        { label: SIETE_DOLORES_DATA[5].titulo, num: 'VI', range: [61, 71] as [number, number] },
        { label: SIETE_DOLORES_DATA[6].titulo, num: 'VII', range: [72, 82] as [number, number] },
        { label: 'Cierre', num: null as string | null, range: [83, 86] as [number, number] },
      ]

      return (
        <div className="fixed inset-0 z-30 hidden flex-col bg-[var(--rv-paper)] md:flex">
          {/* Top bar */}
          <div className="flex flex-shrink-0 items-center justify-between border-b border-[var(--rv-border)] px-8 py-3">
            <div className="flex items-center gap-3">
              <span className="text-[20px] font-semibold text-[#b2985f]">Rosario Virtual</span>
              <span className="text-[var(--rv-border)]">|</span>
              <span className="text-[20px] text-[var(--rv-ink-muted)]">Rosario de los Siete Dolores</span>
            </div>
            <button
              type="button"
              onClick={() => setGlobalMenuOpen(true)}
              className="border border-[var(--rv-ink)] px-4 py-1 text-[11px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
            >
              Menú
            </button>
          </div>

          <div className="flex flex-1 overflow-hidden">
            {/* Col 1: image + section nav */}
            <div className="flex w-[340px] flex-shrink-0 flex-col overflow-y-auto border-r border-[var(--rv-border)]">
              <div className="p-6 pb-4">
                <img
                  src={sdImage}
                  alt=""
                  draggable={false}
                  className="w-full rounded border border-[var(--rv-border)] bg-white/40 object-cover"
                  style={{ maxHeight: '380px', objectPosition: 'center top' }}
                />
              </div>
              <div className="mt-2 flex-1 px-8 pb-6">
                {sdMenuSections.map((section, i) => {
                  const isCurrent = si >= section.range[0] && si <= section.range[1]
                  const isDone = si > section.range[1]
                  return (
                    <div
                      key={i}
                      className={`flex items-start gap-3 border-l-2 py-2 pl-3 ${isCurrent ? 'border-[#b2985f]' : 'border-transparent'}`}
                    >
                      {section.num ? (
                        <span className="w-8 flex-shrink-0 text-[13px] text-[#b2985f]">{section.num}</span>
                      ) : (
                        <span className="w-8 flex-shrink-0" />
                      )}
                      <span className={`text-[16px] leading-snug ${isCurrent ? 'font-semibold text-[var(--rv-ink)]' : 'text-[var(--rv-ink-muted)]'}`}>
                        {section.label}
                        {isDone ? <span className="ml-1 text-[#b2985f]">✓</span> : null}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Col 2: prayer text */}
            <div
              className="flex flex-1 flex-col justify-center overflow-y-auto px-16 py-10 cursor-pointer"
              onClick={advance}
            >
              <motion.div
                key={`sd-${si}`}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: isFadingOut ? 0 : 1, y: isFadingOut ? -8 : 0 }}
                transition={{ duration: isFadingOut ? 0.3 : 0.2, ease: 'easeOut' }}
                className="max-w-2xl"
              >
                <p className="mb-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[var(--rv-ink-muted)]">
                  {sdSectionLabel}
                </p>
                <h2 className={`text-[42px] font-medium leading-tight ${sdCita || sdNote ? 'mb-2' : 'mb-6'}`}>{sdTitle}</h2>
                {sdCita ? (
                  <p className="mb-6 text-[15px] text-[var(--rv-rubric)]">{sdCita}</p>
                ) : sdNote ? (
                  <p className="mb-4 text-[15px] font-semibold text-[var(--rv-rubric)]">{sdNote}</p>
                ) : null}
                <hr className="mb-8 border-[var(--rv-border)]" />
                {sdParas.map((p, i) => (
                  <p key={i} className={`mb-5 whitespace-pre-line text-justify text-[20px] leading-relaxed${si >= 6 && si <= 82 && (si - 6) % 11 === 0 ? ' italic' : ''}`}>
                    {p}
                  </p>
                ))}
                {sdResponse ? (
                  <p className="text-[20px] leading-relaxed text-[var(--rv-rubric)]">{sdResponse}</p>
                ) : null}
              </motion.div>
            </div>

            {/* Col 3: rosary bead progress graphic */}
            <div className="flex w-[480px] flex-shrink-0 flex-col overflow-y-auto border-l border-[var(--rv-border)] px-10 py-8">
              <RosaryProgress
                loop={sdModel.loop}
                medal={sdModel.medal}
                tail={sdModel.tail}
                cross={sdModel.cross}
                onAdvance={advance}
                onBack={() => navigate(computePrev(screen))}
                centerEyebrow={si >= 6 && si <= 82 ? `${dolorNums[Math.floor((si - 6) / 11)]}° Dolor` : 'Siete Dolores'}
                centerLabel={si >= 6 && si <= 82 ? SIETE_DOLORES_DATA[Math.floor((si - 6) / 11)].titulo : undefined}
                largeBeadStep={8}
                showOurFather={false}
                showMedal={false}
              />
            </div>
          </div>

          {/* Bottom navigation */}
          <div className="flex flex-shrink-0 items-center gap-5 border-t border-[var(--rv-border)] px-16 py-5">
            <button
              type="button"
              onClick={() => navigate(computePrev(screen))}
              className="flex items-center gap-2 border border-[var(--rv-border)] px-5 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] hover:bg-[rgba(26,26,26,0.05)]"
            >
              ← Anterior
            </button>
            <button
              type="button"
              onClick={advance}
              className="flex items-center gap-2 border border-[#b2985f] bg-[#b2985f] px-6 py-2.5 text-[12px] font-semibold uppercase tracking-[0.10em] text-white hover:bg-[#a08850]"
            >
              {si >= 86 ? 'Finalizar' : 'Continuar'} →
            </button>
            <span className="text-[13px] text-[var(--rv-ink-muted)]">
              o hacé click · espacio
            </span>
          </div>
        </div>
      )
    })() : null}

    <AppShell>
      <motion.div
        key={
          screen.kind === 'step'
            ? `step-${screen.stepIndex}-${screen.sequenceIndex}`
            : screen.kind
        }
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: isFadingOut ? 0 : 1, y: isFadingOut ? -8 : 0 }}
        transition={{ duration: isFadingOut ? 0.3 : 0.2, ease: 'easeOut' }}
        className="flex flex-col gap-6"
      >
          {useV2Ui && (screen.kind === 'step' || screen.kind === 'done') ? <div className="md:hidden">{renderV2Mobile()}</div> : null}

          {screen.kind === 'splash' ? (
            <Splash
              mysteryLabel={idioma === 'en' ? {
                gozosos: 'Joyful Mysteries',
                dolorosos: 'Sorrowful Mysteries',
                gloriosos: 'Glorious Mysteries',
                luminosos: 'Luminous Mysteries',
              }[mystery.id] : mystery.label}
              mysteryDays={idioma === 'en' ? {
                gozosos: 'Mondays and Saturdays',
                dolorosos: 'Tuesdays and Fridays',
                gloriosos: 'Wednesdays and Sundays',
                luminosos: 'Thursdays',
              }[mystery.id] : mystery.days}
              coverImg={{
                gloriosos: misteriosGloriososJpg,
                dolorosos: misteriosDolorososJpg,
                gozosos: misteriosGozososJpg,
                luminosos: misteriosLuminososJpg,
              }[mystery.id]}
              onStart={advance}
              onStartSingleDecade={startSingleDecade}
              onSelectMystery={(id: MysteryId) => {
                setMystery(MYSTERIES[id])
                setIsManuallySelected(true)
              }}
              isManuallySelected={isManuallySelected}
              onStandalonePrayer={(prayerId) => {
                navigate({ kind: 'standalone', prayerId, stepIndex: 0 })
              }}
              showMeditaciones={showMeditaciones}
              onToggleMeditaciones={() => setShowMeditaciones(v => !v)}
              idioma={idioma}
              onSetIdioma={setIdioma}
              latinPrayers={latinPrayers}
              onToggleLatinPrayers={() => setLatinPrayers(v => !v)}
            />
          ) : null}

          {screen.kind === 'step' && !useV2Ui ? (
            <>
              {(() => {
                const step = activeSteps[screen.stepIndex]
                if (!step) return null

                if (step.kind === 'text') {
                  const showCrossGlow = step.id === 'credo'
                  const crossSize =
                    step.id === 'inicio' ||
                    step.id === 'credo' ||
                    step.id === 'la-salve' ||
                    step.id === 'cierre-final'
                      ? 'large'
                      : 'small'
                  const crossMark =
                    step.id === 'inicio' ||
                    step.id === 'credo' ||
                    step.id === 'la-salve' ||
                    step.id === 'cierre-final' ? (
                      <CrossIcon glow={showCrossGlow} size={crossSize} />
                    ) : undefined

                  const isAntesDeFinalizar = step.id === 'antes-de-finalizar'
                  const isLetanias = step.id === 'letanias'
                  const isCierreFinal = step.id === 'cierre-final'

                  return (
                    <>
                      <PrayerCard
                        title={
                          step.id === 'credo' && latinPrayers ? 'Credo'
                          : step.id === 'credo' && idioma === 'en' ? "Apostles' Creed"
                          : step.id === 'la-salve' && idioma === 'en' ? 'Hail Holy Queen'
                          : step.title
                        }
                        mark={crossMark}
                        onAdvance={isAntesDeFinalizar || isLetanias || isCierreFinal ? undefined : advance}
                      menuSlot={inCardHamburger}
                      >
                      {isAntesDeFinalizar ? (
                        <>
                          <button
                            type="button"
                            className="mt-2 flex w-full items-center justify-between rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3 text-left"
                            onClick={(e) => {
                              e.stopPropagation()
                              goToStepId('letanias')
                            }}
                          >
                            <span className="text-[0.98rem] text-[rgba(26,26,26,0.78)]">
                              {idioma === 'en' ? 'Litany of the Virgin Mary' : 'Letanias a Virgen Maria'}
                            </span>
                            <span className="text-[rgba(26,26,26,0.38)]" aria-hidden="true">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                  d="M9 6l6 6-6 6"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </button>

                          <button
                            type="button"
                            className="mt-3 flex w-full items-center justify-between rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3 text-left"
                            onClick={(e) => {
                              e.stopPropagation()
                              goToStepId('cierre-final')
                            }}
                          >
                            <span className="text-[0.98rem] text-[rgba(26,26,26,0.78)]">
                              {idioma === 'en' ? 'Skip and Finish' : 'Saltear y Finalizar'}
                            </span>
                            <span className="text-[rgba(26,26,26,0.38)]" aria-hidden="true">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path
                                  d="M9 6l6 6-6 6"
                                  stroke="currentColor"
                                  strokeWidth="2"
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                />
                              </svg>
                            </span>
                          </button>
                        </>
                      ) : (
                        (latinPrayers && step.id === 'inicio' ? SIGNUM_CRUCIS_PARAGRAPHS
                          : idioma === 'en' && step.id === 'inicio' ? SIGN_OF_CROSS_EN_PARAGRAPHS
                          : latinPrayers && step.id === 'credo' ? CREDO_LATIN_PARAGRAPHS
                          : idioma === 'en' && step.id === 'credo' ? APOSTLES_CREED_EN_PARAGRAPHS
                          : step.paragraphs
                        ).map((p: string) => (
                          <p
                            key={p}
                            className={
                              p === 'Jesús dice: recen así...'
                                ? 'text-center text-[1.02rem] text-[var(--rv-rubric)]'
                                : 'whitespace-pre-line [font-size:var(--rv-prayer-size)]'
                            }
                          >
                            {p}
                          </p>
                        ))
                      )}
                      </PrayerCard>
                    </>
                  )
                }

                const item = step.sequence.items[screen.sequenceIndex]
                const rubricLine = (() => {
                  if (step.id === 'intenciones-del-papa') {
                    if (item?.id === 'avemaria-1') return '1/3'
                    if (item?.id === 'avemaria-2') return '2/3'
                    if (item?.id === 'avemaria-3') return '3/3'
                    return null
                  }
                  if (step.id === 'letanias') {
                    return `${screen.sequenceIndex + 1}/${step.sequence.items.length}`
                  }
                  if (step.id.includes('misterio')) {
                    if (item?.id === 'padre-nuestro') return idioma === 'en' ? 'Jesus says: pray thus...' : step.sequence.intro
                    return null
                  }
                  return step.sequence.intro
                })()

                const isIntencionesDelPapa = step.id === 'intenciones-del-papa'
                const isLetanias = step.id === 'letanias'
                const isMisterio = step.id.includes('misterio')
                const isAveMariaMisterio = isMisterio && !!item?.id?.startsWith('avemaria-')
                const isPadreNuestroMisterio = isMisterio && item?.id === 'padre-nuestro'

                const isAveMariaExpandable =
                  isAveMariaMisterio ||
                  (isIntencionesDelPapa && !!item?.id?.startsWith('avemaria-'))
                const isPadreNuestroExpandable =
                  isPadreNuestroMisterio ||
                  (isIntencionesDelPapa && item?.id === 'padre-nuestro')

                const mysteryHeader = (() => {
                  if (!isMisterio) return null
                  const titlesEs = {
                    gloriosos: {
                      1: 'Resurrección de Jesús',
                      2: 'Ascensión del Señor',
                      3: 'Pentecostés',
                      4: 'La Asunción de María al Cielo',
                      5: 'La Coronación de María en el Cielo',
                    },
                    dolorosos: {
                      1: 'La Oración de Jesús en el Huerto',
                      2: 'La Flagelación del Señor',
                      3: 'La Coronación de Espinas',
                      4: 'Jesús con la Cruz a Cuestas',
                      5: 'La Crucifixión y Muerte del Señor',
                    },
                    gozosos: {
                      1: 'La Anunciación del Ángel a María',
                      2: 'La Visitación de María a su Prima Isabel',
                      3: 'El Nacimiento del Hijo de Dios',
                      4: 'La Presentación de Jesús en el Templo',
                      5: 'El Niño Jesús Perdido y Hallado en el Templo',
                    },
                    luminosos: {
                      1: 'El Bautismo de Jesús en el Jordán',
                      2: 'Las Bodas de Caná',
                      3: 'El Anuncio del Reino de Dios',
                      4: 'La Transfiguración del Señor',
                      5: 'La Institución de la Eucaristía',
                    },
                  }
                  const titlesEn = {
                    gloriosos: {
                      1: 'The Resurrection of Jesus',
                      2: 'The Ascension of the Lord',
                      3: 'Pentecost',
                      4: 'The Assumption of Mary into Heaven',
                      5: 'The Coronation of Mary in Heaven',
                    },
                    dolorosos: {
                      1: 'The Agony in the Garden',
                      2: 'The Scourging at the Pillar',
                      3: 'The Crowning with Thorns',
                      4: 'Jesus Carries His Cross',
                      5: 'The Crucifixion and Death of the Lord',
                    },
                    gozosos: {
                      1: 'The Annunciation of the Angel to Mary',
                      2: 'The Visitation of Mary to her Cousin Elizabeth',
                      3: 'The Birth of the Son of God',
                      4: 'The Presentation of Jesus in the Temple',
                      5: 'The Finding of Jesus in the Temple',
                    },
                    luminosos: {
                      1: 'The Baptism of Jesus in the Jordan',
                      2: 'The Wedding at Cana',
                      3: 'The Proclamation of the Kingdom of God',
                      4: 'The Transfiguration of the Lord',
                      5: 'The Institution of the Eucharist',
                    },
                  }
                  const titles = idioma === 'en' ? titlesEn : titlesEs
                  const images: Record<string, Record<number, string>> = {
                    gloriosos: {
                      1: resurreccionJpg,
                      2: ascencionJpg,
                      3: pentecostesJpg,
                      4: asuncionVirgenJpg,
                      5: coronacionVirgenJpg,
                    },
                    dolorosos: {
                      1: oracionHuertoJpg,
                      2: flagelacionJpg,
                      3: coronacionJpg,
                      4: cruzACuestasJpg,
                      5: crucifixionJpg,
                    },
                    gozosos: {
                      1: anunciacionJpg,
                      2: visitaJpg,
                      3: nacimientoJpg,
                      4: presentacionTemploJpg,
                      5: perdidoHalladoTemploJpg,
                    },
                    luminosos: {
                      1: bautismoJpg,
                      2: bodasDeCanaJpg,
                      3: reinoDiosJpg,
                      4: transfiguracionJpg,
                      5: eucaristiaJpg,
                    },
                  }
                  const mysteryNum = step.id === 'primer-misterio' ? 1
                    : step.id === 'segundo-misterio' ? 2
                    : step.id === 'tercer-misterio' ? 3
                    : step.id === 'cuarto-misterio' ? 4
                    : step.id === 'quinto-misterio' ? 5 : 0
                  if (mysteryNum === 0) return null
                  const labelsEs = ['', 'Primer Misterio', 'Segundo Misterio', 'Tercer Misterio', 'Cuarto Misterio', 'Quinto Misterio']
                  const labelsEn = ['', 'First Mystery', 'Second Mystery', 'Third Mystery', 'Fourth Mystery', 'Fifth Mystery']
                  const labels = idioma === 'en' ? labelsEn : labelsEs
                  return {
                    label: labels[mysteryNum],
                    title: titles[mystery.id]?.[mysteryNum as 1|2|3|4|5] ?? '',
                    imgSrc: images[mystery.id]?.[mysteryNum] ?? misteriosGloriososJpg,
                    cita: CITAS_BIBLICAS[mystery.id]?.[mysteryNum] ?? '',
                  }
                })()

                const meditationText = (() => {
                  if (!isAveMariaMisterio) return null
                  const match = item?.id?.match(/avemaria-(\d+)/)
                  const idx = match?.[1] ? Number(match[1]) : NaN
                  if (!Number.isFinite(idx) || idx < 1) return null
                  const meditacionesEs: Record<string, Record<number, string[]>> = {
                    gloriosos: {
                      1: PRIMER_MISTERIO_MEDITACIONES,
                      2: SEGUNDO_MISTERIO_MEDITACIONES,
                      3: TERCER_MISTERIO_MEDITACIONES,
                      4: CUARTO_MISTERIO_MEDITACIONES,
                      5: QUINTO_MISTERIO_MEDITACIONES,
                    },
                    dolorosos: {
                      1: DOLOROSO_1_MEDITACIONES,
                      2: DOLOROSO_2_MEDITACIONES,
                      3: DOLOROSO_3_MEDITACIONES,
                      4: DOLOROSO_4_MEDITACIONES,
                      5: DOLOROSO_5_MEDITACIONES,
                    },
                    gozosos: {
                      1: GOZOSO_1_MEDITACIONES,
                      2: GOZOSO_2_MEDITACIONES,
                      3: GOZOSO_3_MEDITACIONES,
                      4: GOZOSO_4_MEDITACIONES,
                      5: GOZOSO_5_MEDITACIONES,
                    },
                    luminosos: {
                      1: LUMINOSO_1_MEDITACIONES,
                      2: LUMINOSO_2_MEDITACIONES,
                      3: LUMINOSO_3_MEDITACIONES,
                      4: LUMINOSO_4_MEDITACIONES,
                      5: LUMINOSO_5_MEDITACIONES,
                    },
                  }
                  const meditacionesEn: Record<string, Record<number, string[]>> = {
                    gloriosos: {
                      1: GLORIOUS_1_EN_MEDITACIONES,
                      2: GLORIOUS_2_EN_MEDITACIONES,
                      3: GLORIOUS_3_EN_MEDITACIONES,
                      4: GLORIOUS_4_EN_MEDITACIONES,
                      5: GLORIOUS_5_EN_MEDITACIONES,
                    },
                    dolorosos: {
                      1: SORROWFUL_1_EN_MEDITACIONES,
                      2: SORROWFUL_2_EN_MEDITACIONES,
                      3: SORROWFUL_3_EN_MEDITACIONES,
                      4: SORROWFUL_4_EN_MEDITACIONES,
                      5: SORROWFUL_5_EN_MEDITACIONES,
                    },
                    gozosos: {
                      1: JOYFUL_1_EN_MEDITACIONES,
                      2: JOYFUL_2_EN_MEDITACIONES,
                      3: JOYFUL_3_EN_MEDITACIONES,
                      4: JOYFUL_4_EN_MEDITACIONES,
                      5: JOYFUL_5_EN_MEDITACIONES,
                    },
                    luminosos: {
                      1: LUMINOUS_1_EN_MEDITACIONES,
                      2: LUMINOUS_2_EN_MEDITACIONES,
                      3: LUMINOUS_3_EN_MEDITACIONES,
                      4: LUMINOUS_4_EN_MEDITACIONES,
                      5: LUMINOUS_5_EN_MEDITACIONES,
                    },
                  }
                  const meditaciones = idioma === 'en' ? meditacionesEn : meditacionesEs
                  const mysteryNum = step.id === 'primer-misterio' ? 1
                    : step.id === 'segundo-misterio' ? 2
                    : step.id === 'tercer-misterio' ? 3
                    : step.id === 'cuarto-misterio' ? 4
                    : step.id === 'quinto-misterio' ? 5 : 0
                  if (mysteryNum === 0) return null
                  const arr = meditaciones[mystery.id]?.[mysteryNum]
                  if (!arr || idx > arr.length) return null
                  return arr[idx - 1]
                })()
                return (
                  <>
                    <PrayerCard
                      title={isMisterio ? undefined
                        : step.id === 'letanias' && idioma === 'en' ? letaniasVirgenEn.title
                        : step.id === 'intenciones-del-papa' && idioma === 'en' ? "Pope's Intentions"
                        : step.sequence.title}
                      onAdvance={advance}
                    menuSlot={inCardHamburger}
                    >
                      {mysteryHeader ? (
                        <div className="text-center">
                          <div className="text-xl font-medium tracking-wide text-[#b2985f]">
                            {mysteryHeader.label}
                          </div>
                          <div className="mt-1 text-3xl font-medium tracking-wide text-[var(--rv-ink)]">
                            {mysteryHeader.title}
                          </div>
                          {mysteryHeader.cita ? (
                            <div className="mt-1 text-[var(--rv-rubric)]">
                              {mysteryHeader.cita}
                            </div>
                          ) : null}
                          <div className="mt-4 flex justify-center">
                            <img
                              src={mysteryHeader.imgSrc}
                              alt=""
                              className="h-auto max-h-80 w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                              draggable={false}
                            />
                          </div>
                        </div>
                      ) : null}

                      {isIntencionesDelPapa ? (
                        <div className="mt-1 flex justify-center">
                          <img
                            src={banderaVaticanoJpg}
                            alt=""
                            className="h-auto max-h-80 w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                            draggable={false}
                          />
                        </div>
                      ) : null}

                      {rubricLine ? (
                        <p className="text-center text-[1.02rem] text-[var(--rv-rubric)]">
                          {rubricLine}
                        </p>
                      ) : null}

                      {isAveMariaExpandable ? (
                        <>
                          {isAveMariaMisterio && meditationText && showMeditaciones ? (
                            <p className="text-left text-[28px] italic whitespace-pre-line">
                              {meditationText}
                            </p>
                          ) : null}
                          <div
                            className="mt-4 rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3"
                            onClick={(e) => {
                              e.stopPropagation()
                              setShowPrayerExpanded((v) => !v)
                            }}
                          >
                            <div className="flex w-full items-center justify-between text-left cursor-pointer">
                              <span className="[font-size:var(--rv-prayer-size)] font-bold text-[rgba(26,26,26,0.78)]">{idioma === 'en' ? 'Hail Mary' : 'Avemaría'}</span>
                              <span
                                className={
                                  'text-[rgba(26,26,26,0.38)] transition-transform duration-200 ' +
                                  (showPrayerExpanded ? 'rotate-180' : '')
                                }
                                aria-hidden="true"
                              >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path
                                    d="M6 9l6 6 6-6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            </div>
                            {showPrayerExpanded ? (
                              <>
                                <div className="my-3 border-t border-[rgba(178,152,95,0.2)]" />
                                <div className="[font-size:var(--rv-prayer-size)]">
                                  <p className="whitespace-pre-line">{(latinPrayers ? AVE_MARIA_LATIN_TEXT : idioma === 'en' ? HAIL_MARY_EN_TEXT : AVE_MARIA_TEXT).replace(/\s*Am[eé]n\.?$/i, '')}</p>
                                  <p className="text-right mt-1">{latinPrayers || idioma === 'en' ? 'Amen.' : 'Amén.'}</p>
                                </div>
                              </>
                            ) : null}
                          </div>
                        </>
                      ) : isPadreNuestroExpandable ? (
                        <>
                          <div
                            className="mt-4 rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3"
                            onClick={(e) => {
                              e.stopPropagation()
                              setShowPrayerExpanded((v) => !v)
                            }}
                          >
                            <div className="flex w-full items-center justify-between text-left cursor-pointer">
                              <span className="[font-size:var(--rv-prayer-size)] font-bold text-[rgba(26,26,26,0.78)]">{idioma === 'en' ? 'Our Father' : 'Padre Nuestro'}</span>
                              <span
                                className={
                                  'text-[rgba(26,26,26,0.38)] transition-transform duration-200 ' +
                                  (showPrayerExpanded ? 'rotate-180' : '')
                                }
                                aria-hidden="true"
                              >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                  <path
                                    d="M6 9l6 6 6-6"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                  />
                                </svg>
                              </span>
                            </div>
                            {showPrayerExpanded ? (
                              <>
                                <div className="my-3 border-t border-[rgba(178,152,95,0.2)]" />
                                <p className="text-right whitespace-pre-line [font-size:var(--rv-prayer-size)]">{prayerText(item?.id, item?.text)}</p>
                              </>
                            ) : null}
                          </div>
                        </>
                      ) : isLetanias ? (
                        <div className="space-y-4">
                          {(() => {
                            const letaniaItem = idioma === 'en' ? letaniasVirgenEn.items[screen.sequenceIndex] : item
                            return (
                              <>
                                {letaniaItem?.response ? (
                                  <p className="text-left [font-size:var(--rv-prayer-size)] text-[var(--rv-rubric)]">
                                    {idioma === 'en' ? 'Respond to each line:' : 'Responder a cada línea:'}<br/>
                                    <span className="font-bold">"{letaniaItem.response}"</span>
                                  </p>
                                ) : null}
                                <p className="text-left whitespace-pre-line [font-size:var(--rv-prayer-size)] text-[var(--rv-ink)]">{letaniaItem?.text}</p>
                              </>
                            )
                          })()}
                        </div>
                      ) : (
                        <p className="text-center whitespace-pre-line [font-size:var(--rv-prayer-size)]">{prayerText(item?.id, item?.text)}</p>
                      )}
                    </PrayerCard>
                  </>
                )
              })()}
            </>
          ) : null}

          {screen.kind === 'done' && !useV2Ui ? (
            <>
              <PrayerCard title={idioma === 'en' ? 'The End' : 'Fin'} menuSlot={inCardHamburger}>
                <p className="text-center">
                  {idioma === 'en'
                    ? 'May the Lord grant you perseverance and peace.'
                    : 'Que el Señor te conceda perseverancia y paz.'}
                </p>
              </PrayerCard>
            </>
          ) : null}

          {screen.kind === 'standalone' ? (
            <>
              {screen.prayerId === 'divina-misericordia' ? (
                screen.stepIndex === 0 ? (
                  <PrayerCard
                    title={idioma === 'en' ? 'Chaplet of Divine Mercy' : 'Coronilla de la Divina Misericordia'}
                    onAdvance={advance}
                  menuSlot={inCardHamburger}
                  >
                    <img
                      src={divinaMisericordiaJpg}
                      alt={idioma === 'en' ? 'Divine Mercy' : 'Divina Misericordia'}
                      className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                      draggable={false}
                    />
                    <p className="whitespace-pre-line text-center [font-size:var(--rv-prayer-size)]">
                      {latinPrayers
                        ? SIGNUM_CRUCIS_PARAGRAPHS.join('\n\n')
                        : idioma === 'en'
                        ? SIGN_OF_CROSS_EN_PARAGRAPHS.join('\n\n')
                        : 'Por la señal de la Santa Cruz, de nuestros enemigos, líbranos Señor, Dios nuestro.\n\nEn el nombre del Padre, del Hijo y del Espíritu Santo. Amén.'}
                    </p>
                  </PrayerCard>
                ) : screen.stepIndex === 1 ? (
                  (() => {
                    const credoStep = activeSteps.find(
                      (s): s is Extract<typeof s, { kind: 'text' }> =>
                        s.kind === 'text' && s.id === 'credo',
                    )
                    return (
                      <PrayerCard
                        title={latinPrayers ? 'Credo' : idioma === 'en' ? "Apostles' Creed" : 'Credo'}
                        mark={<CrossIcon glow size="large" />}
                        onAdvance={advance}
                      menuSlot={inCardHamburger}
                      >
                        {(latinPrayers ? CREDO_LATIN_PARAGRAPHS : idioma === 'en' ? APOSTLES_CREED_EN_PARAGRAPHS : credoStep?.paragraphs ?? []).map((p) => (
                          <p key={p} className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                            {p}
                          </p>
                        ))}
                      </PrayerCard>
                    )
                  })()
                ) : screen.stepIndex === 2 ? (
                  <PrayerCard
                    title={idioma === 'en' ? 'Hail Mary' : 'Ave María'}
                    mark={<CrossIcon glow size="large" />}
                    onAdvance={advance}
                  menuSlot={inCardHamburger}
                  >
                    <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                      {(latinPrayers ? AVE_MARIA_LATIN_TEXT : idioma === 'en' ? HAIL_MARY_EN_TEXT : AVE_MARIA_TEXT).replace(/\s*Am[eé]n\.?$/i, '')}
                    </p>
                    <p className="text-right [font-size:var(--rv-prayer-size)]">{latinPrayers || idioma === 'en' ? 'Amen.' : 'Amén.'}</p>
                  </PrayerCard>
                ) : screen.stepIndex === 3 ? (
                  <PrayerCard
                    title={latinPrayers ? 'Glória Patri' : idioma === 'en' ? 'Glory Be' : 'Gloria'}
                    mark={<CrossIcon glow size="large" />}
                    onAdvance={advance}
                  menuSlot={inCardHamburger}
                  >
                    <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                      {latinPrayers
                        ? GLORIA_LATIN_TEXT.replace(/\nAmen$/, '')
                        : idioma === 'en'
                        ? GLORY_BE_EN_TEXT.replace(/\nAmen$/, '')
                        : 'Gloria al Padre, y al Hijo, y al Espíritu Santo. Como era en el principio, ahora y siempre, por los siglos de los siglos.'}
                    </p>
                    <p className="text-right [font-size:var(--rv-prayer-size)]">{latinPrayers || idioma === 'en' ? 'Amen.' : 'Amén.'}</p>
                  </PrayerCard>
                ) : screen.stepIndex >= 59 && screen.stepIndex <= 61 ? (
                  <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                    <img
                      src={divinaMisericordiaJpg}
                      alt="Divina Misericordia"
                      className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                      draggable={false}
                    />
                    <p className="text-center text-[var(--rv-rubric)] text-[18px]">
                      {`${screen.stepIndex - 58}/3`}
                    </p>
                    <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                      {idioma === 'en'
                        ? `Holy God, Holy Mighty One, Holy Immortal One,\nhave mercy on us and on the whole world.`
                        : `Santo Dios, Santo Fuerte, Santo Inmortal,\nten misericordia de nosotros y del mundo entero.`}
                    </p>
                  </PrayerCard>
                ) : screen.stepIndex === 62 ? (
                  <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                    <img
                      src={divinaMisericordiaJpg}
                      alt="Divina Misericordia"
                      className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                      draggable={false}
                    />
                    <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                      {idioma === 'en'
                        ? 'O Blood and Water, which gushed forth from the Heart of Jesus as a fount of mercy for us, I trust in Thee.'
                        : 'Oh Sangre y Agua que brotasteis del Corazón de Jesús como una fuente de misericordia para nosotros, en Vos confío.'}
                    </p>
                  </PrayerCard>
                ) : screen.stepIndex === 63 ? (
                  <PrayerCard
                    mark={<CrossIcon glow size="large" />}
                    onAdvance={advance}
                  menuSlot={inCardHamburger}
                  >
                    <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                      {idioma === 'en'
                        ? 'In the name of the Father, and of the Son, and of the Holy Spirit.'
                        : 'En el nombre del Padre, del Hijo y del Espíritu Santo.'}
                    </p>
                  </PrayerCard>
                ) : (() => {
                  const beadStep = screen.stepIndex - 4
                  const decadeIdx = Math.floor(beadStep / 11)
                  const beadInDecade = beadStep % 11
                  const decadeImages = [
                    divinaMisericordiaHuertoJpg,
                    divinaMisericordiaFlagelacionJpg,
                    divinaMisericordiaCoronacionJpg,
                    divinaMisericordiaCruzCuestasJpg,
                    divinaMisericordiaCruzJpg,
                  ]
                  const decadeAlts = [
                    'Jesús en el huerto',
                    'La flagelación',
                    'La coronación de espinas',
                    'Jesús con la cruz a cuestas',
                    'Jesús en la cruz',
                  ]
                  if (beadInDecade === 0) {
                    return (
                      <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                        <img
                          src={divinaMisericordiaJpg}
                          alt="Divina Misericordia"
                          className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                          draggable={false}
                        />
                        <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                          {idioma === 'en'
                            ? 'Eternal Father, I offer Thee the Body and Blood, Soul and Divinity of Thy dearly beloved Son, Our Lord Jesus Christ, in atonement for our sins and those of the whole world.'
                            : 'Padre Eterno, te ofrezco el Cuerpo y Sangre, el Alma y la Divinidad de Tu Amadísimo Hijo y Señor Nuestro Jesucristo, en propiciación de nuestros pecados y los del mundo entero.'}
                        </p>
                      </PrayerCard>
                    )
                  }
                  return (
                    <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                      <img
                        src={decadeImages[decadeIdx]}
                        alt={decadeAlts[decadeIdx]}
                        className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                        draggable={false}
                      />
                      <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                        {idioma === 'en'
                          ? 'For the sake of His sorrowful Passion, have mercy on us and on the whole world.'
                          : 'Por Su Dolorosa Pasión, ten misericordia de nosotros y del mundo entero.'}
                      </p>
                    </PrayerCard>
                  )
                })()
              ) : screen.prayerId === 'siete-dolores' ? (
                (() => {
                  const si = screen.stepIndex
                  const dolorNums = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII']
                  const dolorOrdinales = ['Primer', 'Segundo', 'Tercer', 'Cuarto', 'Quinto', 'Sexto', 'Séptimo']
                  const sdImages = [
                    presentacionTemploJpg,
                    nacimientoJpg,
                    perdidoHalladoTemploJpg,
                    cruzACuestasJpg,
                    crucifixionJpg,
                    crucifixionJpg,
                    crucifixionJpg,
                  ]

                  if (si === 0) {
                    return (
                      <PrayerCard
                        title="Rosario de los Siete Dolores"
                        onAdvance={advance}
                        menuSlot={inCardHamburger}
                      >
                        <img
                          src={sieteDoloresJpg}
                          alt="Siete Dolores"
                          className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                          draggable={false}
                        />
                        <p className="whitespace-pre-line text-center [font-size:var(--rv-prayer-size)]">
                          {'Por la señal de la Santa Cruz, de nuestros enemigos, líbranos Señor, Dios nuestro.\n\nEn el nombre del Padre, del Hijo y del Espíritu Santo. Amén.'}
                        </p>
                      </PrayerCard>
                    )
                  }
                  if (si === 1) {
                    return (
                      <PrayerCard
                        title="Oración Inicial"
                        onAdvance={advance}
                        menuSlot={inCardHamburger}
                      >
                        <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                          {'Dios mío, te ofrezco esta corona de los dolores principales de María, para mayor gloria vuestra, y para venerar a María Santísima, meditando y compartiendo en Ella sus dolores. Alcánzame la gracia del perdón de mis culpas y una verdadera disposición para obtener las gracias prometidas a los que se ocupan en este santo ejercicio.'}
                        </p>
                      </PrayerCard>
                    )
                  }
                  if (si === 2) {
                    return (
                      <PrayerCard title="Acto de Contrición" onAdvance={advance} menuSlot={inCardHamburger}>
                        <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                          {'Señor mío, Jesucristo, me arrepiento profundamente de todos mis pecados. Humildemente suplico tu perdón y por medio de tu gracia concédeme ser verdaderamente merecedor de tu amor, por los méritos de tu Pasión y Muerte y por los dolores de tu Madre santísima.'}
                        </p>
                      </PrayerCard>
                    )
                  }
                  if (si >= 3 && si <= 5) {
                    return (
                      <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                        <p className="text-center text-[1.02rem] text-[var(--rv-rubric)]">{si - 2}/3</p>
                        <div
                          className="mt-4 rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3"
                          onClick={(e) => { e.stopPropagation(); setShowPrayerExpanded((v) => !v) }}
                        >
                          <div className="flex w-full items-center justify-between text-left cursor-pointer">
                            <span className="[font-size:var(--rv-prayer-size)] font-bold text-[rgba(26,26,26,0.78)]">Avemaría</span>
                            <span className={'text-[rgba(26,26,26,0.38)] transition-transform duration-200 ' + (showPrayerExpanded ? 'rotate-180' : '')} aria-hidden="true">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </span>
                          </div>
                          {showPrayerExpanded ? (
                            <>
                              <div className="my-3 border-t border-[rgba(178,152,95,0.2)]" />
                              <div className="[font-size:var(--rv-prayer-size)]">
                                <p className="whitespace-pre-line">{AVE_MARIA_TEXT.replace(/\s*Amén\.?$/i, '')}</p>
                                <p className="text-right mt-1">Amén.</p>
                              </div>
                            </>
                          ) : null}
                        </div>
                      </PrayerCard>
                    )
                  }
                  if (si === 83) {
                    return (
                      <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                        <img
                          src={sieteDoloresJpg}
                          alt="Siete Dolores"
                          className="w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                          draggable={false}
                        />
                        <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                          {'Reina de los Mártires, cuyo corazón fue atravesado por la espada del dolor, por los dolores que sufriste en la tierra y por los méritos de los sufrimientos de tu Hijo, alcánzanos una contrición profunda de nuestras culpas, la perseverancia en el bien y la gracia de una muerte santa.'}
                        </p>
                      </PrayerCard>
                    )
                  }
                  if (si >= 84 && si <= 86) {
                    return (
                      <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                        <p className="text-center text-[var(--rv-rubric)] text-[18px]">{`${si - 83}/3`}</p>
                        <p className="whitespace-pre-line text-center [font-size:var(--rv-prayer-size)]">
                          {'María, que fuiste concebida sin pecado y sufriste por nosotros, ruega por nosotros.'}
                        </p>
                      </PrayerCard>
                    )
                  }
                  // Dolor steps (si 6..82)
                  const dolorIdx = Math.floor((si - 6) / 11)
                  const prayerInDolor = (si - 6) % 11
                  const dolor = SIETE_DOLORES_DATA[dolorIdx]

                  if (prayerInDolor === 0) {
                    return (
                      <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                        <div className="text-center">
                          <div className="text-xl font-medium tracking-wide text-[#b2985f]">
                            {dolorNums[dolorIdx]}° Dolor
                          </div>
                          <div className="mt-1 text-3xl font-medium tracking-wide text-[var(--rv-ink)]">
                            {dolor.titulo}
                          </div>
                          <div className="mt-1 text-[var(--rv-rubric)]">{dolor.cita}</div>
                          <div className="mt-4 flex justify-center">
                            <img
                              src={sdImages[dolorIdx]}
                              alt={dolor.titulo}
                              className="h-auto max-h-80 w-full rounded-xl border border-[var(--rv-border)] bg-white/40 object-contain"
                              draggable={false}
                            />
                          </div>
                        </div>
                        <p className="mt-4 text-center italic [font-size:var(--rv-prayer-size)]">{dolor.meditacion}</p>
                      </PrayerCard>
                    )
                  }
                  if (prayerInDolor === 1) {
                    return (
                      <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                        <p className="text-center text-[1.02rem] font-semibold text-[var(--rv-rubric)]">{`Oración ${dolorOrdinales[dolorIdx]} Dolor`}</p>
                        <p className="mt-2 whitespace-pre-line [font-size:var(--rv-prayer-size)]">{dolor.oracion}</p>
                      </PrayerCard>
                    )
                  }
                  if (prayerInDolor === 2) {
                    return (
                      <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                        <p className="text-center text-[1.02rem] text-[var(--rv-rubric)]">{dolor.titulo}</p>
                        <p className="whitespace-pre-line [font-size:var(--rv-prayer-size)]">{latinPrayers ? PATER_NOSTER_TEXT : PADRE_NUESTRO_TEXT}</p>
                      </PrayerCard>
                    )
                  }
                  if (prayerInDolor >= 3 && prayerInDolor <= 9) {
                    const aveNum = prayerInDolor - 2
                    return (
                      <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                        <p className="text-center text-[1.02rem] text-[var(--rv-rubric)]">{aveNum}/7</p>
                        <div
                          className="mt-4 rounded-xl border border-[rgba(178,152,95,0.16)] bg-[rgba(178,152,95,0.06)] px-4 py-3"
                          onClick={(e) => { e.stopPropagation(); setShowPrayerExpanded((v) => !v) }}
                        >
                          <div className="flex w-full items-center justify-between text-left cursor-pointer">
                            <span className="[font-size:var(--rv-prayer-size)] font-bold text-[rgba(26,26,26,0.78)]">Avemaría</span>
                            <span className={'text-[rgba(26,26,26,0.38)] transition-transform duration-200 ' + (showPrayerExpanded ? 'rotate-180' : '')} aria-hidden="true">
                              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"><path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                            </span>
                          </div>
                          {showPrayerExpanded ? (
                            <>
                              <div className="my-3 border-t border-[rgba(178,152,95,0.2)]" />
                              <div className="[font-size:var(--rv-prayer-size)]">
                                <p className="whitespace-pre-line">{AVE_MARIA_TEXT.replace(/\s*Amén\.?$/i, '')}</p>
                                <p className="text-right mt-1">Amén.</p>
                              </div>
                            </>
                          ) : null}
                        </div>
                      </PrayerCard>
                    )
                  }
                  // prayerInDolor === 10: Versículo final del dolor
                  return (
                    <PrayerCard onAdvance={advance} menuSlot={inCardHamburger}>
                      <p className="whitespace-pre-line text-center [font-size:var(--rv-prayer-size)]">
                        Corazón doloroso, Inmaculado y Dulcísimo de María.
                      </p>
                      <p className="mt-3 text-center text-[var(--rv-rubric)] [font-size:var(--rv-prayer-size)]">
                        R/ Ruega por nosotros.
                      </p>
                    </PrayerCard>
                  )
                })()
              ) : screen.prayerId === 'letanias' ? (
                (() => {
                  const letaniaData = idioma === 'en' ? letaniasVirgenEn : letaniasVirgen
                  const letaniaItem = letaniaData.items[screen.stepIndex]
                  return (
                    <PrayerCard
                      title={letaniaData.title}
                      onAdvance={advance}
                    menuSlot={inCardHamburger}
                    >
                      <div className="space-y-4">
                        {letaniaItem?.response ? (
                          <p className="text-left [font-size:var(--rv-prayer-size)] text-[var(--rv-rubric)]">
                            {idioma === 'en' ? 'Respond to each line:' : 'Responder a cada línea:'}<br/>
                            <span className="font-bold">"{letaniaItem.response}"</span>
                          </p>
                        ) : null}
                        <p className="text-left whitespace-pre-line [font-size:var(--rv-prayer-size)] text-[var(--rv-ink)]">
                          {letaniaItem?.text}
                        </p>
                      </div>
                    </PrayerCard>
                  )
                })()
              ) : (
                <PrayerCard
                  title={idioma === 'en' ? 'Hail Holy Queen' : 'La Salve'}
                  onAdvance={restart}
                menuSlot={inCardHamburger}
                >
                  <p className="text-center whitespace-pre-line [font-size:var(--rv-prayer-size)]">
                    {idioma === 'en'
                      ? `Hail, Holy Queen, Mother of Mercy,\nour life, our sweetness, and our hope.\n\nHail, Holy Queen.\n\nTo thee do we cry, poor banished children of Eve;\nto thee do we send up our sighs,\nmourning and weeping in this valley of tears.\n\nTurn then, most gracious Advocate,\nthine eyes of mercy toward us;\nand after this our exile,\nshow unto us the blessed fruit of thy womb, Jesus.\n\nO clement, O loving, O sweet Virgin Mary.\n\nPray for us, O holy Mother of God,\nthat we may be made worthy\nof the promises of Christ.\n\nAmen.`
                      : `Dios te salve, Reina y Madre de misericordia,\nvida, dulzura y esperanza nuestra.\n\nDios te salve.\n\nA Ti clamamos los desterrados hijos de Eva,\na Ti suspiramos, gimiendo y llorando en este valle de lágrimas.\n\nEa, pues, Señora Abogada Nuestra,\nvuelve a nosotros tus ojos misericordiosos,\ny después de este destierro, muéstranos a Jesús,\nfruto bendito de tu vientre.\n\nOh, clemente, oh piadosa, oh dulce Virgen María.\n\nRuega por nosotros, Santa Madre de Dios,\npara que seamos dignos de alcanzar las promesas de Nuestro Señor Jesucristo.\n\nAmén`}
                  </p>
                </PrayerCard>
              )}
            </>
          ) : null}
      </motion.div>

      {/* Hamburger on splash screen only — during prayer it lives inside the PrayerCard */}
      {screen.kind === 'splash' ? (
        <button
          type="button"
          onClick={() => setGlobalMenuOpen(true)}
          className="fixed right-4 top-4 z-40 p-2 text-[var(--rv-ink-muted)] hover:text-[var(--rv-ink)] md:hidden"
          aria-label={idioma === 'en' ? 'Menu' : 'Menú'}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4 6h16M4 12h16M4 18h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </button>
      ) : null}

      {/* Global menu — full-viewport drawer on mobile, dropdown popover on desktop */}
      {globalMenuOpen ? (
        <>
          {/* Desktop click-outside backdrop */}
          <div
            className="fixed inset-0 z-40 hidden md:block"
            onClick={() => setGlobalMenuOpen(false)}
          />
          <div className="fixed inset-0 z-50 flex flex-col bg-white md:inset-auto md:right-8 md:top-14 md:max-h-[calc(100vh-5rem)] md:w-[400px] md:overflow-hidden md:rounded-xl md:border md:border-[var(--rv-border)] md:shadow-2xl">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-[var(--rv-border)] px-5 pb-4 pt-10 md:pt-4">
            <span className="text-xl font-semibold text-[var(--rv-ink)]">
              {idioma === 'en' ? 'Menu' : 'Menú'}
            </span>
            <button
              type="button"
              onClick={() => setGlobalMenuOpen(false)}
              className="-mr-2 p-2 text-[var(--rv-ink-muted)]"
              aria-label={idioma === 'en' ? 'Close' : 'Cerrar'}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <path d="M18 6L6 18M6 6l12 12" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>

          {/* Scrollable content */}
          <div className="flex-1 overflow-y-auto">

            {/* ── Mysteries accordion ── */}
            <button
              type="button"
              onClick={() => setMenuMysteriesOpen(v => !v)}
              className="flex w-full items-center justify-between px-5 py-4 hover:bg-[rgba(178,152,95,0.08)]"
            >
              <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--rv-ink-muted)]">
                {idioma === 'en' ? 'Mysteries' : 'Misterios'}
              </span>
              <svg
                width="18" height="18" viewBox="0 0 24 24" fill="none"
                className={'text-[var(--rv-ink-muted)] transition-transform duration-200 ' + (menuMysteriesOpen ? 'rotate-180' : '')}
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {menuMysteriesOpen ? (
              <div className="border-t border-[var(--rv-border)]">
                {([
                  { id: 'gozosos',   es: 'Misterios Gozosos',   en: 'Joyful Mysteries',    daysEs: 'Lun · Sáb', daysEn: 'Mon · Sat' },
                  { id: 'dolorosos', es: 'Misterios Dolorosos', en: 'Sorrowful Mysteries', daysEs: 'Mar · Vie', daysEn: 'Tue · Fri' },
                  { id: 'gloriosos', es: 'Misterios Gloriosos', en: 'Glorious Mysteries',  daysEs: 'Mié · Dom', daysEn: 'Wed · Sun' },
                  { id: 'luminosos', es: 'Misterios Luminosos', en: 'Luminous Mysteries',  daysEs: 'Jue',       daysEn: 'Thu' },
                ] as const).map(m => (
                  <button
                    key={m.id}
                    type="button"
                    className="flex w-full items-center justify-between px-5 py-4 hover:bg-[rgba(178,152,95,0.08)] active:bg-[rgba(178,152,95,0.15)]"
                    onClick={() => {
                      setMystery(MYSTERIES[m.id])
                      setIsManuallySelected(true)
                      if (screen.kind !== 'splash') navigate({ kind: 'splash' })
                      setGlobalMenuOpen(false)
                    }}
                  >
                    <span className="text-[18px]">{idioma === 'en' ? m.en : m.es}</span>
                    <span className="text-[18px] text-[var(--rv-ink-muted)]">{idioma === 'en' ? m.daysEn : m.daysEs}</span>
                  </button>
                ))}
              </div>
            ) : null}

            <div className="mx-5 border-t border-[var(--rv-border)]" />

            {/* ── Prayers accordion ── */}
            <button
              type="button"
              onClick={() => setMenuPrayersOpen(v => !v)}
              className="flex w-full items-center justify-between px-5 py-4 hover:bg-[rgba(178,152,95,0.08)]"
            >
              <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--rv-ink-muted)]">
                {idioma === 'en' ? 'Prayers' : 'Oraciones'}
              </span>
              <svg
                width="18" height="18" viewBox="0 0 24 24" fill="none"
                className={'text-[var(--rv-ink-muted)] transition-transform duration-200 ' + (menuPrayersOpen ? 'rotate-180' : '')}
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {menuPrayersOpen ? (
              <div className="border-t border-[var(--rv-border)]">
                {([
                  { id: 'divina-misericordia', es: 'Coronilla de la Divina Misericordia', en: 'Chaplet of Divine Mercy' },
                  { id: 'siete-dolores', es: 'Rosario de los Siete Dolores', en: 'Seven Sorrows Rosary' },
                  { id: 'letanias', es: 'Letanías a la Virgen', en: 'Litany of the Virgin' },
                  { id: 'salve', es: 'Salve', en: 'Hail Holy Queen' },
                ] as const).map(p => (
                  <button
                    key={p.id}
                    type="button"
                    className="w-full px-5 py-4 text-left text-[18px] hover:bg-[rgba(178,152,95,0.08)] active:bg-[rgba(178,152,95,0.15)]"
                    onClick={() => {
                      navigate({ kind: 'standalone', prayerId: p.id, stepIndex: 0 })
                      setGlobalMenuOpen(false)
                    }}
                  >
                    {idioma === 'en' ? p.en : p.es}
                  </button>
                ))}
              </div>
            ) : null}

            <div className="mx-5 border-t border-[var(--rv-border)]" />

            {/* ── Settings accordion (open by default) ── */}
            <button
              type="button"
              onClick={() => setMenuSettingsOpen(v => !v)}
              className="flex w-full items-center justify-between px-5 py-4 hover:bg-[rgba(178,152,95,0.08)]"
            >
              <span className="text-[13px] font-semibold uppercase tracking-[0.08em] text-[var(--rv-ink-muted)]">
                {idioma === 'en' ? 'Settings' : 'Configuración'}
              </span>
              <svg
                width="18" height="18" viewBox="0 0 24 24" fill="none"
                className={'text-[var(--rv-ink-muted)] transition-transform duration-200 ' + (menuSettingsOpen ? 'rotate-180' : '')}
              >
                <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            {menuSettingsOpen ? (
              <div className="border-t border-[var(--rv-border)]">
                <div className="flex items-center justify-between px-5 py-4">
                  <span className="text-[18px]">{idioma === 'en' ? 'Meditations' : 'Meditaciones'}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showMeditaciones}
                    onClick={() => setShowMeditaciones(v => !v)}
                    className={'relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ' + (showMeditaciones ? 'bg-[#b2985f]' : 'bg-[rgba(26,26,26,0.2)]')}
                  >
                    <span className={'inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ' + (showMeditaciones ? 'translate-x-6' : 'translate-x-1')} />
                  </button>
                </div>
                {flowVersion === 'v2' ? (
                  <>
                    {([
                      { label: 'Inicio tradicional', on: inicioTradicional, toggle: () => setInicioTradicional(v => !v) },
                      { label: 'Jaculatoria de Fátima', on: fatimaJaculatoria, toggle: () => setFatimaJaculatoria(v => !v) },
                      { label: 'Ofrecer letanías', on: ofrecerLetanias, toggle: () => setOfrecerLetanias(v => !v) },
                      { label: 'Ofrecer oración por el Papa', on: ofrecerPapa, toggle: () => setOfrecerPapa(v => !v) },
                    ]).map(row => (
                      <div key={row.label} className="flex items-center justify-between px-5 py-4">
                        <span className="text-[18px]">{row.label}</span>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={row.on}
                          aria-label={row.label}
                          onClick={row.toggle}
                          className={'relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ' + (row.on ? 'bg-[#b2985f]' : 'bg-[rgba(26,26,26,0.2)]')}
                        >
                          <span className={'inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ' + (row.on ? 'translate-x-6' : 'translate-x-1')} />
                        </button>
                      </div>
                    ))}
                  </>
                ) : null}
                <div className="mx-5 border-t border-[var(--rv-border)]" />
                <div className="flex items-center justify-between px-5 py-4">
                  <span className="text-[18px]">{idioma === 'en' ? 'Language' : 'Idioma'}</span>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => setIdioma('es')}
                      className={'rounded-md px-2 py-1 text-2xl ' + (idioma === 'es' ? 'ring-2 ring-[#b2985f] bg-[rgba(178,152,95,0.10)]' : '')}
                      aria-label="Español"
                    >🇪🇸</button>
                    <button
                      type="button"
                      onClick={() => setIdioma('en')}
                      className={'rounded-md px-2 py-1 text-2xl ' + (idioma === 'en' ? 'ring-2 ring-[#b2985f] bg-[rgba(178,152,95,0.10)]' : '')}
                      aria-label="English"
                    >🇬🇧</button>
                  </div>
                </div>
                <div className="mx-5 border-t border-[var(--rv-border)]" />
                <div className="flex items-center justify-between px-5 py-4">
                  <span className="text-[18px]">{idioma === 'en' ? 'Latin prayers' : 'Oraciones en latín'}</span>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={latinPrayers}
                    onClick={() => setLatinPrayers(v => !v)}
                    className={'relative inline-flex h-7 w-12 items-center rounded-full transition-colors duration-200 ' + (latinPrayers ? 'bg-[#b2985f]' : 'bg-[rgba(26,26,26,0.2)]')}
                  >
                    <span className={'inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-200 ' + (latinPrayers ? 'translate-x-6' : 'translate-x-1')} />
                  </button>
                </div>
                <div className="mx-5 border-t border-[var(--rv-border)]" />
                <div className="px-5 py-4">
                  <span className="text-[18px]">{idioma === 'en' ? 'Text size' : 'Tamaño del texto'}</span>
                  <div className="mt-3 flex items-center gap-3">
                    <span className="select-none text-[15px] font-medium text-[var(--rv-ink-muted)]">A</span>
                    <input
                      type="range"
                      min={1}
                      max={4}
                      step={1}
                      value={textSize}
                      onChange={e => setTextSize(Number(e.target.value))}
                      className="h-1.5 flex-1 cursor-pointer appearance-none rounded-full bg-[rgba(26,26,26,0.15)] accent-[#b2985f]"
                    />
                    <span className="select-none text-[24px] font-medium text-[var(--rv-ink-muted)]">A</span>
                  </div>
                </div>
              </div>
            ) : null}

          </div>
        </div>
        </>
      ) : null}

      <div className={`fixed bottom-0 left-0 right-0${(screen.kind === 'splash' || screen.kind === 'step' || screen.kind === 'done' || (screen.kind === 'standalone' && (screen.prayerId === 'divina-misericordia' || screen.prayerId === 'siete-dolores'))) ? ' md:hidden' : ''}${(useV2Ui && (screen.kind === 'step' || screen.kind === 'done')) ? ' hidden' : ''}`}>
        <div className="w-full rounded-t-3xl border-t border-[rgba(26,26,26,0.10)] bg-white/90 shadow-2xl backdrop-blur">
          <div
            className="mx-auto w-full max-w-xl px-5 pt-5"
            style={{ paddingBottom: 'calc(14px + env(safe-area-inset-bottom))' }}
          >
            {beadsModel ? (
              <div className="mb-10 pt-1">
                {beadsModel.total === 12 ? (
                  <BeadTrail
                    totalBeads={beadsModel.total}
                    activeIndex={beadsModel.currentIndex}
                    segmentSize={4}
                    beadSpacing={44}
                    beadKinds={beadsModel.beadKinds}
                  />
                ) : (
                  <div className="px-2">
                    <RosaryRail
                      total={beadsModel.total}
                      completed={beadsModel.completed}
                      currentIndex={beadsModel.currentIndex}
                      beadKinds={beadsModel.beadKinds}
                    />
                  </div>
                )}
              </div>
            ) : null}

            {screen.kind === 'step' ? (
              (() => {
                const step = activeSteps[screen.stepIndex]

                const isCierreFinal = step?.kind === 'text' && step.id === 'cierre-final'
                if (isCierreFinal) {
                  return (
                    <button
                      type="button"
                      onClick={restart}
                      className="w-full rounded-2xl bg-[var(--rv-gold)] px-6 py-4 text-xl font-bold tracking-wide text-white shadow-lg"
                    >
                      {idioma === 'en' ? 'Finish' : 'Finalizar'}
                    </button>
                  )
                }

                const isAntesDeFinalizar = step?.kind === 'text' && step.id === 'antes-de-finalizar'
                const isLetanias = step?.kind === 'text' && step.id === 'letanias'
                if (isAntesDeFinalizar || isLetanias) {
                  return (
                    <button
                      type="button"
                      onClick={back}
                      className="w-full rounded-2xl border border-[var(--rv-gold)] bg-transparent px-6 py-4 text-xl font-bold tracking-wide text-[var(--rv-gold)]"
                    >
                      {idioma === 'en' ? 'Back' : 'Atrás'}
                    </button>
                  )
                }

                return (
                  <div className="flex w-full gap-3 pb-1">
                    <button
                      type="button"
                      onClick={back}
                      className="w-1/2 rounded-2xl border border-[var(--rv-gold)] bg-transparent px-6 py-4 text-xl font-bold tracking-wide text-[var(--rv-gold)]"
                    >
                      {idioma === 'en' ? 'Back' : 'Atrás'}
                    </button>
                    <button
                      type="button"
                      onClick={advance}
                      className="w-1/2 rounded-2xl bg-[var(--rv-gold)] px-6 py-4 text-xl font-bold tracking-wide text-white shadow-lg"
                    >
                      {idioma === 'en' ? 'Next' : 'Siguiente'}
                    </button>
                  </div>
                )
              })()
            ) : (
              <button
                type="button"
                onClick={bottomAction.onClick}
                className="w-full rounded-2xl bg-[var(--rv-gold)] px-6 py-4 text-xl font-bold tracking-wide text-white shadow-lg"
              >
                {bottomAction.label}
              </button>
            )}
          </div>
        </div>
      </div>
    </AppShell>
    </>
  )
}
