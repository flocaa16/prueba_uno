import { useState } from 'react';
import svgPaths from "../imports/svg-12lw12736b";
import { img } from "../imports/svg-m5xsj";

/**
 * @figmaAssetKey cae85f1afda920581e713dffa77a6c4ff6265918
 */
function HorizontalMiddleInset({ className }: { className?: string }) {
  return (
    <div className={className} data-name="Horizontal/Middle-inset">
      <div className="flex flex-col justify-center size-full">
        <div className="box-border content-stretch flex flex-col items-start justify-center px-[16px] py-0 relative size-full">
          <div className="h-0 relative shrink-0 w-full" data-name="Divider">
            <div className="absolute bottom-0 left-0 right-0 top-[-1px]" style={{ "--stroke-0": "rgba(202, 196, 208, 1)" } as React.CSSProperties}>
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 288 1">
                <line id="Divider" stroke="var(--stroke-0, #CAC4D0)" x2="288" y1="0.5" y2="0.5" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

function NavItem({ icon, label, isActive = false, onClick }: NavItemProps) {
  const [isHovered, setIsHovered] = useState(false);
  
  return (
    <div 
      className={`content-stretch flex gap-[12px] items-center overflow-clip relative rounded-[100px] shrink-0 transition-all cursor-pointer ${
        isActive ? 'bg-[#e8def8]' : isHovered ? 'bg-[#f5f0fa]' : ''
      }`}
      data-name="Nav item"
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="box-border content-stretch flex gap-[8px] items-center justify-center p-[16px] relative shrink-0" data-name="State layer">
        <div className="relative shrink-0 size-[24px]" data-name="Icon">
          {icon}
        </div>
        <p className={`font-['Roboto:Medium',_sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-nowrap tracking-[0.1px] whitespace-pre transition-colors ${
          isActive ? 'text-[#4a4459]' : 'text-[#49454f]'
        }`} style={{ fontVariationSettings: "'wdth' 100" }}>
          {label}
        </p>
      </div>
    </div>
  );
}

interface NavigationRailProps {
  className?: string;
  onNavigate?: (section: string) => void;
}

export function NavigationRail({ className, onNavigate }: NavigationRailProps) {
  const [activeSection, setActiveSection] = useState('zonas');
  const [notificationCount] = useState(3);

  const handleNavClick = (section: string) => {
    setActiveSection(section);
    onNavigate?.(section);
  };

  return (
    <div className={`${className} overflow-y-auto`} data-name="Navigation Rail">
      <div className="relative rounded-tr-[32px] shrink-0 w-full" data-name="Nombre evento">
        <div className="size-full">
          <div className="box-border content-stretch flex flex-col items-start leading-[normal] not-italic pb-[20px] pl-[24px] pr-[20px] pt-[30px] relative text-black text-nowrap w-full whitespace-pre">
            <p className="font-['Poppins:Medium',_sans-serif] relative shrink-0 text-[20px] tracking-[0.15px] p-[0px]">Incendio Int. Urbano-Forestal</p>
            <p className="font-['Poppins:Regular',_sans-serif] relative shrink-0 text-[18px] tracking-[0.135px]">Región Valparaíso</p>
            <p className="font-['Poppins:Regular',_sans-serif] relative shrink-0 text-[16px] tracking-[0.12px]">Fase de Recuperación</p>
          </div>
        </div>
      </div>
      <HorizontalMiddleInset className="relative shrink-0 w-full" />
      <div className="relative shrink-0 w-full" data-name="Notificaciones">
        <div className="overflow-clip rounded-[inherit] size-full">
          <div className="box-border content-stretch flex flex-col items-start pb-[20px] pt-[10px] px-[20px] relative w-full">
            <div 
              className={`h-[36px] relative rounded-[100px] shrink-0 w-full cursor-pointer transition-all ${
                activeSection === 'notificaciones' ? 'bg-[#e8def8]' : 'hover:bg-[#f5f0fa]'
              }`} 
              data-name="Section Header"
              onClick={() => handleNavClick('notificaciones')}
            >
              <div className="flex flex-row items-center overflow-clip rounded-[inherit] size-full">
                <div className="box-border content-stretch flex gap-[10px] h-[36px] items-center px-[16px] py-0 relative w-full">
                  <p className={`font-['Roboto:Medium',_sans-serif] font-medium leading-[20px] overflow-ellipsis overflow-hidden relative shrink-0 text-[14px] text-nowrap tracking-[0.1px] whitespace-pre ${
                    activeSection === 'notificaciones' ? 'text-[#4a4459]' : 'text-[#49454f]'
                  }`} style={{ fontVariationSettings: "'wdth' 100" }}>
                    Notificaciones
                  </p>
                  <div className="bg-[#b3261e] box-border content-stretch flex items-center justify-center max-w-[34px] min-w-[16px] overflow-clip px-[4px] py-0 relative rounded-[100px] shrink-0" data-name="Badges">
                    <div className="basis-0 flex flex-col font-['Roboto:Medium',_sans-serif] font-medium grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[11px] text-center text-white tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
                      <p className="leading-[16px]">{notificationCount}</p>
                    </div>
                  </div>
                  <p 
                    className="[text-underline-position:from-font] basis-0 decoration-solid font-['Poppins:Regular',_sans-serif] grow leading-[normal] min-h-px min-w-px not-italic relative shrink-0 text-[#49454f] text-[10px] text-right tracking-[1.5px] underline cursor-pointer hover:text-[#6750a4]"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleNavClick('notificaciones');
                    }}
                  >
                    Ver más
                  </p>
                </div>
              </div>
            </div>
            <div className="relative rounded-[100px] shrink-0 w-full hover:bg-[#f5f0fa] transition-all cursor-pointer" data-name="Nav item 02">
              <div className="flex flex-col justify-center size-full">
                <div className="box-border content-stretch flex flex-col gap-[6px] items-start justify-center pb-0 pt-[16px] px-[10px] relative w-full">
                  <div className="box-border content-stretch flex gap-[10px] items-center justify-center px-[6px] py-0 relative shrink-0" data-name="State layer">
                    <div className="relative shrink-0 size-[24px]" data-name="Icon">
                      <div className="absolute inset-[10.42%_4.17%]" data-name="icon/outlined/alert/warning_amber_24px">
                        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 22 19">
                          <path d={svgPaths.p3c0cb200} fill="var(--fill-0, #DD2B1D)" id="icon/outlined/alert/warning_amber_24px" />
                        </svg>
                      </div>
                    </div>
                    <div className="content-stretch flex flex-col gap-[6px] items-start justify-center relative shrink-0 text-[#49454f]" data-name="Text">
                      <p className="font-['Roboto:Medium',_sans-serif] font-medium leading-[20px] relative shrink-0 text-[14px] text-nowrap tracking-[0.1px] whitespace-pre" style={{ fontVariationSettings: "'wdth' 100" }}>
                        Zona AB
                      </p>
                      <p className="font-['Poppins:Regular',_sans-serif] leading-[normal] not-italic relative shrink-0 text-[12px] tracking-[0.4px] w-[152px]">Accidente de voluntario</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <HorizontalMiddleInset className="relative shrink-0 w-full" />
      <div className="relative shrink-0 w-full" data-name="Section 1">
        <div className="size-full">
          <div className="box-border content-stretch flex flex-col items-start p-[20px] relative w-full">
            <NavItem
              isActive={activeSection === 'zonas'}
              onClick={() => handleNavClick('zonas')}
              label="Zonas"
              icon={
                <div className="overflow-clip size-full" data-name="Icon">
                  <div className="absolute inset-[8.333%]" data-name="icon">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                      <path d={svgPaths.p1b831700} fill="var(--fill-0, #4A4459)" id="icon" />
                    </svg>
                  </div>
                </div>
              }
            />
            <NavItem
              isActive={activeSection === 'necesidades'}
              onClick={() => handleNavClick('necesidades')}
              label="Necesidades"
              icon={
                <div className="absolute inset-[12.5%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3px] mask-size-[24px_24px]" data-name="ballot" style={{ maskImage: `url('${img}')` }}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                    <path d={svgPaths.p4fd4800} fill="var(--fill-0, #1C1B1F)" id="ballot" />
                  </svg>
                </div>
              }
            />
            <NavItem
              isActive={activeSection === 'inventario'}
              onClick={() => handleNavClick('inventario')}
              label="Inventario"
              icon={
                <div className="absolute inset-[4.17%_6.04%_12.5%_12.5%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-3px_-1px] mask-size-[24px_24px]" data-name="inventory" style={{ maskImage: `url('${img}')` }}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                    <path d={svgPaths.p4fcaa00} fill="var(--fill-0, #1C1B1F)" id="inventory" />
                  </svg>
                </div>
              }
            />
            <NavItem
              isActive={activeSection === 'donaciones'}
              onClick={() => handleNavClick('donaciones')}
              label="Donaciones"
              icon={
                <div className="absolute inset-[8.33%_8.33%_6.25%_4.17%] mask-alpha mask-intersect mask-no-clip mask-no-repeat mask-position-[-1px_-2px] mask-size-[24px_24px]" data-name="volunteer_activism" style={{ maskImage: `url('${img}')` }}>
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 21 21">
                    <path d={svgPaths.p2d84fff0} fill="var(--fill-0, #1C1B1F)" id="volunteer_activism" />
                  </svg>
                </div>
              }
            />
          </div>
        </div>
      </div>
      <HorizontalMiddleInset className="relative shrink-0 w-full" />
      <div className="relative shrink-0 w-full" data-name="Section 2">
        <div className="size-full">
          <div className="box-border content-stretch flex flex-col items-start p-[20px] relative w-full">
            <NavItem
              isActive={activeSection === 'gestores'}
              onClick={() => handleNavClick('gestores')}
              label="Gestores"
              icon={
                <div className="absolute inset-[16.667%]" data-name="icon/social/person_outline_24px">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
                    <path d={svgPaths.p3f03c700} fill="var(--fill-0, black)" fillOpacity="0.54" id="icon/social/person_outline_24px" />
                  </svg>
                </div>
              }
            />
            <NavItem
              isActive={activeSection === 'voluntarios'}
              onClick={() => handleNavClick('voluntarios')}
              label="Voluntarios"
              icon={
                <div className="absolute inset-[20.83%_8.33%]" data-name="icon/social/group_24px">
                  <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 14">
                    <path d={svgPaths.p1dba100} fill="var(--fill-0, black)" fillOpacity="0.54" id="icon/social/group_24px" />
                  </svg>
                </div>
              }
            />
          </div>
        </div>
      </div>
      <HorizontalMiddleInset className="relative shrink-0 w-full" />
      <div className="basis-0 bg-[#fef7ff] box-border content-stretch flex flex-col grow items-start min-h-px min-w-px pb-[20px] pt-[10px] px-0 relative rounded-br-[16px] shrink-0 w-full" data-name="Section 3">
        <div 
          className={`bg-[#fef7ff] min-h-[88px] relative shrink-0 w-full cursor-pointer transition-all ${
            activeSection === 'perfil' ? 'bg-[#f5f0fa]' : 'hover:bg-[#f5f0fa]'
          }`} 
          data-name="List item/List Item: 0 Density"
          onClick={() => handleNavClick('perfil')}
        >
          <div className="flex flex-col items-center min-h-inherit size-full">
            <div className="box-border content-stretch flex flex-col items-center min-h-inherit px-[10px] py-0 relative w-full">
              <div className="absolute inset-0" data-name="state-layer overlay" />
              <div className="relative shrink-0 w-full" data-name="state-layer">
                <div className="size-full">
                  <div className="box-border content-stretch flex gap-[16px] items-start px-[16px] py-[12px] relative w-full">
                    <div className="content-stretch flex flex-col h-[64px] items-start justify-center overflow-clip relative shrink-0" data-name="Leading element">
                      <div className="bg-[#eaddff] overflow-clip relative rounded-[100px] shrink-0 size-[40px]" data-name=".Building Blocks/Monogram">
                        <div className="absolute flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] left-1/2 size-[40px] text-[#4f378a] text-[16px] text-center top-1/2 tracking-[0.15px] translate-x-[-50%] translate-y-[-50%]" style={{ fontVariationSettings: "'wdth' 100" }}>
                          <p className="leading-[24px]">A</p>
                        </div>
                      </div>
                    </div>
                    <div className="basis-0 content-stretch flex flex-col grow items-start min-h-px min-w-px overflow-clip relative shrink-0" data-name="Content">
                      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#49454f] text-[12px] tracking-[0.5px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[16px]">Zona AB</p>
                      </div>
                      <div className="flex flex-col font-['Roboto:Regular',_sans-serif] font-normal justify-center leading-[0] relative shrink-0 text-[#1d1b20] text-[16px] tracking-[0.5px] w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
                        <p className="leading-[24px]">Juan Pérez</p>
                      </div>
                      <p className="font-['Roboto:Regular',_sans-serif] font-normal leading-[20px] relative shrink-0 text-[#49454f] text-[14px] tracking-[0.25px] w-full whitespace-pre-wrap" style={{ fontVariationSettings: "'wdth' 100" }}>
                        Territorial{" "}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="relative shrink-0 w-full">
          <div className="size-full">
            <div className="box-border content-stretch flex flex-col items-start px-[20px] py-0 relative w-full">
              <NavItem
                isActive={activeSection === 'accesibilidad'}
                onClick={() => handleNavClick('accesibilidad')}
                label="Accesibilidad"
                icon={
                  <div className="absolute inset-[8.33%_12.5%]" data-name="icon/action/accessibility_new_24px">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 20">
                      <path d={svgPaths.p76db180} fill="var(--fill-0, black)" fillOpacity="0.54" id="icon/action/accessibility_new_24px" />
                    </svg>
                  </div>
                }
              />
              <NavItem
                isActive={activeSection === 'configuraciones'}
                onClick={() => handleNavClick('configuraciones')}
                label="Configuraciones"
                icon={
                  <div className="absolute inset-[8.33%_9.47%]" data-name="icon/action/settings_24px">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 20">
                      <path d={svgPaths.p1a05a600} fill="var(--fill-0, black)" fillOpacity="0.54" id="icon/action/settings_24px" />
                    </svg>
                  </div>
                }
              />
              <HorizontalMiddleInset className="relative shrink-0 w-full" />
              <NavItem
                isActive={activeSection === 'cerrar-sesion'}
                onClick={() => handleNavClick('cerrar-sesion')}
                label="Cerrar Sesión"
                icon={
                  <div className="absolute inset-[12.5%]" data-name="icon/action/exit_to_app_24px">
                    <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 18 18">
                      <path d={svgPaths.p4e17772} fill="var(--fill-0, black)" fillOpacity="0.54" id="icon/action/exit_to_app_24px" />
                    </svg>
                  </div>
                }
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
