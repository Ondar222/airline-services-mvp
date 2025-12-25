import { useState } from 'react';
import { Service, SelectedService } from './types';
import { services } from './data';
import { ServiceCard } from './components/ServiceCard';
import { OrderSummary } from './components/OrderSummary';
import './App.css';

function App() {
  const [selectedServices, setSelectedServices] = useState<SelectedService[]>([]);

  const handleAddService = (service: Service) => {
    setSelectedServices((prev) => {
      const existingService = prev.find((s) => s.id === service.id);
      
      if (existingService) {
        return prev.map((s) =>
          s.id === service.id
            ? { ...s, quantity: s.quantity + 1 }
            : s
        );
      }
      
      return [...prev, { ...service, quantity: 1 }];
    });
  };

  const handlePlaceOrder = () => {
    alert('Заказ оформлен!');
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Дополнительные услуги</h1>
      </header>
      <main className="app__main">
        <section className="services-section">
          <h2 className="services-section__title">Доступные услуги</h2>
          <div className="services-list">
            {services.map((service) => (
              <ServiceCard
                key={service.id}
                service={service}
                onAdd={handleAddService}
              />
            ))}
          </div>
        </section>
        <aside className="order-section">
          <OrderSummary
            selectedServices={selectedServices}
            onPlaceOrder={handlePlaceOrder}
          />
        </aside>
      </main>
    </div>
  );
}

export default App;

