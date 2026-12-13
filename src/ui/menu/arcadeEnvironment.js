export const ARCADE_ENVIRONMENT_MARKUP = `
  <div class="arcade-environment" aria-hidden="true">
    <svg class="arcade-environment__art" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" role="presentation" focusable="false">
      <defs>
        <linearGradient id="arcade-ceiling" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#08070D" />
          <stop offset="1" stop-color="#190B29" />
        </linearGradient>
        <linearGradient id="arcade-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1A1024" />
          <stop offset="1" stop-color="#08070D" />
        </linearGradient>
        <linearGradient id="arcade-wall-left" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#111019" />
          <stop offset="1" stop-color="#241132" />
        </linearGradient>
        <linearGradient id="arcade-wall-right" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#111019" />
          <stop offset="1" stop-color="#21102D" />
        </linearGradient>
        <radialGradient id="arcade-depth" cx="62%" cy="43%" r="62%">
          <stop offset="0" stop-color="#A020F0" stop-opacity=".24" />
          <stop offset=".48" stop-color="#7800D8" stop-opacity=".1" />
          <stop offset="1" stop-color="#08070D" stop-opacity="0" />
        </radialGradient>
        <radialGradient id="arcade-floor-light" cx="61%" cy="0%" r="95%">
          <stop offset="0" stop-color="#FF36D1" stop-opacity=".2" />
          <stop offset=".55" stop-color="#7800D8" stop-opacity=".1" />
          <stop offset="1" stop-color="#08070D" stop-opacity="0" />
        </radialGradient>
      </defs>
      <rect width="1600" height="900" fill="#08070D" />
      <path d="M0 0h1600v326L800 410 0 326z" fill="url(#arcade-ceiling)" />
      <path d="M0 0h610l230 326H0z" fill="url(#arcade-wall-left)" />
      <path d="M1600 0H990L760 326h840z" fill="url(#arcade-wall-right)" />
      <path d="m0 326 800 84 800-84v52l-800 95L0 378z" fill="#0B0912" />
      <path d="M0 378 800 473l800-95v182L800 524 0 560z" fill="#100C19" />
      <path d="M0 560 800 524l800 36v340H0z" fill="url(#arcade-floor)" />
      <rect width="1600" height="900" fill="url(#arcade-depth)" />
      <path d="m0 900 800-376 800 376z" fill="url(#arcade-floor-light)" />
      <path d="m0 381 800 91 800-91" fill="none" stroke="#A020F0" stroke-opacity=".22" stroke-width="3" />
      <path d="m0 562 800-38 800 38" fill="none" stroke="#FF36D1" stroke-opacity=".28" stroke-width="2" />

      <g fill="none" stroke="#34213F" stroke-width="2" opacity=".8">
        <path d="m110 0 345 328M260 0l290 342M430 0l220 360M1490 0l-345 328M1340 0l-290 342M1170 0l-220 360" />
        <path d="M0 118h694M0 196h748M0 270h787M1600 118H906M1600 196H852M1600 270h-787" />
        <path d="M130 900 800 524M390 900l410-376M635 900l165-376M970 900 800 524M1210 900 800 524M1480 900 800 524" />
        <path d="M0 646h1600M0 726h1600M0 813h1600" />
      </g>

      <g fill="none" stroke-linecap="round">
        <path d="M70 364 710 445" stroke="#B8FF35" stroke-width="7" stroke-opacity=".82" />
        <path d="M1530 364 890 445" stroke="#FF36D1" stroke-width="7" stroke-opacity=".82" />
        <path d="M70 364 710 445" stroke="#B8FF35" stroke-width="22" stroke-opacity=".1" />
        <path d="M1530 364 890 445" stroke="#FF36D1" stroke-width="22" stroke-opacity=".1" />
        <path d="M250 0 774 329" stroke="#00F5E9" stroke-width="4" stroke-opacity=".72" />
        <path d="M1350 0 826 329" stroke="#FF1744" stroke-width="4" stroke-opacity=".76" />
        <path d="M290 0 778 329" stroke="#00F5E9" stroke-width="18" stroke-opacity=".07" />
        <path d="M1310 0 822 329" stroke="#FF1744" stroke-width="18" stroke-opacity=".08" />
      </g>

      <g>
        <path d="M170 100h190v74H170z" fill="#111019" stroke="#7800D8" stroke-width="3" />
        <path d="M185 112h160v50H185z" fill="#190B29" stroke="#A020F0" stroke-opacity=".72" />
        <path d="M200 135h130" stroke="#FF36D1" stroke-width="5" stroke-linecap="round" />
        <path d="M1390 100h-190v74h190z" fill="#111019" stroke="#FF1744" stroke-width="3" />
        <path d="M1375 112h-160v50h160z" fill="#190B29" stroke="#FF36D1" stroke-opacity=".72" />
        <path d="M1360 135h-130" stroke="#B8FF35" stroke-width="5" stroke-linecap="round" />
      </g>

      <g>
        <path d="M423 300 560 321v218l-137-12z" fill="#0C0A12" stroke="#00F5E9" stroke-opacity=".62" stroke-width="3" />
        <path d="M445 328 540 343v127l-95-10z" fill="#190B29" stroke="#A020F0" stroke-width="2" />
        <path d="M456 343 529 355v92l-73-8z" fill="#FF1744" fill-opacity=".72" />
        <path d="M440 495 543 505v12l-103-10z" fill="#111019" stroke="#7800D8" stroke-width="2" />
        <path d="M443 522 548 532v8l-105-9z" fill="#00F5E9" fill-opacity=".78" />
      </g>
      <g>
        <path d="m1040 337 150-27v245l-150 17z" fill="#0B0912" stroke="#FF36D1" stroke-opacity=".68" stroke-width="3" />
        <path d="m1062 358 106-19v142l-106 13z" fill="#190B29" stroke="#7800D8" stroke-width="2" />
        <path d="m1074 374 82-15v103l-82 10z" fill="#00F5E9" fill-opacity=".63" />
        <path d="m1056 524 113-13v13l-113 13z" fill="#111019" stroke="#A020F0" stroke-width="2" />
        <path d="m1059 552 116-13v9l-116 13z" fill="#FF36D1" fill-opacity=".78" />
      </g>

      <g>
        <path d="m1240 280 258-48v404l-258 43z" fill="#0B0912" stroke="#A020F0" stroke-opacity=".8" stroke-width="4" />
        <path d="m1265 309 207-39v263l-207 34z" fill="#190B29" stroke="#FF36D1" stroke-width="3" />
        <path d="m1282 327 173-32v214l-173 28z" fill="#FF1744" fill-opacity=".76" />
        <path d="m1275 557 193-31v36l-193 32z" fill="#111019" stroke="#00F5E9" stroke-opacity=".7" stroke-width="2" />
        <circle cx="1372" cy="578" r="8" fill="#B8FF35" />
        <path d="m1222 663 287-49v34l-287 50z" fill="#111019" stroke="#7800D8" stroke-width="3" />
      </g>

      <g fill="#08070D" stroke="#34213F" stroke-width="2" opacity=".9">
        <circle cx="957" cy="468" r="19" />
        <path d="m940 489 36-4 23 92-79 9z" />
        <path d="m928 578 34-4-7 99-26 3zM968 573l31-4 29 94-24 10z" />
        <path d="m947 514 41-9 36 53-18 14-38-37-28 37-18-11z" />
      </g>
      <path d="m950 494 21-4 16 53-40 5z" fill="#190B29" />
      <circle cx="958" cy="467" r="3" fill="#00F5E9" />

      <g fill="#00F5E9" opacity=".78">
        <circle cx="730" cy="245" r="2" /><circle cx="880" cy="190" r="2" />
        <circle cx="1020" cy="272" r="1.5" /><circle cx="1140" cy="215" r="2" />
        <circle cx="680" cy="420" r="1.5" /><circle cx="1235" cy="440" r="2" />
        <circle cx="800" cy="333" r="1.5" /><circle cx="1095" cy="328" r="1.5" />
      </g>
    </svg>
    <span class="menu-particle" style="--particle-x: 39%; --particle-y: 26%; --particle-delay: -2s; --particle-duration: 9s"></span>
    <span class="menu-particle" style="--particle-x: 53%; --particle-y: 61%; --particle-delay: -6s; --particle-duration: 12s"></span>
    <span class="menu-particle" style="--particle-x: 64%; --particle-y: 37%; --particle-delay: -4s; --particle-duration: 10s"></span>
    <span class="menu-particle" style="--particle-x: 76%; --particle-y: 28%; --particle-delay: -8s; --particle-duration: 13s"></span>
    <span class="menu-particle" style="--particle-x: 86%; --particle-y: 56%; --particle-delay: -1s; --particle-duration: 11s"></span>
  </div>
`;
