import React from 'react';
import props from '../public/props-polo.json';
import {Assemble, HookScene, VsScene, ListScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== VW ID. POLO GTI CLUBSPORT =====================
const VF = 'Datos: InsideEVs · Electrek · The EV Report · Carscoops';
const scenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'VW ID. POLO GTI CLUBSPORT', title: 'UN POLO DE 362 HP', big: {prefix: '+', from: 0, to: 139}, sub: 'HP MÁS QUE EL GTI', tag: 'CONCEPTO ELÉCTRICO · 2 PUERTAS'}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'GTI VS CLUBSPORT', sub: 'DE SERIE CONTRA CONCEPTO', footer: VF,
    left: {name: 'ID. POLO GTI', big: '223 HP', rows: ['290 NM DE PAR', '0-100 EN 6.8 S', '4 PUERTAS', 'MODELO DE SERIE']},
    right: {name: 'CLUBSPORT', big: '362 HP', rows: ['550 NM DE PAR', '0-100 EN 4.7 S', '240 KM/H MÁXIMA', '2 PUERTAS · 2 PLAZAS']},
    badge: 'DE 6.8 A 4.7 SEGUNDOS'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EL MOTOR', sub: 'PRESTADO DE UN HERMANO MAYOR', footer: VF, items: [
    {k: 'MOTOR APP550', v: 'Pensado para el eje trasero del ID.7 e ID. Tiguan'},
    {k: 'BATERÍA DE 52 KWH', v: 'Entrega hasta 290 kW por momentos'},
    {k: 'SUBCHASIS NUEVO', v: 'Tuvieron que rediseñar el frente para que cupiera'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EL RETO', sub: 'TRACCIÓN DELANTERA', footer: VF, items: [
    {k: 'TODO EL PAR AL FRENTE', v: '550 Nm solo en las ruedas delanteras'},
    {k: 'DIFERENCIAL BLOQUEABLE', v: 'Electrónico, con embrague multidisco'},
    {k: 'SI UNA RUEDA PATINA', v: 'Manda el par a las dos ruedas'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'PARA LA PISTA', sub: 'HECHO PARA RODAR', footer: VF, items: [
    {k: 'FRENOS CERÁMICOS', v: 'Nuevos para frenar la potencia extra'},
    {k: 'CHASIS ADAPTATIVO', v: 'Afinado para circuito'},
    {k: 'ALERÓN DE CARBONO', v: 'Grande, sobre la línea del techo'},
    {k: 'INTERIOR DE CARRERAS', v: 'Asientos de cubeta con arnés, sin asientos traseros'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'POR CONFIRMAR', sub: 'ES SOLO UN CONCEPTO', footer: VF, items: [
    {k: 'SIN VERSIÓN DE SERIE', v: 'VW no confirmó producción'},
    {k: 'DEBUT PÚBLICO', v: 'Essen Motor Show · 27 nov al 6 dic'},
    {k: '50 AÑOS DEL GTI', v: 'Lo presenta para celebrar el aniversario'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="EL GTI" l2="ELÉCTRICO" />,
];
export const PoloVideo: React.FC = () => <Assemble durFrames={props.durFrames} scenes={scenes} />;
export const poloTotal = sum(props.durFrames);
