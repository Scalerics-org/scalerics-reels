// =====================================================================================================
// LOS PERSONAJES
// =====================================================================================================
const ruben = crearPersonaje({ ...ELENCO.ruben, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p2 - 0.5), r2(T.p4 + 0.45), r2(T.p4r + 0.25), r2(T.q1p + 0.5), r2(T.q5 + 1.0), r2(T.c + 2.2)] });
const dario = crearPersonaje({ ...ELENCO.dario, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.6), r2(T.grua0 + 0.3), r2(T.q3 + 0.5)] });
const graciela = crearPersonaje({ ...ELENCO.clienta, lentesFinos: true, sinPatillas: true, delantal: C.cr, delantalBorde: C.navy3, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p2 + 0.05), r2(T.q2 + 0.04)] });
const hector = crearPersonaje({ ...ELENCO.hector, cuello: null, lentesCerca: 1.05, campera: { color: C.cr, cuello: C.cr2, cierre: C.cr3, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p5 + 0.05), r2(T.q5 + 1.7)] });
const nico = crearPersonaje({ ...ELENCO.empleado, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p2 + 0.4), r2(T.grua0 + 0.5), r2(T.q2 + 0.4)] });
const marta = crearPersonaje({ ...ELENCO.duena, delantal: null, campera: { color: C.navy2, cuello: C.cr, cierre: C.navy3, abierta: true }, dedos: true, parpadeoCada: 999, parpadeosExtra: [r2(T.p3 + 0.02), r2(T.q3 + 0.02)] });
