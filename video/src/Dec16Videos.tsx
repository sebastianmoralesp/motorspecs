import React from 'react';
import gen4mxProps from '../public/props-gen4mx.json';
import ge9xProps from '../public/props-ge9x.json';
import {Assemble, HookScene, VsScene, ListScene, TimelineScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== FORMULA E GEN4 · DEBUTA EN CDMX =====================
const GF = 'Datos: FIA Formula E · Grande Prêmio · Race24 · INKA Sports';
const gen4mxScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'FORMULA E GEN4 · DEBUTA EN CDMX', title: 'EL MODO ATAQUE SUMA', big: {text: '+150 KW'}, bigSize: 440, sub: 'SOBRE EL MODO CARRERA', tag: '16 DE ENERO · HERMANOS RODRÍGUEZ'}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'GEN3 EVO VS GEN4', sub: 'POTENCIA EN CARRERA', footer: GF,
    left: {name: 'GEN3 EVO', big: '300 KW', rows: ['ATTACK MODE: 350 KW', 'REGENERACIÓN: 600 KW', 'VELOCIDAD: 320 KM/H']},
    right: {name: 'GEN4', big: '450 KW', rows: ['ATTACK MODE: 600 KW', 'REGENERACIÓN: 700 KW', 'VELOCIDAD: 335 KM/H']},
    badge: '+71 % EN ATTACK MODE'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LO QUE CAMBIA', sub: 'EL GEN4 POR DENTRO', footer: GF, items: [
    {k: 'TRACCIÓN TOTAL PERMANENTE', v: 'Dos motores; el único monoplaza con AWD permanente'},
    {k: '0–200 KM/H EN 4.4 S', v: '1.5 segundos más rápido que el GEN3 Evo'},
    {k: 'DOS CONFIGURACIONES AERO', v: 'Más carga para clasificar, menos resistencia en carrera'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'LAS PRIMERAS CARRERAS', sub: 'ARRANCA LA ERA GEN4', footer: GF, items: [
    {when: '16 ENE', what: ['Ciudad de México', 'Autódromo Hermanos Rodríguez']},
    {when: '6 FEB', what: ['Austin', 'Circuito de las Américas']},
    {when: '20 FEB', what: ['Miami', 'Miami International Autodrome']},
    {when: '13 MAR', what: ['São Paulo', 'Sambódromo de Anhembi']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LA TEMPORADA', sub: 'CALENDARIO REVISADO', footer: GF, items: [
    {k: 'JEDDAH PASA A ABRIL', v: 'Carreras del 16 y 17 de abril; México abre el año'},
    {k: '21 CARRERAS · 13 CITAS', v: 'La temporada más larga de la historia de la serie'},
    {k: 'FINAL EN TOKIO', v: '24 y 25 de julio, por primera vez'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="EL GEN4 SE ESTRENA" l2="EN MÉXICO" />,
];
export const Gen4MxVideo: React.FC = () => <Assemble durFrames={gen4mxProps.durFrames} scenes={gen4mxScenes} />;
export const gen4mxTotal = sum(gen4mxProps.durFrames);

// ===================== BOEING 777X · SELLO DEL GE9X =====================
const BF = 'Datos: FlightGlobal · Aviation Week · The Air Current · AeroTime · CNBC';
const ge9xScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'BOEING 777X · 14 DIC 2026', title: 'EL 777X LLEVA', big: {text: '7 AÑOS'}, bigSize: 440, sub: 'DE RETRASO', tag: 'UN SELLO DEL MOTOR GE9X LO FRENA'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'QUÉ PASÓ', sub: '13–14 DICIEMBRE', footer: BF, items: [
    {k: 'GE: UNA SOLUCIÓN FALLÓ', v: 'No cumple su estándar de durabilidad del sello'},
    {k: 'PASA AL PLAN B', v: 'GE sigue con otra solución desarrollada en paralelo'},
    {k: 'BOEING EVALÚA', v: 'Sigue la certificación en vuelo, con inspecciones'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EL SELLO MEDIO', sub: 'MID-SEAL DEL GE9X', footer: BF, items: [
    {k: 'QUÉ ES', v: 'Equilibra presión y temperatura entre etapas de turbina'},
    {k: 'EL PROBLEMA', v: 'Se detectó una grieta en un motor'},
    {k: 'ÚNICO MOTOR DEL 777X', v: 'GE lo califica como problema de durabilidad'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'CRONOLOGÍA', sub: 'DEL GE9X AL PLAN B', footer: BF, items: [
    {when: '2020', what: ['FAA certifica el GE9X', 'El motor del 777X']},
    {when: 'ENE 2026', what: ['Boeing revela el problema', 'Durabilidad del sello']},
    {when: 'T3 2026', what: ['GE envía motores rediseñados', 'Antes de aprobación de la FAA']},
    {when: 'DIC 2026', what: ['El rediseño no valida', 'GE pasa al plan B']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'POR QUÉ IMPORTA', sub: 'CERTIFICACIÓN DEL 777-9', footer: BF, items: [
    {k: 'SIN SELLO, SIN CERTIFICADO', v: 'La FAA exige aprobar el rediseño'},
    {k: 'ENTREGA: META 2027', v: 'Boeing no ha dicho si habrá más retraso'},
    {k: 'ACCIONES EN MÍNIMO', v: 'Boeing tocó un mínimo de 20 meses'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="UNA PIEZA FRENA" l2="A UN GIGANTE" />,
];
export const Ge9xVideo: React.FC = () => <Assemble durFrames={ge9xProps.durFrames} scenes={ge9xScenes} />;
export const ge9xTotal = sum(ge9xProps.durFrames);
