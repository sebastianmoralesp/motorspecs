import React from 'react';
import ducatiProps from '../public/props-ducati.json';
import lanciaProps from '../public/props-lancia.json';
import erevProps from '../public/props-erev.json';
import {Assemble, HookScene, VsScene, ListScene, TimelineScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== DUCATI · FERNÁNDEZ SUSTITUYE A MÁRQUEZ =====================
const DF = 'Datos: MotoGP.com · Crash.net · Motorsport.com · Autosport';
const ducatiScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'MOTOGP · DUCATI CONFIRMA', title: 'EL SUSTITUTO ES', big: {text: 'FERNÁNDEZ'}, bigSize: 400, sub: 'DUCATI LO CONFIRMA', tag: '17 DIC 2026 · CONTRATO 2027 Y 2028'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'QUÉ PASÓ', sub: '17 DICIEMBRE', footer: DF, items: [
    {k: 'DUCATI LO CONFIRMA', v: 'Ocupa el asiento que deja Márquez'},
    {k: 'CONTRATO DE DOS AÑOS', v: 'Correrá 2027 y 2028 con Ducati'},
    {k: 'TRACKHOUSE LO LIBERA', v: 'Había renovado hasta 2028 en agosto'}]}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'ASÍ QUEDA DUCATI', sub: 'ALINEACIÓN 2027', footer: DF,
    left: {name: 'PEDRO', big: 'ACOSTA', rows: ['LLEGA DESDE KTM', 'CONTRATO DE 2 AÑOS', 'YA ESTABA CONFIRMADO']},
    right: {name: 'RAÚL', big: 'FERNÁNDEZ', rows: ['VIENE DE TRACKHOUSE', 'CONTRATO DE 2 AÑOS', 'GANÓ EN VALENCIA']},
    badge: 'NUEVA ALINEACIÓN OFICIAL'}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'CÓMO LLEGÓ', sub: 'ÚLTIMAS TRES SEMANAS', footer: DF, items: [
    {when: '27 NOV', what: ['Márquez anuncia su retiro', 'En el FP1 de Valencia']},
    {when: '29 NOV', what: ['Fernández gana en Valencia', 'Márquez, segundo, por 2.2 s']},
    {when: '17 DIC', what: ['Trackhouse lo libera', 'Ducati lo anuncia']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LA NUEVA ERA', sub: 'MOTOGP 2027', footer: DF, items: [
    {k: 'MOTOS DE 850 CC', v: 'Nuevo reglamento 2027–2031'},
    {k: 'LLANTAS PIRELLI', v: 'Reemplazan a Michelin'},
    {k: 'ARRANCA EN TAILANDIA', v: 'Buriram, del 5 al 7 de marzo'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="EL ASIENTO DE MÁRQUEZ" l2="YA TIENE DUEÑO" />,
];
export const DucatiVideo: React.FC = () => <Assemble durFrames={ducatiProps.durFrames} scenes={ducatiScenes} />;
export const ducatiTotal = sum(ducatiProps.durFrames);

// ===================== LANCIA · VUELVE AL WRC1 =====================
const LF = 'Datos: Autosport · DirtFish · WRC.com · Motor Sport Magazine · Rallypedia';
const lanciaScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'WRC 2027 · LANCIA VUELVE', title: 'LA MARCA CON', big: {to: 10}, bigSize: 640, sub: 'TÍTULOS DE MARCAS', tag: 'REGRESA A LA CATEGORÍA REINA'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'QUÉ ANUNCIÓ', sub: '15 DICIEMBRE', footer: LF, items: [
    {k: 'DOS YPSILON EN WRC1', v: 'Rally2 convertidos con un kit Rally1'},
    {k: 'PH SPORT LOS OPERA', v: 'Con apoyo técnico de Stellantis'},
    {k: 'ROSSEL Y GRYAZIN', v: 'Los mismos pilotos de WRC2'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'EL RÉCORD DE LANCIA', sub: 'TÍTULOS DE CONSTRUCTORES', footer: LF, items: [
    {when: '1974–76', what: ['Tres títulos', 'Con el Stratos']},
    {when: '1983', what: ['Un título más', 'Con el 037']},
    {when: '1987–92', what: ['Seis títulos seguidos', 'Con el Delta']},
    {when: '2026', what: ['Título de equipos WRC2', 'Con el Ypsilon Rally2']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LAS REGLAS DEL KIT', sub: 'FIA · WRC1 2027', footer: LF, items: [
    {k: 'MÍNIMO 10 RONDAS', v: 'Con dos coches inscritos'},
    {k: 'RESTRICTOR DE 33 MM', v: 'Igual que los Rally1 nuevos'},
    {k: 'TÍTULO WRC1', v: 'Solo Rally1 o Rally1 Kit'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EL DEBUT', sub: 'ENERO 2027', footer: LF, items: [
    {k: 'MONTE-CARLO', v: 'Del 21 al 24 de enero'},
    {k: 'COPILOTO NUEVO', v: 'Alexandre Coria con Rossel'},
    {k: '15 RONDAS', v: 'Calendario del WRC 2027'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="LANCIA VUELVE" l2="A LA PELEA" />,
];
export const LanciaVideo: React.FC = () => <Assemble durFrames={lanciaProps.durFrames} scenes={lanciaScenes} />;
export const lanciaTotal = sum(lanciaProps.durFrames);

// ===================== HYUNDAI · EREV =====================
const EF = 'Datos: Hyundai · Electrek · MotorTrend · InsideEVs · Car and Driver';
const erevScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'HYUNDAI SANTA FE EREV', title: 'EL EREV PROMETE', big: {text: '+965 KM'}, bigSize: 440, sub: 'DE AUTONOMÍA', tag: 'META DE LA MARCA · LLEGA EN 2027'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'QUÉ ES UN EREV', sub: 'ELÉCTRICO DE RANGO EXTENDIDO', footer: EF, items: [
    {k: 'LAS RUEDAS: SOLO ELÉCTRICO', v: 'La gasolina no está conectada a ellas'},
    {k: 'LA GASOLINA: UN GENERADOR', v: 'Solo recarga la batería en marcha'},
    {k: 'SE ENCHUFA COMO UN EV', v: 'Con batería mayor que la de un PHEV'}]}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'PHEV VS EREV', sub: 'QUIÉN MUEVE LAS RUEDAS', footer: EF,
    left: {name: 'ENCHUFABLE', big: 'PHEV', rows: ['MOTOR + ELÉCTRICO', 'AMBOS MUEVEN RUEDAS', 'BATERÍA MÁS CHICA']},
    right: {name: 'RANGO EXTENDIDO', big: 'EREV', rows: ['SOLO ELÉCTRICO MUEVE', 'GASOLINA = GENERADOR', 'BATERÍA MÁS GRANDE']},
    badge: 'LA GASOLINA SOLO GENERA'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'SUS VENTAJAS', sub: 'SEGÚN SUS DEFENSORES', footer: EF, items: [
    {k: 'MENOS COMPLEJIDAD', v: 'Sin la transmisión de un híbrido'},
    {k: 'MOTOR EN SU PUNTO ÓPTIMO', v: 'Solo genera: gira en rango eficiente'},
    {k: 'VIAJES SIN PREOCUPARSE', v: 'Gasolina cuando se acaba la carga'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'EL CAMINO DE HYUNDAI', sub: 'SANTA FE EREV', footer: EF, items: [
    {when: 'AGO 2026', what: ['Anuncia su primer EREV', 'Día del Inversionista']},
    {when: '9 DIC', what: ['Presenta el nuevo Santa Fe', 'Diseño y versión XRT']},
    {when: '16 DIC', what: ['Detalla interior e híbrido', 'Sistema híbrido nuevo']},
    {when: '2027', what: ['Llega el EREV (1.ª mitad)', 'Se fabricará en Alabama']}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="EL MOTOR QUE NO" l2="MUEVE LAS RUEDAS" />,
];
export const ErevVideo: React.FC = () => <Assemble durFrames={erevProps.durFrames} scenes={erevScenes} />;
export const erevTotal = sum(erevProps.durFrames);
