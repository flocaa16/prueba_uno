import svgPaths from "./svg-mccpz4fcah";

function Icon() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p1d559100} fill="var(--fill-0, #4A4459)" id="icon/maps/map_24px" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="State-layer">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex items-center justify-center p-[10px] relative size-full">
          <Icon />
        </div>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[40px]" data-name="Content">
      <StateLayer />
    </div>
  );
}

function Slot01() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[48px]" data-name="Slot 01">
      <Content />
    </div>
  );
}

function Frame2() {
  return (
    <div className="bg-[#eaddff] box-border content-stretch flex h-[64px] items-center mr-[-2px] pl-[8px] pr-0 py-0 relative rounded-bl-[32px] rounded-tl-[32px] shrink-0 w-[60px]">
      <Slot01 />
    </div>
  );
}

function Icon1() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <g id="Vector">
            <path d="M3 13H5V11H3V13Z" fill="var(--fill-0, #EADDFF)" />
            <path d="M3 17H5V15H3V17Z" fill="var(--fill-0, #EADDFF)" />
            <path d="M3 9H5V7H3V9Z" fill="var(--fill-0, #EADDFF)" />
            <path d="M7 13H21V11H7V13Z" fill="var(--fill-0, #EADDFF)" />
            <path d="M7 17H21V15H7V17Z" fill="var(--fill-0, #EADDFF)" />
            <path d="M7 7V9H21V7H7Z" fill="var(--fill-0, #EADDFF)" />
          </g>
        </g>
      </svg>
    </div>
  );
}

function StateLayer1() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="State-layer">
      <div className="flex flex-row items-center justify-center size-full">
        <div className="box-border content-stretch flex items-center justify-center p-[10px] relative size-full">
          <Icon1 />
        </div>
      </div>
    </div>
  );
}

function Content1() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[100px] shrink-0 size-[40px]" data-name="Content">
      <StateLayer1 />
    </div>
  );
}

function Slot02() {
  return (
    <div className="content-stretch flex items-center justify-center overflow-clip relative shrink-0 size-[48px]" data-name="Slot 02">
      <Content1 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="bg-[#4f378a] box-border content-stretch flex h-[64px] items-center justify-center mr-[-2px] overflow-clip pl-0 pr-[8px] py-0 relative rounded-br-[32px] rounded-tr-[32px] shrink-0 w-[58px]">
      <Slot02 />
    </div>
  );
}

function Toolbar() {
  return (
    <div className="absolute bg-[#eaddff] box-border content-stretch flex h-[64px] items-center left-[1071px] pl-0 pr-[2px] py-[12px] rounded-[32px] shadow-[0px_4px_8px_3px_rgba(0,0,0,0.15),0px_1px_3px_0px_rgba(0,0,0,0.3)] top-0 w-[116px]" data-name="Toolbar">
      <Frame2 />
      <Frame3 />
    </div>
  );
}

function Icon2() {
  return (
    <div className="relative shrink-0 size-[24px] z-[1]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p3c469b00} fill="var(--fill-0, black)" fillOpacity="0.54" id="icon/action/info_24px" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer2() {
  return (
    <div className="box-border content-stretch flex h-[56px] isolate items-center justify-center p-[16px] relative rounded-[16px] shrink-0" data-name="State-layer">
      <Icon2 />
    </div>
  );
}

function Fab() {
  return (
    <div className="bg-[#f9dedc] box-border content-stretch flex items-center justify-center overflow-clip relative rounded-[16px] shadow-[0px_4px_8px_3px_rgba(0,0,0,0.15),0px_1px_3px_0px_rgba(0,0,0,0.3)] shrink-0" data-name="FAB">
      <StateLayer2 />
    </div>
  );
}

function ToolbarFab() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[8px] items-center justify-end left-[1127px] top-[892px]" data-name="Toolbar & FAB">
      <Fab />
    </div>
  );
}

