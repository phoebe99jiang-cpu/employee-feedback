<template>
  <svg viewBox="0 0 680 210" class="campus" aria-hidden="true">
    <defs>
      <linearGradient id="wing" x2=".85" y2="1">
        <stop stop-color="#fff" />
        <stop offset="1" stop-color="#b6f4ed" />
      </linearGradient>
      <linearGradient id="fold" x2=".4" y2="1">
        <stop stop-color="#0dbbaa" />
        <stop offset="1" stop-color="#008377" />
      </linearGradient>
      <linearGradient id="lawn" x2="1" y2=".1">
        <stop stop-color="#b0ede0" />
        <stop offset="1" stop-color="#5dcebc" />
      </linearGradient>
      <pattern id="office" width="10" height="13" patternUnits="userSpaceOnUse">
        <path d="M2 2h6v8H2z" fill="#ecfffb" opacity=".86" />
      </pattern>
      <pattern id="office2" width="12" height="16" patternUnits="userSpaceOnUse">
        <path d="M0 1h8v12H0z" fill="#309f9b" opacity=".5" />
      </pattern>
      <g id="tree">
        <path d="M0 0v-36" stroke="#198677" stroke-width="2" />
        <ellipse cy="-30" rx="9" ry="19" fill="currentColor" />
        <path d="M0 -3v-35m-5 6 5 6m0 5 5-7" fill="none" stroke="#176e68" opacity=".62" />
      </g>
      <g id="cloud"><path d="M0 0q0-10 13-9c6-24 38-21 40-2Q71-13 74 0" fill="white" opacity=".77" /></g>
    </defs>
    <circle cx="536" cy="106" r="70" fill="#fff8c9" />
    <use href="#cloud" x="444" y="64" />
    <use href="#cloud" transform="translate(581 49) scale(.71)" />
    <use href="#cloud" transform="translate(153 66) scale(.65)" />
    <path d="M100 210Q270 178 349 152T461 140Q580 114 680 90V210" fill="#ade9de" />
    <path
      d="M310 182v-38h18v12h14v-28h12v-9h23v42h18v-17h38v-45h22v34h12V86h18v9h12v65h71V89h25V70h14v38h24v-8h51v96z"
      fill="#92dcd2"
      opacity=".82"
    />
    <g>
      <path d="M369 190v-62l62-13v75" fill="#f8fffc" />
      <path d="M431 115l35 12v54h-35" fill="#6bc9bc" />
      <path d="M377 133h48v46h-48" fill="url(#office2)" />
      <path d="M440 133h22v37h-22" fill="url(#office)" />
      <path d="M487 167v-66l52-10v82" fill="#fffdf0" />
      <path d="M539 91l34 12v70h-34" fill="#49b9ae" />
      <path d="M493 104h41v63h-41" fill="url(#office2)" />
      <path d="M546 109h24v46h-24" fill="url(#office)" />
      <path d="M578 168v-50l61-17v70" fill="#fafff5" />
      <path d="M639 101l44 15v56h-44" fill="#59beb7" />
      <path d="M588 121h49v40h-49" fill="url(#office2)" />
      <path d="M438 187v-44l65-7v49" fill="#f5fffc" />
      <path d="M503 136l44 7v42h-44" fill="#a1e6db" />
      <path d="M442 148h58v9h-58m0 4h58v9h-58" fill="#49b4ac" />
    </g>
    <path d="M80 210Q219 156 388 180Q502 186 680 138V210" fill="url(#lawn)" />
    <g
      v-for="(x, i) in [311, 344, 362, 422, 450, 535, 562, 603, 650, 677]"
      :key="x"
      :transform="'translate(' + x + ' ' + (195 - i * 3.2) + ') scale(' + (0.6 + (i % 3) * 0.26) + ')'"
      :color="['#00a78d', '#24ba99', '#008978'][i % 3]"
    >
      <use href="#tree" />
    </g>
    <path d="M180 210Q340 165 508 202Q580 180 680 166V210" fill="#36bbaa" />
    <path d="M390 210Q490 182 545 189T680 170V210" fill="#13988b" />
    <path
      d="M5 144C110 206 239 115 186 100C138 86 160 195 314 109"
      fill="none"
      stroke="#149c91"
      stroke-width="2"
      stroke-dasharray="6 7"
      stroke-linecap="round"
    />
    <g transform="translate(6 2) rotate(-8 335 83)">
      <path d="M223 57L425 27L296 90Z" fill="#fff" />
      <path d="M296 90L425 27L313 132Z" fill="#36bfad" />
      <path d="M313 132L322 96L425 27Z" fill="#06796d" />
      <path d="M315 85L425 27L366 124Z" fill="url(#fold)" />
      <path d="M315 85L425 27L337 93Z" fill="url(#wing)" opacity=".32" />
    </g>
    <path
      d="M527 28q7 0 10 6q3-7 10-8m-32 20q5-1 8 4q1-5 7-6M104 85q5-1 8 4q1-5 7-6"
      stroke="#399d94"
      fill="none"
      stroke-linecap="round"
      stroke-width="2"
    />
  </svg>
</template>
