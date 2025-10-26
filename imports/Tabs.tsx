function TabContents() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Tab Contents">
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#1d1b20] text-[14px] text-center text-nowrap tracking-[0.1px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Materiales</p>
      </div>
    </div>
  );
}

function StateLayer() {
  return (
    <div className="basis-0 grow min-h-px min-w-px relative shrink-0 w-full" data-name="State-layer">
      <div className="flex flex-col items-center justify-center overflow-clip rounded-[inherit] size-full">
        <div className="box-border content-stretch flex flex-col items-center justify-center px-[16px] py-[14px] relative size-full">
          <TabContents />
          <div className="absolute bg-[#6750a4] bottom-0 h-[2px] left-0 right-[-0.5px]" data-name="Indicator" />
        </div>
      </div>
    </div>
  );
}

function Tab1() {
  return (
    <div className="basis-0 bg-[#fef7ff] content-stretch flex flex-col grow h-full items-center justify-end min-h-px min-w-px overflow-clip relative shrink-0" data-name="Tab 1">
      <StateLayer />
    </div>
  );
}

function TabContents1() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Tab Contents">
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#49454f] text-[14px] text-center text-nowrap tracking-[0.1px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Datos</p>
      </div>
    </div>
  );
}

function StateLayer1() {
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
      <StateLayer1 />
    </div>
  );
}

function TabContents2() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Tab Contents">
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#49454f] text-[14px] text-center text-nowrap tracking-[0.1px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Voluntarios</p>
      </div>
    </div>
  );
}

function StateLayer2() {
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
      <StateLayer2 />
    </div>
  );
}

function Badges() {
  return (
    <div className="bg-[#b3261e] box-border content-stretch flex items-center justify-center max-w-[34px] min-w-[16px] overflow-clip px-[4px] py-0 relative rounded-[100px] shrink-0" data-name="Badges">
      <div className="basis-0 flex flex-col font-['Roboto:Medium',_sans-serif] font-medium grow justify-center leading-[0] min-h-px min-w-px relative shrink-0 text-[11px] text-center text-white tracking-[0.5px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[16px]">3</p>
      </div>
    </div>
  );
}

function TabContents3() {
  return (
    <div className="basis-0 content-stretch flex gap-[4px] grow items-center justify-center min-h-px min-w-px relative shrink-0" data-name="Tab Contents">
      <div className="flex flex-col font-['Roboto:Medium',_sans-serif] font-medium justify-center leading-[0] relative shrink-0 text-[#49454f] text-[14px] text-center text-nowrap tracking-[0.1px]" style={{ fontVariationSettings: "'wdth' 100" }}>
        <p className="leading-[20px] whitespace-pre">Alertas</p>
      </div>
      <Badges />
    </div>
  );
}

function StateLayer3() {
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
      <StateLayer3 />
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

function Divider() {
  return (
    <div className="h-px relative shrink-0 w-full" data-name="Divider">
      <div className="absolute bottom-[-0.01%] left-0 right-0 top-0">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 1098 1">
          <g id="Divider">
            <line id="Divider_2" stroke="var(--stroke-0, #CAC4D0)" x1="4.37114e-08" x2="1098" y1="0.500096" y2="0.5" />
          </g>
        </svg>
      </div>
    </div>
  );
}

export default function Tabs() {
  return (
    <div className="bg-[#fef7ff] content-stretch flex flex-col items-start relative size-full" data-name="Tabs">
      <TabGroup />
      <Divider />
    </div>
  );
}