function MapPin() {
  return (
    <div className="relative shrink-0 size-[50px]" data-name="map-pin">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
        <g id="map-pin">
          <path d={svgPaths.p2433b880} fill="var(--fill-0, #FFF700)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function LeadingElement() {
  return (
    <div className="content-stretch flex h-[64px] items-start relative shrink-0" data-name="Leading element">
      <MapPin />
    </div>
  );
}

function Group35() {
  return (
    <div className="font-['Roboto:Regular',_sans-serif] font-normal grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[24px] place-items-start relative shrink-0 text-[#49454f] tracking-[0.5px]">
      <p className="[grid-area:1_/_1] ml-0 mt-0 relative text-[0px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <span className="text-[16px]">1232 m</span>
        <span className="css-jsxslw text-[10.32px] tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          2
        </span>
      </p>
      <p className="[grid-area:1_/_1] ml-0 mt-[24px] relative text-[16px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Remoción de Escombros
      </p>
      <p className="[grid-area:1_/_1] ml-0 mt-[48px] relative text-[16px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        20 Voluntarios
      </p>
    </div>
  );
}

function Content2() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[6px] grow items-start leading-[0] min-h-px min-w-px overflow-clip relative shrink-0" data-name="Content">
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#49454f] text-[14px] tracking-[0.1px] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px]">En Trabajo</p>
      </div>
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#1d1b20] text-[22px] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[28px]">{`Zona AB `}</p>
      </div>
      <Group35 />
    </div>
  );
}

function Frame5() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <LeadingElement />
      <Content2 />
    </div>
  );
}

function Contacto() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0" data-name="Contacto">
      <p className="font-['Roboto:Medium',_sans-serif] font-medium leading-[24px] relative shrink-0 text-[#49454f] text-[16px] tracking-[0.5px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Juan Pérez - TECHO `}</p>
    </div>
  );
}

function StateLayer3() {
  return (
    <div className="relative shrink-0 w-full" data-name="state-layer">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start px-[16px] py-[12px] relative w-full">
          <Frame5 />
          <Contacto />
        </div>
      </div>
    </div>
  );
}

function Divider() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="Divider">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 32 32">
        <g id="Divider" opacity="0">
          <line id="Divider_2" stroke="var(--stroke-0, #CAC4D0)" x1="16" x2="317" y1="0.500026" y2="0.5" />
        </g>
      </svg>
    </div>
  );
}

function ListItemListItem0Density() {
  return (
    <div className="bg-[#fef7ff] content-stretch flex flex-col items-center min-h-[88px] relative rounded-[16px] shrink-0 w-full" data-name="List item/List Item: 0 Density">
      <StateLayer3 />
      <Divider />
    </div>
  );
}

function MapPin1() {
  return (
    <div className="relative shrink-0 size-[50px]" data-name="map-pin">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
        <g id="map-pin">
          <path d={svgPaths.p2433b880} fill="var(--fill-0, #FFF700)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function LeadingElement1() {
  return (
    <div className="content-stretch flex h-[64px] items-start relative shrink-0" data-name="Leading element">
      <MapPin1 />
    </div>
  );
}

function Group36() {
  return (
    <div className="font-['Roboto:Regular',_sans-serif] font-normal grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[24px] place-items-start relative shrink-0 text-[#49454f] tracking-[0.5px]">
      <p className="[grid-area:1_/_1] ml-0 mt-0 relative text-[0px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <span className="text-[16px]">1232 m</span>
        <span className="css-jsxslw text-[10.32px] tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          2
        </span>
      </p>
      <p className="[grid-area:1_/_1] ml-0 mt-[24px] relative text-[16px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Remoción de Escombros
      </p>
      <p className="[grid-area:1_/_1] ml-0 mt-[48px] relative text-[16px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        20 Voluntarios
      </p>
    </div>
  );
}

function Content3() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[6px] grow items-start leading-[0] min-h-px min-w-px overflow-clip relative shrink-0" data-name="Content">
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#49454f] text-[14px] tracking-[0.1px] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px]">En Trabajo</p>
      </div>
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#1d1b20] text-[22px] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[28px]">{`Zona AB `}</p>
      </div>
      <Group36 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <LeadingElement1 />
      <Content3 />
    </div>
  );
}

