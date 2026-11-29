import React from 'react';
import hibProps from '../public/props-hib.json';
import solidoProps from '../public/props-solido.json';
import regenProps from '../public/props-regen.json';
import gtiProps from '../public/props-gti.json';
import {Assemble, HookScene, VsScene, ListScene, TimelineScene, BarsScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== HÍBRIDOS Y ELÉCTRICOS EN MÉXICO (AMDA, ene–oct 2026) =====================
const HF = 'Datos: AMDA · INEGI · MexCham · Comisión Europea';
const hibScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'HÍBRIDOS Y ELÉCTRICOS · MÉXICO', title: 'YA SON', big: {from: 0, to: 13.1, dec: 1, suffix: ' %'}, bigSize: 440, sub: 'DEL MERCADO', tag: 'AUTOS NUEVOS · ENE–OCT 2026'}} />,
  ({dur}) => <BarsScene dur={dur} s={{title: 'QUÉ SE VENDE', sub: 'DE CADA 100 HÍBRIDOS Y ELÉCTRICOS', max: 70, footer: HF,
    bars: [{label: 'HÍBRIDOS SIN ENCHUFE', value: 66.3, text: '66'}, {label: 'HÍBRIDOS ENCHUFABLES', value: 17.8, text: '18'}, {label: 'ELÉCTRICOS PUROS', value: 15.9, text: '16'}], note: 'EL HÍBRIDO TRADICIONAL MANDA'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LOS NÚMEROS', sub: 'AMDA · CIFRAS DE INEGI', footer: HF, items: [
    {k: 'ENE–OCT: 169,043', v: 'Unidades vendidas · +45.4 % anual'},
    {k: 'OCTUBRE: 19,836', v: 'Unidades en el mes · +42.6 % anual'},
    {k: '4 ESTADOS = 56 %', v: 'CDMX · Edomex · Nuevo León · Jalisco'}]}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'CÓMO SE CARGAN', sub: 'DOS CAMINOS A LA ELECTRIFICACIÓN', footer: HF,
    left: {name: 'HÍBRIDO', big: '66 %', rows: ['SIN ENCHUFE', 'FRENA Y RECARGA', 'MOTOR DE COMBUSTIÓN', 'LA MÁS VENDIDA']},
    right: {name: 'ELÉCTRICO', big: '16 %', rows: ['SOLO BATERÍA', 'SE CARGA EN LA RED', 'SIN MOTOR DE GASOLINA', 'PLUG-IN: 18 %']},
    badge: 'EL HÍBRIDO SIN ENCHUFE MANDA'}} />,
  ({dur}) => <CloseScene dur={dur} l1="MÉXICO YA" l2="ELECTRIFICA" />,
];
export const HibVideo: React.FC = () => <Assemble durFrames={hibProps.durFrames} scenes={hibScenes} />;
export const hibTotal = sum(hibProps.durFrames);

