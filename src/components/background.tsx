import Image from "next/image";

export function QualityStack() {
  return (
    <div className="art-field" aria-hidden="true">
      <div className="grid-field" />
      <svg className="traces" viewBox="0 0 760 570" fill="none">
        <g stroke="currentColor" strokeWidth=".9">
          <path d="M16 197H143L187 241H298M110 412H203L244 371H297M662 136H583L544 175H416M457 315H559L603 359H738M434 391H527L597 461H704"/>
          <path strokeDasharray="3 6" d="M94 328H160L196 292H347M500 253H625L682 196H750M358 146V54M220 97V160L285 225"/>
        </g>
        <g fill="currentColor">
          <circle cx="143" cy="197" r="2.7"/><circle cx="203" cy="412" r="2.7"/>
          <circle cx="583" cy="136" r="2.7"/><circle cx="603" cy="359" r="2.7"/>
          <circle cx="597" cy="461" r="2.7"/><circle cx="160" cy="328" r="2.7"/>
          <circle cx="625" cy="253" r="2.7"/><circle cx="220" cy="97" r="2.7"/>
        </g>
      </svg>
      <Image className="stack" src="/images/quality-stack.webp" alt="" width={1254} height={1254} preload />
    </div>
  );
}
