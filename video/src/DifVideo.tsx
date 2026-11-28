import React from 'react';
import props from '../public/props-dif.json';
import {Assemble, HookScene, VsScene, ListScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== DIFERENCIAL: ABIERTO VS AUTOBLOCANTE =====================
const DF = 'Datos: Wikipedia · Engineering Letters · InsideEVs';
const scenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'CÓMO FUNCIONA UN DIFERENCIAL', title: 'LA RUEDA QUE PATINA', big: {text: '70 N·M'}, sub: 'ES TODO LO QUE LLEGA', tag: 'EJEMPLO: UNA RUEDA EN HIELO'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'PARA QUÉ SIRVE', sub: 'LA CURVA ES EL PROBLEMA', footer: DF, items: [
    {k: 'EN CURVA, RUEDAS DISTINTAS', v: 'La de afuera recorre más camino que la de adentro'},
    {k: 'GIRAN A DISTINTA VELOCIDAD', v: 'El diferencial lo permite con un tren de engranes'},
    {k: 'LA SUMA SE MANTIENE', v: 'Proporcional a la velocidad de entrada'}]}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'ABIERTO VS AUTOBLOCANTE', footer: DF,
    left: {name: 'ABIERTO', big: 'MISMO PAR', rows: ['IGUAL EN LAS DOS RUEDAS', 'SI UNA PATINA, SE PIERDE', 'BASTA PARA CALLE', 'SENCILLO']},
    right: {name: 'AUTOBLOCANTE', big: 'RESISTE', rows: ['FRENA LA DIFERENCIA', 'PAR A LA RUEDA CON AGARRE', 'DEPORTIVOS Y CARRERAS', 'MÁS COMPLEJO']},
    badge: 'ENTRE EL ABIERTO Y EL BLOQUEADO'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'TIPOS DE AUTOBLOCANTE', sub: 'TRES FORMAS DE LOGRARLO', footer: DF, items: [
    {k: 'SENSIBLE A LA VELOCIDAD', v: 'Acoplamiento viscoso con fluido de silicón'},
    {k: 'SENSIBLE AL PAR', v: 'Embragues con rampas'},
    {k: 'ELECTRÓNICO', v: 'Embrague multidisco, como el del VW Polo GTI Clubsport'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EN LA PISTA Y EN LA CALLE', sub: 'QUÉ CAMBIA AL MANEJAR', footer: DF, items: [
    {k: 'EN RECTA', v: 'Si una rueda patina, el par pasa a la que agarra'},
    {k: 'EN CURVA', v: 'La rueda interior recibe más par'},
    {k: 'EL COSTO', v: 'Puede causar subviraje'},
    {k: 'EL BENEFICIO', v: 'Más estabilidad en coches potentes'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="EL PAR VA" l2="AL AGARRE" />,
];
export const DifVideo: React.FC = () => <Assemble durFrames={props.durFrames} scenes={scenes} />;
export const difTotal = sum(props.durFrames);
