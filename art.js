'use strict';
const brandMark=`<svg aria-hidden="true" viewBox="0 0 40 40" class="mark"><path d="M20 3 35 11.7V28L20 37 5 28V11.7Z" stroke="#ff7037" stroke-width="4.6" fill="none"/><path d="m20 11-8 5v8l8 5 8-5v-8z" fill="#ff7337" stroke="none"/><path d="M24 23 36 36" stroke="#ff7037" stroke-width="5.7"/><path d="M4 19 20 9" stroke="var(--side)" stroke-width="2"/></svg>`;

// Stacked compiler tiles. The card and illustration are self-contained.
const playArt=`<svg viewBox="0 0 300 220" aria-hidden="true" class="art" xmlns="http://www.w3.org/2000/svg">
 <defs>
 <linearGradient id="plate" x1="0" x2="0.9" y1="0" y2="1"><stop stop-color="#ffda91"/><stop offset=".38" stop-color="#ff9845"/><stop offset=".8" stop-color="#ff5017"/><stop offset="1" stop-color="#ef3108"/></linearGradient>
 <linearGradient id="side" x1="0" x2="1"><stop stop-color="#dd3905"/><stop offset=".41" stop-color="#ff681f"/><stop offset=".5" stop-color="#ff9444"/><stop offset=".59" stop-color="#d93100"/><stop offset="1" stop-color="#9a1e00"/></linearGradient>
 <linearGradient id="black" x1="0" x2="0.8" y1="0" y2="1"><stop stop-color="#703f30"/><stop offset=".56" stop-color="#362525"/><stop offset="1" stop-color="#160e10"/></linearGradient>
 <linearGradient id="rim"><stop stop-color="#ff8d43"/><stop offset=".5" stop-color="#ffda96"/><stop offset="1" stop-color="#fa4310"/></linearGradient>
 <radialGradient id="aura"><stop stop-color="#ff5700" stop-opacity=".9"/><stop offset="1" stop-color="#ff5000" stop-opacity="0"/></radialGradient>
 <g id="board">
 <path d="M56 64v15q0 7 8 12l77 41q10 5 19 0l77-41q8-5 8-12V64Z" fill="url(#black)" stroke="#c86234" stroke-width="1.4"/>
 <path d="M64 55 140 14q10-5 20 0l77 41q16 9 0 18l-77 41q-10 5-20 0L64 73Q48 64 64 55Z" fill="url(#black)" stroke="#fa632b" stroke-width="2"/>
 <path d="m71 85 36 19m68 7 3-2m5-3 3-2m5-3 3-2" stroke="#ff9146" stroke-width="3"/>
 </g>
 </defs>
 <ellipse cx="150" cy="124" rx="150" ry="97" fill="url(#aura)"/>
 <g stroke="#ff712f" stroke-width="1" opacity=".5"><path d="M0 170 300 10M0 210 300 50M51 220 300 90M129 220 300 130M300 170 0 10M300 210 0 50M249 220 0 90M171 220 0 130"/></g>
 <g transform="rotate(-7 150 110)">
 <use href="#board" y="64"/><use href="#board" y="31"/>
 <path d="M56 64v15q0 7 8 12l77 41q10 5 19 0l77-41q8-5 8-12V64Z" fill="url(#side)" stroke="#ff5f11" stroke-width="1.4"/>
 <path d="M64 55 140 14q10-5 20 0l77 41q16 9 0 18l-77 41q-10 5-20 0L64 73Q48 64 64 55Z" fill="url(#plate)" stroke="url(#rim)" stroke-width="3"/>
 <path d="M131 46 96 64l35 18m39-36 35 18-35 18m-7-46-25 56" stroke="#b73103" stroke-width="10" transform="translate(0 4)" opacity=".5"/>
 <path d="M131 46 96 64l35 18m39-36 35 18-35 18m-7-46-25 56" stroke="#fffbea" stroke-width="10"/>
 </g><path d="M42 49h16m-8-8v16m192 94h14m-7-7v14m10-140h7m-3-3v7" stroke="#ffbf77" stroke-width="2.4"/>
 <g fill="#ff8137" stroke="none"><circle cx="31" cy="111" r="3"/><circle cx="68" cy="183" r="2"/><circle cx="207" cy="20" r="2.8"/><circle cx="275" cy="74" r="2.4"/><circle cx="218" cy="192" r="3"/></g>
</svg>`;

