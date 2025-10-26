import { useState, useMemo } from 'react';
import { NavigationRail } from './components/NavigationRail';
import { ZoneMap } from './components/ZoneMap';
import { NecesidadesSection } from './components/NecesidadesSection';
import { Tabs, TabsList, TabsTrigger } from './components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './components/ui/select';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription } from './components/ui/sheet';
import { Switch } from './components/ui/switch';
import { Slider } from './components/ui/slider';
import { Label } from './components/ui/label';
import { Checkbox } from './components/ui/checkbox';
import { Popover, PopoverContent, PopoverTrigger } from './components/ui/popover';
import { Button } from './components/ui/button';
import { MapPin, List, CheckCircle2, AlertCircle, Clock, ArrowLeft, Bell, Mail, Smartphone, Shield, Download, Trash2, Globe, Calendar, AlertTriangle, ChevronDown, X } from 'lucide-react';

export default function App() {
  const [currentSection, setCurrentSection] = useState('zonas');
  const [previousSection, setPreviousSection] = useState<string | null>(null);
  const [notificationFilter, setNotificationFilter] = useState('all');
  const [selectedNotificationZones, setSelectedNotificationZones] = useState<string[]>([]);
  const [selectedZoneIds, setSelectedZoneIds] = useState<string[]>([]);
  const [zoneStatusFilter, setZoneStatusFilter] = useState('all');
  const [selectedVolunteerZoneIds, setSelectedVolunteerZoneIds] = useState<string[]>([]);
  const [volunteerStatusFilter, setVolunteerStatusFilter] = useState('all');
  const [zonasViewType, setZonasViewType] = useState<'list' | 'map'>('list');
  const [selectedZone, setSelectedZone] = useState<string | null>(null);

  // Accessibility settings
  const [fontSize, setFontSize] = useState(16);
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [screenReader, setScreenReader] = useState(false);
  const [keyboardNav, setKeyboardNav] = useState(true);
  const [underlineLinks, setUnderlineLinks] = useState(false);
  const [textSpacing, setTextSpacing] = useState(1);
  const [colorBlindMode, setColorBlindMode] = useState('none');
  const [focusIndicator, setFocusIndicator] = useState('default');

  // Configuration settings
  const [language, setLanguage] = useState('es');
  const [timezone, setTimezone] = useState('GMT-3');
  const [dateFormat, setDateFormat] = useState('DD/MM/YYYY');
  const [theme, setTheme] = useState('light');
  const [emergencyAlerts, setEmergencyAlerts] = useState(true);
  const [emailNotifications, setEmailNotifications] = useState(true);
  const [pushNotifications, setPushNotifications] = useState(true);
  const [smsNotifications, setSmsNotifications] = useState(false);
  const [weeklyReport, setWeeklyReport] = useState(true);
  const [volunteerUpdates, setVolunteerUpdates] = useState(true);
  const [zoneChanges, setZoneChanges] = useState(true);
  const [twoFactorAuth, setTwoFactorAuth] = useState(false);
  const [sessionTimeout, setSessionTimeout] = useState(30);
  const [dataRetention, setDataRetention] = useState(90);
  const [autoBackup, setAutoBackup] = useState(true);

  const zonesData = [
    {
      id: 'AB',
      name: 'Zona AB',
      status: 'En Progreso',
      statusIcon: 'progress',
      trabajo: 'Limpieza y remoción de escombros',
      tipoTrabajo: 'Infraestructura',
      materialesAsignados: ['Palas', 'Carretillas', 'Sacos', 'Equipo de protección'],
      avance: 65,
      position: { x: 25, y: 30 },
      voluntarios: [
        {
          cuadrilla: 1,
          nombre: 'Juan Pérez',
          edad: 34,
          contacto: '+56 9 1234 5678',
          experiencia: '2 años',
          fichas: 'Primeros Auxilios',
          rol: 'Líder de cuadrilla',
          trabajo: 'Remoción de escombros',
          turnos: 'Mañana',
          documentos: 'Completo'
        },
        {
          cuadrilla: 1,
          nombre: 'Diego Torres',
          edad: 28,
          contacto: '+56 9 2345 6789',
          experiencia: '1 año',
          fichas: 'Operación maquinaria',
          rol: 'Operador',
          trabajo: 'Transporte de materiales',
          turnos: 'Mañana',
          documentos: 'Completo'
        },
        {
          cuadrilla: 2,
          nombre: 'Carlos Mendoza',
          edad: 42,
          contacto: '+56 9 3456 7890',
          experiencia: '3 años',
          fichas: 'Seguridad laboral',
          rol: 'Supervisor',
          trabajo: 'Coordinación',
          turnos: 'Tarde',
          documentos: 'Completo'
        }
      ],
      personaCargo: {
        nombre: 'María González',
        contacto: '+56 9 8888 8888',
        organizacion: 'Cruz Roja'
      },
      infoZona: {
        m2: 12500,
        viviendas: 45,
        personasAfectadas: 180
      }
    },
    {
      id: 'CD',
      name: 'Zona CD',
      status: 'Completado',
      statusIcon: 'complete',
      trabajo: 'Distribución de suministros',
      tipoTrabajo: 'Logística',
      materialesAsignados: ['Alimentos', 'Agua', 'Mantas', 'Kit de higiene'],
      avance: 100,
      position: { x: 60, y: 25 },
      voluntarios: [
        {
          cuadrilla: 3,
          nombre: 'Sofía Hernández',
          edad: 29,
          contacto: '+56 9 4567 8901',
          experiencia: '1.5 años',
          fichas: 'Logística',
          rol: 'Coordinadora',
          trabajo: 'Distribución',
          turnos: 'Completo',
          documentos: 'Completo'
        },
        {
          cuadrilla: 3,
          nombre: 'Roberto Díaz',
          edad: 35,
          contacto: '+56 9 5678 9012',
          experiencia: '2 años',
          fichas: 'Almacenamiento',
          rol: 'Apoyo logístico',
          trabajo: 'Inventario',
          turnos: 'Mañana',
          documentos: 'Completo'
        }
      ],
      personaCargo: {
        nombre: 'Pedro Silva',
        contacto: '+56 9 7777 7777',
        organizacion: 'ONEMI'
      },
      infoZona: {
        m2: 8900,
        viviendas: 32,
        personasAfectadas: 128
      }
    },
    {
      id: 'EF',
      name: 'Zona EF',
      status: 'Pendiente',
      statusIcon: 'pending',
      trabajo: 'Evaluación de daños',
      tipoTrabajo: 'Evaluación',
      materialesAsignados: ['Tablets', 'Cámaras', 'Formularios', 'GPS'],
      avance: 25,
      position: { x: 40, y: 60 },
      voluntarios: [
        {
          cuadrilla: 4,
          nombre: 'Laura Fuentes',
          edad: 31,
          contacto: '+56 9 6789 0123',
          experiencia: '6 meses',
          fichas: 'Evaluación de estructuras',
          rol: 'Evaluadora',
          trabajo: 'Inspección',
          turnos: 'Mañana',
          documentos: 'Completo'
        },
        {
          cuadrilla: 4,
          nombre: 'Ana Silva',
          edad: 27,
          contacto: '+56 9 7890 1234',
          experiencia: '1 año',
          fichas: 'Registro fotográfico',
          rol: 'Documentalista',
          trabajo: 'Documentación',
          turnos: 'Mañana',
          documentos: 'Pendiente'
        }
      ],
      personaCargo: {
        nombre: 'Carlos Ramírez',
        contacto: '+56 9 6666 6666',
        organizacion: null
      },
      infoZona: {
        m2: 15300,
        viviendas: 58,
        personasAfectadas: 232
      }
    },
    {
      id: 'GH',
      name: 'Zona GH',
      status: 'En Progreso',
      statusIcon: 'progress',
      trabajo: 'Instalación de carpas temporales',
      tipoTrabajo: 'Alojamiento',
      materialesAsignados: ['Carpas', 'Colchonetas', 'Lonas', 'Estacas'],
      avance: 45,
      position: { x: 70, y: 65 },
      voluntarios: [
        {
          cuadrilla: 5,
          nombre: 'Patricia Rojas',
          edad: 38,
          contacto: '+56 9 8901 2345',
          experiencia: '2.5 años',
          fichas: 'Montaje de estructuras',
          rol: 'Jefa de obra',
          trabajo: 'Instalación',
          turnos: 'Completo',
          documentos: 'Completo'
        },
        {
          cuadrilla: 5,
          nombre: 'Valentina Castro',
          edad: 25,
          contacto: '+56 9 9012 3456',
          experiencia: '8 meses',
          fichas: 'Apoyo general',
          rol: 'Asistente',
          trabajo: 'Montaje',
          turnos: 'Tarde',
          documentos: 'Completo'
        }
      ],
      personaCargo: {
        nombre: 'Andrea López',
        contacto: '+56 9 5555 5555',
        organizacion: 'Techo'
      },
      infoZona: {
        m2: 10200,
        viviendas: 38,
        personasAfectadas: 152
      }
    },
    {
      id: 'IJ',
      name: 'Zona IJ',
      status: 'Crítico',
      statusIcon: 'critical',
      trabajo: 'Evacuación de emergencia y rescate',
      tipoTrabajo: 'Emergencia',
      materialesAsignados: ['Equipo de rescate', 'Botiquines médicos', 'Camillas', 'Radio comunicación'],
      avance: 10,
      position: { x: 50, y: 45 },
      voluntarios: [
        {
          cuadrilla: 6,
          nombre: 'Fernando Ortiz',
          edad: 45,
          contacto: '+56 9 1111 2222',
          experiencia: '5 años',
          fichas: 'Rescate urbano',
          rol: 'Jefe de rescate',
          trabajo: 'Evacuación',
          turnos: 'Completo',
          documentos: 'Completo'
        },
        {
          cuadrilla: 6,
          nombre: 'Gabriela Muñoz',
          edad: 32,
          contacto: '+56 9 3333 4444',
          experiencia: '3 años',
          fichas: 'Paramédico',
          rol: 'Asistente médico',
          trabajo: 'Atención de emergencia',
          turnos: 'Completo',
          documentos: 'Completo'
        },
        {
          cuadrilla: 6,
          nombre: 'Ricardo Vega',
          edad: 29,
          contacto: '+56 9 5555 6666',
          experiencia: '2 años',
          fichas: 'Comunicaciones',
          rol: 'Coordinador',
          trabajo: 'Radio operador',
          turnos: 'Completo',
          documentos: 'Completo'
        }
      ],
      personaCargo: {
        nombre: 'Comandante Eduardo Vargas',
        contacto: '+56 9 9999 9999',
        organizacion: 'Bomberos de Chile'
      },
      infoZona: {
        m2: 18500,
        viviendas: 72,
        personasAfectadas: 295
      }
    }
  ];

  const allVolunteers = [
    { name: 'Juan Pérez', zone: 'Zona AB', hours: 24, status: 'Activo' },
    { name: 'Sofía Hernández', zone: 'Zona CD', hours: 18, status: 'Activo' },
    { name: 'Diego Torres', zone: 'Zona AB', hours: 32, status: 'Activo' },
    { name: 'Laura Fuentes', zone: 'Zona EF', hours: 15, status: 'Descanso' },
    { name: 'Roberto Díaz', zone: 'Zona CD', hours: 28, status: 'Activo' },
    { name: 'Patricia Rojas', zone: 'Zona GH', hours: 21, status: 'Activo' },
    { name: 'Carlos Mendoza', zone: 'Zona AB', hours: 12, status: 'Descanso' },
    { name: 'Ana Silva', zone: 'Zona EF', hours: 35, status: 'Activo' },
    { name: 'Miguel Ángel López', zone: 'Zona CD', hours: 8, status: 'Activo' },
    { name: 'Valentina Castro', zone: 'Zona GH', hours: 19, status: 'Descanso' },
    { name: 'Fernando Ortiz', zone: 'Zona IJ', hours: 40, status: 'Activo' },
    { name: 'Gabriela Muñoz', zone: 'Zona IJ', hours: 38, status: 'Activo' },
    { name: 'Ricardo Vega', zone: 'Zona IJ', hours: 36, status: 'Activo' },
  ];

  const allNotifications = [
    {
      type: 'critical',
      icon: '🚨',
      title: 'Emergencia en Zona IJ - CRÍTICO',
      zone: 'Zona IJ',
      description: 'Situación de emergencia activa. Se requiere evacuación inmediata. Personal de rescate en terreno. 295 personas afectadas.',
      time: 'Hace 5 minutos',
      bgColor: 'bg-[#ffebee]',
      borderColor: 'border-[#d32f2f]',
      textColor: 'text-[#d32f2f]'
    },
    {
      type: 'critical',
      icon: '⚠️',
      title: 'Accidente de voluntario',
      zone: 'Zona AB',
      description: 'Voluntario reporta lesión menor en zona de trabajo. Requiere atención médica.',
      time: 'Hace 15 minutos',
      bgColor: 'bg-[#fce4ec]',
      borderColor: 'border-[#b3261e]',
      textColor: 'text-[#b3261e]'
    },
    {
      type: 'warning',
      icon: '🔔',
      title: 'Nivel bajo de suministros',
      zone: 'Zona CD',
      description: 'Inventario de agua potable por debajo del 30%. Requiere reabastecimiento urgente.',
      time: 'Hace 1 hora',
      bgColor: 'bg-[#fff4e5]',
      borderColor: 'border-[#f57c00]',
      textColor: 'text-[#f57c00]'
    },
    {
      type: 'success',
      icon: '✅',
      title: 'Nueva donación recibida',
      zone: 'General',
      description: 'Fundación Solidaria ha realizado una donación de $2,500 en alimentos no perecederos.',
      time: 'Hace 2 horas',
      bgColor: 'bg-[#e8f5e9]',
      borderColor: 'border-[#2e7d32]',
      textColor: 'text-[#2e7d32]'
    },
    {
      type: 'info',
      icon: 'ℹ️',
      title: 'Cambio de turno',
      zone: 'Zona AB',
      description: 'El turno de voluntarios cambiará en 30 minutos. 8 voluntarios programados.',
      time: 'Hace 3 horas',
      bgColor: 'bg-[#e3f2fd]',
      borderColor: 'border-[#1976d2]',
      textColor: 'text-[#1976d2]'
    },
    {
      type: 'success',
      icon: '📦',
      title: 'Inventario actualizado',
      zone: 'General',
      description: 'Se han actualizado los registros de inventario. 450 nuevos items registrados.',
      time: 'Hace 4 horas',
      bgColor: 'bg-[#e8f5e9]',
      borderColor: 'border-[#2e7d32]',
      textColor: 'text-[#2e7d32]'
    },
    {
      type: 'info',
      icon: '👥',
      title: 'Nuevos voluntarios registrados',
      zone: 'General',
      description: '5 nuevos voluntarios se han registrado y completado la capacitación inicial.',
      time: 'Hace 5 horas',
      bgColor: 'bg-[#f3e5f5]',
      borderColor: 'border-[#6750a4]',
      textColor: 'text-[#6750a4]'
    },
    {
      type: 'warning',
      icon: '⏰',
      title: 'Recordatorio de reunión',
      zone: 'Gestores',
      description: 'Reunión de coordinación programada para hoy a las 16:00 hrs.',
      time: 'Hace 6 horas',
      bgColor: 'bg-[#fff4e5]',
      borderColor: 'border-[#f57c00]',
      textColor: 'text-[#f57c00]'
    },
  ];

  const filteredNotifications = useMemo(() => {
    return allNotifications.filter(notification => {
      const matchesType = notificationFilter === 'all' || notification.type === notificationFilter;
      const matchesZone = selectedNotificationZones.length === 0 || selectedNotificationZones.includes(notification.zone);
      return matchesType && matchesZone;
    });
  }, [notificationFilter, selectedNotificationZones]);

  const filteredVolunteers = useMemo(() => {
    return allVolunteers.filter(volunteer => {
      const matchesZone = selectedVolunteerZoneIds.length === 0 || selectedVolunteerZoneIds.includes(volunteer.zone);
      const matchesStatus = volunteerStatusFilter === 'all' || volunteer.status === volunteerStatusFilter;
      return matchesZone && matchesStatus;
    });
  }, [selectedVolunteerZoneIds, volunteerStatusFilter]);

  const renderContent = () => {
    switch (currentSection) {
      case 'notificaciones':
        return (
          <div>
            <h1 className="mb-4">Notificaciones</h1>
            <p className="text-[#49454f] mb-6">Centro de notificaciones y alertas del sistema</p>
            
            {/* Filters */}
            <div className="mb-6 space-y-4">
              <div>
                <label className="text-[#49454f] mb-2 block">Filtrar por tipo:</label>
                <Tabs value={notificationFilter} onValueChange={setNotificationFilter}>
                  <TabsList className="bg-[#e8def8]">
                    <TabsTrigger value="all">Todas</TabsTrigger>
                    <TabsTrigger value="critical">Críticas</TabsTrigger>
                    <TabsTrigger value="warning">Advertencias</TabsTrigger>
                    <TabsTrigger value="info">Información</TabsTrigger>
                    <TabsTrigger value="success">Éxito</TabsTrigger>
                  </TabsList>
                </Tabs>
              </div>
              
              <div>
                <label className="text-[#49454f] mb-2 block">Filtrar por zona:</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button 
                      variant="outline" 
                      className="w-[280px] justify-between text-left font-normal"
                    >
                      <span className="truncate">
                        {selectedNotificationZones.length === 0
                          ? 'Todas las zonas'
                          : selectedNotificationZones.length === 1
                          ? selectedNotificationZones[0]
                          : `${selectedNotificationZones.length} zonas seleccionadas`}
                      </span>
                      <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-[200px] p-3" align="start">
                    <div className="space-y-2">
                      {['Zona AB', 'Zona CD', 'Zona EF', 'Zona GH', 'Zona IJ', 'General', 'Gestores'].map((zone) => (
                        <div key={zone} className="flex items-center space-x-2">
                          <Checkbox
                            id={`notification-zone-${zone}`}
                            checked={selectedNotificationZones.includes(zone)}
                            onCheckedChange={() => {
                              setSelectedNotificationZones(prev => 
                                prev.includes(zone) 
                                  ? prev.filter(z => z !== zone)
                                  : [...prev, zone]
                              );
                            }}
                          />
                          <label
                            htmlFor={`notification-zone-${zone}`}
                            className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                          >
                            {zone}
                          </label>
                        </div>
                      ))}
                    </div>
                  </PopoverContent>
                </Popover>
                {selectedNotificationZones.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {selectedNotificationZones.map((zone) => (
                      <span
                        key={zone}
                        className="inline-flex items-center gap-1 px-2 py-1 bg-[#e8def8] text-[#6750a4] rounded-full text-sm"
                      >
                        {zone}
                        <button
                          onClick={() => {
                            setSelectedNotificationZones(prev => prev.filter(z => z !== zone));
                          }}
                          className="hover:bg-[#d0bcf0] rounded-full p-0.5"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Results count */}
              <div className="flex justify-between items-center pt-2">
                <p className="text-[#49454f]">
                  Mostrando {filteredNotifications.length} de {allNotifications.length} notificaciones
                </p>
                {(notificationFilter !== 'all' || selectedNotificationZones.length > 0) && (
                  <button 
                    onClick={() => {
                      setNotificationFilter('all');
                      setSelectedNotificationZones([]);
                    }}
                    className="text-[#6750a4] hover:underline"
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
            </div>

            {/* Notifications list */}
            <div className="space-y-4">
              {filteredNotifications.length > 0 ? (
                filteredNotifications.map((notification, index) => (
                  <div 
                    key={index} 
                    className={`${notification.bgColor} rounded-lg p-5 shadow-sm border-l-4 ${notification.borderColor} hover:shadow-md transition-shadow`}
                  >
                    <div className="flex gap-4">
                      <div className="text-2xl">{notification.icon}</div>
                      <div className="flex-1">
                        <div className="flex justify-between items-start mb-2">
                          <div>
                            <h3 className="mb-1">{notification.title}</h3>
                            <span className={`inline-block px-2 py-1 rounded-full text-xs ${notification.textColor} bg-white`}>
                              {notification.zone}
                            </span>
                          </div>
                          <span className="text-[#49454f] text-sm">{notification.time}</span>
                        </div>
                        <p className="text-[#49454f] mt-2">{notification.description}</p>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-12 bg-white rounded-lg border border-[#cac4d0]">
                  <p className="text-[#49454f]">No se encontraron notificaciones con los filtros seleccionados</p>
                </div>
              )}
            </div>
            
            {/* Show all notifications option */}
            {filteredNotifications.length > 0 && (
              <div className="mt-8 text-center">
                <button className="px-6 py-3 rounded-full border border-[#6750a4] text-[#6750a4] hover:bg-[#f5f0fa] transition-colors">
                  Cargar más notificaciones
                </button>
              </div>
            )}
          </div>
        );
      case 'zonas':
        const selectedZoneData = zonesData.find(z => z.id === selectedZone);
        const getStatusIcon = (iconType: string) => {
          switch (iconType) {
            case 'complete':
              return <CheckCircle2 className="w-5 h-5 text-[#2e7d32]" />;
            case 'progress':
              return <Clock className="w-5 h-5 text-[#f57c00]" />;
            case 'pending':
              return <AlertCircle className="w-5 h-5 text-[#b3261e]" />;
            case 'critical':
              return <AlertTriangle className="w-5 h-5 text-[#d32f2f]" />;
            default:
              return null;
          }
        };

        const filteredZones = zonesData.filter((zone) => {
          const matchesZone = selectedZoneIds.length === 0 || selectedZoneIds.includes(zone.id);
          const matchesStatus = zoneStatusFilter === 'all' || zone.statusIcon === zoneStatusFilter;
          return matchesZone && matchesStatus;
        });

        const handleZoneToggle = (zoneId: string) => {
          setSelectedZoneIds(prev => 
            prev.includes(zoneId) 
              ? prev.filter(id => id !== zoneId)
              : [...prev, zoneId]
          );
        };

        const handleVolunteerZoneToggle = (zoneName: string) => {
          setSelectedVolunteerZoneIds(prev => 
            prev.includes(zoneName) 
              ? prev.filter(id => id !== zoneName)
              : [...prev, zoneName]
          );
        };

        const allZones = [
          { id: 'AB', name: 'Zona AB' },
          { id: 'CD', name: 'Zona CD' },
          { id: 'EF', name: 'Zona EF' },
          { id: 'GH', name: 'Zona GH' },
          { id: 'IJ', name: 'Zona IJ' }
        ];

        return (
          <div>
            <div className="flex justify-between items-start mb-6">
              <div>
                <h1 className="mb-2">Zonas</h1>
                <p className="text-[#49454f]">Administración de zonas de emergencia</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setZonasViewType('list')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
                    zonasViewType === 'list'
                      ? 'bg-[#6750a4] text-white'
                      : 'bg-white text-[#6750a4] border border-[#6750a4] hover:bg-[#f5f0fa]'
                  }`}
                >
                  <List className="w-4 h-4" />
                  Lista
                </button>
                <button
                  onClick={() => setZonasViewType('map')}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full transition-colors ${
                    zonasViewType === 'map'
                      ? 'bg-[#6750a4] text-white'
                      : 'bg-white text-[#6750a4] border border-[#6750a4] hover:bg-[#f5f0fa]'
                  }`}
                >
                  <MapPin className="w-4 h-4" />
                  Mapa
                </button>
              </div>
            </div>

            {/* Filters */}
            <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0] mb-6">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[#49454f] mb-2 block">Filtrar por zona:</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full justify-between text-left font-normal"
                      >
                        <span className="truncate">
                          {selectedZoneIds.length === 0
                            ? 'Todas las zonas'
                            : selectedZoneIds.length === 1
                            ? `Zona ${selectedZoneIds[0]}`
                            : `${selectedZoneIds.length} zonas seleccionadas`}
                        </span>
                        <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-3" align="start">
                      <div className="space-y-2">
                        {allZones.map((zone) => (
                          <div key={zone.id} className="flex items-center space-x-2">
                            <Checkbox
                              id={`zone-${zone.id}`}
                              checked={selectedZoneIds.includes(zone.id)}
                              onCheckedChange={() => handleZoneToggle(zone.id)}
                            />
                            <label
                              htmlFor={`zone-${zone.id}`}
                              className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                            >
                              {zone.name}
                            </label>
                          </div>
                        ))}
                      </div>
                    </PopoverContent>
                  </Popover>
                  {selectedZoneIds.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedZoneIds.map((zoneId) => (
                        <span
                          key={zoneId}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-[#e8def8] text-[#6750a4] rounded-full text-sm"
                        >
                          Zona {zoneId}
                          <button
                            onClick={() => handleZoneToggle(zoneId)}
                            className="hover:bg-[#d0bcf0] rounded-full p-0.5"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                
                <div>
                  <label className="text-[#49454f] mb-2 block">Filtrar por estado:</label>
                  <Select value={zoneStatusFilter} onValueChange={setZoneStatusFilter}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Seleccionar estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los estados</SelectItem>
                      <SelectItem value="complete">Completado</SelectItem>
                      <SelectItem value="progress">En Progreso</SelectItem>
                      <SelectItem value="pending">Pendiente</SelectItem>
                      <SelectItem value="critical">Crítico</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Results count */}
              <div className="flex justify-between items-center pt-4 mt-4 border-t border-[#cac4d0]">
                <p className="text-[#49454f]">
                  Mostrando {filteredZones.length} de {zonesData.length} zonas
                </p>
                {(selectedZoneIds.length > 0 || zoneStatusFilter !== 'all') && (
                  <button 
                    onClick={() => {
                      setSelectedZoneIds([]);
                      setZoneStatusFilter('all');
                    }}
                    className="text-[#6750a4] hover:underline"
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
            </div>

            {zonasViewType === 'list' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredZones.map((zone) => (
                  <div
                    key={zone.id}
                    onClick={() => setSelectedZone(zone.id)}
                    className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0] cursor-pointer hover:border-[#6750a4] transition-all"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <h3>{zone.name}</h3>
                      <div className="flex items-center gap-2">
                        {getStatusIcon(zone.statusIcon)}
                        <span className={`text-sm ${
                          zone.statusIcon === 'complete' ? 'text-[#2e7d32]' :
                          zone.statusIcon === 'progress' ? 'text-[#f57c00]' :
                          zone.statusIcon === 'critical' ? 'text-[#d32f2f]' : 'text-[#b3261e]'
                        }`}>
                          {zone.status}
                        </span>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <p className="text-[#49454f]">Trabajo: {zone.trabajo}</p>
                      <p className="text-[#49454f]">Tipo: {zone.tipoTrabajo}</p>
                      <div className="mt-3">
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-[#49454f]">Avance</span>
                          <span className="text-[#6750a4]">{zone.avance}%</span>
                        </div>
                        <div className="w-full bg-[#e8def8] rounded-full h-2">
                          <div
                            className="bg-[#6750a4] h-2 rounded-full transition-all"
                            style={{ width: `${zone.avance}%` }}
                          />
                        </div>
                      </div>
                      <p className="text-[#49454f] mt-3">Voluntarios: {zone.voluntarios.length}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div>
                <ZoneMap 
                  onZoneClick={(zoneId) => setSelectedZone(zoneId)}
                  zonesData={filteredZones}
                />
                <p className="text-center text-[#49454f] mt-4">Haga clic en un pin o en el nombre de una zona para ver su información detallada</p>
              </div>
            )}

            {/* Zone Details Sheet */}
            <Sheet open={!!selectedZone} onOpenChange={() => setSelectedZone(null)}>
              <SheetContent className="w-full sm:max-w-3xl overflow-y-auto">
                {selectedZoneData && (
                  <>
                    <SheetHeader className="px-6">
                      <SheetTitle className="flex items-center gap-3">
                        <span>{selectedZoneData.name}</span>
                        <div className="flex items-center gap-2">
                          {getStatusIcon(selectedZoneData.statusIcon)}
                          <span className={`text-sm ${
                            selectedZoneData.statusIcon === 'complete' ? 'text-[#2e7d32]' :
                            selectedZoneData.statusIcon === 'progress' ? 'text-[#f57c00]' :
                            selectedZoneData.statusIcon === 'critical' ? 'text-[#d32f2f]' : 'text-[#b3261e]'
                          }`}>
                            {selectedZoneData.status}
                          </span>
                        </div>
                      </SheetTitle>
                      <SheetDescription>
                        Información detallada de la zona de emergencia, trabajo asignado, voluntarios y progreso
                      </SheetDescription>
                    </SheetHeader>

                    <div className="mt-6 space-y-6 px-6 pb-6">
                      {/* Work Information */}
                      <div className="space-y-3">
                        <h3>Información de Trabajo</h3>
                        <div className="bg-[#f8f7fa] rounded-lg p-4 space-y-2">
                          <div>
                            <span className="text-[#49454f] text-sm">Trabajo:</span>
                            <p>{selectedZoneData.trabajo}</p>
                          </div>
                          <div>
                            <span className="text-[#49454f] text-sm">Tipo de trabajo:</span>
                            <p>{selectedZoneData.tipoTrabajo}</p>
                          </div>
                        </div>
                      </div>

                      {/* Materials */}
                      <div className="space-y-3">
                        <h3>Materiales Asignados</h3>
                        <div className="flex flex-wrap gap-2">
                          {selectedZoneData.materialesAsignados.map((material, idx) => (
                            <span key={idx} className="px-3 py-1 bg-[#e8def8] text-[#4f378a] rounded-full text-sm">
                              {material}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Progress */}
                      <div className="space-y-3">
                        <h3>Avance</h3>
                        <div>
                          <div className="flex justify-between mb-2">
                            <span className="text-[#49454f]">Progreso general</span>
                            <span className="text-[#6750a4]">{selectedZoneData.avance}%</span>
                          </div>
                          <div className="w-full bg-[#e8def8] rounded-full h-3">
                            <div
                              className="bg-[#6750a4] h-3 rounded-full transition-all"
                              style={{ width: `${selectedZoneData.avance}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      {/* Volunteers Summary */}
                      <div className="space-y-3">
                        <h3>Resumen de Voluntarios</h3>
                        <div className="bg-[#f8f7fa] rounded-lg p-4 space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="text-center">
                              <p className="text-3xl text-[#6750a4] mb-1">{selectedZoneData.voluntarios.length}</p>
                              <p className="text-[#49454f] text-sm">Total voluntarios</p>
                            </div>
                            <div className="text-center">
                              <p className="text-3xl text-[#6750a4] mb-1">
                                {new Set(selectedZoneData.voluntarios.map(v => v.cuadrilla)).size}
                              </p>
                              <p className="text-[#49454f] text-sm">Cuadrillas</p>
                            </div>
                          </div>
                          
                          <div className="space-y-2 pt-2 border-t border-[#cac4d0]">
                            <div className="flex justify-between">
                              <span className="text-[#49454f]">Turnos mañana:</span>
                              <span>{selectedZoneData.voluntarios.filter(v => v.turnos === 'Mañana').length}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#49454f]">Turnos tarde:</span>
                              <span>{selectedZoneData.voluntarios.filter(v => v.turnos === 'Tarde').length}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#49454f]">Con certificaciones:</span>
                              <span>{selectedZoneData.voluntarios.filter(v => v.fichas && v.fichas !== 'Ninguna').length}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-[#49454f]">Documentos completos:</span>
                              <span>{selectedZoneData.voluntarios.filter(v => v.documentos === 'Completo').length}</span>
                            </div>
                          </div>
                        </div>
                        
                        <button
                          onClick={() => {
                            setPreviousSection('zonas');
                            setCurrentSection('voluntarios');
                            setVolunteerZoneFilter(`Zona ${selectedZone}`);
                            setSelectedZone(null);
                          }}
                          className="w-full mt-2 px-4 py-2 bg-[#6750a4] text-white rounded-lg hover:bg-[#4f378a] transition-colors"
                        >
                          Ver detalle completo de voluntarios
                        </button>
                      </div>

                      {/* Person in Charge */}
                      <div className="space-y-3">
                        <h3>Persona a Cargo</h3>
                        <div className="bg-[#f8f7fa] rounded-lg p-4 space-y-2">
                          <p><span className="text-[#49454f]">Nombre:</span> {selectedZoneData.personaCargo.nombre}</p>
                          <p><span className="text-[#49454f]">Contacto:</span> {selectedZoneData.personaCargo.contacto}</p>
                          {selectedZoneData.personaCargo.organizacion && (
                            <p><span className="text-[#49454f]">Organización:</span> {selectedZoneData.personaCargo.organizacion}</p>
                          )}
                        </div>
                      </div>

                      {/* Zone Information */}
                      <div className="space-y-3">
                        <h3>Información de la Zona</h3>
                        <div className="grid grid-cols-3 gap-4">
                          <div className="bg-[#f8f7fa] rounded-lg p-4 text-center">
                            <p className="text-2xl text-[#6750a4] mb-1">{selectedZoneData.infoZona.m2.toLocaleString()}</p>
                            <p className="text-[#49454f] text-sm">m² totales</p>
                          </div>
                          <div className="bg-[#f8f7fa] rounded-lg p-4 text-center">
                            <p className="text-2xl text-[#6750a4] mb-1">{selectedZoneData.infoZona.viviendas}</p>
                            <p className="text-[#49454f] text-sm">Viviendas</p>
                          </div>
                          <div className="bg-[#f8f7fa] rounded-lg p-4 text-center">
                            <p className="text-2xl text-[#6750a4] mb-1">{selectedZoneData.infoZona.personasAfectadas}</p>
                            <p className="text-[#49454f] text-sm">Personas afectadas</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </SheetContent>
            </Sheet>
          </div>
        );
      case 'necesidades':
        return <NecesidadesSection alertCount={3} />;
      case 'inventario':
        return (
          <div>
            <h1 className="mb-4">Inventario</h1>
            <p className="text-[#49454f] mb-6">Control de recursos y materiales</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                { category: 'Equipamiento', items: 145, available: 120 },
                { category: 'Alimentos', items: 890, available: 650 },
                { category: 'Agua', items: 450, available: 380 },
                { category: 'Medicinas', items: 230, available: 190 },
              ].map((inventory, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                  <h3 className="mb-3">{inventory.category}</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-[#49454f]">Total items:</span>
                      <span>{inventory.items}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[#49454f]">Disponibles:</span>
                      <span className="text-[#2e7d32]">{inventory.available}</span>
                    </div>
                    <div className="w-full bg-[#e8def8] rounded-full h-2 mt-3">
                      <div 
                        className="bg-[#6750a4] h-2 rounded-full" 
                        style={{ width: `${(inventory.available / inventory.items) * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'donaciones':
        return (
          <div>
            <h1 className="mb-4">Donaciones</h1>
            <p className="text-[#49454f] mb-6">Registro y seguimiento de donaciones</p>
            <div className="space-y-4">
              {[
                { donor: 'Fundación Solidaria', type: 'Alimentos', date: '18 Oct 2025', amount: '$2,500' },
                { donor: 'Empresa ABC', type: 'Equipamiento', date: '17 Oct 2025', amount: '$5,000' },
                { donor: 'Comunidad Local', type: 'Agua', date: '16 Oct 2025', amount: '$1,200' },
                { donor: 'Cruz Roja', type: 'Medicamentos', date: '15 Oct 2025', amount: '$3,800' },
              ].map((donation, index) => (
                <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-[#cac4d0]">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h3 className="mb-1">{donation.donor}</h3>
                      <p className="text-[#49454f]">{donation.type}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[#6750a4]">{donation.amount}</p>
                      <p className="text-[#49454f] text-sm">{donation.date}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );
      case 'gestores':
        return (
          <div>
            <h1 className="mb-4">Gestores</h1>
            <p className="text-[#49454f] mb-6">Personal de gestión y coordinación</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                { name: 'María González', role: 'Coordinadora General', zone: 'Todas' },
                { name: 'Carlos Ramírez', role: 'Gestor de Recursos', zone: 'Zona AB' },
                { name: 'Ana Martínez', role: 'Gestora de Logística', zone: 'Zona CD' },
                { name: 'Pedro Silva', role: 'Gestor de Comunicaciones', zone: 'Todas' },
              ].map((manager, index) => (
                <div key={index} className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="bg-[#eaddff] rounded-full w-12 h-12 flex items-center justify-center text-[#4f378a]">
                      {manager.name.charAt(0)}
                    </div>
                    <div>
                      <h3 className="mb-1">{manager.name}</h3>
                      <p className="text-[#49454f] text-sm">{manager.role}</p>
                    </div>
                  </div>
                  <p className="text-[#49454f]">Zona: {manager.zone}</p>
                </div>
              ))}
            </div>
          </div>
        );
      case 'voluntarios':
        return (
          <div>
            {/* Back button */}
            {previousSection && (
              <button
                onClick={() => {
                  setCurrentSection(previousSection);
                  setPreviousSection(null);
                  setSelectedVolunteerZoneIds([]);
                  setVolunteerStatusFilter('all');
                }}
                className="mb-4 flex items-center gap-2 text-[#6750a4] hover:text-[#4f378a] transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Volver a {previousSection.charAt(0).toUpperCase() + previousSection.slice(1)}
              </button>
            )}
            
            <h1 className="mb-4">Voluntarios</h1>
            <p className="text-[#49454f] mb-6">Registro de voluntarios activos</p>
            
            {/* Filters */}
            <div className="mb-6 space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[#49454f] mb-2 block">Filtrar por zona:</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button 
                        variant="outline" 
                        className="w-full justify-between text-left font-normal"
                      >
                        <span className="truncate">
                          {selectedVolunteerZoneIds.length === 0
                            ? 'Todas las zonas'
                            : selectedVolunteerZoneIds.length === 1
                            ? selectedVolunteerZoneIds[0]
                            : `${selectedVolunteerZoneIds.length} zonas seleccionadas`}
                        </span>
                        <ChevronDown className="ml-2 h-4 w-4 shrink-0 opacity-50" />
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-[200px] p-3" align="start">
                      <div className="space-y-2">
                        {['Zona AB', 'Zona CD', 'Zona EF', 'Zona GH', 'Zona IJ'].map((zone) => (
                          <div key={zone} className="flex items-center space-x-2">
                            <Checkbox
                              id={`volunteer-zone-${zone}`}
                              checked={selectedVolunteerZoneIds.includes(zone)}
                              onCheckedChange={() => handleVolunteerZoneToggle(zone)}
                            />
                            <label
                              htmlFor={`volunteer-zone-${zone}`}
                              className="text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                            >
                              {zone}
                            </label>
                          </div>
                        ))}
                      </div>
                    </PopoverContent>
                  </Popover>
                  {selectedVolunteerZoneIds.length > 0 && (
                    <div className="flex flex-wrap gap-2 mt-2">
                      {selectedVolunteerZoneIds.map((zone) => (
                        <span
                          key={zone}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-[#e8def8] text-[#6750a4] rounded-full text-sm"
                        >
                          {zone}
                          <button
                            onClick={() => handleVolunteerZoneToggle(zone)}
                            className="hover:bg-[#d0bcf0] rounded-full p-0.5"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
                
                <div>
                  <label className="text-[#49454f] mb-2 block">Filtrar por estado:</label>
                  <Select value={volunteerStatusFilter} onValueChange={setVolunteerStatusFilter}>
                    <SelectTrigger className="w-full">
                      <SelectValue placeholder="Seleccionar estado" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">Todos los estados</SelectItem>
                      <SelectItem value="Activo">Activo</SelectItem>
                      <SelectItem value="Descanso">Descanso</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              {/* Results count */}
              <div className="flex justify-between items-center pt-2">
                <p className="text-[#49454f]">
                  Mostrando {filteredVolunteers.length} de {allVolunteers.length} voluntarios
                </p>
                {(selectedVolunteerZoneIds.length > 0 || volunteerStatusFilter !== 'all') && (
                  <button 
                    onClick={() => {
                      setSelectedVolunteerZoneIds([]);
                      setVolunteerStatusFilter('all');
                    }}
                    className="text-[#6750a4] hover:underline"
                  >
                    Limpiar filtros
                  </button>
                )}
              </div>
            </div>

            {/* Volunteers list */}
            {filteredVolunteers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredVolunteers.map((volunteer, index) => (
                  <div key={index} className="bg-white rounded-lg p-4 shadow-sm border border-[#cac4d0]">
                    <div className="flex justify-between items-start mb-2">
                      <div className="flex items-center gap-3">
                        <div className="bg-[#eaddff] rounded-full w-10 h-10 flex items-center justify-center text-[#4f378a]">
                          {volunteer.name.charAt(0)}
                        </div>
                        <div>
                          <h3 className="mb-1">{volunteer.name}</h3>
                          <p className="text-[#49454f]">{volunteer.zone}</p>
                        </div>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-sm ${
                        volunteer.status === 'Activo' ? 'bg-[#e8f5e9] text-[#2e7d32]' : 'bg-[#fff4e5] text-[#f57c00]'
                      }`}>
                        {volunteer.status}
                      </span>
                    </div>
                    <p className="text-[#49454f] mt-2">Horas trabajadas: {volunteer.hours}h</p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-12 bg-white rounded-lg border border-[#cac4d0]">
                <p className="text-[#49454f]">No se encontraron voluntarios con los filtros seleccionados</p>
              </div>
            )}
          </div>
        );
      case 'perfil':
        return (
          <div>
            <h1 className="mb-4">Mi Perfil</h1>
            <p className="text-[#49454f] mb-6">Información personal y configuración de perfil</p>
            
            <div className="space-y-6">
              {/* Profile Header */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <div className="flex items-start gap-6">
                  <div className="bg-[#eaddff] rounded-full w-24 h-24 flex items-center justify-center text-[#4f378a] text-4xl shrink-0">
                    A
                  </div>
                  <div className="flex-1">
                    <h2 className="mb-2">Juan Pérez</h2>
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <span className="px-3 py-1 rounded-full bg-[#e8def8] text-[#4f378a]">
                          Territorial
                        </span>
                        <span className="px-3 py-1 rounded-full bg-[#e8f5e9] text-[#2e7d32]">
                          Activo
                        </span>
                      </div>
                      <p className="text-[#49454f]">Zona AB</p>
                    </div>
                  </div>
                  <button className="px-4 py-2 rounded-full border border-[#6750a4] text-[#6750a4] hover:bg-[#f5f0fa] transition-colors">
                    Editar perfil
                  </button>
                </div>
              </div>

              {/* Personal Information */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <h3 className="mb-4">Información Personal</h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[#49454f] block mb-1">Nombre Completo</label>
                      <p>Juan Pérez González</p>
                    </div>
                    <div>
                      <label className="text-[#49454f] block mb-1">RUT</label>
                      <p>12.345.678-9</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[#49454f] block mb-1">Email</label>
                      <p>juan.perez@emergencia.cl</p>
                    </div>
                    <div>
                      <label className="text-[#49454f] block mb-1">Teléfono</label>
                      <p>+56 9 1234 5678</p>
                    </div>
                  </div>
                  <div>
                    <label className="text-[#49454f] block mb-1">Dirección</label>
                    <p>Av. Principal 123, Valparaíso</p>
                  </div>
                </div>
              </div>

              {/* Role & Assignments */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <h3 className="mb-4">Rol y Asignaciones</h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-[#49454f] block mb-1">Rol</label>
                    <p>Territorial</p>
                  </div>
                  <div>
                    <label className="text-[#49454f] block mb-1">Zona Asignada</label>
                    <p>Zona AB - Sector Norte</p>
                  </div>
                  <div>
                    <label className="text-[#49454f] block mb-1">Fecha de Ingreso</label>
                    <p>15 de Octubre, 2025</p>
                  </div>
                  <div>
                    <label className="text-[#49454f] block mb-1">Supervisor</label>
                    <p>María González - Coordinadora General</p>
                  </div>
                </div>
              </div>

              {/* Activity Stats */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <h3 className="mb-4">Estadísticas de Actividad</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="text-center p-4 bg-[#f8f7fa] rounded-lg">
                    <p className="text-2xl text-[#6750a4] mb-1">24</p>
                    <p className="text-[#49454f] text-sm">Horas Totales</p>
                  </div>
                  <div className="text-center p-4 bg-[#f8f7fa] rounded-lg">
                    <p className="text-2xl text-[#6750a4] mb-1">12</p>
                    <p className="text-[#49454f] text-sm">Turnos Completados</p>
                  </div>
                  <div className="text-center p-4 bg-[#f8f7fa] rounded-lg">
                    <p className="text-2xl text-[#6750a4] mb-1">8</p>
                    <p className="text-[#49454f] text-sm">Días Activos</p>
                  </div>
                  <div className="text-center p-4 bg-[#f8f7fa] rounded-lg">
                    <p className="text-2xl text-[#6750a4] mb-1">3</p>
                    <p className="text-[#49454f] text-sm">Certificaciones</p>
                  </div>
                </div>
              </div>

              {/* Certifications */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <h3 className="mb-4">Certificaciones y Capacitaciones</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Primeros Auxilios Básicos', date: '10 Oct 2025', status: 'Vigente' },
                    { name: 'Manejo de Emergencias', date: '08 Oct 2025', status: 'Vigente' },
                    { name: 'Coordinación de Voluntarios', date: '05 Oct 2025', status: 'Vigente' },
                  ].map((cert, index) => (
                    <div key={index} className="flex justify-between items-center p-3 bg-[#f8f7fa] rounded-lg">
                      <div>
                        <p className="mb-1">{cert.name}</p>
                        <p className="text-[#49454f] text-sm">Completado: {cert.date}</p>
                      </div>
                      <span className="px-3 py-1 rounded-full bg-[#e8f5e9] text-[#2e7d32] text-sm">
                        {cert.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Emergency Contact */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <h3 className="mb-4">Contacto de Emergencia</h3>
                <div className="space-y-3">
                  <div>
                    <label className="text-[#49454f] block mb-1">Nombre</label>
                    <p>María Pérez López</p>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[#49454f] block mb-1">Relación</label>
                      <p>Hermana</p>
                    </div>
                    <div>
                      <label className="text-[#49454f] block mb-1">Teléfono</label>
                      <p>+56 9 8765 4321</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 'accesibilidad':
        return (
          <div>
            <h1 className="mb-4">Accesibilidad</h1>
            <p className="text-[#49454f] mb-6">Configuración de opciones de accesibilidad para mejorar tu experiencia</p>
            
            <div className="space-y-6">
              {/* Visual Settings */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <h3 className="mb-4">Configuración Visual</h3>
                <div className="space-y-6">
                  {/* Font Size */}
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="font-size" className="text-[#1d1b20]">Tamaño de texto</Label>
                      <span className="text-[#49454f] text-sm">{fontSize}px</span>
                    </div>
                    <Slider
                      id="font-size"
                      value={[fontSize]}
                      onValueChange={(value) => setFontSize(value[0])}
                      min={12}
                      max={24}
                      step={1}
                      className="w-full"
                    />
                    <p className="text-[#49454f] text-sm">Ajusta el tamaño del texto para mejorar la legibilidad</p>
                  </div>

                  {/* High Contrast */}
                  <div className="flex items-center justify-between py-3 border-t border-[#cac4d0]">
                    <div className="space-y-1">
                      <Label htmlFor="high-contrast" className="text-[#1d1b20]">Alto contraste</Label>
                      <p className="text-[#49454f] text-sm">Aumenta el contraste de colores para mejor visibilidad</p>
                    </div>
                    <Switch
                      id="high-contrast"
                      checked={highContrast}
                      onCheckedChange={setHighContrast}
                    />
                  </div>

                  {/* Color Blind Mode */}
                  <div className="space-y-3 pt-3 border-t border-[#cac4d0]">
                    <Label htmlFor="color-blind" className="text-[#1d1b20]">Modo de daltonismo</Label>
                    <Select value={colorBlindMode} onValueChange={setColorBlindMode}>
                      <SelectTrigger id="color-blind" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">Ninguno</SelectItem>
                        <SelectItem value="protanopia">Protanopia (rojo-verde)</SelectItem>
                        <SelectItem value="deuteranopia">Deuteranopia (rojo-verde)</SelectItem>
                        <SelectItem value="tritanopia">Tritanopia (azul-amarillo)</SelectItem>
                        <SelectItem value="achromatopsia">Acromatopsia (monocromático)</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-[#49454f] text-sm">Ajusta los colores para diferentes tipos de daltonismo</p>
                  </div>

                  {/* Text Spacing */}
                  <div className="space-y-3 pt-3 border-t border-[#cac4d0]">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="text-spacing" className="text-[#1d1b20]">Espaciado de texto</Label>
                      <span className="text-[#49454f] text-sm">{textSpacing.toFixed(1)}x</span>
                    </div>
                    <Slider
                      id="text-spacing"
                      value={[textSpacing]}
                      onValueChange={(value) => setTextSpacing(value[0])}
                      min={1}
                      max={2}
                      step={0.1}
                      className="w-full"
                    />
                    <p className="text-[#49454f] text-sm">Aumenta el espacio entre líneas y letras</p>
                  </div>

                  {/* Underline Links */}
                  <div className="flex items-center justify-between py-3 border-t border-[#cac4d0]">
                    <div className="space-y-1">
                      <Label htmlFor="underline-links" className="text-[#1d1b20]">Subrayar enlaces</Label>
                      <p className="text-[#49454f] text-sm">Muestra todos los enlaces subrayados</p>
                    </div>
                    <Switch
                      id="underline-links"
                      checked={underlineLinks}
                      onCheckedChange={setUnderlineLinks}
                    />
                  </div>
                </div>
              </div>

              {/* Motion & Animation */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <h3 className="mb-4">Movimiento y Animación</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="reduced-motion" className="text-[#1d1b20]">Reducir movimiento</Label>
                      <p className="text-[#49454f] text-sm">Minimiza animaciones y transiciones</p>
                    </div>
                    <Switch
                      id="reduced-motion"
                      checked={reducedMotion}
                      onCheckedChange={setReducedMotion}
                    />
                  </div>
                </div>
              </div>

              {/* Navigation & Interaction */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <h3 className="mb-4">Navegación e Interacción</h3>
                <div className="space-y-6">
                  {/* Keyboard Navigation */}
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="keyboard-nav" className="text-[#1d1b20]">Navegación por teclado</Label>
                      <p className="text-[#49454f] text-sm">Habilita la navegación completa con teclado</p>
                    </div>
                    <Switch
                      id="keyboard-nav"
                      checked={keyboardNav}
                      onCheckedChange={setKeyboardNav}
                    />
                  </div>

                  {/* Focus Indicator */}
                  <div className="space-y-3 pt-3 border-t border-[#cac4d0]">
                    <Label htmlFor="focus-indicator" className="text-[#1d1b20]">Indicador de foco</Label>
                    <Select value={focusIndicator} onValueChange={setFocusIndicator}>
                      <SelectTrigger id="focus-indicator" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="default">Predeterminado</SelectItem>
                        <SelectItem value="high">Alto contraste</SelectItem>
                        <SelectItem value="thick">Borde grueso</SelectItem>
                        <SelectItem value="glow">Resplandor</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-[#49454f] text-sm">Estilo del indicador cuando navegas con teclado</p>
                  </div>
                </div>
              </div>

              {/* Screen Reader Support */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <h3 className="mb-4">Tecnologías de Asistencia</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="screen-reader" className="text-[#1d1b20]">Optimizar para lector de pantalla</Label>
                      <p className="text-[#49454f] text-sm">Mejora la compatibilidad con lectores de pantalla</p>
                    </div>
                    <Switch
                      id="screen-reader"
                      checked={screenReader}
                      onCheckedChange={setScreenReader}
                    />
                  </div>
                  
                  {screenReader && (
                    <div className="mt-4 p-4 bg-[#e8f5e9] rounded-lg">
                      <p className="text-[#2e7d32] text-sm mb-2">✓ Modo de lector de pantalla activo</p>
                      <ul className="text-[#49454f] text-sm space-y-1 ml-4">
                        <li>• Etiquetas ARIA habilitadas</li>
                        <li>• Descripciones de imágenes mejoradas</li>
                        <li>• Anuncios de cambios de estado</li>
                        <li>• Navegación por landmarks</li>
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Reset Settings */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <h3 className="mb-4">Restablecer Configuración</h3>
                <p className="text-[#49454f] mb-4">Volver a la configuración predeterminada de accesibilidad</p>
                <button
                  onClick={() => {
                    setFontSize(16);
                    setHighContrast(false);
                    setReducedMotion(false);
                    setScreenReader(false);
                    setKeyboardNav(true);
                    setUnderlineLinks(false);
                    setTextSpacing(1);
                    setColorBlindMode('none');
                    setFocusIndicator('default');
                  }}
                  className="px-4 py-2 rounded-lg border border-[#6750a4] text-[#6750a4] hover:bg-[#f5f0fa] transition-colors"
                >
                  Restablecer todo
                </button>
              </div>
            </div>
          </div>
        );
      case 'configuraciones':
        return (
          <div>
            <h1 className="mb-4">Configuraciones</h1>
            <p className="text-[#49454f] mb-6">Configuración general del sistema y preferencias</p>
            
            <div className="space-y-6">
              {/* General Settings */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <div className="flex items-center gap-2 mb-4">
                  <Globe className="w-5 h-5 text-[#6750a4]" />
                  <h3>Configuración General</h3>
                </div>
                <div className="space-y-6">
                  {/* Language */}
                  <div className="space-y-3">
                    <Label htmlFor="language" className="text-[#1d1b20]">Idioma</Label>
                    <Select value={language} onValueChange={setLanguage}>
                      <SelectTrigger id="language" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="es">Español</SelectItem>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="pt">Português</SelectItem>
                        <SelectItem value="fr">Français</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-[#49454f] text-sm">Idioma de la interfaz de usuario</p>
                  </div>

                  {/* Timezone */}
                  <div className="space-y-3 pt-3 border-t border-[#cac4d0]">
                    <Label htmlFor="timezone" className="text-[#1d1b20]">Zona horaria</Label>
                    <Select value={timezone} onValueChange={setTimezone}>
                      <SelectTrigger id="timezone" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="GMT-3">GMT-3 (Santiago, Buenos Aires)</SelectItem>
                        <SelectItem value="GMT-4">GMT-4 (La Paz)</SelectItem>
                        <SelectItem value="GMT-5">GMT-5 (Lima, Bogotá)</SelectItem>
                        <SelectItem value="GMT-6">GMT-6 (Ciudad de México)</SelectItem>
                        <SelectItem value="GMT+0">GMT+0 (Londres)</SelectItem>
                        <SelectItem value="GMT+1">GMT+1 (Madrid, París)</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-[#49454f] text-sm">Zona horaria para fechas y horas</p>
                  </div>

                  {/* Date Format */}
                  <div className="space-y-3 pt-3 border-t border-[#cac4d0]">
                    <Label htmlFor="date-format" className="text-[#1d1b20]">Formato de fecha</Label>
                    <Select value={dateFormat} onValueChange={setDateFormat}>
                      <SelectTrigger id="date-format" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="DD/MM/YYYY">DD/MM/YYYY (20/10/2025)</SelectItem>
                        <SelectItem value="MM/DD/YYYY">MM/DD/YYYY (10/20/2025)</SelectItem>
                        <SelectItem value="YYYY-MM-DD">YYYY-MM-DD (2025-10-20)</SelectItem>
                        <SelectItem value="DD-MM-YYYY">DD-MM-YYYY (20-10-2025)</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-[#49454f] text-sm">Formato de visualización de fechas</p>
                  </div>

                  {/* Theme */}
                  <div className="space-y-3 pt-3 border-t border-[#cac4d0]">
                    <Label htmlFor="theme" className="text-[#1d1b20]">Tema</Label>
                    <Select value={theme} onValueChange={setTheme}>
                      <SelectTrigger id="theme" className="w-full">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="light">Claro</SelectItem>
                        <SelectItem value="dark">Oscuro</SelectItem>
                        <SelectItem value="auto">Automático (según sistema)</SelectItem>
                      </SelectContent>
                    </Select>
                    <p className="text-[#49454f] text-sm">Apariencia visual de la aplicación</p>
                  </div>
                </div>
              </div>

              {/* Notifications Settings */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <div className="flex items-center gap-2 mb-4">
                  <Bell className="w-5 h-5 text-[#6750a4]" />
                  <h3>Notificaciones</h3>
                </div>
                <div className="space-y-4">
                  {/* Emergency Alerts */}
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="emergency-alerts" className="text-[#1d1b20]">Alertas de emergencia</Label>
                      <p className="text-[#49454f] text-sm">Notificaciones críticas de alta prioridad</p>
                    </div>
                    <Switch
                      id="emergency-alerts"
                      checked={emergencyAlerts}
                      onCheckedChange={setEmergencyAlerts}
                    />
                  </div>

                  {/* Email Notifications */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#cac4d0]">
                    <div className="space-y-1 flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#49454f]" />
                      <div>
                        <Label htmlFor="email-notif" className="text-[#1d1b20]">Email</Label>
                        <p className="text-[#49454f] text-sm">Recibir notificaciones por correo</p>
                      </div>
                    </div>
                    <Switch
                      id="email-notif"
                      checked={emailNotifications}
                      onCheckedChange={setEmailNotifications}
                    />
                  </div>

                  {/* Push Notifications */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#cac4d0]">
                    <div className="space-y-1 flex items-center gap-2">
                      <Bell className="w-4 h-4 text-[#49454f]" />
                      <div>
                        <Label htmlFor="push-notif" className="text-[#1d1b20]">Notificaciones push</Label>
                        <p className="text-[#49454f] text-sm">Notificaciones en el navegador</p>
                      </div>
                    </div>
                    <Switch
                      id="push-notif"
                      checked={pushNotifications}
                      onCheckedChange={setPushNotifications}
                    />
                  </div>

                  {/* SMS Notifications */}
                  <div className="flex items-center justify-between pt-3 border-t border-[#cac4d0]">
                    <div className="space-y-1 flex items-center gap-2">
                      <Smartphone className="w-4 h-4 text-[#49454f]" />
                      <div>
                        <Label htmlFor="sms-notif" className="text-[#1d1b20]">SMS</Label>
                        <p className="text-[#49454f] text-sm">Notificaciones por mensaje de texto</p>
                      </div>
                    </div>
                    <Switch
                      id="sms-notif"
                      checked={smsNotifications}
                      onCheckedChange={setSmsNotifications}
                    />
                  </div>

                  {/* Content Preferences */}
                  <div className="pt-4 border-t border-[#cac4d0]">
                    <h4 className="mb-3">Preferencias de contenido</h4>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[#49454f]">Reporte semanal</span>
                        <Switch
                          checked={weeklyReport}
                          onCheckedChange={setWeeklyReport}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#49454f]">Actualizaciones de voluntarios</span>
                        <Switch
                          checked={volunteerUpdates}
                          onCheckedChange={setVolunteerUpdates}
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[#49454f]">Cambios en zonas</span>
                        <Switch
                          checked={zoneChanges}
                          onCheckedChange={setZoneChanges}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Security & Privacy */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-[#6750a4]" />
                  <h3>Seguridad y Privacidad</h3>
                </div>
                <div className="space-y-6">
                  {/* Two Factor Auth */}
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="2fa" className="text-[#1d1b20]">Autenticación de dos factores (2FA)</Label>
                      <p className="text-[#49454f] text-sm">Añade una capa extra de seguridad</p>
                    </div>
                    <Switch
                      id="2fa"
                      checked={twoFactorAuth}
                      onCheckedChange={setTwoFactorAuth}
                    />
                  </div>

                  {twoFactorAuth && (
                    <div className="p-4 bg-[#e8f5e9] rounded-lg">
                      <p className="text-[#2e7d32] text-sm mb-2">✓ 2FA activado</p>
                      <button className="text-sm text-[#6750a4] hover:underline">
                        Configurar aplicación de autenticación
                      </button>
                    </div>
                  )}

                  {/* Session Timeout */}
                  <div className="space-y-3 pt-3 border-t border-[#cac4d0]">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="session-timeout" className="text-[#1d1b20]">Tiempo de espera de sesión</Label>
                      <span className="text-[#49454f] text-sm">{sessionTimeout} min</span>
                    </div>
                    <Slider
                      id="session-timeout"
                      value={[sessionTimeout]}
                      onValueChange={(value) => setSessionTimeout(value[0])}
                      min={5}
                      max={120}
                      step={5}
                      className="w-full"
                    />
                    <p className="text-[#49454f] text-sm">Cerrar sesión automáticamente después de inactividad</p>
                  </div>

                  {/* Password Change */}
                  <div className="pt-3 border-t border-[#cac4d0]">
                    <Label className="text-[#1d1b20] mb-3 block">Contraseña</Label>
                    <button className="px-4 py-2 rounded-lg border border-[#6750a4] text-[#6750a4] hover:bg-[#f5f0fa] transition-colors">
                      Cambiar contraseña
                    </button>
                    <p className="text-[#49454f] text-sm mt-2">Última modificación: 15 de Septiembre, 2025</p>
                  </div>

                  {/* Active Sessions */}
                  <div className="pt-3 border-t border-[#cac4d0]">
                    <Label className="text-[#1d1b20] mb-3 block">Sesiones activas</Label>
                    <div className="space-y-2">
                      <div className="flex justify-between items-center p-3 bg-[#f8f7fa] rounded-lg">
                        <div>
                          <p className="text-sm mb-1">Chrome en Windows</p>
                          <p className="text-[#49454f] text-xs">Última actividad: Ahora</p>
                        </div>
                        <span className="px-2 py-1 bg-[#e8f5e9] text-[#2e7d32] rounded text-xs">Actual</span>
                      </div>
                      <div className="flex justify-between items-center p-3 bg-[#f8f7fa] rounded-lg">
                        <div>
                          <p className="text-sm mb-1">Safari en iPhone</p>
                          <p className="text-[#49454f] text-xs">Última actividad: Hace 2 horas</p>
                        </div>
                        <button className="text-[#d32f2f] text-xs hover:underline">Cerrar</button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Data & Storage */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <div className="flex items-center gap-2 mb-4">
                  <Download className="w-5 h-5 text-[#6750a4]" />
                  <h3>Datos y Almacenamiento</h3>
                </div>
                <div className="space-y-6">
                  {/* Auto Backup */}
                  <div className="flex items-center justify-between">
                    <div className="space-y-1">
                      <Label htmlFor="auto-backup" className="text-[#1d1b20]">Respaldo automático</Label>
                      <p className="text-[#49454f] text-sm">Copia de seguridad diaria de datos</p>
                    </div>
                    <Switch
                      id="auto-backup"
                      checked={autoBackup}
                      onCheckedChange={setAutoBackup}
                    />
                  </div>

                  {/* Data Retention */}
                  <div className="space-y-3 pt-3 border-t border-[#cac4d0]">
                    <div className="flex justify-between items-center">
                      <Label htmlFor="data-retention" className="text-[#1d1b20]">Retención de datos</Label>
                      <span className="text-[#49454f] text-sm">{dataRetention} días</span>
                    </div>
                    <Slider
                      id="data-retention"
                      value={[dataRetention]}
                      onValueChange={(value) => setDataRetention(value[0])}
                      min={30}
                      max={365}
                      step={30}
                      className="w-full"
                    />
                    <p className="text-[#49454f] text-sm">Tiempo de conservación de registros históricos</p>
                  </div>

                  {/* Export Data */}
                  <div className="pt-3 border-t border-[#cac4d0]">
                    <Label className="text-[#1d1b20] mb-3 block">Exportar datos</Label>
                    <div className="flex gap-3">
                      <button className="px-4 py-2 rounded-lg border border-[#6750a4] text-[#6750a4] hover:bg-[#f5f0fa] transition-colors">
                        Exportar como CSV
                      </button>
                      <button className="px-4 py-2 rounded-lg border border-[#6750a4] text-[#6750a4] hover:bg-[#f5f0fa] transition-colors">
                        Exportar como JSON
                      </button>
                    </div>
                    <p className="text-[#49454f] text-sm mt-2">Descarga una copia de todos tus datos</p>
                  </div>

                  {/* Storage Usage */}
                  <div className="pt-3 border-t border-[#cac4d0]">
                    <Label className="text-[#1d1b20] mb-3 block">Uso de almacenamiento</Label>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-[#49454f]">Documentos</span>
                        <span>245 MB</span>
                      </div>
                      <div className="w-full bg-[#e0e0e0] rounded-full h-2">
                        <div className="bg-[#6750a4] h-2 rounded-full" style={{width: '45%'}}></div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#49454f]">Imágenes</span>
                        <span>128 MB</span>
                      </div>
                      <div className="w-full bg-[#e0e0e0] rounded-full h-2">
                        <div className="bg-[#6750a4] h-2 rounded-full" style={{width: '25%'}}></div>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-[#49454f]">Otros</span>
                        <span>89 MB</span>
                      </div>
                      <div className="w-full bg-[#e0e0e0] rounded-full h-2">
                        <div className="bg-[#6750a4] h-2 rounded-full" style={{width: '18%'}}></div>
                      </div>
                      <p className="text-[#49454f] text-sm mt-3">Total: 462 MB de 2 GB usados</p>
                    </div>
                  </div>

                  {/* Clear Cache */}
                  <div className="pt-3 border-t border-[#cac4d0]">
                    <Label className="text-[#1d1b20] mb-3 block">Limpiar datos temporales</Label>
                    <button className="px-4 py-2 rounded-lg border border-[#d32f2f] text-[#d32f2f] hover:bg-[#ffebee] transition-colors flex items-center gap-2">
                      <Trash2 className="w-4 h-4" />
                      Limpiar caché
                    </button>
                    <p className="text-[#49454f] text-sm mt-2">Libera espacio eliminando datos temporales (87 MB)</p>
                  </div>
                </div>
              </div>

              {/* Regional Settings */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <div className="flex items-center gap-2 mb-4">
                  <Calendar className="w-5 h-5 text-[#6750a4]" />
                  <h3>Configuración Regional</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <div>
                      <Label className="text-[#1d1b20]">Primer día de la semana</Label>
                      <p className="text-[#49454f] text-sm">Lunes</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-[#cac4d0]">
                    <div>
                      <Label className="text-[#1d1b20]">Formato de hora</Label>
                      <p className="text-[#49454f] text-sm">24 horas</p>
                    </div>
                  </div>
                  <div className="flex justify-between items-center pt-3 border-t border-[#cac4d0]">
                    <div>
                      <Label className="text-[#1d1b20]">Moneda</Label>
                      <p className="text-[#49454f] text-sm">CLP (Peso Chileno)</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Advanced Settings */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <h3 className="mb-4">Configuración Avanzada</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-[#fff4e5] rounded-lg border border-[#f57c00]">
                    <p className="text-[#f57c00] text-sm mb-2">⚠️ Precaución</p>
                    <p className="text-[#49454f] text-sm">Las siguientes opciones son para usuarios avanzados. Cambiar estas configuraciones puede afectar el funcionamiento del sistema.</p>
                  </div>
                  
                  <div className="space-y-3 pt-3">
                    <button className="w-full px-4 py-2 rounded-lg border border-[#cac4d0] text-[#49454f] hover:bg-[#f8f7fa] transition-colors text-left">
                      Configurar integración de API
                    </button>
                    <button className="w-full px-4 py-2 rounded-lg border border-[#cac4d0] text-[#49454f] hover:bg-[#f8f7fa] transition-colors text-left">
                      Gestionar webhooks
                    </button>
                    <button className="w-full px-4 py-2 rounded-lg border border-[#cac4d0] text-[#49454f] hover:bg-[#f8f7fa] transition-colors text-left">
                      Ver logs del sistema
                    </button>
                    <button className="w-full px-4 py-2 rounded-lg border border-[#d32f2f] text-[#d32f2f] hover:bg-[#ffebee] transition-colors text-left">
                      Eliminar cuenta permanentemente
                    </button>
                  </div>
                </div>
              </div>

              {/* Save Button */}
              <div className="bg-white rounded-lg p-6 shadow-sm border border-[#cac4d0]">
                <div className="flex gap-3">
                  <button className="px-6 py-2 rounded-lg bg-[#6750a4] text-white hover:bg-[#4f378a] transition-colors">
                    Guardar cambios
                  </button>
                  <button className="px-6 py-2 rounded-lg border border-[#6750a4] text-[#6750a4] hover:bg-[#f5f0fa] transition-colors">
                    Descartar
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      case 'cerrar-sesion':
        return (
          <div className="flex flex-col items-center justify-center h-[50vh]">
            <h1 className="mb-4">¿Cerrar Sesión?</h1>
            <p className="text-[#49454f] mb-8">¿Estás seguro de que deseas cerrar sesión?</p>
            <div className="flex gap-4">
              <button className="px-6 py-2 rounded-full border border-[#6750a4] text-[#6750a4] hover:bg-[#f5f0fa]">
                Cancelar
              </button>
              <button className="px-6 py-2 rounded-full bg-[#6750a4] text-white hover:bg-[#4f378a]">
                Cerrar Sesión
              </button>
            </div>
          </div>
        );
      default:
        return <div>Selecciona una opción del menú</div>;
    }
  };

  return (
    <div className="flex h-screen bg-[#f8f7fa]">
      {/* Navigation Rail - Fixed on the left */}
      <div className="w-[320px] flex-shrink-0">
        <NavigationRail 
          className="bg-[#fef7ff] box-border content-stretch flex flex-col items-center h-full rounded-[28px] shadow-[0px_4px_4px_0px_rgba(0,0,0,0.25)] m-4"
          onNavigate={setCurrentSection}
        />
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-auto">
        <div className="p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </div>
    </div>
  );
}
