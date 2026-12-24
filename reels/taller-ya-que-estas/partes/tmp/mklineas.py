F="Uruguayo de Montevideo, acento rioplatense, voz de persona común, no de locutor. Natural."
W="Cliente uruguayo de 40 años en un taller mecánico"; O="Dueño de un taller mecánico uruguayo de 52 años, grave"; M="Ayudante de taller uruguayo de 22 años"
L=[
("01-walter","El aceite, Óscar. Nada más.",W+", decidido, apurado, amable, dejando el auto: \"nada más\" con seguridad."),
("02-walter","Ya que estás… la luz de atrás.",W+", se acuerda en el momento: \"ya que estás\", una pausa corta, y \"la luz de atrás\" bien claro; es-TÁS."),
("03-oscar","Una pavada.",O+", generoso, le resta importancia, corto."),
("04-walter","Ya que estás… el limpiaparabrisas.",W+", entusiasmado, sentado al volante: \"ya que estás\", pausa corta, \"el limpiaparabrisas\" bien articulado."),
("05-walter","Ya que estás…",W+", canchero, corto, deja la frase abierta, en suspenso, sin terminarla."),
("06-walter","…el asiento.",W+", acostado de golpe porque se venció el respaldo, sorprendido, sin quejarse."),
("07-walter","Ya que estás… la ventanilla.",W+", hablando normal desde adentro del auto, claro, algo largo."),
("08-maxi","¿Qué dice?",M+", curioso, mirando al cliente a través de un vidrio, sin entender."),
("09-oscar","Que ya que estoy.",O+", seco, sin mirar, resignado, corto: es-TOY."),
("10-walter","¿Cuánto es?",W+", contento, listo para irse."),
("11-oscar","El aceite, Walter. Lo otro, pavadas.",O+", buen tipo, cansado, regalando el trabajo sin darle importancia."),
("12-maxi","Jefe… el aceite no lo hicimos.",M+", bajito, preocupado: \"Jefe\", una pausa, y \"el aceite no lo hicimos\"."),
("13-walter","Ah. ¿Entonces no te debo nada?",W+", inocente, lo pregunta en serio, sin ironía ni viveza."),
("14-narrador","Una orden al día más tarde.","Narrador caricaturesco de dibujito animado antiguo que lee un cartel de paso del tiempo, solemne y gracioso, arrastrando \"más taaarde\"."),
("15-oscar","Sumala, Maxi.",O+", tranquilo, dando una indicación con voseo, el acento en la segunda sílaba: su-MA-la."),
("16-walter","Dale.",W+", al toque, conforme, corto."),
("17-walter","¡Dale!",W+", acostado dentro del auto, contento, en voz alta, corto."),
("18-oscar","Que dale.",O+", seco, sin mirar, corto, traduciendo lo que dijo otro."),
("19-maxi","Jefe… el aceite lo hicimos primero.",M+", orgulloso: \"Jefe\", una pausa, y \"el aceite lo hicimos primero\"."),
("20-walter","Quedó bárbaro, Óscar. ¡Nos vemos!",W+", feliz, ya yéndose."),
("21-oscar","Walter… ya que estás.",O+", imitando apenas al cliente, con media sonrisa: \"Walter\", una pausa, \"ya que estás\"."),
("22-oscar","Pagame.",O+", seco, corto, tranquilo, con voseo, el acento en la segunda sílaba: pa-GA-me."),
("23-walter","Y sí. Ya que estoy.",W+", riéndose, de buena gana."),
("24-oscar","Comentá SUMA y te mando cómo funciona para tu taller.",O+", hablándole a cámara, de dueño a dueño, cálido: una invitación; co-men-TÁ con voseo; \"suma\" un poco marcado."),
]
V=dict(walter="Umbriel",oscar="Charon",maxi="Puck",narrador="Rasalgethi")
with open("partes/lineas.tsv","w") as f:
  for i,t,k in L:
    open(f"partes/{i}.txt","w").write(t+"\n"); f.write(f"{i}\t{V[i[3:]]}\t{k} {F}\n")