// ===================== BATERÍAS DE ESTADO SÓLIDO =====================
const SF = 'Datos: AIN · AVweb · EnergyTrend · SMM';
const solidoScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'BATERÍAS DE ESTADO SÓLIDO', title: 'EL SALTO', big: {from: 250, to: 410}, sub: 'WH POR KILO', tag: 'CASI 60 % MÁS QUE EL ION-LITIO'}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'LÍQUIDO VS SÓLIDO', sub: 'EL ELECTROLITO CAMBIA TODO', footer: SF,
    left: {name: 'ION-LITIO', big: '≈250', rows: ['ELECTROLITO LÍQUIDO', 'INFLAMABLE', 'WH/KG: 245 A 260', 'LO DE HOY']},
    right: {name: 'ESTADO SÓLIDO', big: '410', rows: ['ELECTROLITO SÓLIDO', 'MENOS RIESGO DE FUEGO', 'MÁS ENERGÍA POR PESO', 'AÚN EN PRUEBAS']},
    badge: 'MÁS ENERGÍA, MENOS PESO'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EL AVIÓN', sub: 'HELIOS HORIZON · PIPISTREL TAURUS', footer: SF, items: [
    {k: '17,200 PIES', v: 'Unos 5,200 metros de altura'},
    {k: 'USÓ 36 % DE LA BATERÍA', v: 'Le sobró el 64 %'},
    {k: '3,000 M EN 27 MIN', v: '3 récords por validar ante la FAI'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'EN LOS AUTOS', sub: 'GOTION · CHINA', footer: SF, items: [
    {when: '12 NOV', what: ['Línea piloto de 0.2 GWh', 'Rendimiento de 90 %']},
    {when: 'AHORA', what: ['Arranca la línea de 2 GWh', 'Producción masiva en preparación']},
    {when: '2027', what: ['Lotes pequeños', 'Pruebas en autos']}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="EL SÓLIDO" l2="YA VUELA" />,
];
export const SolidoVideo: React.FC = () => <Assemble durFrames={solidoProps.durFrames} scenes={solidoScenes} />;
export const solidoTotal = sum(solidoProps.durFrames);

// ===================== FRENADO REGENERATIVO =====================
const RF = 'Datos: Raceteq · Clemson · McLaren · Brembo';
const regenScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'HÍBRIDOS, ELÉCTRICOS Y F1', title: 'EL FRENO', big: {text: 'RECARGA'}, bigSize: 330, sub: 'TU BATERÍA', tag: 'FRENADO REGENERATIVO'}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'CÓMO FRENA', sub: 'DOS FORMAS DE DETENER UN COCHE', footer: RF,
    left: {name: 'FRENO NORMAL', big: 'CALOR', rows: ['PASTILLAS ROZAN EL DISCO', 'LA ENERGÍA SE DISIPA', 'SOLO CALOR', 'SE PIERDE']},
    right: {name: 'REGENERATIVO', big: 'CORRIENTE', rows: ['EL MOTOR ES GENERADOR', 'FRENA EL COCHE', 'SE GUARDA EN LA BATERÍA', 'LA USAS AL ACELERAR']},
    badge: 'MOTOR → GENERADOR'}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'DE LA PISTA A LA CALLE', sub: 'ASÍ LLEGÓ A TU AUTO', footer: RF, items: [
    {when: '2009', what: ['La F1 estrena el KERS', 'Primeros coches con recuperación']},
    {when: '2014', what: ['Llega el MGU-K', 'Híbridos turbo en F1']},
    {when: '2026', what: ['Desaparece el MGU-H', 'El MGU-K regenera más']},
    {when: 'HOY', what: ['Casi todos los híbridos', 'y eléctricos de calle lo usan']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'SUS LÍMITES', sub: 'POR ESO SIGUEN LAS PASTILLAS', footer: RF, items: [
    {k: 'FRENADA DE EMERGENCIA', v: 'El motor solo no alcanza'},
    {k: 'MUY POCA VELOCIDAD', v: 'Pierde fuerza casi detenido'},
    {k: 'UNA COMPUTADORA REPARTE', v: 'Divide el trabajo entre motor y frenos'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="ENERGÍA QUE" l2="NO SE TIRA" />,
];
export const RegenVideo: React.FC = () => <Assemble durFrames={regenProps.durFrames} scenes={regenScenes} />;
export const regenTotal = sum(regenProps.durFrames);

// ===================== VW GOLF GTI 1976 =====================
const GF = 'Datos: VW Newsroom · PistonHeads · CarScoops · NetCarShow';
const gtiScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'VW GOLF GTI 1976 · EDICIÓN LIMITADA', title: 'VUELVE EL MANUAL', big: {from: 0, to: 1976}, sub: 'UNIDADES', tag: 'LA ÚNICA GTI ACTUAL CON PALANCA'}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'GTI VS GTI', sub: '50 AÑOS DE DIFERENCIA', footer: GF,
    left: {name: 'GTI ORIGINAL 1976', big: '110 CV', rows: ['0-100 EN 9.0 S', '182 KM/H', '1.6 L · 4 CILINDROS', 'CAJA MANUAL']},
    right: {name: 'GTI 1976 NUEVO', big: '325 CV', rows: ['0-100 EN 5.8 S', '270 KM/H', '2.0 L TURBO', 'CAJA MANUAL']},
    badge: 'CASI 3 VECES LA POTENCIA'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LO QUE LLEVA', sub: 'GOLF GTI 1976 · MODELO 2027', footer: GF, items: [
    {k: '2.0 TURBO · 325 CV', v: 'Mismo motor del GTI Edition 50 · 380 Nm'},
    {k: 'MANUAL DE 6 VELOCIDADES', v: 'Sin opción de caja automática'},
    {k: 'PERILLA DE PELOTA DE GOLF', v: 'Homenaje al primer GTI'},
    {k: 'PLACA "ONE OF 1976"', v: 'Cada unidad va numerada'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'LA HISTORIA', sub: 'DE 1975 A 2027', footer: GF, items: [
    {when: '1975', what: ['Debut en Fráncfort', 'Estudio del primer GTI']},
    {when: '1976', what: ['Salen a la venta', 'Planeados: 5,000 · hechos: 461,690']},
    {when: '2024', what: ['Se va el manual', 'Solo caja automática DSG']},
    {when: 'NOV 2026', what: ['Presentación en Essen', 'Vuelve el manual']},
    {when: 'T1 2027', what: ['Llega a Europa', 'Se fabrica en Wolfsburg']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LA LETRA CHICA', sub: 'ANTES DE EMOCIONARTE', footer: GF, items: [
    {k: 'SOLO EUROPA POR AHORA', v: 'Sin confirmar para México'},
    {k: 'MÁS LENTO QUE EL DSG', v: '5.8 s contra 5.3 s del Edition 50'},
    {k: 'PRECIO: POR ANUNCIAR', v: 'Volkswagen aún no lo publica'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="TRES PEDALES" l2="OTRA VEZ" />,
];
export const GtiVideo: React.FC = () => <Assemble durFrames={gtiProps.durFrames} scenes={gtiScenes} />;
export const gtiTotal = sum(gtiProps.durFrames);
