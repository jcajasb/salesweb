// src/app/services/sales.service.ts
import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface Sale {
  id: string;
  documentId: string;
  customerName: string;
  serviceCode: string;
  saleDate: Date;
  serviceType: string;
  commercialPlan: string;          // nombre corto para grilla
  commercialPlanDetails: {         // detalles completos para formulario
    name: string;                  // nombre completo
    benefits: string[];            // lista de beneficios
    monthlyFee: number;
    includedServices?: string[];    // servicios adicionales (Netflix, etc.)
    speed?: string;                // para internet
    data?: string;                 // para móvil
  };
  audioStatus: 'Pendiente' | 'Cargado' | 'Procesado';
  // otros campos para formulario
  benefits: string;                // para mantener compatibilidad (resumen)
  monthlyFee: number;
  comments: string;
  advisor: string;
}

@Injectable({ providedIn: 'root' })
export class SalesService {
  private sales: Sale[] = [];

  constructor() {
    this.generateMockSales();
  }

  private generateMockSales(): void {
    // Definición de planes detallados por tipo de servicio
    const plansDetails: { [key: string]: any[] } = {
      'Móvil': [
        {
          shortName: 'Plan Joven 10GB',
          fullName: 'Nuevo Plan Joven de 10 GB en alta velocidad',
          benefits: ['Alta velocidad 4.5G', 'Rollover de datos', 'Llamadas y SMS ilimitados'],
          includedServices: ['Netflix', 'YouTube', 'WhatsApp', 'Facebook gratis', 'Suscripción Disney+ gratis'],
          monthlyFee: 49.90,
          data: '10 GB'
        },
        {
          shortName: 'Plan Full 20GB',
          fullName: 'Plan Full 20GB con beneficios streaming',
          benefits: ['Navegación 5G', 'Rollover', 'Llamadas internacionales'],
          includedServices: ['Netflix HD', 'Disney+', 'Amazon Prime Video', 'YouTube Premium'],
          monthlyFee: 79.90,
          data: '20 GB'
        },
        {
          shortName: 'Plan Ilimitado',
          fullName: 'Plan Ilimitado Plus',
          benefits: ['Datos ilimitados', 'Velocidad máxima', 'Llamadas y SMS ilimitados'],
          includedServices: ['Todos los streaming incluidos', 'Roaming en Sudamérica'],
          monthlyFee: 119.90,
          data: 'Ilimitado'
        }
      ],
      'Internet': [
        {
          shortName: 'Fibra 100 Mbps',
          fullName: 'Internet Fibra Óptica 100 Mbps',
          benefits: ['Instalación gratis', 'Módem Wi-Fi 6', 'Soporte 24/7'],
          includedServices: ['Netflix Básico por 6 meses', 'Disney+ por 3 meses'],
          monthlyFee: 69.90,
          speed: '100 Mbps'
        },
        {
          shortName: 'Fibra 300 Mbps',
          fullName: 'Internet Fibra Óptica 300 Mbps Ultra',
          benefits: ['Instalación express', 'Módem mesh', 'Seguridad digital'],
          includedServices: ['Netflix Estándar por 12 meses', 'Disney+ por 6 meses', 'Amazon Prime Video'],
          monthlyFee: 89.90,
          speed: '300 Mbps'
        },
        {
          shortName: 'Fibra 500 Mbps',
          fullName: 'Internet Fibra Óptica 500 Mbps Gamer',
          benefits: ['Latencia ultra baja', 'Router gaming', 'Prioridad de tráfico'],
          includedServices: ['Netflix Premium', 'Disney+', 'HBO Max', 'YouTube Premium'],
          monthlyFee: 119.90,
          speed: '500 Mbps'
        }
      ],
      'TV': [
        {
          shortName: 'TV Básico',
          fullName: 'TV Básico 70 canales',
          benefits: ['70 canales HD', 'Grabación en la nube'],
          includedServices: ['Disney+ incluido'],
          monthlyFee: 49.90
        },
        {
          shortName: 'TV Plus',
          fullName: 'TV Plus 120 canales + Deportes',
          benefits: ['120 canales', '4 canales deportivos exclusivos', 'Grabación 100 horas'],
          includedServices: ['Disney+', 'Star+', 'ESPN'],
          monthlyFee: 79.90
        }
      ],
      'Teléfono fijo': [
        {
          shortName: 'Plan Local',
          fullName: 'Telefonía Fija Plan Local',
          benefits: ['Llamadas locales ilimitadas', 'Llamadas nacionales 100 min'],
          includedServices: [],
          monthlyFee: 29.90
        },
        {
          shortName: 'Plan Nacional',
          fullName: 'Telefonía Fija Plan Nacional',
          benefits: ['Llamadas nacionales ilimitadas', 'Identificador de llamadas'],
          includedServices: [],
          monthlyFee: 49.90
        }
      ],
      'Bundle': [
        {
          shortName: 'Dúo Internet+TV',
          fullName: 'Dúo Fibra 300 Mbps + TV Plus',
          benefits: ['Ahorro 20%', 'Instalación sin costo'],
          includedServices: ['Netflix Estándar', 'Disney+', 'Amazon Prime'],
          monthlyFee: 129.90,
          speed: '300 Mbps'
        },
        {
          shortName: 'Trío Internet+TV+Fijo',
          fullName: 'Trío Fibra 500 Mbps + TV Premium + Telefonía',
          benefits: ['Ahorro 30%', 'Módem mesh', 'Llamadas ilimitadas'],
          includedServices: ['Netflix Premium', 'Disney+', 'HBO Max', 'YouTube Premium'],
          monthlyFee: 169.90,
          speed: '500 Mbps'
        },
        {
          shortName: 'Cuádruple',
          fullName: 'Cuádruple Play (Internet+TV+Fijo+Móvil)',
          benefits: ['Ahorro 40%', 'Todo incluido', 'Datos compartidos'],
          includedServices: ['Todos los streaming', 'Datos ilimitados en móvil'],
          monthlyFee: 199.90,
          speed: '500 Mbps',
          data: 'Ilimitado'
        }
      ]
    };

    const advisors = ['Juan Pérez', 'María López', 'Carlos Ruiz', 'Ana Gómez', 'Luis Torres'];

    for (let i = 1; i <= 100; i++) {
      // Seleccionar tipo de servicio aleatorio
      const serviceTypes = ['Internet', 'TV', 'Teléfono fijo', 'Móvil', 'Bundle'];
      const serviceType = serviceTypes[Math.floor(Math.random() * serviceTypes.length)];
      const planOptions = plansDetails[serviceType];
      const selectedPlan = planOptions[Math.floor(Math.random() * planOptions.length)];
      
      const serviceCode = this.generateServiceCode(serviceType);
      const date = new Date(2025, Math.floor(Math.random() * 6), Math.floor(Math.random() * 28) + 1);
      date.setHours(Math.floor(Math.random() * 24), Math.floor(Math.random() * 60));

      // Crear el objeto Sale
      const sale: Sale = {
        id: `VENT-${String(i).padStart(6, '0')}`,
        documentId: `DNI ${Math.floor(Math.random() * 90000000) + 10000000}`,
        customerName: `Cliente ${i}`,
        serviceCode: serviceCode,
        saleDate: date,
        serviceType: serviceType,
        commercialPlan: selectedPlan.shortName,
        commercialPlanDetails: {
          name: selectedPlan.fullName,
          benefits: selectedPlan.benefits,
          monthlyFee: selectedPlan.monthlyFee,
          includedServices: selectedPlan.includedServices,
          speed: selectedPlan.speed,
          data: selectedPlan.data
        },
        audioStatus: 'Pendiente',
        benefits: selectedPlan.benefits.join(', '), // para compatibilidad
        monthlyFee: selectedPlan.monthlyFee,
        comments: `Venta generada por campaña ${Math.floor(Math.random() * 100)}`,
        advisor: advisors[Math.floor(Math.random() * advisors.length)]
      };
      this.sales.push(sale);
    }
  }

