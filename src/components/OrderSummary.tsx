import { SelectedService } from '../types';

interface OrderSummaryProps {
  selectedServices: SelectedService[];
  onPlaceOrder: () => void;
}

export const OrderSummary: React.FC<OrderSummaryProps> = ({
  selectedServices,
  onPlaceOrder,
}) => {
  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('ru-RU', {
      style: 'currency',
      currency: 'RUB',
      minimumFractionDigits: 0,
    }).format(price);
  };

  const totalAmount = selectedServices.reduce(
    (sum, service) => sum + service.price * service.quantity,
    0
  );

  if (selectedServices.length === 0) {
    return null;
  }

  return (
    <div className="order-summary">
      <h2 className="order-summary__title">Итого</h2>
      <div className="order-summary__services">
        {selectedServices.map((service) => (
          <div key={service.id} className="order-summary__item">
            <span className="order-summary__item-name">
              {service.name}
              {service.quantity > 1 && ` × ${service.quantity}`}
            </span>
            <span className="order-summary__item-price">
              {formatPrice(service.price * service.quantity)}
            </span>
          </div>
        ))}
      </div>
      <div className="order-summary__total">
        <span className="order-summary__total-label">Общая сумма:</span>
        <span className="order-summary__total-amount">{formatPrice(totalAmount)}</span>
      </div>
      <button
        className="order-summary__button"
        onClick={onPlaceOrder}
        aria-label="Оформить заказ"
      >
        Оформить заказ
      </button>
    </div>
  );
};

