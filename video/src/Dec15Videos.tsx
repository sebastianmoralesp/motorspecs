import React from 'react';
import vasseurProps from '../public/props-vasseur.json';
import dctProps from '../public/props-dct.json';
import dakarProps from '../public/props-dakar.json';
import {Assemble, HookScene, VsScene, ListScene, TimelineScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== FERRARI: VASSEUR RENUNCIA Y LOS JEFES DE LA ERA MODERNA =====================
const VF = 'Datos: F1.com · BBC · Motorsport.com · Sky Sport · Atlasbig';
const vasseurScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'FERRARI · 14 DIC 2026', title: 'VASSEUR SE VA', big: {text: '4 AÑOS'}, bigSize: 440, sub: 'SIN TÍTULO', tag: 'RENUNCIÓ POR «MOTIVOS PERSONALES»'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'QUÉ PASÓ', sub: 'ANUNCIO DE FERRARI · 14 DIC', footer: VF, items: [
    {k: 'RENUNCIA INMEDIATA', v: 'Fred Vasseur deja el cargo tras cuatro años'},
    {k: 'INTERINO: BENEDETTO VIGNA', v: 'El director ejecutivo dirige el equipo'},
    {k: 'SUCESOR ANTES DE 2027', v: 'Se evalúan candidatos internos y externos'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'LOS JEFES DE FERRARI', sub: 'DE TODT A MATTIACCI', footer: VF, items: [
    {when: '1993–2007', what: ['Jean Todt', '13 títulos mundiales']},
    {when: '2008–2014', what: ['Stefano Domenicali', 'Título de constructores 2008']},
    {when: '2014', what: ['Marco Mattiacci', 'Siete meses, cero victorias']}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'LOS ÚLTIMOS TRES', sub: 'DESDE TODT: 5 JEFES, 1 TÍTULO', footer: VF, items: [
    {when: '2015–2018', what: ['Maurizio Arrivabene', '14 victorias · 0 títulos']},
    {when: '2019–2022', what: ['Mattia Binotto', '7 victorias · 0 títulos']},
    {when: '2023–2026', what: ['Fred Vasseur', '8 victorias · 0 títulos']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: '¿QUIÉN SIGUE?', sub: 'NOMBRES QUE SUENAN · NO CONFIRMADOS', footer: 'Ferrari no ha confirmado ningún candidato · F1.com · SportBible', items: [
    {k: 'ANTONELLO COLETTA', v: 'Dirige el programa de resistencia de Ferrari'},
    {k: 'CHRISTIAN HORNER', v: 'Ex jefe de Red Bull; Ferrari no lo ha buscado'},
    {k: 'ANDREA STELLA', v: 'Jefe de McLaren; renovó contrato en 2024'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="¿QUIÉN LLEGA" l2="A FERRARI?" />,
];
export const VasseurVideo: React.FC = () => <Assemble durFrames={vasseurProps.durFrames} scenes={vasseurScenes} />;
export const vasseurTotal = sum(vasseurProps.durFrames);

// ===================== CAJA DE DOBLE EMBRAGUE (DCT) =====================
const DF = 'Datos: Porsche · Autocar · Hagerty · VW · Wikipedia';
const dctScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'CÓMO FUNCIONA UNA CAJA DCT', title: 'SU CAMBIO TARDA', big: {text: '0.04 S'}, bigSize: 480, sub: 'DOBLE EMBRAGUE', tag: 'LA MARCHA YA ESTÁ PUESTA'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'DOS CAJAS EN UNA', sub: 'CADA EJE, SU EMBRAGUE', footer: DF, items: [
    {k: 'EJE IMPAR', v: 'Primera, tercera y quinta, con su embrague'},
    {k: 'EJE PAR', v: 'Segunda, cuarta y sexta, con su embrague'},
    {k: 'UNO TRABAJA, OTRO ESPERA', v: 'Solo un embrague transmite a la vez'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'ASÍ CAMBIA', sub: 'DE PRIMERA A SEGUNDA', footer: DF, items: [
    {when: '1', what: ['Aceleras en primera', 'El embrague 1 transmite el par']},
    {when: '2', what: ['La segunda ya está puesta', 'Pre-seleccionada en el otro eje']},
    {when: '3', what: ['Un embrague se abre', 'Y el otro se cierra']},
    {when: '4', what: ['El motor no deja de empujar', 'Sin corte de par']}]}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'MANUAL VS DCT', footer: DF,
    left: {name: 'MANUAL', big: 'CORTA EL PAR', rows: ['TÚ PISAS EL EMBRAGUE', 'SE INTERRUMPE LA FUERZA', 'LA MARCHA SE METE DESPUÉS', 'EL TURBO PIERDE PRESIÓN']},
    right: {name: 'DCT', big: 'NO CORTA', rows: ['LA COMPUTADORA CAMBIA', 'CASI SIN INTERRUPCIÓN', 'LA MARCHA YA ESTABA LISTA', 'EL TURBO MANTIENE PRESIÓN']},
    badge: 'POR ESO LA USA PORSCHE'}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'DE LA PISTA A TU COCHE', sub: 'HISTORIA DE LA DCT', footer: DF, items: [
    {when: '1983', what: ['Porsche 956', 'Primeras pruebas del PDK']},
    {when: '1986', what: ['Porsche 962 C', 'Gana en el mundial con PDK']},
    {when: '2003', what: ['VW Golf R32', 'Primera DCT de serie']},
    {when: '2008', what: ['Porsche 911 (997)', 'El PDK llega a un Porsche de calle']}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="LA SIGUIENTE" l2="YA ESTABA LISTA" />,
];
export const DctVideo: React.FC = () => <Assemble durFrames={dctProps.durFrames} scenes={dctScenes} />;
export const dctTotal = sum(dctProps.durFrames);

// ===================== DAKAR 2027: HISTORIA Y CATEGORÍAS =====================
const KF = 'Datos: Dakar.com · Motorgrail · DirtFish · Motorsport Media';
const dakarScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'DAKAR 2027 · 9–23 ENERO', title: 'EL DAKAR VUELVE A', big: {text: 'ÁFRICA'}, bigSize: 440, sub: 'DESDE PORTUGAL', tag: '4,341 KM HASTA MARRAKECH'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EL ORIGEN', sub: 'LA IDEA DE THIERRY SABINE', footer: KF, items: [
    {k: '26 DIC 1978 · PARÍS', v: 'Salen más de 170 competidores del Trocadéro'},
    {k: '10,000 KM HASTA DAKAR', v: 'Solo 74 vehículos llegan a la meta'},
    {k: 'PRIMER CAMPEÓN', v: 'Cyril Neveu, en una Yamaha 500 XT'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'UN RALLY NÓMADA', sub: 'DE ÁFRICA A ÁFRICA', footer: KF, items: [
    {when: '2001', what: ['Último París–Dakar', 'Jutta Kleinschmidt, única ganadora']},
    {when: '2008', what: ['Cancelado', 'Por amenaza terrorista']},
    {when: '2009–19', what: ['Sudamérica', 'Once ediciones']},
    {when: '2020–26', what: ['Arabia Saudita', 'Siete ediciones']},
    {when: '2027', what: ['Portugal y Marruecos', 'Vuelve el cruce a África']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LAS CATEGORÍAS', sub: 'QUIÉN COMPITE EN 2027', footer: KF, items: [
    {k: 'MOTOS · RALLYGP', v: 'La clase reina, con equipos de fábrica'},
    {k: 'MOTOS · RALLY2 Y MALLE MOTO', v: 'Malle Moto: sin asistencia ni mecánicos'},
    {k: 'AUTOS Y SSV (T4)', v: 'Autos de fábrica y buggies ligeros'},
    {k: 'SIN QUADS', v: 'La clase se canceló tras caer a 10 en 2024'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="LA CARRERA" l2="MÁS DURA" />,
];
export const DakarVideo: React.FC = () => <Assemble durFrames={dakarProps.durFrames} scenes={dakarScenes} />;
export const dakarTotal = sum(dakarProps.durFrames);
