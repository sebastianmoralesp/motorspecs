import React from 'react';
import daytonaProps from '../public/props-daytona.json';
import gen4Props from '../public/props-gen4.json';
import {Assemble, HookScene, VsScene, ListScene, TimelineScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== VERSTAPPEN · ROLEX 24 DE DAYTONA (REPORTE) =====================
const DF = 'Datos: The Athletic · Motorsport.com · RacingNews365 · RaceXpress';
const daytonaScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'VERSTAPPEN · ROLEX 24 DAYTONA', title: 'IRÍA A LAS', big: {from: 0, to: 24, suffix: ' H'}, bigSize: 420, sub: 'DE DAYTONA', tag: 'REPORTE · SIN ANUNCIO OFICIAL'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LO QUE SE REPORTA', sub: 'SEGÚN THE ATHLETIC', footer: DF, items: [
    {k: 'MERCEDES-AMG GT3', v: 'El coche que manejaría'},
    {k: 'CLASE GTD PRO', v: 'Una de las cuatro clases del Rolex 24'},
    {k: 'PRIMERA EN EE. UU.', v: 'Su primera carrera de GT en suelo estadounidense'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LO QUE ÉL DIJO', sub: 'LAS VEGAS · 23 DE NOVIEMBRE', footer: DF, items: [
    {k: '«LO ESTAMOS ESTUDIANDO»', v: 'Sobre competir en Daytona'},
    {k: '«DEFINITIVAMENTE LA QUIERO»', v: 'Sobre el Rolex 24'},
    {k: 'EN UN GT3', v: 'El tipo de coche con el que iría'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'LA RUTA A DAYTONA', sub: 'FECHAS CLAVE', footer: DF, items: [
    {when: 'ESTA SEMANA', what: ['Anuncio oficial esperado', 'Equipo y compañeros por definir']},
    {when: '6 DIC', what: ['Final de F1', 'GP de Abu Dhabi']},
    {when: '22–24 ENE', what: ['Prueba previa', 'Roar Before the Rolex 24']},
    {when: '28–31 ENE', what: ['Rolex 24 de Daytona', 'En el descanso de la F1']}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="AÚN SIN" l2="ANUNCIO OFICIAL" />,
];
export const DaytonaVideo: React.FC = () => <Assemble durFrames={daytonaProps.durFrames} scenes={daytonaScenes} />;
export const daytonaTotal = sum(daytonaProps.durFrames);

// ===================== FÓRMULA E GEN4 =====================
const GF = 'Datos: FIA · Formula E · Autosport · PTI';
const gen4Scenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'FÓRMULA E · GEN4', title: 'HASTA', big: {from: 0, to: 804, suffix: ' HP'}, bigSize: 380, sub: 'ELÉCTRICOS', tag: '600 KW EN MODO ATAQUE'}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'GEN3 EVO VS GEN4', sub: 'LO QUE CAMBIA', footer: GF,
    left: {name: 'GEN3 EVO', big: '300 KW', rows: ['POTENCIA EN CARRERA', 'PICO: 350 KW', 'REGENERA 600 KW', 'TRACCIÓN TOTAL SOLO EN ATAQUE']},
    right: {name: 'GEN4', big: '450 KW', rows: ['+50 % EN CARRERA', 'PICO: 600 KW (+71 %)', 'REGENERA 700 KW', 'TRACCIÓN TOTAL PERMANENTE']},
    badge: 'EL MÁS POTENTE DE LA HISTORIA'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LAS CIFRAS', sub: 'FICHA OFICIAL FIA', footer: GF, items: [
    {k: '0–100 KM/H: 1.8 S', v: 'Y 0–200 en 4.4 segundos'},
    {k: '335 KM/H', v: 'Velocidad máxima'},
    {k: 'BATERÍA DE 55 KWH', v: '43 % más energía en carrera'},
    {k: '954 KG SIN PILOTO', v: 'Más grande y pesado que el Gen3'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'DEL PAPEL A LA PISTA', sub: 'EL CALENDARIO DEL GEN4', footer: GF, items: [
    {when: 'NOV 2025', what: ['FIA y Formula E', 'presentan el Gen4']},
    {when: '16 NOV 2026', what: ['Primeras pruebas', 'con los doce equipos en Jarama']},
    {when: '18 DIC 2026', what: ['Arranca la temporada', 'Primera cita: Yeda, Arabia Saudita']}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="LA ERA GEN4" l2="YA EMPEZÓ" />,
];
export const Gen4Video: React.FC = () => <Assemble durFrames={gen4Props.durFrames} scenes={gen4Scenes} />;
export const gen4Total = sum(gen4Props.durFrames);
