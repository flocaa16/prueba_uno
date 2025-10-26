import { useState } from 'react';
import { Package, Users, AlertTriangle, TrendingUp, Home, User, Calendar as CalendarIcon, Bell } from 'lucide-react';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';

interface NecesidadesSectionProps {
  alertCount?: number;
}

export function NecesidadesSection({ alertCount = 3 }: NecesidadesSectionProps) {
  const [activeTab, setActiveTab] = useState<'materiales' | 'datos' | 'voluntarios' | 'alertas'>('materiales');

  // Datos de ejemplo
  const materialesData = {
    inventario: [
      { nombre: 'Alimentos no perecederos', cantidad: 500, unidad: 'kg', estado: 'Suficiente' },
      { nombre: 'Agua embotellada', cantidad: 200, unidad: 'litros', estado: 'Bajo' },
      { nombre: 'Mantas', cantidad: 150, unidad: 'unidades', estado: 'Suficiente' },
      { nombre: 'Kit de primeros auxilios', cantidad: 45, unidad: 'unidades', estado: 'Crítico' },
    ],
    necesidades: [
      { tipo: 'Alimentos', prioridad: 'alta', estado: 'procesando', cantidad: '50 familias' },
      { tipo: 'Refugio temporal', prioridad: 'alta', estado: 'sin resolver', cantidad: '30 personas' },
      { tipo: 'Agua potable', prioridad: 'crítica', estado: 'procesando', cantidad: '100 personas' },
      { tipo: 'Medicamentos', prioridad: 'media', estado: 'resuelto', cantidad: '15 personas' },
    ],
  };

  const datosAfectacion = {
    familias: 180,
    nna: 65, // Niños, niñas y adolescentes
    vejez: 42,
    discapacidad: 18,
    m2Destruidos: 12500,
    nivelAfectacion: 'Alto',
    casasDestruidas: 45,
    necesidadesEspeciales: ['Accesibilidad', 'Cuidado médico', 'Alimentación especial'],
  };

  const alertasActivas = [
    { id: 1, tipo: 'Material', descripcion: 'Stock crítico de agua potable', prioridad: 'alta', zona: 'Zona AB' },
    { id: 2, tipo: 'Apoyo', descripcion: 'Se requieren más voluntarios en Zona EF', prioridad: 'media', zona: 'Zona EF' },
    { id: 3, tipo: 'Material', descripcion: 'Necesidad urgente de medicamentos', prioridad: 'crítica', zona: 'Zona GH' },
  ];

  function TabButton({ 
    label, 
    isActive, 
    onClick, 
    showBadge = false,
    badgeCount = 0 
  }: { 
    label: string; 
    isActive: boolean; 
    onClick: () => void; 
    showBadge?: boolean;
    badgeCount?: number;
  }) {
    return (
      <div 
        className={`basis-0 bg-[#fef7ff] content-stretch flex flex-col grow h-full items-center justify-end min-h-px min-w-px overflow-clip relative shrink-0 cursor-pointer transition-all hover:bg-[#f5eefa]`}
        onClick={onClick}
      >
        <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full">
          <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
            <div className="box-border content-stretch flex flex-col items-center justify-center px-[24px] py-[20px] relative size-full">
              <div className="basis-0 content-stretch flex gap-[6px] grow items-center justify-center min-h-px min-w-px relative shrink-0">
                <div className={`flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 ${isActive ? 'text-[#1d1b20]' : 'text-[#49454f]'} text-[18px] text-center text-nowrap tracking-[0.1px]`} style={{ fontVariationSettings: "'wdth' 100" }}>
                  <p className="leading-[28px] whitespace-pre">{label}</p>
                </div>
                {showBadge && badgeCount > 0 && (
                  <div className="bg-[#b3261e] box-border content-stretch flex items-center justify-center max-w-[42px] min-w-[22px] overflow-clip px-[6px] py-[2px] relative rounded-[100px] shrink-0">
                    <div className="basis-0 flex flex-col font-['Roboto:Medium',_sans-serif] font-medium grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[14px] text-center text-white tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                      <p className="leading-[20px]">{badgeCount}</p>
                    </div>
                  </div>
                )}
              </div>
              {isActive && (
                <div className="absolute bg-[#6750a4] bottom-0 h-[3px] left-0 right-[-0.5px]" />
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  function getEstadoColor(estado: string) {
    switch (estado.toLowerCase()) {
      case 'resuelto':
        return 'text-[#2e7d32] bg-[#e8f5e9]';
      case 'procesando':
        return 'text-[#f57c00] bg-[#fff3e0]';
      case 'sin resolver':
        return 'text-[#b3261e] bg-[#ffebee]';
      default:
        return 'text-[#49454f] bg-[#f8f7fa]';
    }
  }

  function getPrioridadColor(prioridad: string) {
    switch (prioridad.toLowerCase()) {
      case 'crítica':
        return 'text-[#b3261e] bg-[#ffebee]';
      case 'alta':
        return 'text-[#f57c00] bg-[#fff3e0]';
      case 'media':
        return 'text-[#6750a4] bg-[#e8def8]';
      default:
        return 'text-[#49454f] bg-[#f8f7fa]';
    }
  }

  return (
    <div className="flex flex-col h-full">
      {/* Tabs Header */}
      <div className="bg-[#fef7ff] content-stretch flex flex-col items-start relative w-full">
        <div className="basis-0 content-stretch flex grow items-start min-h-[68px] min-w-px relative shrink-0 w-full">
          <TabButton label="Materiales" isActive={activeTab === 'materiales'} onClick={() => setActiveTab('materiales')} />
          <TabButton label="Datos" isActive={activeTab === 'datos'} onClick={() => setActiveTab('datos')} />
          <TabButton label="Voluntarios" isActive={activeTab === 'voluntarios'} onClick={() => setActiveTab('voluntarios')} />
          <TabButton label="Alertas" isActive={activeTab === 'alertas'} onClick={() => setActiveTab('alertas')} showBadge={true} badgeCount={alertCount} />
        </div>
        <div className="h-px relative shrink-0 w-full">
          <div className="absolute bottom-[-0.01%] left-0 right-0 top-0">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1098 1">
              <line stroke="#CAC4D0" x1="0" x2="1098" y1="0.5" y2="0.5" />
            </svg>
          </div>
        </div>
      </div>

      {/* Tab Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'materiales' && (
          <div className="space-y-6">
            <div>
              <h2 className="mb-4">Seguimiento de Inventario</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {materialesData.inventario.map((item, idx) => (
                  <div key={idx} className="bg-white border border-[#cac4d0] rounded-lg p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Package className="w-5 h-5 text-[#6750a4]" />
                        <h3 className="text-[#1d1b20]">{item.nombre}</h3>
                      </div>
                      <span className={`px-2 py-1 rounded-full text-xs ${
                        item.estado === 'Crítico' ? 'bg-[#ffebee] text-[#b3261e]' :
                        item.estado === 'Bajo' ? 'bg-[#fff3e0] text-[#f57c00]' :
                        'bg-[#e8f5e9] text-[#2e7d32]'
                      }`}>
                        {item.estado}
                      </span>
                    </div>
                    <p className="text-[#49454f]">{item.cantidad} {item.unidad}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="mb-4">Levantamiento de Necesidades</h2>
              <div className="space-y-3">
                {materialesData.necesidades.map((necesidad, idx) => (
                  <div key={idx} className="bg-white border border-[#cac4d0] rounded-lg p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-[#1d1b20]">{necesidad.tipo}</h3>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs ${getPrioridadColor(necesidad.prioridad)}`}>
                          Prioridad {necesidad.prioridad}
                        </span>
                        <span className={`px-3 py-1 rounded-full text-xs ${getEstadoColor(necesidad.estado)}`}>
                          {necesidad.estado === 'sin resolver' ? 'Sin Resolver' : 
                           necesidad.estado === 'procesando' ? 'Procesando' : 'Resuelto'}
                        </span>
                      </div>
                    </div>
                    <p className="text-[#49454f]">{necesidad.cantidad}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3">Estado de Necesidades</h3>
              <div className="flex gap-3">
                <div className="flex-1 bg-[#e8f5e9] border-2 border-[#2e7d32] rounded-lg p-4 text-center">
                  <p className="text-2xl text-[#2e7d32] mb-1">
                    {materialesData.necesidades.filter(n => n.estado === 'resuelto').length}
                  </p>
                  <p className="text-[#2e7d32]">Resueltas</p>
                </div>
                <div className="flex-1 bg-[#fff3e0] border-2 border-[#f57c00] rounded-lg p-4 text-center">
                  <p className="text-2xl text-[#f57c00] mb-1">
                    {materialesData.necesidades.filter(n => n.estado === 'procesando').length}
                  </p>
                  <p className="text-[#f57c00]">Procesando</p>
                </div>
                <div className="flex-1 bg-[#ffebee] border-2 border-[#b3261e] rounded-lg p-4 text-center">
                  <p className="text-2xl text-[#b3261e] mb-1">
                    {materialesData.necesidades.filter(n => n.estado === 'sin resolver').length}
                  </p>
                  <p className="text-[#b3261e]">Sin Resolver</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'datos' && (
          <div className="space-y-6">
            <div>
              <h2 className="mb-4">Datos de Afectación</h2>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4 text-center">
                  <Home className="w-8 h-8 text-[#6750a4] mx-auto mb-2" />
                  <p className="text-3xl text-[#6750a4] mb-1">{datosAfectacion.familias}</p>
                  <p className="text-[#49454f]">Familias afectadas</p>
                </div>
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4 text-center">
                  <User className="w-8 h-8 text-[#6750a4] mx-auto mb-2" />
                  <p className="text-3xl text-[#6750a4] mb-1">{datosAfectacion.nna}</p>
                  <p className="text-[#49454f]">NNA</p>
                </div>
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4 text-center">
                  <User className="w-8 h-8 text-[#6750a4] mx-auto mb-2" />
                  <p className="text-3xl text-[#6750a4] mb-1">{datosAfectacion.vejez}</p>
                  <p className="text-[#49454f]">Adultos mayores</p>
                </div>
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4 text-center">
                  <User className="w-8 h-8 text-[#6750a4] mx-auto mb-2" />
                  <p className="text-3xl text-[#6750a4] mb-1">{datosAfectacion.discapacidad}</p>
                  <p className="text-[#49454f]">Personas con discapacidad</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                <p className="text-[#49454f] text-sm mb-1">m² Destruidos</p>
                <p className="text-2xl text-[#6750a4]">{datosAfectacion.m2Destruidos.toLocaleString()}</p>
              </div>
              <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                <p className="text-[#49454f] text-sm mb-1">Casas Destruidas</p>
                <p className="text-2xl text-[#6750a4]">{datosAfectacion.casasDestruidas}</p>
              </div>
              <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                <p className="text-[#49454f] text-sm mb-1">Nivel de Afectación</p>
                <p className="text-2xl text-[#b3261e]">{datosAfectacion.nivelAfectacion}</p>
              </div>
            </div>

            <div>
              <h3 className="mb-3">Necesidades Especiales</h3>
              <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                <div className="flex flex-wrap gap-2">
                  {datosAfectacion.necesidadesEspeciales.map((necesidad, idx) => (
                    <span key={idx} className="px-3 py-2 bg-[#e8def8] text-[#6750a4] rounded-lg">
                      {necesidad}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <h3 className="mb-3">Determinación de Necesidades</h3>
              <div className="bg-white border border-[#cac4d0] rounded-lg p-4 space-y-3">
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-[#6750a4]" />
                  <div className="flex-1">
                    <p className="text-[#1d1b20]">Evaluación inicial completada</p>
                    <p className="text-[#49454f] text-sm">Última actualización: Hace 2 horas</p>
                  </div>
                  <span className="px-3 py-1 bg-[#e8f5e9] text-[#2e7d32] rounded-full text-sm">Completado</span>
                </div>
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-[#6750a4]" />
                  <div className="flex-1">
                    <p className="text-[#1d1b20]">Análisis de prioridades en curso</p>
                    <p className="text-[#49454f] text-sm">En progreso</p>
                  </div>
                  <span className="px-3 py-1 bg-[#fff3e0] text-[#f57c00] rounded-full text-sm">Procesando</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'voluntarios' && (
          <div className="space-y-6">
            <div>
              <h2 className="mb-4">Calendario de Necesidades</h2>
              <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                <Calendar
                  mode="single"
                  className="rounded-md"
                />
                <div className="mt-4 space-y-2">
                  <div className="flex items-center gap-3 p-3 bg-[#f8f7fa] rounded-lg">
                    <CalendarIcon className="w-5 h-5 text-[#6750a4]" />
                    <div className="flex-1">
                      <p className="text-[#1d1b20]">Distribución de alimentos - Zona AB</p>
                      <p className="text-[#49454f] text-sm">Hoy, 14:00</p>
                    </div>
                    <span className="text-[#6750a4]">5 voluntarios</span>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-[#f8f7fa] rounded-lg">
                    <CalendarIcon className="w-5 h-5 text-[#6750a4]" />
                    <div className="flex-1">
                      <p className="text-[#1d1b20]">Evaluación de necesidades - Zona EF</p>
                      <p className="text-[#49454f] text-sm">Mañana, 09:00</p>
                    </div>
                    <span className="text-[#6750a4]">8 voluntarios</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="mb-4">Distribución de Voluntarios por Necesidad</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[#1d1b20]">Distribución de alimentos</h3>
                    <Users className="w-5 h-5 text-[#6750a4]" />
                  </div>
                  <p className="text-3xl text-[#6750a4] mb-1">12</p>
                  <p className="text-[#49454f]">voluntarios asignados</p>
                </div>
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[#1d1b20]">Atención médica</h3>
                    <Users className="w-5 h-5 text-[#6750a4]" />
                  </div>
                  <p className="text-3xl text-[#6750a4] mb-1">8</p>
                  <p className="text-[#49454f]">voluntarios asignados</p>
                </div>
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[#1d1b20]">Limpieza y escombros</h3>
                    <Users className="w-5 h-5 text-[#6750a4]" />
                  </div>
                  <p className="text-3xl text-[#6750a4] mb-1">15</p>
                  <p className="text-[#49454f]">voluntarios asignados</p>
                </div>
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-[#1d1b20]">Apoyo psicológico</h3>
                    <Users className="w-5 h-5 text-[#6750a4]" />
                  </div>
                  <p className="text-3xl text-[#6750a4] mb-1">5</p>
                  <p className="text-[#49454f]">voluntarios asignados</p>
                </div>
              </div>
            </div>

            <div>
              <h2 className="mb-4">Levantamiento de Necesidad por Caso</h2>
              <div className="space-y-3">
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-[#1d1b20]">Caso #001 - Familia Pérez</h3>
                      <p className="text-[#49454f] text-sm">Zona AB - 4 personas</p>
                    </div>
                    <span className="px-3 py-1 bg-[#fff3e0] text-[#f57c00] rounded-full text-sm">En evaluación</span>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <span className="px-2 py-1 bg-[#e8def8] text-[#6750a4] rounded text-xs">Alimentos</span>
                    <span className="px-2 py-1 bg-[#e8def8] text-[#6750a4] rounded text-xs">Refugio</span>
                    <span className="px-2 py-1 bg-[#e8def8] text-[#6750a4] rounded text-xs">Atención médica</span>
                  </div>
                </div>
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="text-[#1d1b20]">Caso #002 - Familia González</h3>
                      <p className="text-[#49454f] text-sm">Zona CD - 3 personas</p>
                    </div>
                    <span className="px-3 py-1 bg-[#e8f5e9] text-[#2e7d32] rounded-full text-sm">Atendido</span>
                  </div>
                  <div className="flex gap-2 mt-2">
                    <span className="px-2 py-1 bg-[#e8def8] text-[#6750a4] rounded text-xs">Agua potable</span>
                    <span className="px-2 py-1 bg-[#e8def8] text-[#6750a4] rounded text-xs">Kit de higiene</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'alertas' && (
          <div className="space-y-6">
            <div>
              <h2 className="mb-4">Alertas Activas de Necesidades en Terreno</h2>
              <div className="space-y-3">
                {alertasActivas.map((alerta) => (
                  <div 
                    key={alerta.id} 
                    className={`bg-white border-2 rounded-lg p-4 ${
                      alerta.prioridad === 'crítica' ? 'border-[#b3261e]' :
                      alerta.prioridad === 'alta' ? 'border-[#f57c00]' :
                      'border-[#6750a4]'
                    }`}
                  >
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-3">
                        <AlertTriangle className={`w-6 h-6 ${
                          alerta.prioridad === 'crítica' ? 'text-[#b3261e]' :
                          alerta.prioridad === 'alta' ? 'text-[#f57c00]' :
                          'text-[#6750a4]'
                        }`} />
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-[#1d1b20]">{alerta.descripcion}</h3>
                          </div>
                          <p className="text-[#49454f] text-sm">{alerta.zona}</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end gap-2">
                        <span className={`px-3 py-1 rounded-full text-sm ${
                          alerta.prioridad === 'crítica' ? 'bg-[#ffebee] text-[#b3261e]' :
                          alerta.prioridad === 'alta' ? 'bg-[#fff3e0] text-[#f57c00]' :
                          'bg-[#e8def8] text-[#6750a4]'
                        }`}>
                          {alerta.prioridad.charAt(0).toUpperCase() + alerta.prioridad.slice(1)}
                        </span>
                        <span className={`px-3 py-1 rounded-lg text-sm ${
                          alerta.tipo === 'Material' ? 'bg-[#e8def8] text-[#6750a4]' :
                          'bg-[#fff3e0] text-[#f57c00]'
                        }`}>
                          {alerta.tipo}
                        </span>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <button className="px-4 py-2 bg-[#6750a4] text-white rounded-lg hover:bg-[#4f378a] transition-colors">
                        Atender
                      </button>
                      <button className="px-4 py-2 border border-[#6750a4] text-[#6750a4] rounded-lg hover:bg-[#e8def8] transition-colors">
                        Ver detalles
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="mb-3">Clasificación de Alertas</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[#1d1b20]">Alertas de Material</h3>
                    <Package className="w-5 h-5 text-[#6750a4]" />
                  </div>
                  <p className="text-3xl text-[#6750a4] mb-1">
                    {alertasActivas.filter(a => a.tipo === 'Material').length}
                  </p>
                  <p className="text-[#49454f]">alertas activas</p>
                </div>
                <div className="bg-white border border-[#cac4d0] rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-[#1d1b20]">Alertas de Apoyo</h3>
                    <Users className="w-5 h-5 text-[#6750a4]" />
                  </div>
                  <p className="text-3xl text-[#6750a4] mb-1">
                    {alertasActivas.filter(a => a.tipo === 'Apoyo').length}
                  </p>
                  <p className="text-[#49454f]">alertas activas</p>
                </div>
              </div>
            </div>

            <div className="bg-[#e8def8] border border-[#6750a4] rounded-lg p-4">
              <div className="flex items-start gap-3">
                <Bell className="w-5 h-5 text-[#6750a4] mt-1" />
                <div className="flex-1">
                  <h3 className="text-[#1d1b20] mb-1">Conexión con Notificaciones</h3>
                  <p className="text-[#49454f] text-sm">
                    Las alertas críticas se envían automáticamente como notificaciones push a todos los gestores y coordinadores de zona.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
