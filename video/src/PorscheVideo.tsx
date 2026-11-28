import React from 'react';
import props from '../public/props-porsche.json';
import {Assemble, HookScene, ListScene, TimelineScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== PORSCHE 718 BOXSTER ELÉCTRICO =====================
const PF = 'Datos: Porsche Newsroom · electrive · New Atlas';
const scenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'PORSCHE 718 BOXSTER ELÉCTRICO', title: 'EL 718 MÁS POTENTE', big: {text: '<3 S'}, sub: '0 A 100 KM/H', tag: 'LA VERSIÓN TOPE · +250 KM/H'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'E-CORE', sub: 'LA BATERÍA DONDE ESTABA EL MOTOR', footer: PF, items: [
    {k: 'BATERÍA DETRÁS DE LOS ASIENTOS', v: 'Distribución de un deportivo de motor central'},
    {k: 'ASIENTO BAJO', v: 'Posición de manejo muy baja'},
    {k: 'TRACCIÓN TRASERA', v: 'En todas las versiones'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'E-SHIFT', sub: 'MARCHAS Y SONIDO VIRTUALES', footer: PF, items: [
    {k: '7 MARCHAS VIRTUALES', v: 'Se cambian con levas en el volante'},
    {k: 'SONIDO DE BÓXER', v: 'Recrea un seis cilindros'},
    {k: 'SEGÚN EL MODO', v: 'Se activa según el modo de manejo'},
    {k: 'SIN PERDER RENDIMIENTO', v: 'No afecta la eficiencia'}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'CHASIS DE 911', sub: 'PIEZAS DE LA CASA', footer: PF, items: [
    {k: 'PIEZAS DEL 911', v: 'Varios componentes del chasis'},
    {k: 'DIRECCIÓN DEL CARRERA GTS', v: 'La misma base de dirección'},
    {k: 'EJE TRASERO DIRECCIONAL', v: 'Por primera vez en un 718'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'EL CAMINO', sub: 'HACIA LA CALLE', footer: PF, items: [
    {when: 'PRUEBAS', what: ['≈4 millones de km', 'En más de 20 países']},
    {when: '24 NOV 2026', what: ['Porsche anuncia', 'la recta final del desarrollo']},
    {when: 'PRODUCCIÓN', what: ['Planta de Stuttgart', 'Zuffenhausen']},
    {when: '1T 2027', what: ['Presentación mundial']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'POR CONFIRMAR', sub: 'PORSCHE AÚN NO LO DICE', footer: PF, items: [
    {k: 'POTENCIA', v: 'Sin cifra oficial'},
    {k: 'BATERÍA Y AUTONOMÍA', v: 'No reveladas'},
    {k: 'PRECIO', v: 'Aún no anunciado'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="UN BOXSTER" l2="SIN MOTOR" />,
];
export const PorscheVideo: React.FC = () => <Assemble durFrames={props.durFrames} scenes={scenes} />;
export const porscheTotal = sum(props.durFrames);