function Contacto1() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0" data-name="Contacto">
      <p className="font-['Roboto:Medium',_sans-serif] font-medium leading-[24px] relative shrink-0 text-[#49454f] text-[16px] tracking-[0.5px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Juan Pérez - TECHO `}</p>
    </div>
  );
}

function StateLayer4() {
  return (
    <div className="relative shrink-0 w-full" data-name="state-layer">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start px-[16px] py-[12px] relative w-full">
          <Frame6 />
          <Contacto1 />
        </div>
      </div>
    </div>
  );
}

function Divider1() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="Divider">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 333 1">
        <g id="Divider">
          <line id="Divider_2" stroke="var(--stroke-0, #CAC4D0)" x1="16" x2="317" y1="0.500026" y2="0.5" />
        </g>
      </svg>
    </div>
  );
}

function ListItemListItem0Density1() {
  return (
    <div className="content-stretch flex flex-col items-center min-h-[88px] relative shrink-0 w-full" data-name="List item/List Item: 0 Density">
      <StateLayer4 />
      <Divider1 />
    </div>
  );
}

function MapPin4() {
  return (
    <div className="relative shrink-0 size-[50px]" data-name="map-pin">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 50 50">
        <g id="map-pin">
          <path d={svgPaths.p2433b880} fill="var(--fill-0, #FFF700)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function LeadingElement4() {
  return (
    <div className="content-stretch flex h-[64px] items-start relative shrink-0" data-name="Leading element">
      <MapPin4 />
    </div>
  );
}

function Group39() {
  return (
    <div className="font-['Roboto:Regular',_sans-serif] font-normal grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[24px] place-items-start relative shrink-0 text-[#49454f] tracking-[0.5px]">
      <p className="[grid-area:1_/_1] ml-0 mt-0 relative text-[0px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <span className="text-[16px]">1232 m</span>
        <span className="css-jsxslw text-[10.32px] tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
          2
        </span>
      </p>
      <p className="[grid-area:1_/_1] ml-0 mt-[24px] relative text-[16px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        Remoción de Escombros
      </p>
      <p className="[grid-area:1_/_1] ml-0 mt-[48px] relative text-[16px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        20 Voluntarios
      </p>
    </div>
  );
}

function Content6() {
  return (
    <div className="basis-0 content-stretch flex flex-col gap-[6px] grow items-start leading-[0] min-h-px min-w-px overflow-clip relative shrink-0" data-name="Content">
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#49454f] text-[14px] tracking-[0.1px] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px]">En Trabajo</p>
      </div>
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center min-w-full relative shrink-0 text-[#1d1b20] text-[22px] w-[min-content]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[28px]">{`Zona AB `}</p>
      </div>
      <Group39 />
    </div>
  );
}

function Frame9() {
  return (
    <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full">
      <LeadingElement4 />
      <Content6 />
    </div>
  );
}

function Contacto4() {
  return (
    <div className="content-stretch flex gap-[10px] items-center justify-center relative shrink-0" data-name="Contacto">
      <p className="font-['Roboto:Medium',_sans-serif] font-medium leading-[24px] relative shrink-0 text-[#49454f] text-[16px] tracking-[0.5px] w-[958px]" style={{ fontVariationSettings: "'wdth' 100" }}>{`Juan Pérez - TECHO `}</p>
    </div>
  );
}

function StateLayer7() {
  return (
    <div className="relative shrink-0 w-full" data-name="state-layer">
      <div className="size-full">
        <div className="box-border content-stretch flex flex-col gap-[16px] items-start px-[16px] py-[12px] relative w-full">
          <Frame9 />
          <Contacto4 />
        </div>
      </div>
    </div>
  );
}

function ListItemListItem0Density4() {
  return (
    <div className="content-stretch flex flex-col items-center min-h-[88px] relative shrink-0 w-full" data-name="List item/List Item: 0 Density">
      <StateLayer7 />
    </div>
  );
}

function List() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[20px] items-start left-0 top-0 w-[333px]" data-name="list">
      <ListItemListItem0Density />
      {[...Array(3).keys()].map((_, i) => (
        <ListItemListItem0Density1 key={i} />
      ))}
      <ListItemListItem0Density4 />
    </div>
  );
}

