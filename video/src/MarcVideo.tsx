import React from 'react';
import marcProps from '../public/props-marc.json';
import {Assemble, HookScene, VsScene, ListScene, TimelineScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== MARC MÁRQUEZ SE RETIRA =====================
const MF = 'Datos: MotoGP.com · Honda Racing · Europa Press · AP';
const marcScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'MARC MÁRQUEZ SE RETIRA', title: 'ADIÓS, 93', big: {from: 0, to: 10}, sub: 'TÍTULOS MUNDIALES', tag: 'OCHO EN LA CATEGORÍA REINA'}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'DEL 125 AL TRONO', sub: '2008 – 2013', footer: MF, items: [
    {when: '2008', what: ['Debuta en el Mundial a los 15', 'GP de Portugal · 125cc']},
    {when: '2010', what: ['Campeón de 125cc', 'Con Derbi · 1ª victoria en Mugello']},
    {when: '2012', what: ['Campeón de Moto2', 'Tras operarse de la vista en 2011']},
    {when: '2013', what: ['Campeón de MotoGP como novato', 'El más joven: 20 años y 266 días']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LA ERA HONDA', sub: '6 TÍTULOS EN 7 AÑOS', footer: MF, items: [
    {k: '2014 · ARRANQUE PERFECTO', v: 'Gana las 10 primeras carreras del año'},
    {k: '2015 · TROPIEZO', v: 'Pierde el título: termina 3º'},
    {k: '2016 – 2019 · 4 TÍTULOS', v: 'Cuatro coronas seguidas con Honda'},
    {k: '2019 · SU MEJOR AÑO', v: '12 victorias en 19 carreras · 420 puntos'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'CAÍDA Y REGRESO', sub: '2020 – 2024', footer: MF, items: [
    {when: '19 JUL 2020', what: ['Se rompe el húmero derecho', 'Jerez · pierde la temporada']},
    {when: '2021', what: ['Regresa y vuelve a ganar', 'En el GP de Alemania']},
    {when: 'FIN 2023', what: ['Deja Honda tras 11 temporadas', 'Ficha con Gresini Ducati']},
    {when: '2024', what: ['Gana en Aragón: 1,043 días', 'después · 3º del campeonato']}]}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'DOS MARCAS', sub: 'SUS TÍTULOS DE MOTOGP', footer: MF,
    left: {name: 'HONDA', big: '6 TÍTULOS', rows: ['11 TEMPORADAS', '2013 – 2023', '6 TÍTULOS EN 7 AÑOS', 'LESIONES DESDE 2020']},
    right: {name: 'DUCATI', big: '2 TÍTULOS', rows: ['3 TEMPORADAS', '2024 – 2026', '2 TÍTULOS SEGUIDOS', '2025: 11 VICTORIAS']},
    badge: '10 MUNDIALES EN TOTAL'}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'EL ÚLTIMO CAPÍTULO', sub: '2025 – 2026', footer: MF, items: [
    {when: '2025', what: ['Ducati oficial: 11 victorias', 'Título en Motegi, 28 de sep']},
    {when: '9 MAY 2026', what: ['Se fractura el pie en Le Mans']},
    {when: '22 NOV 2026', what: ['Campeón en Portugal', 'Su 8º título de MotoGP']},
    {when: '27 NOV 2026', what: ['Anuncia su retiro', 'Última carrera: Valencia, domingo']}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="HIZO" l2="HISTORIA" />,
];
export const MarcVideo: React.FC = () => <Assemble durFrames={marcProps.durFrames} scenes={marcScenes} />;
export const marcTotal = sum(marcProps.durFrames);
