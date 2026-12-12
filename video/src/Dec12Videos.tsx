import React from 'react';
import airbusProps from '../public/props-airbus.json';
import skylineProps from '../public/props-skyline.json';
import wrcProps from '../public/props-wrc.json';
import {Assemble, HookScene, VsScene, ListScene, TimelineScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== AIRBUS + TOSHIBA: MOTOR SUPERCONDUCTOR PARA HIDRÓGENO =====================
const AF = 'Datos: AIN · Flying · Aviation News Online';
const airbusScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'AIRBUS · TOSHIBA', title: 'MOTOR DE', big: {from: 0, to: 2, suffix: ' MW'}, bigSize: 440, sub: 'SUPERCONDUCTOR', tag: 'PARA AVIONES DE HIDRÓGENO'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'QUÉ ANUNCIARON', sub: 'MEMORANDO DEL 7 DE DICIEMBRE', footer: AF, items: [
    {k: 'PROTOTIPO A ESCALA REAL', v: 'Diseñar, fabricar y probar un motor de clase 2 MW'},
    {k: 'EXTIENDE EL ACUERDO DE 2024', v: 'Toshiba ya evaluó el diseño durante dos años'},
    {k: 'AIRBUS: INTEGRACIÓN', v: 'Define los requisitos del avión y los sistemas'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EL TRUCO: EL FRÍO', sub: 'CÓMO LO HARÍAN FUNCIONAR', footer: AF, items: [
    {k: 'HIDRÓGENO A −253 °C', v: 'Es combustible y también refrigerante'},
    {k: 'MÁS DENSIDAD DE POTENCIA', v: 'Y más eficiencia en el motor eléctrico'},
    {k: 'META: UN SOLO PASILLO', v: 'Aviones comerciales de mayor tamaño'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'EL CAMINO AL HIDRÓGENO', sub: 'DEL ACUERDO AL PROTOTIPO', footer: AF, items: [
    {when: '2024', what: ['Acuerdo de investigación', 'Airbus y Toshiba']},
    {when: 'INICIO 2025', what: ['Airbus retrasa el hidrógeno', 'Hasta finales de los años 2030']},
    {when: 'JUL 2026', what: ['Empresa conjunta con MTU', 'Celda de combustible eléctrica']},
    {when: '7 DIC 2026', what: ['Nuevo memorando', 'Prototipo de 2 MW']}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="EL MOTOR DE" l2="LOS AÑOS 2030" />,
];
export const AirbusVideo: React.FC = () => <Assemble durFrames={airbusProps.durFrames} scenes={airbusScenes} />;
export const airbusTotal = sum(airbusProps.durFrames);

// ===================== NISSAN SKYLINE: DEL R32 AL NUEVO =====================
const SF = 'Datos: Nissan · Nikkei · Car Watch · Motor Authority';
const skylineScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'NISSAN · NUEVO SKYLINE', title: 'SE PRESENTA EL', big: {text: '14 DIC'}, bigSize: 440, sub: 'TRAS 13 AÑOS', tag: 'DEL R32 AL NUEVO · 2:00 AM CDMX'}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'DEL SEDÁN AL GT-R', sub: 'LA HISTORIA DEL SKYLINE', footer: SF, items: [
    {when: '1957', what: ['Prince Skyline', 'Sedán de lujo']},
    {when: '1989', what: ['R32 GT-R', 'Vuelve el GT-R tras 16 años']},
    {when: '1995', what: ['R33 GT-R', 'Nürburgring en 7:59']},
    {when: '2002', what: ['Termina el Skyline GT-R', 'El R35 (2007) ya no usa el nombre']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'R32 GT-R · 1989', sub: 'EL ORIGEN DE «GODZILLA»', footer: SF, items: [
    {k: '2.6 L · DOS TURBOS · 280 PS', v: 'Seis cilindros RB26DETT, potencia oficial'},
    {k: 'TRACCIÓN INTEGRAL ATTESA', v: 'Reparte la fuerza entre ejes electrónicamente'},
    {k: '29 CARRERAS, 29 VICTORIAS', v: 'Campeonato japonés de turismos, 1990–93'},
    {k: 'APODO: «GODZILLA»', v: 'Lo puso la revista australiana Wheels'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EL NUEVO SKYLINE', sub: 'LO CONFIRMADO Y LO ESPERADO', footer: SF, items: [
    {k: '26 MESES DE DESARROLLO', v: 'Nissan solía tardar unos 55 (Nikkei)'},
    {k: 'PROTOTIPO EN FUJI · 6 DIC', v: 'Camuflado, manejado por el director general'},
    {k: 'V6 BITURBO: POR CONFIRMAR', v: 'Se espera con caja manual; Nissan no lo ha dicho'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="70 AÑOS DE" l2="SKYLINE EN 2027" />,
];
export const SkylineVideo: React.FC = () => <Assemble durFrames={skylineProps.durFrames} scenes={skylineScenes} />;
export const skylineTotal = sum(skylineProps.durFrames);

// ===================== WRC 2027: SUPERLICENCIA Y WRC1 =====================
const WF = 'Datos: Motorsport.com · Autosport · AutoHebdo · Diario Motor';
const wrcScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'FIA · WRC 2027', title: 'NACE LA', big: {text: 'SUPERLICENCIA'}, bigSize: 400, sub: 'DEL RALLY', tag: 'COMO EN LA FÓRMULA 1'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LA SUPERLICENCIA', sub: 'PARA PILOTOS Y COPILOTOS RALLY1', footer: WF, items: [
    {k: 'CUESTA 1,500 €', v: 'Y exige licencia internacional FIA grado C'},
    {k: 'SEGUNDA DE LA FIA', v: 'Después de la Fórmula 1'},
    {k: 'LA FIA DECIDE', v: 'Conducta ejemplar y sin sanciones graves previas'}]}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'CAMBIA EL TÍTULO', sub: 'MUNDIAL DE RALLY', footer: WF,
    left: {name: 'HASTA 2026', big: 'UNA GENERAL', rows: ['UNA SOLA CLASIFICACIÓN', 'PUNTOS AL TOP 10', 'SIN IMPORTAR EL COCHE', 'EL TÍTULO MUNDIAL']},
    right: {name: '2027', big: 'WRC1', rows: ['SOLO PARA RALLY1', 'WRC2 Y WRC3 APARTE', 'BONO FINAL: SOLO RALLY1', 'SIGUEN SIENDO CAMPEONES MUNDIALES']},
    badge: 'EL TÍTULO ES SOLO DE RALLY1'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'OTROS CAMBIOS', sub: 'CONSEJO MUNDIAL · 10 DIC', footer: WF, items: [
    {k: 'PANEL DE 5 COMISARIOS', v: 'Todo el año, también fuera de los rallies'},
    {k: 'JUNIOR: 7 RALLIES PAGADOS', v: 'En WRC2 para el campeón; antes eran 4'},
    {k: 'ADIÓS AL DOBLE PUNTAJE', v: 'La última cita será obligatoria'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="RALLY 2027:" l2="NUEVAS REGLAS" />,
];
export const WrcVideo: React.FC = () => <Assemble durFrames={wrcProps.durFrames} scenes={wrcScenes} />;
export const wrcTotal = sum(wrcProps.durFrames);
