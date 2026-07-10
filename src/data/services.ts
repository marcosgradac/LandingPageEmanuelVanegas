import AutoGraphOutlinedIcon from '@mui/icons-material/AutoGraphOutlined';
import CandlestickChartOutlinedIcon from '@mui/icons-material/CandlestickChartOutlined';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';
import PsychologyOutlinedIcon from '@mui/icons-material/PsychologyOutlined';
import QueryStatsOutlinedIcon from '@mui/icons-material/QueryStatsOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';

export const services = [
  {
    title: 'Trading desde Cero',
    tag: 'Principiante',
    description: 'Conceptos base, lectura de graficos, estructura de mercado y primeros pasos con criterio.',
    Icon: CandlestickChartOutlinedIcon,
  },
  {
    title: 'Analisis Tecnico',
    tag: 'Intermedio',
    description: 'Soportes, resistencias, tendencias, entradas y salidas con una lectura mas ordenada.',
    Icon: QueryStatsOutlinedIcon,
  },
  {
    title: 'Gestion del Riesgo',
    tag: 'Clave',
    description: 'Reglas para cuidar capital, medir posicion y evitar operar por impulso.',
    Icon: ShieldOutlinedIcon,
  },
  {
    title: 'Psicologia del Trader',
    tag: 'Mentalidad',
    description: 'Rutinas, disciplina y control emocional para sostener decisiones en el mercado.',
    Icon: PsychologyOutlinedIcon,
  },
  {
    title: 'Practica Guiada',
    tag: 'En vivo',
    description: 'Sesiones de seguimiento para revisar escenarios, dudas y oportunidades del mercado.',
    Icon: AutoGraphOutlinedIcon,
  },
  {
    title: 'Comunidad',
    tag: 'Acompanamiento',
    description: 'Un espacio para avanzar con apoyo, correcciones y contenidos organizados.',
    Icon: GroupsOutlinedIcon,
  },
];
