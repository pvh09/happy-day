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
      village: "M0 0H242V232L264 227Q356 189 450 224L472 229V0H690V315H0Z",
      frontBearer:
        "M242 100H315V158H304V221L292 223L305 222L304 228L286 232L282 226L260 226L254 219L241 231Z",
      litter: "M296 55H424V127H432V155H403V199H312V155H315V127H296Z",
      rearBearer:
        "M432 102H472V231L450 230L425 219L426 227L409 219L414 211L410 206L432 154Z",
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
  table: {
    width: 590,
    height: 319,
    pieces: {
      screens:
        "M0 0H590V232H479L450 156Q439 137 399 135V118H191V135Q151 137 140 156L111 232H0Z",
      feast:
        "M101 244L140 157Q150 138 190 135V118H399V135Q442 138 450 157L489 244V319H101Z",
    },
  },
  hands: {
    width: 613,
    height: 314,
    pieces: {
      rightSleeve:
        "M245 214L303 214L347 226L356 217Q342 185 300 163Q269 184 260 174L267 156L340 0H613V314H245Z",
      leftSleeve:
        "M0 0H235V153L267 156L260 174Q269 184 300 163Q342 185 356 217L334 257L305 224L266 216H242V314H0Z",
    },
  },
  dress: { width: 460, height: 555, pieces: {} },
  book: {
    width: 560,
    height: 570,
    pieces: {
      pavilion:
        "M0 0H560V347H494L451 388L417 405L365 471H404L434 440L480 462L504 493V570H0Z",
      brush:
        "M370 466Q383 459 391 445L405 436L410 431Q415 415 430 395L439 392H454L501 350L508 358L469 394L506 431L512 429L549 445L526 513L490 484L494 462L448 449L425 450L418 439L404 456Q389 469 370 466Z",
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
  family: "M256 228Q351 187 461 228L461 236Q350 202 256 242Z",
  walk: "M209 273H338L396 248H519V267H395L338 292H209Z",
  welcome:
    "M12 451L165 444Q189 431 221 430L454 420L565 408V426L457 447L219 453L164 477H12Z",
};

export function Art({ name }: { name: keyof typeof scenes }) {
  const id = useId();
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
            <rect x="426" y="355" width="49" height="106" />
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
            {part === "rightSleeve" && (
              <path
                d="M273 164Q326 147 364 190L333 227L248 223Q241 208 273 164"
                fill="#f5d7c1"
              />
            )}
            <use href={`#${id}`} clipPath={`url(#${id}-${part})`} />
            {part === "pavilion" && (
              // Extend the upper post into the gap behind the writing hand.
              <g clipPath={`url(#${id}-post)`}>
                <use href={`#${id}`} y="130" />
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