function List1() {
  return (
    <div className="absolute h-[868px] left-0 overflow-x-clip overflow-y-auto top-0 w-[326px]" data-name="List">
      <List />
    </div>
  );
}

function VerticalMiddleInset() {
  return (
    <div className="absolute h-[882px] left-[338px] top-0 w-px" data-name="Vertical/Middle-inset">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1 882">
        <g id="Vertical/Middle-inset">
          <line id="Divider" stroke="var(--stroke-0, #CAC4D0)" x1="0.50002" x2="0.500057" y1="16" y2="866" />
        </g>
      </svg>
    </div>
  );
}

function List2() {
  return (
    <div className="absolute h-[879px] left-0 overflow-clip top-[89px] w-[354px]" data-name="List">
      <List1 />
      <VerticalMiddleInset />
    </div>
  );
}

function Icon3() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="Icon">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="Icon">
          <path d={svgPaths.p38ded900} fill="var(--fill-0, #1D1B20)" id="icon" />
        </g>
      </svg>
    </div>
  );
}

function StateLayer8() {
  return (
    <div className="content-stretch flex h-[40px] items-center justify-center relative shrink-0 w-full" data-name="State-layer">
      <Icon3 />
    </div>
  );
}

function Content7() {
  return (
    <div className="content-stretch flex flex-col items-center justify-center overflow-clip relative rounded-[100px] shrink-0 w-[40px]" data-name="Content">
      <StateLayer8 />
    </div>
  );
}

function LeadingIcon() {
  return (
    <div className="content-stretch flex items-center justify-center relative shrink-0 size-[48px]" data-name="Leading icon">
      <Content7 />
    </div>
  );
}

function TextContent() {
  return (
    <div className="absolute content-stretch flex flex-col items-start justify-center left-[56px] right-[56px] top-1/2 translate-y-[-50%]" data-name="Text content">
      <div className="flex flex-col font-['Roboto:Regular',_sans-serif] font-normal justify-center leading-[0] overflow-ellipsis overflow-hidden relative shrink-0 text-[#1d1b20] text-[22px] text-nowrap w-full" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="[white-space-collapse:collapse] leading-[28px] overflow-ellipsis overflow-hidden">Zona AB</p>
      </div>
    </div>
  );
}

function TrailingElements() {
  return <div className="content-stretch flex h-[48px] items-center justify-end overflow-clip shrink-0" data-name="Trailing elements" />;
}

function AppBar() {
  return (
    <div className="absolute box-border content-stretch flex h-[64px] items-center justify-between left-[350px] px-[12px] py-[8px] top-[89px] w-[837px]" data-name="App bar">
      <LeadingIcon />
      <TextContent />
      <TrailingElements />
    </div>
  );
}

function TabContents() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Tab Contents">
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#1d1b20] text-[14px] text-center text-nowrap tracking-[0.1px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Trabajo</p>
      </div>
    </div>
  );
}

function StateLayer10() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="State-layer">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-center px-[16px] py-[14px] relative size-full">
          <TabContents />
          <div className="absolute bg-[#6750a4] bottom-0 h-[2px] left-0 right-[-0.25px]" data-name="Indicator" />
        </div>
      </div>
    </div>
  );
}

