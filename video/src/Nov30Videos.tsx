import React from 'react';
import bydProps from '../public/props-byd.json';
import ferrariProps from '../public/props-ferrari.json';
import h2Props from '../public/props-h2.json';
import torqueProps from '../public/props-torque.json';
import {Assemble, HookScene, VsScene, ListScene, TimelineScene, BarsScene, CloseScene} from './NewsKit';

type S = React.FC<{dur: number}>;
const sum = (d: number[]) => d.reduce((a, b) => a + b, 0);

// ===================== BYD: BLACK FRIDAY EN ALEMANIA + HAMBACH =====================
const BF = 'Datos: Bloomberg · Reuters · CarNewsChina · Quartz';
const bydScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'BYD · BLACK FRIDAY EN ALEMANIA', title: 'HASTA', big: {from: 0, to: 40, suffix: ' %'}, bigSize: 380, sub: 'DE DESCUENTO', tag: 'LA GUERRA DE PRECIOS LLEGÓ A EUROPA'}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'SEAL 6 DM-i TOURING', sub: 'HÍBRIDO ENCHUFABLE · VERSIÓN BOOST', footer: BF,
    left: {name: 'PRECIO DE LISTA', big: '42,990 €', rows: ['ANTES DE LA VENTA', 'FAMILIAR (WAGON)', 'HÍBRIDO ENCHUFABLE', 'PRECIO EN ALEMANIA']},
    right: {name: 'BLACK FRIDAY', big: '26,490 €', rows: ['−16,500 € DE BYD', '≈ 38 % MENOS', 'VENTA: 1 A 28 NOV', 'SI CALIFICAS: 21,990 €']},
    badge: 'CON SUBSIDIO: 49 % MENOS'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'BYD EN ALEMANIA', sub: 'MATRICULACIONES · ENE–OCT 2026', footer: BF, items: [
    {k: '47,961 AUTOS', v: 'Registrados de enero a octubre'},
    {k: '+216 % ANUAL', v: 'Contra 15,171 del mismo periodo de 2025'},
    {k: '1.9 % DEL MERCADO', v: 'Antes de la venta de noviembre'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'LA JUGADA: FABRICAR', sub: 'LA PLANTA DE HAMBACH, FRANCIA', footer: BF, items: [
    {when: '24 NOV', what: ['Negociación exclusiva', 'por la planta de Ineos']},
    {when: '1 DIC', what: ['La UE limita híbridos', 'importados por país']},
    {when: 'INICIO 2027', what: ['Planta de BYD en Hungría', 'Producción en masa']},
    {when: 'FIN 2027', what: ['Meta: producir en Hambach', 'Hasta 140,000 al año con 3 turnos']}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="EN MÉXICO," l2="ARANCEL DE 50 %" />,
];
export const BydVideo: React.FC = () => <Assemble durFrames={bydProps.durFrames} scenes={bydScenes} />;
export const bydTotal = sum(bydProps.durFrames);

// ===================== FERRARI: "UN AÑO ATRÁS" + CONGELAMIENTO DE MOTORES =====================
const FF = 'Datos: Motorsport.com · Crash.net · Grandprix.com · PlanetF1';
const ferrariScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'FERRARI · MOTOR 2027', title: 'UN AÑO', big: {text: 'ATRÁS'}, bigSize: 400, sub: 'EN POTENCIA', tag: 'SEGÚN LEWIS HAMILTON'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'QATAR · CLASIFICACIÓN', sub: 'GP DE QATAR 2026', footer: FF, items: [
    {k: 'HAMILTON: 9.°', v: 'A 1.4 segundos de la pole de Russell'},
    {k: 'LECLERC: 7.°', v: 'A 1.3 segundos de la pole'},
    {k: '«SABEN DÓNDE FALLARON»', v: 'Hamilton, sobre la unidad de potencia'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'EL RELOJ DEL MOTOR', sub: 'DEL V6 HÍBRIDO AL V8 DE 2030', footer: FF, items: [
    {when: '1 OCT 2027', what: ['Pruebas de un cilindro', 'del V8 en dinamómetro']},
    {when: 'CARRERA 13', what: ['2028: se congela el V6', 'Solo mejoras de confiabilidad']},
    {when: '1 JUL 2028', what: ['V8 completo en dinamómetro', 'Permitido desde esa fecha']},
    {when: '2030', what: ['Llega el V8 turbo', 'De 2.1 litros']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'POR QUÉ CONGELAR', sub: 'LO QUE BUSCA LA FIA', footer: FF, items: [
    {k: 'NO DOS PROYECTOS A LA VEZ', v: 'Evita el costo de dos programas'},
    {k: 'NADIE SE ADELANTA', v: 'El motor más fuerte no pasa antes a 2030'},
    {k: 'FALTA DEFINIR AYUDA', v: 'Cómo apoyar a los que van atrás, como Honda'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="LA CARRERA DEL" l2="MOTOR YA EMPEZÓ" />,
];
export const FerrariVideo: React.FC = () => <Assemble durFrames={ferrariProps.durFrames} scenes={ferrariScenes} />;
export const ferrariTotal = sum(ferrariProps.durFrames);

// ===================== MERCEDES NEXTGENH2: CAMIÓN DE HIDRÓGENO LÍQUIDO =====================
const HF2 = 'Datos: Daimler Truck · H2-Tech · Interesting Engineering · TruckExperten';
const h2Scenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'MERCEDES-BENZ · NEXTGENH2', title: 'MÁS DE', big: {from: 0, to: 1000, suffix: ' KM'}, bigSize: 340, sub: 'CON UN TANQUE', tag: 'HIDRÓGENO LÍQUIDO · PLENA CARGA'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'EL CAMIÓN', sub: 'TRACTOCAMIÓN DE CELDAS DE COMBUSTIBLE', footer: HF2, items: [
    {k: '85 KG DE HIDRÓGENO', v: 'Líquido, a −253 °C en dos tanques'},
    {k: 'RECARGA: 10 A 15 MIN', v: 'Con el estándar de recarga de hidrógeno líquido'},
    {k: 'CELDAS CELLCENTRIC', v: 'Convierten el hidrógeno en electricidad'}]}} />,
  ({dur}) => <TimelineScene dur={dur} s={{title: 'DEL PROTOTIPO A LA SERIE', sub: 'DE GENH2 A NEXTGENH2', footer: HF2, items: [
    {when: 'SEP 2023', what: ['Récord: 1,047 km con 40 t', 'En una sola carga']},
    {when: 'MITAD 2024', what: ['Pruebas con clientes', 'Estación pública en Wörth']},
    {when: 'ENE 2026', what: ['Se presenta el NextGenH2', 'Tanques de hasta 85 kg']},
    {when: '2027', what: ['Serie de 100 camiones', 'Planta de Wörth am Rhein']}]}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LA LETRA CHICA', sub: 'ANTES DE EMOCIONARTE', footer: HF2, items: [
    {k: 'SOLO 100 CAMIONES', v: 'Serie pequeña desde 2027'},
    {k: 'CASI LA MITAD YA TIENE DUEÑO', v: 'Flotas lo apartaron antes de producirse'},
    {k: 'MUY POCAS ESTACIONES', v: 'La infraestructura es la gran barrera'}]}} />,
  ({dur}) => <CloseScene dur={dur} l1="CAMIONES QUE" l2="BEBEN HIDRÓGENO" />,
];
export const H2Video: React.FC = () => <Assemble durFrames={h2Props.durFrames} scenes={h2Scenes} />;
export const h2Total = sum(h2Props.durFrames);

// ===================== CABALLOS VS TORQUE =====================
const TF = 'Datos: Motor Trend · Car and Driver · Edmunds · EngineLabs';
const torqueScenes: S[] = [
  ({dur}) => <HookScene dur={dur} s={{kicker: 'CABALLOS VS TORQUE', title: 'SE CRUZAN EN', big: {text: '5,252'}, bigSize: 400, sub: 'RPM', tag: 'EN CUALQUIER MOTOR'}} />,
  ({dur}) => <VsScene dur={dur} s={{title: 'QUÉ MIDE CADA UNO', sub: 'DOS NÚMEROS, UNA MISMA FUERZA', footer: TF,
    left: {name: 'TORQUE', big: 'EL GIRO', rows: ['FUERZA DE TORSIÓN', 'SE MIDE EN LB-FT O N·M', 'SE MIDE EN EL DINAMÓMETRO', 'ARRANCA EL COCHE']},
    right: {name: 'CABALLOS', big: 'EL TRABAJO', rows: ['TORQUE × RPM', 'QUÉ TAN RÁPIDO TRABAJA', 'SE CALCULA, NO SE MIDE', 'UNIDAD: HP O KW']},
    badge: 'LOS DOS VAN DE LA MANO'}} />,
  ({dur}) => <ListScene dur={dur} s={{title: 'LA FÓRMULA', sub: 'CON TORQUE EN LIBRAS PIE', footer: TF, items: [
    {k: 'HP = TORQUE × RPM ÷ 5,252', v: 'Sale de 33,000 ÷ 2π'},
    {k: 'A 5,252 RPM: HP = TORQUE', v: 'Siempre, en cualquier motor'},
    {k: 'ABAJO MANDA EL TORQUE', v: 'Por debajo de 5,252 rpm, lb-ft > hp'},
    {k: 'ARRIBA MANDAN LOS HP', v: 'Por encima de 5,252 rpm, hp > lb-ft'}]}} />,
  ({dur}) => <BarsScene dur={dur} s={{title: 'MISMO TORQUE', sub: 'EJEMPLO CALCULADO · 300 LB-FT CONSTANTES', max: 500, footer: TF,
    bars: [{label: 'A 2,000 RPM', value: 114, text: '114 HP'}, {label: 'A 5,252 RPM', value: 300, text: '300 HP'}, {label: 'A 8,000 RPM', value: 457, text: '457 HP'}], note: 'MÁS RPM = MÁS CABALLOS'}} />,
  ({dur}) => <CloseScene dur={dur} l1="TORQUE Y HP:" l2="UN SOLO MOTOR" />,
];
export const TorqueVideo: React.FC = () => <Assemble durFrames={torqueProps.durFrames} scenes={torqueScenes} />;
export const torqueTotal = sum(torqueProps.durFrames);