  private generateServiceCode(serviceType: string): string {
    if (serviceType === 'Móvil') {
      return `9${Math.floor(Math.random() * 100000000)}`.slice(0, 9);
    } else if (serviceType === 'Teléfono fijo') {
      return `01 ${Math.floor(Math.random() * 9000000) + 1000000}`;
    } else if (serviceType === 'Bundle') {
      const rand = Math.random();
      if (rand < 0.5) {
        return `9${Math.floor(Math.random() * 100000000)}`.slice(0, 9);
      } else {
        return `COD-${Math.floor(Math.random() * 10000)}`;
      }
    } else {
      return `COD-${Math.floor(Math.random() * 10000)}`;
    }
  }

  getSalesPaginated(page: number, pageSize: number): Observable<{ sales: Sale[], total: number }> {
    const start = (page - 1) * pageSize;
    const end = start + pageSize;
    const paginated = this.sales.slice(start, end);
    return of({ sales: paginated, total: this.sales.length });
  }

  getSaleById(id: string): Observable<Sale | undefined> {
    const sale = this.sales.find(s => s.id === id);
    return of(sale);
  }

  updateAudioStatus(saleId: string, newStatus: 'Pendiente' | 'Cargado' | 'Procesado'): void {
    const sale = this.sales.find(s => s.id === saleId);
    if (sale) {
      sale.audioStatus = newStatus;
    }
  }
}