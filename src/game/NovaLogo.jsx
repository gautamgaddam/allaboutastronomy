// Two hand-lettered paths, with stepped highlights like a printed arcade marquee.
const nova='M0 24V0H8L18 13V0H25V24H17L7 11V24Z M32 0H49V2H52V5H54V19H52V22H49V24H32V22H29V19H27V5H29V2H32Z M36 6V8H34V16H36V18H45V16H47V8H45V6Z M55 0H63L70 17L77 0H85L75 24H65Z M79 24L89 0H102L112 24H104L102 19H89L87 24Z M91 13H100L96 5H95Z';
const frontier='M0 0H12V3H4V6H10V9H4V14H0Z M14 0H25V1H27V8H25V10L28 14H23L20 9H18V14H14Z M18 3V6H23V3Z M31 0H41V2H43V12H41V14H31V12H29V2H31Z M33 3V11H39V3Z M45 14V0H49L55 8V0H59V14H55L49 6V14Z M61 0H75V3H70V14H66V3H61Z M77 0H81V14H77Z M83 0H95V3H87V5H94V8H87V11H95V14H83Z M97 0H108V1H110V8H108V10L111 14H106L103 9H101V14H97Z M101 3V6H106V3Z';
export default function NovaLogo(){
  return <h1 aria-label="Nova Frontier"><svg viewBox="0 0 124 46" aria-hidden="true">
    <defs><linearGradient id="nf-solar" x2="0" y2="1">
      <stop stopColor="#fff7b4"/><stop offset=".14" stopColor="#ffdf72"/><stop offset=".5" stopColor="#ffb32e"/>
      <stop offset=".5" stopColor="#ff8421"/><stop offset=".94" stopColor="#ff5028"/><stop offset="1" stopColor="#ec3921"/>
    </linearGradient></defs>
    <g transform="translate(10 1) skewX(-10)" fillRule="evenodd" strokeLinejoin="bevel">
      <path d={nova} transform="translate(0 2)" stroke="#140d1d" strokeWidth="2" fill="#862132"/>
      <path d={nova} fill="url(#nf-solar)" stroke="#ffdf86" strokeWidth=".3"/>
      <path d="M40.5 6L42 10.5 47 12 42 13.5 40.5 18 39 13.5 34 12 39 10.5Z" fill="#fff6c9"/>
      <path transform="translate(1 30)" d={frontier} fill="#69435a" stroke="#100e20" strokeWidth="1.4"/>
      <path transform="translate(1 28)" d={frontier} fill="#fff3d6"/>
    </g>
  </svg></h1>;
}
