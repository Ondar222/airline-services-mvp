import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  onAdd: (service: Service) => void;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onAdd }) => {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="service-card">
      <div className="service-card__content">
        <h3 className="service-card__name">{service.name}</h3>
        <p className="service-card__price">{formatPrice(service.price)}</p>
      </div>
      <button
        className="service-card__button"
        onClick={() => onAdd(service)}
        aria-label={`Добавить ${service.name}`}
      >
        Добавить
      </button>
    </div>
  );
};

