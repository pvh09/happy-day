import { useId } from "react";

// Each scene uses a single WebP. The paths follow the edges of the paper
// pieces in the original pixel coordinates, independent of the screen size.
const scenes = {
  gate: {
    width: 548,
    height: 352,
    pieces: {
      runner: "M0 242H353V275H548V352H0Z",
      doorway: "M294 0H548V276H454V100H331V84H304Z",
      lantern: "M270 82H333V103H356V223H270Z",
      newlyweds: "M356 123H453V275H356Z",
    },
  },
  family: {
    width: 690,
    height: 315,
    pieces: {
      village:
        "M0 0H240V231L245 230Q250 219 258 230Q358 189 449 224L469 230V0H690V315H0Z",
      // One continuous cut keeps the pole, hands and both shoulders together.
      procession:
        "M240 217Q257 185 258 154Q240 154 250 140H260Q252 116 280 110Q292 114 288 137H310V115Q277 90 299 77L354 56L421 77Q435 94 406 115V134H428Q423 111 448 105Q460 113 454 134Q476 132 469 145L462 151L470 227L461 229L450 226L442 200L430 219L423 217L427 227Q417 227 409 217L423 179L430 149H408V187Q360 205 310 189V154H297L295 179L304 220L293 223L304 223L303 226L285 232L271 207L260 227L255 225Q250 229 244 228L248 221L241 217Z",
    },
  },
  walk: {
    width: 605,
    height: 333,
    pieces: {
      runner: "M0 272H212V284H336L397 258H516V247H605V333H0Z",
      newlyweds:
        "M0 0H520V241L508 241L494 255L470 259L465 246H391L402 260L393 264L378 258L363 252L354 264L352 269L365 279L329 283L314 274L286 274L283 283L247 279L246 271H0Z",
    },
  },
  hands: { width: 613, height: 314, pieces: {} },
  dress: { width: 460, height: 555, pieces: {} },
  book: {
    width: 560,
    height: 570,
    pieces: {
      pavilion: "M0 0H560V145H266V570H0Z",
      brush:
        "M372 464Q383 461 390 450Q396 440 407 437L414 428Q407 427 416 416L433 394Q435 392 457 393L500 352Q504 351 507 357L468 394C483 402 490 426 509 433L512 430L547 447L525 511L491 483L494 464Q485 457 474 456C460 453 457 441 445 438Q441 449 435 448Q429 452 428 443Q420 449 420 435L412 442Q400 468 372 464Z",
    },
  },
  welcome: {
    width: 590,
    height: 506,
    pieces: {
      runner:
        "M0 450H18V470L168 469L215 449L454 438L561 426V410L590 403V506H0Z",
      visitors: "M0 90H235V421L173 434L178 456L133 465L79 456L31 461L30 448H0Z",
      hosts:
        "M245 0H590V404L571 403L560 411L534 432L468 448L407 440L333 439L336 421L245 420Z",
    },
  },
  cover: {
    width: 600,
    height: 354,
    pieces: {
      courtyard:
        "M0 0H312V74L290 94L233 247V301L270 324H433L439 301L432 274L460 246H600V354H0Z",
      newlyweds:
        "M232 245L288 105L311 50H471L466 245L432 279L438 301L424 323H274Z",
    },
  },
};

// Continue the silk behind the feet while the figures are stepping into place.
const carpet: Partial<Record<keyof typeof scenes, string>> = {
  family:
    "M258 230C290 226 321 207 358 207C392 207 424 217 450 223L447 233C414 224 387 216 358 216C322 216 292 234 260 239Z",
  walk: "M209 273H338L396 248H519V267H395L338 292H209Z",
  welcome:
    "M12 451L165 444Q189 431 221 430L454 420L565 408V426L457 447L219 453L164 477H12Z",
};

