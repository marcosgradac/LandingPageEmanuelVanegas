import AutoGraphOutlinedIcon from '@mui/icons-material/AutoGraphOutlined';
import WorkspacePremiumOutlinedIcon from '@mui/icons-material/WorkspacePremiumOutlined';
import GroupsOutlinedIcon from '@mui/icons-material/GroupsOutlined';

const stats = [
  { title: '+3', text: 'Modulos para construir la base desde cero.', Icon: AutoGraphOutlinedIcon },
  { title: '100%', text: 'Enfoque tecnico, practico y de gestion.', Icon: WorkspacePremiumOutlinedIcon },
  { title: 'PRO', text: 'Riesgo, disciplina y plan antes de operar.', Icon: GroupsOutlinedIcon },
];

const Stats = () => (
  <section className="stats section" aria-label="Beneficios rapidos">
    <div className="section__inner stats__panel reveal">
      {stats.map(({ title, text, Icon }) => (
        <article key={title} className="stats__item">
          <Icon />
          <div>
            <h2>{title}</h2>
            <p>{text}</p>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default Stats;
