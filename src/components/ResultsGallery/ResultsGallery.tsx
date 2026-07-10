import { useEffect, useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import InsertPhotoOutlinedIcon from '@mui/icons-material/InsertPhotoOutlined';
import { IconButton } from '@mui/material';
import { ResultItem, results } from '../../data/results';

const ResultsGallery = () => {
  const [activeResult, setActiveResult] = useState<ResultItem | null>(null);

  useEffect(() => {
    if (!activeResult) {
      return undefined;
    }

    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveResult(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeResult]);

  return (
    <section id="resultados" className="results-gallery section">
      <div className="section__inner">
        <div className="section-heading reveal">
          <span className="eyebrow">EXPERIENCIA Y RESULTADOS</span>
          <h2>Resultados construidos con contenido y estrategia</h2>
          <p>
            Parte de la experiencia aplicada en creacion de contenido, crecimiento de cuentas y desarrollo de comunidades digitales.
          </p>
        </div>

        {results.length > 0 ? (
          <div className="results-gallery__grid">
            {results.map((result) => (
              <button
                className={`results-card reveal ${result.featured ? 'results-card--featured' : ''}`}
                key={result.title}
                onClick={() => setActiveResult(result)}
                type="button"
              >
                <span className="results-card__media">
                  <img src={result.image} alt={result.alt} loading="lazy" />
                </span>
                <span className="results-card__body">
                  <small>{result.platform}</small>
                  <strong>{result.title}</strong>
                  <span>{result.description}</span>
                </span>
              </button>
            ))}
          </div>
        ) : (
          <div className="results-gallery__empty reveal">
            <InsertPhotoOutlinedIcon aria-hidden="true" />
            <strong>Capturas de resultados pendientes de cargar</strong>
            <p>
              No encontre imagenes reales adjuntas de YouTube, Instagram o TikTok. La seccion queda lista para agregarlas en
              <code> public/assets/results/</code> sin inventar metricas.
            </p>
          </div>
        )}
      </div>

      {activeResult && (
        <div className="results-modal" role="dialog" aria-modal="true" aria-label={activeResult.title} onClick={() => setActiveResult(null)}>
          <div className="results-modal__content" onClick={(event) => event.stopPropagation()}>
            <IconButton className="results-modal__close" onClick={() => setActiveResult(null)} aria-label="Cerrar captura ampliada">
              <CloseIcon />
            </IconButton>
            <img src={activeResult.image} alt={activeResult.alt} />
            <div>
              <small>{activeResult.platform}</small>
              <strong>{activeResult.title}</strong>
              <p>{activeResult.description}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ResultsGallery;

