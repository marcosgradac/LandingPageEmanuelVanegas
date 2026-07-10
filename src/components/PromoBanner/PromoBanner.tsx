import { useEffect, useMemo, useState } from 'react';
import BoltOutlinedIcon from '@mui/icons-material/BoltOutlined';
import LocalOfferOutlinedIcon from '@mui/icons-material/LocalOfferOutlined';
import { PROMO_END_DATE } from '../../config/promo';

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isFinished: boolean;
};

type PromoBannerProps = {
  discount?: number;
  endDate?: string;
};

const getTimeLeft = (endDate: string): TimeLeft => {
  const distance = new Date(endDate).getTime() - Date.now();

  if (distance <= 0) {
    return {
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      isFinished: true,
    };
  }

  return {
    days: Math.floor(distance / (1000 * 60 * 60 * 24)),
    hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((distance / (1000 * 60)) % 60),
    seconds: Math.floor((distance / 1000) % 60),
    isFinished: false,
  };
};

const formatUnit = (value: number) => value.toString().padStart(2, '0');

const PromoBanner = ({ discount = 20, endDate = PROMO_END_DATE }: PromoBannerProps) => {
  const [timeLeft, setTimeLeft] = useState(() => getTimeLeft(endDate));

  useEffect(() => {
    setTimeLeft(getTimeLeft(endDate));

    const intervalId = window.setInterval(() => {
      const nextTimeLeft = getTimeLeft(endDate);
      setTimeLeft(nextTimeLeft);

      if (nextTimeLeft.isFinished) {
        window.clearInterval(intervalId);
      }
    }, 1000);

    return () => window.clearInterval(intervalId);
  }, [endDate]);

  const countdownItems = useMemo(
    () => [
      { label: 'DIAS', value: timeLeft.days },
      { label: 'HORAS', value: timeLeft.hours },
      { label: 'MINUTOS', value: timeLeft.minutes },
      { label: 'SEGUNDOS', value: timeLeft.seconds },
    ],
    [timeLeft]
  );

  return (
    <section className="promo-banner" aria-label="Oferta limitada del 20 por ciento de descuento">
      <div className="promo-banner__inner">
        <div className="promo-banner__offer">
          <span className="promo-banner__icon" aria-hidden="true">
            <BoltOutlinedIcon />
          </span>
          <div>
            <small>OFERTA LIMITADA</small>
            <strong>{discount}% DE DESCUENTO</strong>
            <p>En todos nuestros servicios web</p>
          </div>
        </div>

        <div className="promo-banner__message">
          <span className="promo-banner__icon promo-banner__icon--soft" aria-hidden="true">
            <LocalOfferOutlinedIcon />
          </span>
          <p>
            Transforma tu idea en una web profesional y obtene{' '}
            <span>{discount}% OFF</span> por tiempo limitado.
          </p>
        </div>

        <div className="promo-banner__countdown" aria-live="polite">
          {timeLeft.isFinished ? (
            <strong className="promo-banner__finished">Promocion finalizada</strong>
          ) : (
            countdownItems.map((item, index) => (
              <div className="promo-banner__time" key={item.label}>
                <strong>
                  {formatUnit(item.value)}
                  {index < countdownItems.length - 1 && <span>:</span>}
                </strong>
                <small>{item.label}</small>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;

