import svgPaths from "../imports/svg-ek9xny5b43";
import imgBasemapImage from "figma:asset/dda484e554a582b013ff60c939b4928540cb6363.png";

interface CustomZoneMapProps {
  zonesData: Array<{
    id: string;
    name: string;
    statusIcon: 'complete' | 'progress' | 'critical' | 'pending';
  }>;
  onZoneClick: (zoneId: string) => void;
}

export function CustomZoneMap({ zonesData, onZoneClick }: CustomZoneMapProps) {
  // Mapeo de zonas a posiciones de pines en el mapa (en píxeles absolutos)
  const zonePinPositions = [
    { zoneIndex: 0, left: 188, top: 191 }, // Zona AB
    { zoneIndex: 1, left: 398, top: 287.5 }, // Zona CD
    { zoneIndex: 2, left: 92, top: 482 }, // Zona EF
    { zoneIndex: 3, left: 377, top: 490 }, // Zona GH
    { zoneIndex: 4, left: 652, top: 441 }, // Zona IJ
    { zoneIndex: 5, left: 816, top: 640 }, // Zona KL
    { zoneIndex: 6, left: 500, top: 754 }, // Zona MN
    { zoneIndex: 7, left: 827, top: 912 }, // Zona OP
    { zoneIndex: 8, left: 1025, top: 337 }, // Zona QR
  ];

  // Función para obtener el color según el estado (coherente con el diseño)
  function getColorForStatus(status: 'complete' | 'progress' | 'critical' | 'pending'): string {
    switch (status) {
      case 'complete':
        return '#2e7d32'; // Verde - Completado
      case 'progress':
        return '#6750a4'; // Morado - En Progreso
      case 'critical':
        return '#b3261e'; // Rojo - Crítico
      case 'pending':
        return '#f57c00'; // Naranja - Pendiente
      default:
        return '#6750a4';
    }
  }

  // Componente de pin del mapa
  function MapPinComponent({ 
    zone, 
    left, 
    top,
    isAlert = false 
  }: { 
    zone: typeof zonesData[0]; 
    left: number; 
    top: number; 
    isAlert?: boolean;
  }) {
    const color = getColorForStatus(zone.statusIcon);
    
    return (
      <div
        className="absolute size-[64px] cursor-pointer hover:scale-110 transition-transform z-10 group"
        style={{ left: `${left}px`, top: `${top}px` }}
        onClick={() => onZoneClick(zone.id)}
        data-name="map-pin"
      >
        {isAlert && zone.statusIcon === 'critical' ? (
          <>
            <div className="absolute inset-[7.81%_16.15%_8.85%_17.19%]" data-name="Vector">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 43 54">
                <path d={svgPaths.p13ae3f00} fill={color} />
              </svg>
            </div>
            <p className="absolute inset-[20.31%_37.5%_20.31%_42.19%] text-[40px] text-white whitespace-pre select-none">!</p>
          </>
        ) : (
          <div className="absolute bottom-[-3.65%] left-0 right-0 top-0">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 64 67">
              <g filter="url(#filter0_d_pin)" id="map-pin">
                <path d={svgPaths.p35a43c80} fill={color} />
              </g>
              <defs>
                <filter colorInterpolationFilters="sRGB" filterUnits="userSpaceOnUse" height="72" id="filter0_d_pin" width="72" x="-4" y="0">
                  <feFlood floodOpacity="0" result="BackgroundImageFix" />
                  <feColorMatrix in="SourceAlpha" result="hardAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" />
                  <feOffset dy="4" />
                  <feGaussianBlur stdDeviation="2" />
                  <feComposite in2="hardAlpha" operator="out" />
                  <feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0" />
                  <feBlend in2="BackgroundImageFix" mode="normal" result="effect1_dropShadow" />
                  <feBlend in="SourceGraphic" in2="effect1_dropShadow" mode="normal" result="shape" />
                </filter>
              </defs>
            </svg>
          </div>
        )}
        
        {/* Etiqueta con nombre de zona */}
        <div 
          className="absolute left-1/2 -translate-x-1/2 pointer-events-none group-hover:scale-105 transition-all"
          style={{ top: '72px' }}
        >
          <div className="bg-white/98 backdrop-blur-sm px-3.5 py-2 rounded-lg shadow-xl border-2 border-[#6750a4] whitespace-nowrap">
            <p className="text-sm text-[#1d1b20]">{zone.name}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full aspect-[1295/1054] bg-white rounded-lg overflow-hidden border border-[#cac4d0]">
      {/* Basemap image */}
      <div className="absolute h-full right-0 top-0 w-full" data-name="Basemap image">
        <img 
          alt="Mapa de Santiago, Chile" 
          className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" 
          src={imgBasemapImage} 
        />
      </div>

      {/* Zone boundaries - Delimitación mejorada */}
      <div className="absolute h-[95.03%] left-[2.67%] top-[2.56%] w-[96.14%]">
        <div className="absolute inset-[-0.33%_-0.2%_-0.25%_-0.2%]">
          <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1250 1008">
            <g id="Vector 9">
              {/* Relleno de zonas con transparencia */}
              <path 
                d={svgPaths.p320e8e00} 
                fill="#6750a4" 
                fillOpacity="0.12" 
              />
              {/* Bordes de zonas */}
              <path 
                d={svgPaths.p12dc4fd0} 
                stroke="#6750a4" 
                strokeWidth="3" 
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </g>
          </svg>
        </div>
      </div>

      {/* Zone pins */}
      <div className="absolute inset-0">
        {zonePinPositions.map((pinConfig, index) => {
          const zone = zonesData[pinConfig.zoneIndex];
          if (!zone) return null;

          return (
            <MapPinComponent
              key={zone.id}
              zone={zone}
              left={pinConfig.left}
              top={pinConfig.top}
              isAlert={pinConfig.zoneIndex === 6} // Pin 7 tiene alerta
            />
          );
        })}
      </div>

      {/* Toolbar & FAB - Zoom controls and info */}
      <div className="absolute flex flex-col gap-2 items-center justify-center right-[118px] bottom-[226px]" data-name="Toolbar & FAB">
        {/* Info FAB */}
        <div className="bg-[#e8def8] content-stretch flex items-center justify-center overflow-clip rounded-2xl shadow-[0px_4px_8px_3px_rgba(0,0,0,0.15),0px_1px_3px_0px_rgba(0,0,0,0.3)] cursor-pointer hover:bg-[#d5c4f0] transition-colors">
          <div className="box-border flex h-14 items-center justify-center p-4 rounded-2xl">
            <div className="relative shrink-0 size-6">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                <path d={svgPaths.p3c469b00} fill="#1d1b20" fillOpacity="0.7" />
              </svg>
            </div>
          </div>
        </div>

        {/* Zoom Toolbar */}
        <div className="bg-[#e8def8] box-border flex flex-col gap-1 items-center justify-center px-3 py-2 rounded-[32px] shadow-[0px_4px_8px_3px_rgba(0,0,0,0.15),0px_1px_3px_0px_rgba(0,0,0,0.3)] w-16">
          {/* Zoom In */}
          <div className="flex items-center justify-center overflow-clip size-12 cursor-pointer hover:bg-white/20 rounded-full transition-colors">
            <div className="flex items-center justify-center size-10 rounded-full">
              <div className="flex items-center justify-center p-2.5 size-full">
                <div className="relative shrink-0 size-6">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                    <path d={svgPaths.p112e0b00} fill="#1d1b20" fillOpacity="0.7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Zoom Out */}
          <div className="flex items-center justify-center overflow-clip size-12 cursor-pointer hover:bg-white/20 rounded-full transition-colors">
            <div className="flex items-center justify-center size-10 rounded-full">
              <div className="flex items-center justify-center p-2.5 size-full">
                <div className="relative shrink-0 size-6">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
                    <path d={svgPaths.p161cb300} fill="#1d1b20" fillOpacity="0.7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm rounded-lg p-4 shadow-lg border border-[#cac4d0] z-20">
        <h4 className="mb-3">Leyenda</h4>
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#2e7d32' }}></div>
            <span className="text-sm">Completado</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#6750a4' }}></div>
            <span className="text-sm">En Progreso</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#f57c00' }}></div>
            <span className="text-sm">Pendiente</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded-full" style={{ backgroundColor: '#b3261e' }}></div>
            <span className="text-sm">Crítico</span>
          </div>
        </div>
      </div>
    </div>
  );
}
