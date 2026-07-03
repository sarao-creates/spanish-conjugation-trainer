// Conversation prompt bank.
// Each prompt is a question the app asks; the user answers with a sentence that must
// contain `verb` conjugated in `tense` for `person` (0 yo, 2 él/ella, 3 nosotros, 5 ellos).
// `pron` overrides the displayed pronoun when the natural subject isn't the default.

export const PROMPTS = [
  // ---------- PRESENTE ----------
  { verb: 'comer',    tense: 'presente', person: 0, q: '¿Qué comes normalmente para el desayuno?', eng: 'What do you usually eat for breakfast?' },
  { verb: 'vivir',    tense: 'presente', person: 0, q: '¿Dónde vives ahora?', eng: 'Where do you live now?' },
  { verb: 'trabajar', tense: 'presente', person: 0, q: '¿Dónde trabajas?', eng: 'Where do you work?' },
  { verb: 'escuchar', tense: 'presente', person: 0, q: '¿Qué música escuchas últimamente?', eng: 'What music are you listening to lately?' },
  { verb: 'jugar',    tense: 'presente', person: 0, q: '¿A qué deporte juegas?', eng: 'What sport do you play?' },
  { verb: 'dormir',   tense: 'presente', person: 0, q: '¿Cuántas horas duermes normalmente?', eng: 'How many hours do you usually sleep?' },
  { verb: 'pensar',   tense: 'presente', person: 0, q: '¿Qué piensas de tu ciudad?', eng: 'What do you think of your city?' },
  { verb: 'querer',   tense: 'presente', person: 0, q: '¿Qué quieres hacer este fin de semana?', eng: 'What do you want to do this weekend?' },
  { verb: 'salir',    tense: 'presente', person: 0, q: '¿A qué hora sales de casa por la mañana?', eng: 'What time do you leave home in the morning?' },
  { verb: 'hablar',   tense: 'presente', person: 0, q: '¿Qué idiomas hablas?', eng: 'What languages do you speak?' },
  { verb: 'hacer',    tense: 'presente', person: 0, q: '¿Qué haces los domingos?', eng: 'What do you do on Sundays?' },
  { verb: 'vivir',    tense: 'presente', person: 5, pron: 'ellos', q: '¿Dónde viven tus padres?', eng: 'Where do your parents live?' },

  // ---------- PRETÉRITO ----------
  { verb: 'comer',    tense: 'preterito', person: 0, q: '¿Qué comiste anoche?', eng: 'What did you eat last night?' },
  { verb: 'viajar',   tense: 'preterito', person: 0, q: '¿Adónde viajaste el verano pasado?', eng: 'Where did you travel last summer?' },
  { verb: 'llegar',   tense: 'preterito', person: 0, q: '¿A qué hora llegaste a casa ayer?', eng: 'What time did you get home yesterday?' },
  { verb: 'comprar',  tense: 'preterito', person: 0, q: '¿Qué compraste la última vez que fuiste de compras?', eng: 'What did you buy the last time you went shopping?' },
  { verb: 'trabajar', tense: 'preterito', person: 0, q: '¿Hasta qué hora trabajaste ayer?', eng: 'Until what time did you work yesterday?' },
  { verb: 'hacer',    tense: 'preterito', person: 0, q: '¿Qué hiciste el fin de semana pasado?', eng: 'What did you do last weekend?' },
  { verb: 'ir',       tense: 'preterito', person: 0, q: '¿Adónde fuiste ayer?', eng: 'Where did you go yesterday?' },
  { verb: 'ver',      tense: 'preterito', person: 0, q: '¿Qué viste en la televisión anoche?', eng: 'What did you watch on TV last night?' },
  { verb: 'empezar',  tense: 'preterito', person: 0, q: '¿A qué hora empezaste a trabajar hoy?', eng: 'What time did you start working today?' },
  { verb: 'dormir',   tense: 'preterito', person: 0, q: '¿Cuántas horas dormiste anoche?', eng: 'How many hours did you sleep last night?' },
  { verb: 'dar',      tense: 'preterito', person: 0, q: '¿Qué le diste a tu madre para su último cumpleaños?', eng: 'What did you give your mother for her last birthday?' },
  { verb: 'leer',     tense: 'preterito', person: 0, q: '¿Qué libro leíste recientemente?', eng: 'What book did you read recently?' },
  { verb: 'estudiar', tense: 'preterito', person: 0, q: '¿Qué estudiaste en la universidad?', eng: 'What did you study in college?' },
  { verb: 'jugar',    tense: 'preterito', person: 0, q: '¿A qué jugaste de niño?', eng: 'What did you play as a child?' },
  { verb: 'vivir',    tense: 'preterito', person: 2, pron: 'ella', q: '¿Dónde vivió tu abuela de joven?', eng: 'Where did your grandmother live when she was young?' },
  { verb: 'cocinar',  tense: 'preterito', person: 3, q: '¿Qué cocinaron tú y tu familia en la última fiesta?', eng: 'What did you and your family cook at the last celebration?' },

  // ---------- IMPERFECTO ----------
  { verb: 'vivir',    tense: 'imperfecto', person: 0, q: '¿Dónde vivías cuando eras niño?', eng: 'Where did you live when you were a kid?' },
  { verb: 'jugar',    tense: 'imperfecto', person: 0, q: '¿A qué jugabas de pequeño?', eng: 'What did you use to play as a little kid?' },
  { verb: 'comer',    tense: 'imperfecto', person: 0, q: '¿Qué comías siempre de niño?', eng: 'What did you always eat as a child?' },
  { verb: 'hacer',    tense: 'imperfecto', person: 0, q: '¿Qué hacías los veranos cuando eras joven?', eng: 'What did you use to do in the summers when you were young?' },
  { verb: 'escuchar', tense: 'imperfecto', person: 0, q: '¿Qué música escuchabas de adolescente?', eng: 'What music did you listen to as a teenager?' },
  { verb: 'querer',   tense: 'imperfecto', person: 0, q: '¿Qué querías ser de niño?', eng: 'What did you want to be as a child?' },
  { verb: 'ir',       tense: 'imperfecto', person: 0, q: '¿Adónde ibas de vacaciones de niño?', eng: 'Where did you go on vacation as a kid?' },
  { verb: 'leer',     tense: 'imperfecto', person: 0, q: '¿Qué libros leías de pequeño?', eng: 'What books did you read when you were little?' },
  { verb: 'trabajar', tense: 'imperfecto', person: 0, q: '¿Dónde trabajabas antes de tu trabajo actual?', eng: 'Where did you work before your current job?' },
  { verb: 'pensar',   tense: 'imperfecto', person: 0, q: '¿Qué pensabas de las verduras cuando eras niño?', eng: 'What did you think of vegetables when you were a kid?' },
  { verb: 'ser',      tense: 'imperfecto', person: 2, pron: 'ella', q: '¿Cómo era tu primera escuela?', eng: 'What was your first school like?' },
  { verb: 'hacer',    tense: 'imperfecto', person: 2, pron: 'él', q: '¿Qué deportes hacía tu padre de joven?', eng: 'What sports did your father do when he was young?' },

  // ---------- FUTURO ----------
  { verb: 'hacer',    tense: 'futuro', person: 0, q: '¿Qué harás mañana?', eng: 'What will you do tomorrow?' },
  { verb: 'viajar',   tense: 'futuro', person: 0, q: '¿Adónde viajarás el próximo año?', eng: 'Where will you travel next year?' },
  { verb: 'comer',    tense: 'futuro', person: 0, q: '¿Qué comerás esta noche?', eng: 'What will you eat tonight?' },
  { verb: 'salir',    tense: 'futuro', person: 0, q: '¿A qué hora saldrás de casa mañana?', eng: 'What time will you leave home tomorrow?' },
  { verb: 'comprar',  tense: 'futuro', person: 0, q: '¿Qué comprarás con tu próximo sueldo?', eng: 'What will you buy with your next paycheck?' },
  { verb: 'vivir',    tense: 'futuro', person: 0, q: '¿Dónde vivirás en diez años?', eng: 'Where will you live in ten years?' },
  { verb: 'aprender', tense: 'futuro', person: 0, q: '¿Qué aprenderás este año?', eng: 'What will you learn this year?' },
  { verb: 'empezar',  tense: 'futuro', person: 0, q: '¿A qué hora empezarás a trabajar mañana?', eng: 'What time will you start working tomorrow?' },
  { verb: 'dar',      tense: 'futuro', person: 0, q: '¿Qué le darás a tu mejor amigo para su cumpleaños?', eng: 'What will you give your best friend for their birthday?' },
  { verb: 'poder',    tense: 'futuro', person: 0, q: '¿Podrás practicar español mañana?', eng: 'Will you be able to practice Spanish tomorrow?' },
  { verb: 'venir',    tense: 'futuro', person: 2, pron: 'él/ella', q: '¿Quién vendrá a tu casa este fin de semana?', eng: 'Who will come to your house this weekend?' },
  { verb: 'hacer',    tense: 'futuro', person: 5, pron: 'ellos', q: '¿Qué harán tus amigos este verano?', eng: 'What will your friends do this summer?' },

  // ---------- CONDICIONAL ----------
  { verb: 'hacer',    tense: 'condicional', person: 0, q: '¿Qué harías con un millón de dólares?', eng: 'What would you do with a million dollars?' },
  { verb: 'viajar',   tense: 'condicional', person: 0, q: '¿Adónde viajarías si pudieras ir a cualquier lugar?', eng: 'Where would you travel if you could go anywhere?' },
  { verb: 'comprar',  tense: 'condicional', person: 0, q: '¿Qué comprarías con mil dólares?', eng: 'What would you buy with a thousand dollars?' },
  { verb: 'vivir',    tense: 'condicional', person: 0, q: '¿En qué país vivirías si pudieras elegir?', eng: 'What country would you live in if you could choose?' },
  { verb: 'decir',    tense: 'condicional', person: 0, q: '¿Qué le dirías a tu yo de quince años?', eng: 'What would you say to your fifteen-year-old self?' },
  { verb: 'salir',    tense: 'condicional', person: 0, q: '¿Saldrías a bailar un lunes por la noche?', eng: 'Would you go out dancing on a Monday night?' },
  { verb: 'tener',    tense: 'condicional', person: 0, q: '¿Qué animal tendrías como mascota exótica?', eng: 'What animal would you have as an exotic pet?' },
  { verb: 'ser',      tense: 'condicional', person: 0, q: '¿Qué serías si no tuvieras tu trabajo actual?', eng: 'What would you be if you didn\'t have your current job?' },
  { verb: 'querer',   tense: 'condicional', person: 0, q: '¿A qué persona famosa querrías conocer?', eng: 'Which famous person would you want to meet?' },
  { verb: 'aprender', tense: 'condicional', person: 0, q: '¿Qué idioma aprenderías además del español?', eng: 'What language would you learn besides Spanish?' },

  // ---------- PERFECTO ----------
  { verb: 'viajar',   tense: 'perfecto', person: 0, q: '¿Has viajado a otro país? ¿Adónde?', eng: 'Have you traveled to another country? Where?' },
  { verb: 'comer',    tense: 'perfecto', person: 0, q: '¿Qué has comido hoy?', eng: 'What have you eaten today?' },
  { verb: 'ver',      tense: 'perfecto', person: 0, q: '¿Has visto alguna película buena últimamente?', eng: 'Have you seen any good movies lately?' },
  { verb: 'aprender', tense: 'perfecto', person: 0, q: '¿Qué has aprendido esta semana?', eng: 'What have you learned this week?' },
  { verb: 'escribir', tense: 'perfecto', person: 0, q: '¿Has escrito alguna vez una carta de amor?', eng: 'Have you ever written a love letter?' },
  { verb: 'dormir',   tense: 'perfecto', person: 0, q: '¿Has dormido bien esta semana?', eng: 'Have you slept well this week?' },
  { verb: 'leer',     tense: 'perfecto', person: 0, q: '¿Qué libro has leído este año?', eng: 'What book have you read this year?' },
  { verb: 'estar',    tense: 'perfecto', person: 0, q: '¿Has estado alguna vez en México?', eng: 'Have you ever been to Mexico?' },
  { verb: 'viajar',   tense: 'perfecto', person: 2, pron: 'ella', q: '¿Ha viajado tu madre a otro país?', eng: 'Has your mother traveled to another country?' },
  { verb: 'hacer',    tense: 'perfecto', person: 3, q: '¿Qué han hecho tú y tus amigos este mes?', eng: 'What have you and your friends done this month?' },
];
