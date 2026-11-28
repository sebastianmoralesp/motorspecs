import React from 'react';
import props from '../public/props-nasa.json';
import {Assemble, HookScene, ListScene, TimelineScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== NASA X-59 =====================
const NF = 'Datos: NASA · Smithsonian · AVweb · The Aviationist';
const scenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'NASA RECIBE EL X-59', title: 'EL AVIÓN SIN ESTAMPIDO', big: {from: 0, to: 53}, sub: 'AÑOS DE PROHIBICIÓN', tag: 'EL X-59 QUIERE CAMBIARLA'}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'PRECEDENTES', sub: 'DEL BELL X-1 A LA PROHIBICIÓN', footer: NF, items: [
    {when: '1947', what: ['Bell X-1 rompe el sonido', 'Mach 1.06 · 14 de octubre']},
    {when: '1969', what: ['Primer vuelo del Concorde']},
    {when: '1973', what: ['Prohíben el vuelo supersónico', 'civil sobre tierra']},
    {when: '1976–2003', what: ['Concorde en servicio', 'Solo sobre el mar']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EL PROBLEMA', sub: 'EL ESTAMPIDO SÓNICO', footer: NF, items: [
    {k: 'ONDAS DE PRESIÓN', v: 'Se juntan y suenan como una explosión'},
    {k: 'LA REGLA', v: 'Prohíbe volar supersónico sobre tierra'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EL X-59', sub: 'DISEÑADO PARA EL "THUMP"', footer: NF, items: [
    {k: '99.7 PIES DE LARGO', v: 'Unos 30 metros · un solo motor'},
    {k: 'NARIZ LARGA Y DELGADA', v: 'Casi un tercio del avión · rompe las ondas'},
    {k: 'SIN VENTANA FRONTAL', v: 'La cabina está a media longitud'},
    {k: 'MACH 1.4 · 55,000 PIES', v: 'Unos 1,490 km/h de diseño'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'SU CAMINO', sub: 'MISIÓN QUESST', footer: NF, items: [
    {when: '28 OCT 2025', what: ['Primer vuelo', 'De Palmdale a Edwards']},
    {when: '18 NOV 2026', what: ['NASA toma su propiedad', 'Tras la revisión de aceptación']},
    {when: 'SIGUE', what: ['Pruebas acústicas', 'Sobre California']},
    {when: 'DESPUÉS', what: ['Vuelos sobre comunidades', 'Se encuesta a los residentes']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LA META', sub: 'DE LÍMITE DE VELOCIDAD A DE SONIDO', footer: NF, items: [
    {k: 'NO ES UN AVIÓN COMERCIAL', v: 'Experimental: nunca llevará pasajeros'},
    {k: 'DATOS PARA REGULADORES', v: 'La NASA entrega los resultados'},
    {k: 'ELLOS DECIDEN', v: 'Si cambian la regla de velocidad por una de ruido'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="SUPERSÓNICO" l2="SIN ESTRUENDO" />,
];
export const NasaVideo: React.FC = () => <Assemble durFrames={props.durFrames} scenes={scenes} />;
export const nasaTotal = sum(props.durFrames);
