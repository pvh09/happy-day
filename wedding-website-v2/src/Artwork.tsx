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
        "M284 154L313 90L337 0H613V314H232V222H242Q246 230 258 229Q264 239 274 237Q282 246 292 242Q298 249 311 244Q337 237 354 216Q328 173 300 161Z",
      leftSleeve:
        "M0 0H236V146L273 157L258 172Q273 190 301 161Q328 174 339 195Q358 222 351 221Q346 222 338 212Q347 236 339 241L335 240Q335 247 326 244L320 235Q313 241 302 228Q295 217 289 220Q279 209 270 215Q262 202 243 217L236 244V314H0Z",
      // The thumb and curled fingers pass in front of the other hand.
      grip: "M260 169Q282 149 304 137L313 153L300 164Q274 188 259 172ZM241 218Q262 200 270 214Q282 210 289 220Q299 217 302 229Q308 228 310 236L319 246Q296 258 291 245Q279 250 274 239Q263 245 257 233Q239 233 241 218Z",
    },
  },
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
          <g key={part} className={part === "grip" ? "rightSleeve" : part}>
            {part === "rightSleeve" && (
              <path
                d="M245 218Q246 194 293 151Q345 162 362 215Q334 243 304 249L278 237Z"
                fill="#f6d2bb"
              />
            )}
            {part === "leftSleeve" && (
              <path
                d="M247 164Q280 150 301 162L315 209L308 232Q279 209 239 216Z"
                fill="#fbe0cd"
              />
            )}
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