// Draw the full wooden screens independently, including the rails behind the cloth.
function BanquetTable({ id }: { id: string }) {
  return (
    <svg aria-hidden="true" className="art table" viewBox="0 0 590 319" width="590" height="319">
      <defs>
        <g id={id} strokeLinejoin="round" fill="none">
          <path d="M-2 190V-2H138V190" stroke="#d0985f" strokeWidth="7" />
          <path d="M-2 190V-2H138V190" stroke="#f4ce94" strokeWidth="3" />
          <path stroke="#99492e" strokeWidth="2.5" d="M0 0H136V174H0ZM0 14H136M0 160H136"/>
          <path stroke="#b57139" strokeWidth="2" d="
            M36 0V14M68 0V14M100 0V14M36 160V174M68 160V174M100 160V174
            M10 24H126V150H10ZM21 35H115V139H21ZM32 46H104V128H32ZM50 69H86V105H50Z
            M30 14V24M68 14V46M106 14V24M30 150V160M68 128V160M106 150V160
            M46 24V35M90 24V35M46 139V150M90 139V150
            M0 57H10M0 117H10M126 57H136M126 117H136
            M10 69H21M10 105H21M115 69H126M115 105H126
            M21 57H50V69M115 57H86V69M21 117H50V105M115 117H86V105
            M32 87H50M86 87H104M68 46V69M68 105V128"/>
          <path fill="#f4cf99" stroke="#ae663d" strokeWidth="1.5" d="M-13 187H9V194H-13ZM127 187H149V194H127Z"/>
        </g>
        <clipPath id={`${id}-cloth`}>
          <path d="M142 162C142 114 448 114 448 162L480 241Q479 245 470 247L474 257Q471 263 444 263L447 271Q438 279 389 278L391 286Q384 293 351 289L352 295Q295 308 245 295L246 289Q213 293 203 286L205 278Q157 279 146 271L149 263Q122 263 118 257L121 247Q114 246 111 241Z"/>
        </clipPath>
      </defs>
      <g className="screens">
        <use href={`#${id}`} x="47" y="30" />
        <use href={`#${id}`} x="407" y="30" />
      </g>
      <g className="feast">
        <image href="/artwork/table.webp" width="590" height="319" clipPath={`url(#${id}-cloth)`} />
      </g>
    </svg>
  );
}

export function Art({ name }: { name: keyof typeof scenes | "table" }) {
  const id = useId();
  if (name === "table") return <BanquetTable id={id} />;
  const { width, height, pieces } = scenes[name];
  const src = `/artwork/${name}.webp`;
  const layers = Object.entries(pieces);
  const className = `art ${name}`;
  if (!layers.length) {
    return (
      <img
        className={className}
        src={src}
        width={width}
        height={height}
        alt=""
        loading="lazy"
      />
    );
  }
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
    >
      <defs>
        <image id={id} href={src} width={width} height={height} />
        {name === "book" && (
          <clipPath id={`${id}-post`}>
            <rect x="265" y="145" width="267" height="425" />
          </clipPath>
        )}
        {layers.map(([part, path]) => (
          <clipPath key={part} id={`${id}-${part}`}>
            <path d={path} />
          </clipPath>
        ))}
      </defs>
      <use className="still" href={`#${id}`} />
      <g className="pieces">
        {layers.map(([part], index) => (
          <g key={part} className={part}>
            <use href={`#${id}`} clipPath={`url(#${id}-${part})`} />
            {part === "pavilion" && (
              // Mirror the unobstructed post behind the moving brush.
              <g clipPath={`url(#${id}-post)`}>
                <use href={`#${id}`} transform="translate(532 0) scale(-1 1)" />
              </g>
            )}
            {part === "courtyard" && (
              <path d="M232 303H439L433 325H268Z" fill="#f5e7d8" />
            )}
            {index === 0 && carpet[name] && (
              <path d={carpet[name]} fill="#740b1b" />
            )}
          </g>
        ))}
      </g>
    </svg>
  );
}