function Tab1() {
  return (
    <div className="basis-0 bg-[#fef7ff] content-stretch flex flex-col grow h-full items-center justify-end min-h-px min-w-px overflow-clip relative shrink-0" data-name="Tab 1">
      <StateLayer10 />
    </div>
  );
}

function TabContents1() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Tab Contents">
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#49454f] text-[14px] text-center text-nowrap tracking-[0.1px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Voluntarios</p>
      </div>
    </div>
  );
}

function StateLayer11() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="State-layer">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-center px-[16px] py-[14px] relative size-full">
          <TabContents1 />
        </div>
      </div>
    </div>
  );
}

function Tab2() {
  return (
    <div className="basis-0 bg-[#fef7ff] content-stretch flex flex-col grow h-full items-center justify-end min-h-px min-w-px overflow-clip relative shrink-0" data-name="Tab 2">
      <StateLayer11 />
    </div>
  );
}

function TabContents2() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Tab Contents">
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#49454f] text-[14px] text-center text-nowrap tracking-[0.1px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Información Zona</p>
      </div>
    </div>
  );
}

function StateLayer12() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="State-layer">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-center px-[16px] py-[14px] relative size-full">
          <TabContents2 />
        </div>
      </div>
    </div>
  );
}

function Tab3() {
  return (
    <div className="basis-0 bg-[#fef7ff] content-stretch flex flex-col grow h-full items-center justify-end min-h-px min-w-px overflow-clip relative shrink-0" data-name="Tab 3">
      <StateLayer12 />
    </div>
  );
}

function TabContents3() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Tab Contents">
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#49454f] text-[14px] text-center text-nowrap tracking-[0.1px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Control</p>
      </div>
    </div>
  );
}

function StateLayer13() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="State-layer">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-center px-[16px] py-[14px] relative size-full">
          <TabContents3 />
        </div>
      </div>
    </div>
  );
}

function Tab4() {
  return (
    <div className="basis-0 bg-[#fef7ff] content-stretch flex flex-col grow h-full items-center justify-end min-h-px min-w-px overflow-clip relative shrink-0" data-name="Tab 4">
      <StateLayer13 />
    </div>
  );
}

function TabGroup() {
  return (
    <div className="basis-0 content-stretch flex grow items-start min-h-px min-w-px relative shrink-0 w-full" data-name="Tab group">
      <Tab1 />
      <Tab2 />
      <Tab3 />
      <Tab4 />
    </div>
  );
}

function Divider4() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="Divider">
      <div className="absolute bottom-[-0.01%] left-0 right-0 top-0">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 839 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #CAC4D0)" x1="4.37114e-08" x2="839" y1="0.500073" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Tabs() {
  return (
    <div className="absolute bg-[#fef7ff] content-stretch flex flex-col h-[48px] items-start left-[351px] top-[152px] w-[839px]" data-name="Tabs">
      <TabGroup />
      <Divider4 />
    </div>
  );
}

export default function Group47() {
  return (
    <div className="relative size-full">
      <Toolbar />
      <ToolbarFab />
      <List2 />
      <AppBar />
      <Tabs />
      <div className="absolute font-['Roboto:Regular',_sans-serif] font-normal leading-[0] left-[398px] text-[24px] text-black text-nowrap top-[304px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[32px] mb-0 whitespace-pre">&nbsp;</p>
        <ul className="mb-0">
          <li className="list-disc mb-0 ms-[36px]">
            <span className="leading-[32px]">Trabajo</span>
          </li>
          <ul className="list-disc">
            <li className="mb-0 ms-[72px]">
              <span className="leading-[32px]">Tipo de trabajo</span>
            </li>
            <li className="mb-0 ms-[72px]">
              <span className="leading-[32px]">Materiales Asignados</span>
            </li>
            <li className="ms-[72px]">
              <span className="leading-[32px]">Avance</span>
            </li>
          </ul>
        </ul>
        <p className="leading-[32px] whitespace-pre">&nbsp;</p>
      </div>
    </div>
  );
}