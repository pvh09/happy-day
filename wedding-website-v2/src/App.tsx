import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type FormEvent,
} from "react";
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  LoaderCircle,
  Menu,
  Music2,
  VolumeX,
  X,
} from "lucide-react";
import { Art } from "./Artwork";
import { weddingData as w } from "./weddingData";

const { groom, bride } = w.couple;
const searchParams = new URLSearchParams(window.location.search);
const guestName =
  searchParams
    .get("khach")
    ?.normalize("NFC")
    .trim()
    .replace(/\s+/g, " ") || "Quý khách";
const inviteId = searchParams.get("id")?.trim() || "";

function getGuestKey() {
  if (inviteId) return `link:${inviteId}`;
  const storageKey = "hc_rsvp_client_id";
  try {
    let clientId = window.localStorage.getItem(storageKey);
    if (!clientId) {
      clientId =
        typeof crypto !== "undefined" && "randomUUID" in crypto
          ? crypto.randomUUID()
          : Math.random().toString(36).slice(2) + Date.now().toString(36);
      window.localStorage.setItem(storageKey, clientId);
    }
    return `dev:${clientId}`;
  } catch {
    return "";
  }
}
const guestSize = guestName.length > 30 ? "long" : guestName.length > 15 ? "medium" : undefined;
const title = `Lễ cưới ${groom} & ${bride}`;
const dates = w.families.map(({ date, side }) => {
  const weddingTime = Date.parse(date + "T00:00:00+07:00");
  const [year, month, day] = date.split("-");
  const ceremonyDate = new Intl.DateTimeFormat("vi-VN", {
    timeZone: "Asia/Ho_Chi_Minh",
    dateStyle: "full",
  }).format(weddingTime);
  const eventTitle = `${title} – ${side}`;
  const weekday = ceremonyDate.split(",")[0];
  const start = year + month + day;
  const end = new Date(Date.UTC(+year, +month - 1, +day + 1))
    .toISOString()
    .slice(0, 10)
    .replaceAll("-", "");
  const googleCalendar = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(eventTitle)}&dates=${start}/${end}`;
  const calendarFile =
    "data:text/calendar;charset=utf-8," +
    encodeURIComponent(
      [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//HC//Wedding//VI",
        "BEGIN:VEVENT",
        `UID:hc-${start}@happy-day`,
        `DTSTAMP:${start}T000000Z`,
        `DTSTART;VALUE=DATE:${start}`,
        `DTEND;VALUE=DATE:${end}`,
        `SUMMARY:${eventTitle}`,
        "END:VEVENT",
        "END:VCALENDAR",
        "",
      ].join("\r\n"),
    );

  return {
    weddingTime,
    day,
    month,
    year,
    weekday,
    ceremonyDate,
    googleCalendar,
    calendarFile,
  };
});

type SideSelection = { side: number; setSide: (index: number) => void };

function FamilyTabs({
  side,
  setSide,
  showDates = false,
}: SideSelection & { showDates?: boolean }) {
  return (
    <div className="tabs">
      {sides.map((label, i) => (
        <button
          key={label}
          aria-pressed={i === side}
          onClick={() => setSide(i)}
        >
          {label}
          {showDates && (
            <time dateTime={w.families[i].date}>
              {dates[i].day}/{dates[i].month}/{dates[i].year}
            </time>
          )}
        </button>
      ))}
    </div>
  );
}

function Countdown({ side, setSide }: SideSelection) {
  const { weddingTime, googleCalendar, calendarFile } = dates[side];
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  const seconds = Math.max(0, Math.ceil((weddingTime - now) / 1000));
  const values = [
    Math.floor(seconds / 86400),
    Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60,
    seconds % 60,
  ];
  return (
    <div className="countdown" aria-label="Ngày cưới">
      <h2 data-name-size={guestSize}>
        <span>{guestName}</span>
      </h2>
      <p>
        Đến chung vui cùng gia đình
        <br />
        trong ngày trọng đại này.
      </p>

      <FamilyTabs side={side} setSide={setSide} showDates />
      {seconds > 0 && (
        <div className="digits" role="timer">
          {["Ngày", "Giờ", "Phút", "Giây"].map((unit, i) => (
            <div key={unit}>
              <strong key={values[i]}>
                {String(values[i]).padStart(2, "0")}
              </strong>
              {unit}
            </div>
          ))}
        </div>
      )}
      <div className="calendar">
        Lưu vào lịch
        <a href={googleCalendar} target="_blank" rel="noreferrer">
          Google
        </a>
        <a
          href={calendarFile}
          download={`Hoa-Chi-${w.families[side].date}.ics`}
        >
          iPhone
        </a>
      </div>
    </div>
  );
}

const sections = {
  home: "Trang đầu",
  family: "Hai bên gia đình",
  ceremony: "Thời gian & địa điểm",
  party: "Thông tin tiệc cưới",
  schedule: "Lịch trình ngày vui",
  album: "Album ảnh",
  attire: "Trang phục dự tiệc",
  wishes: "Lời chúc",
  reply: "Xác nhận tham dự",
  gift: "Quà mừng cưới",
};
const sides = w.families.map((family) => family.side);

function Monogram() {
  return (
    <img
      className="monogram"
      src="/artwork/hc-script.svg"
      width="40"
      height="40"
      alt=""
    />
  );
}

function HomeAddress({ address }: { address: string }) {
  return (
    <address>
      {address.split(", ").map((part, i) => (
        <Fragment key={part}>
          {i > 0 && ", "}
          <span>{part}</span>
        </Fragment>
      ))}
    </address>
  );
}

function startAutoScroll() {
  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const controller = new AbortController();
  const options = { passive: true, capture: true, signal: controller.signal };
  let timer = 0;
  let frame = 0;
  let position = window.scrollY;
  let stopped = false;

  function stop() {
    if (stopped) return;
    stopped = true;
    clearTimeout(timer);
    cancelAnimationFrame(frame);
    controller.abort();
  }

  function startScrolling() {
    if (
      stopped ||
      motion.matches ||
      document.hidden ||
      document.querySelector("dialog[open], main nav, input:focus, textarea:focus")
    ) {
      stop();
      return;
    }
    const start = performance.now();
    position = window.scrollY;
    let previous = start;
    let elapsed = 0;

    function advance(time: number) {
      if (stopped) return;
      if (Math.abs(window.scrollY - position) > 1) {
        stop();
        return;
      }
      const bottom = document.documentElement.scrollHeight - window.innerHeight;
      if (position >= bottom) {
        stop();
        return;
      }

      // Spread missed frames over several ticks instead of jumping ahead.
      const delta = Math.max(0, time - previous);
      previous = Math.max(previous, time);
      const lag = Math.max(0, time - start - elapsed - delta);
      const step = Math.min(34, delta + Math.min(lag, delta * 0.05));
      elapsed += step;

      // Ramp up for 300 ms on start. The ramp costs 150 ms of travel.
      const ramp = Math.min(1, (elapsed - step / 2) / 300);
      const speed = bottom / (90_000 - 150);
      position = Math.min(bottom, position + speed * step * ramp);
      if (Math.abs(position - window.scrollY) >= 0.5 / window.devicePixelRatio) {
        window.scrollTo({ top: position, behavior: "instant" });
      }
      if (position < bottom) frame = requestAnimationFrame(advance);
      else stop();
    }

    frame = requestAnimationFrame(advance);
  }

  // Stop auto-scroll permanently as soon as the guest interacts manually.
  window.addEventListener("scroll", () => {
    if (Math.abs(window.scrollY - position) > 1) stop();
  }, options);
  for (const event of [
    "touchstart",
    "pointerdown",
    "wheel",
    "keydown",
    "focusin",
  ]) {
    window.addEventListener(event, stop, options);
  }
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) stop();
  }, options);
  motion.addEventListener("change", () => {
    if (motion.matches) stop();
  }, options);

  // Wait 15s without interaction before starting a single gentle auto-scroll pass.
  timer = window.setTimeout(startScrolling, 15_000);
  return stop;
}

function trackThreads(page: HTMLElement) {
  const threads = Array.from(
    page.querySelectorAll<HTMLElement>(".silk"),
    (element) => ({
      element,
      offset: 0,
      drawn: 0,
      target: 0,
    }),
  );
  let frame = 0;
  let lastTime = 0;
  let needsMeasure = true;
  let height = 0;
  let lastScroll = NaN;

  function draw(time: number) {
    frame = 0;
    const scroll = window.scrollY;
    if (needsMeasure) {
      height = document.documentElement.clientHeight;
      for (const thread of threads) {
        thread.offset = thread.element.getBoundingClientRect().top + scroll;
      }
    }
    if (needsMeasure || scroll !== lastScroll) {
      lastScroll = scroll;
      for (const thread of threads) {
        const top = thread.offset - scroll;
        const progress = Math.min(1, Math.max(0, 1 - top / height));
        // Draw the first 62% near the bottom edge, then taper towards the top.
        thread.target =
          100 * (0.2 * progress + 0.8 * (1 - (1 - progress) ** 4));
      }
      needsMeasure = false;
    }

    // Ease towards the latest position, including mid-stroke reversals.
    const elapsed = lastTime ? time - lastTime : 16;
    const weight = time === 0 ? 1 : 1 - Math.exp(-elapsed / 85);
    lastTime = time;
    for (const thread of threads) {
      const distance = thread.target - thread.drawn;
      if (!distance && time !== 0) continue;
      thread.drawn =
        Math.abs(distance) < 0.08
          ? thread.target
          : thread.drawn + weight * distance;
      thread.element.style.setProperty("--drawn", thread.drawn.toFixed(3));
    }
    if (threads.some((thread) => thread.drawn !== thread.target)) {
      frame = requestAnimationFrame(draw);
    } else {
      lastTime = 0;
    }
  }

  function measure() {
    needsMeasure = true;
    scheduleDraw();
  }

  function scheduleDraw() {
    if (!frame) frame = requestAnimationFrame(draw);
  }

  draw(0);
  window.addEventListener("scroll", scheduleDraw, { passive: true });
  window.addEventListener("resize", measure);
  const resize = new ResizeObserver(measure);
  for (const section of page.children) resize.observe(section);
  return () => {
    cancelAnimationFrame(frame);
    window.removeEventListener("scroll", scheduleDraw);
    window.removeEventListener("resize", measure);
    resize.disconnect();
  };
}

// Both strokes use the same normalized path. The short round dash is the
// moving gold tip, so it stays attached to the silk at every screen width.
function SilkThread() {
  const curve = "M0 1 C0 33 372 31 420 60";
  return (
    <div aria-hidden="true" className="silk">
      <svg viewBox="0 0 420 62" fill="none">
        <path d={curve} pathLength="100" className="strand" />
        <path d={curve} pathLength="100" className="bead" />
      </svg>
    </div>
  );
}

function EventSection({
  id,
  side,
  setSide,
}: SideSelection & { id: "ceremony" | "party" | "schedule" }) {
  const { day, month, year, weekday, ceremonyDate } = dates[side];
  const { ceremony, party, address, mapUrl } = w.families[side];
  const event = id === "party" ? party : ceremony;
  return (
    <section id={id}>
      <SilkThread />
      <h2>{sections[id]}</h2>
      {id === "party" && <em>Trân trọng kính mời</em>}
      <FamilyTabs side={side} setSide={setSide} />
      <div className="details">
        {id === "schedule" ? (
          <>
            <p>{ceremonyDate}</p>
            {[ceremony, party].map((item) => (
              <div className="row" key={item.title}>
                <span>{item.time}</span>
                {item.title}
              </div>
            ))}
            <Art name="hands" />
          </>
        ) : (
          <>
            <h3>
              <span key={side} className="appear">
                {id === "party"
                  ? event.title
                  : side
                    ? "Lễ vu quy"
                    : "Lễ thành hôn"}
              </span>
            </h3>
            <div className="date">
              <strong>{day}</strong>
              <div>
                {weekday}
                <br />
                Tháng {month} · {year}
                {event.time !== "Đang cập nhật" && <h3>{event.time}</h3>}
              </div>
            </div>
            {id === "party" ? (
              <div className="banquet">
                <Art name="table" />
              </div>
            ) : (
              <Art name="walk" />
            )}
            <div className="venue" aria-live="polite">
              <h3>{side === 0 ? "Tư gia nhà trai" : "Tư gia nhà gái"}</h3>
              <HomeAddress address={address} />
              <a href={mapUrl} target="_blank" rel="noreferrer">
                Xem đường đi
              </a>
            </div>
          </>
        )}
      </div>
    </section>
  );
}

function Album() {
  const [index, setIndex] = useState(4);
  const [displayed, setDisplayed] = useState(index);
  // Keep the current portrait visible until the selected image can be painted.
  useEffect(() => {
    if (index === displayed) return;
    let cancelled = false;
    const photo = new Image();
    photo.src = w.gallery[index].card;
    photo
      .decode()
      .then(() => {
        if (!cancelled) setDisplayed(index);
      })
      .catch(() => {
        if (!cancelled) setIndex(displayed);
      });
    return () => {
      cancelled = true;
    };
  }, [index, displayed]);
  const viewer = useRef<HTMLDialogElement>(null);
  const move = (step: number) =>
    setIndex((i) => (i + step + w.gallery.length) % w.gallery.length);
  const open = () => viewer.current?.showModal();
  return (
    <section id="album">
      <SilkThread />
      <h2>Album ảnh</h2>
      <button className="portrait" onClick={open}>
        <span>
          <img
            key={displayed}
            className="switchPhoto"
            data-photo={displayed + 1}
            decoding="async"
            loading="lazy"
            src={w.gallery[displayed].card}
            alt={`Xem ảnh cưới ${displayed + 1}`}
          />
        </span>
      </button>
      <div className="photoLine">
        <div className="strip">
          {w.gallery.map(({ thumb }, i) => (
            <button
              key={thumb}
              aria-pressed={index === i}
              onClick={() => setIndex(i)}
            >
              <span className="print">
                <img
                  decoding="async"
                  loading="lazy"
                  src={thumb}
                  alt={`Ảnh ${i + 1}`}
                />
              </span>
            </button>
          ))}
        </div>
      </div>
      <button className="action" onClick={open}>
        Xem thêm ảnh
      </button>
      <dialog
        ref={viewer}
        className="viewer"
        aria-label="Album ảnh"
        onKeyDown={(e) => {
          if (e.key === "ArrowLeft") move(-1);
          if (e.key === "ArrowRight") move(1);
        }}
      >
        <img
          decoding="async"
          loading="lazy"
          src={w.gallery[displayed].src}
          alt={`Ảnh cưới ${displayed + 1}`}
        />
        <button
          className="close"
          aria-label="Đóng"
          onClick={() => viewer.current?.close()}
        >
          <X />
        </button>
        <button aria-label="Ảnh trước" onClick={() => move(-1)}>
          <ChevronLeft />
        </button>
        <button aria-label="Ảnh sau" onClick={() => move(1)}>
          <ChevronRight />
        </button>
      </dialog>
    </section>
  );
}

function MessageForm({ rsvp = false }: { rsvp?: boolean }) {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [message, setMessage] = useState("");
  const [copied, setCopied] = useState(false);

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const name = String(data.get("name") ?? "").trim();
    const attendance = String(data.get("attendance") ?? "").trim();
    const wish = String(data.get("wish") ?? "").trim();
    const text = [title, name, attendance, wish].filter(Boolean).join("\n");
    const endpoint = w.formEndpoint.trim();

    setCopied(false);

    if (endpoint) {
      setStatus("submitting");
      setMessage("");
      try {
        const payload = new URLSearchParams({
          type: rsvp ? "RSVP" : "Lời chúc",
          guestFromLink: guestName,
          name,
          attendance,
          wish,
          guestKey: getGuestKey(),
          submittedAt: new Date().toLocaleString("vi-VN", {
            timeZone: "Asia/Ho_Chi_Minh",
          }),
        });

        if (endpoint.includes("script.google.com")) {
          // Google Apps Script Web Apps accept simple POSTs cleanly with no-cors.
          await fetch(endpoint, {
            method: "POST",
            mode: "no-cors",
            body: payload,
          });
        } else {
          // Formspree and standard JSON/form endpoints.
          const response = await fetch(endpoint, {
            method: "POST",
            headers: { Accept: "application/json" },
            body: payload,
          });
          if (!response.ok) throw new Error(`HTTP ${response.status}`);
        }

        form.reset();
        setStatus("sent");
        return;
      } catch {
        setStatus("error");
        setMessage(text);
        return;
      }
    }

    if (navigator.share) {
      try {
        await navigator.share({ text });
        setStatus("sent");
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    setMessage(text);
  }

  async function copyMessage() {
    if (!message) return;
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <form
      onSubmit={send}
      onChange={() => {
        if (status !== "idle") setStatus("idle");
        if (message) setMessage("");
        if (copied) setCopied(false);
      }}
    >
      <label>
        Tên của bạn
        <input name="name" autoComplete="name" required pattern=".*\S.*" />
      </label>
      {rsvp && (
        <div className="options">
          {["Sẽ tham dự", "Xin phép vắng"].map((value, i) => (
            <label key={value}>
              <input
                type="radio"
                name="attendance"
                value={value}
                defaultChecked={!i}
              />
              {value}
            </label>
          ))}
        </div>
      )}
      <label>
        {rsvp ? "Lời nhắn (không bắt buộc)" : "Lời chúc của bạn"}
        <textarea name="wish" required={!rsvp} />
      </label>
      <button className="action" disabled={status === "submitting"}>
        {status === "submitting"
          ? "Đang gửi..."
          : rsvp
            ? "Gửi hồi đáp"
            : "Gửi lời chúc"}
      </button>
      {status === "sent" && (
        <p className="formFeedback" role="status">
          {rsvp
            ? "Cảm ơn bạn đã xác nhận! Hồi đáp đã được gửi tới cô dâu, chú rể."
            : "Cảm ơn những lời chúc tốt đẹp của bạn!"}
        </p>
      )}
      {message && (
        <div className="formFallback">
          <label>
            {status === "error"
              ? "Không thể gửi tự động lúc này. Bạn hãy sao chép nội dung bên dưới gửi cho cô dâu, chú rể:"
              : "Sao chép nội dung bên dưới và gửi cho cô dâu, chú rể:"}
            <textarea
              readOnly
              rows={5}
              onFocus={(e) => e.target.select()}
              value={message}
            />
          </label>
          <button type="button" className="copyBtn" onClick={copyMessage}>
            {copied ? "Đã sao chép!" : "Sao chép nội dung"}
          </button>
        </div>
      )}
    </form>
  );
}

function Invitation({
  active,
  revealing,
}: {
  active: boolean;
  revealing: boolean;
}) {
  // Start with the nearest celebration, including the entire wedding day.
  const [side, setSide] = useState(() => {
    const now = Date.now();
    const order = dates
      .map((_, i) => i)
      .sort((a, b) => dates[a].weddingTime - dates[b].weddingTime);
    return (
      order.find((i) => dates[i].weddingTime + 86400000 > now) ??
      order[order.length - 1]
    );
  });
  const [menu, setMenu] = useState(false);
  const [gift, setGift] = useState(0);
  const giftDialog = useRef<HTMLDialogElement>(null);
  const wishes = useRef<HTMLDialogElement>(null);
  const qr = gift ? w.gift.brideQr : w.gift.groomQr;
  const page = useRef<HTMLElement>(null);
  useEffect(() => {
    if (active) return startAutoScroll();
  }, [active]);

  // Set up the scroll effects behind the cover, before the first tap.
  useEffect(() => {
    const root = page.current;
    if (!root || !window.IntersectionObserver) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const items = root.querySelectorAll<HTMLElement>(
      "section, section > :not(dialog, .details, .countdown, .silk), .details > *, .countdown > *",
    );
    let stopTracking: (() => void) | undefined;
    // Let some of a piece enter the viewport before starting its sequence.
    // Do not replay when a short swipe reverses while the piece is still visible.
    const observer = new IntersectionObserver(
      (entries) => {
        for (const {
          target,
          isIntersecting,
          boundingClientRect,
          intersectionRatio,
        } of entries) {
          if (!isIntersecting) {
            target.setAttribute("data-reveal", "waiting");
            target.setAttribute(
              "data-from",
              boundingClientRect.bottom <= 0 ? "top" : "bottom",
            );
          } else if (
            intersectionRatio >=
              (boundingClientRect.height < 100 ? 0.65 : 0.2) ||
            target.matches("section, :focus-within")
          ) {
            target.setAttribute("data-reveal", "visible");
          }
        }
      },
      { threshold: [0, 0.2, 0.65] },
    );

    const updateMotion = () => {
      if (!motion.matches) {
        stopTracking = trackThreads(root);
        for (const item of items) observer.observe(item);
      } else {
        observer.disconnect();
        stopTracking?.();
        for (const item of items) {
          item.removeAttribute("data-reveal");
          item.removeAttribute("data-from");
        }
      }
    };
    updateMotion();
    motion.addEventListener("change", updateMotion);
    return () => {
      motion.removeEventListener("change", updateMotion);
      observer.disconnect();
      stopTracking?.();
    };
  }, []);
  return (
    <main
      className={revealing ? "revealing" : undefined}
      inert={!active}
      ref={page}
      onKeyDown={(e) => {
        if (e.key === "Escape") setMenu(false);
      }}
    >
      <button
        className="round menu"
        aria-label="Mục lục"
        aria-expanded={menu}
        onClick={() => setMenu(!menu)}
      >
        {menu ? <X /> : <Menu />}
      </button>
      {menu && (
        <nav>
          {Object.entries(sections).map(([id, label]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>
              {label}
            </a>
          ))}
        </nav>
      )}
      <div className="stars" aria-hidden="true">
        {glints.map((style, i) => (
          <i key={i} style={style} />
        ))}
      </div>
      <section id="home">
        <header className="homeHeading">
          <Monogram />
          <span className="saveDate" lang="en">Save The Date</span>
        </header>
        <div className="photoFrame">
          <img
            className="mainPhoto"
            decoding="async"
            src={w.gallery[3].card}
            fetchPriority="high"
            alt={title}
          />
        </div>
        <h1>
          <span>{groom}</span> <span>{bride}</span>
        </h1>
        <a href="#invite" className="small">
          Cuộn xuống
          <ArrowDown size={18} />
        </a>
      </section>
      <section id="invite">
        <SilkThread />
        <div className="small">Trân trọng kính mời</div>
        <Countdown side={side} setSide={setSide} />
        <Art name="gate" />
      </section>
      <section id="family">
        <SilkThread />
        <h2>Hai bên gia đình</h2>
        {w.families.map((family, i) => (
          <Fragment key={family.side}>
            {i === 1 && <Art name="family" />}
            <div className="household">
              <div className="small">{family.side}</div>
              <p>
                <span>{family.father}</span>
                <span>{family.mother}</span>
              </p>
              <HomeAddress address={family.address} />
            </div>
          </Fragment>
        ))}
      </section>
      <EventSection side={side} setSide={setSide} id="ceremony" />
      <EventSection side={side} setSide={setSide} id="party" />
      <EventSection side={side} setSide={setSide} id="schedule" />
      <Album />
      <section id="attire">
        <SilkThread />
        <h2>Trang phục dự tiệc</h2>
        <em>Một vài sắc màu gợi ý để chúng ta có những bức ảnh thật đẹp.</em>
        <div className="small">
          <span className="happiness" aria-hidden="true" />
          Gợi ý sắc màu
        </div>
        <div className="palette" aria-label="Kem, be, hồng đất, xanh xám, nâu">
          {["#f0e6d4", "#c7a580", "#af7674", "#91967a", "#80685c"].map(
            (color) => (
              <span key={color} style={{ background: color }} />
            ),
          )}
        </div>
        <em>Bạn cứ chọn trang phục khiến mình thoải mái và tự tin nhất nhé!</em>
        <Art name="dress" />
      </section>
      <section id="wishes">
        <SilkThread />
        <h2>
          <span>Lời chúc dành</span> <span>cho chúng mình</span>
        </h2>
        <div className="bookFrame">
          <Art name="book" />
          <em>Hãy gửi những lời chúc tốt đẹp nhất tới cô dâu, chú rể nhé!</em>
        </div>
        <button className="action" onClick={() => wishes.current?.showModal()}>
          Gửi lời chúc
        </button>
        <dialog ref={wishes} aria-label="Lời chúc">
          <button
            className="close"
            aria-label="Đóng"
            onClick={() => wishes.current?.close()}
          >
            <X />
          </button>
          <MessageForm />
        </dialog>
      </section>
      <section id="reply">
        <SilkThread />
        <h2>Xác nhận tham dự</h2>
        <em>Bạn sẽ tham dự lễ cưới chứ?</em>
        <MessageForm rsvp />
        <Art name="welcome" />
      </section>
      <section id="gift">
        <SilkThread />
        <h2>Quà mừng cưới</h2>
        <em>Thông tin nhận quà mừng của hai gia đình.</em>
        <div className="envelopes">
          {sides.map((name, i) => (
            <button
              className="small"
              key={name}
              onClick={() => {
                setGift(i);
                giftDialog.current?.showModal();
              }}
            >
              {name}
            </button>
          ))}
        </div>
        <dialog ref={giftDialog} aria-label="Quà mừng cưới">
          <button
            className="close"
            aria-label="Đóng"
            onClick={() => giftDialog.current?.close()}
          >
            <X />
          </button>
          <h3>{sides[gift]}</h3>
          {qr ? (
            <img src={qr} alt="Mã QR" />
          ) : (
            <p>Thông tin nhận quà đang được cập nhật.</p>
          )}
        </dialog>
      </section>
      <section id="thanks">
        <SilkThread />
        <h2>
          <span>Lời cảm ơn</span>
        </h2>
        <p>Cảm ơn bạn đã dành thời gian đến chung vui cùng hai gia đình.</p>
        <em>Hẹn gặp bạn trong ngày vui nhé!</em>
        <Art name="cover" />
        <p className="signature">
          <span className="happiness" aria-hidden="true" />
          {groom} &amp; {bride}
        </p>
      </section>
    </main>
  );
}

// Distribute subtle glints along the paper margins instead of across photos.
const glintLanes = [3, 9, 15, 20, 80, 86, 91, 96];
const glints = glintLanes.map((lane, i) => {
  const seconds = 28 + ((i * 5) % 13);
  const progress = ((i * 3 + 1) % glintLanes.length) / glintLanes.length;
  return {
    left: lane + "%",
    width: 8 + ((i * 5) % 9),
    animationDuration: seconds + "s",
    animationDelay: -seconds * progress + "s",
  };
});

type MusicState = "idle" | "loading" | "playing" | "blocked" | "error";

export default function App() {
  const [phase, setPhase] = useState<"loading" | "closed" | "leaving" | "open">(
    "loading",
  );
  const [requested, setRequested] = useState(false);
  const opening = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scene = opening.current;
    if (!scene) return;
    let cancelled = false;
    async function advance(element: HTMLDivElement) {
      if (phase === "loading") {
        // Prepare the first photo behind the cover without blocking it.
        const photo = document.querySelector<HTMLImageElement>(".mainPhoto");
        void photo?.decode().catch(() => {});
        const images = Array.from(element.querySelectorAll("img"));
        await Promise.allSettled(images.map((image) => image.decode()));
        if (!cancelled) setPhase("closed");
        return;
      }
      if (!requested) return;
      // An early tap waits for the meeting. Cancelled animations (reduced
      // motion) settle too, so switching preferences cannot trap the guest.
      const animations = element.getAnimations({ subtree: true });
      if (phase === "leaving") {
        const photo = document.querySelector(".mainPhoto");
        if (photo) animations.push(...photo.getAnimations());
      }
      await Promise.allSettled(
        animations.map((animation) => animation.finished),
      );
      if (cancelled) return;
      if (phase === "closed") setPhase("leaving");
      else {
        window.scrollTo({ top: 0, behavior: "instant" });
        setPhase("open");
      }
    }
    advance(scene);
    return () => {
      cancelled = true;
    };
  }, [phase, requested]);
  const [musicState, setMusicState] = useState<MusicState>("idle");
  const music = useRef<HTMLAudioElement>(null);
  const playing = musicState === "playing";
  const loading = musicState === "loading";
  const MusicIcon = loading ? LoaderCircle : playing ? Music2 : VolumeX;

  function playMusic() {
    const audio = music.current;
    if (!audio) return;
    if (musicState === "error" || audio.error) audio.load();
    audio.muted = false;
    if (audio.volume === 0) audio.volume = 1;
    setMusicState("loading");
    // Keep play() in the click handler, even when the cover is still animating.
    audio.play().catch((error) => {
      // A pause or a new load supersedes a pending play request.
      if (error.name === "AbortError") return;
      setMusicState(error.name === "NotAllowedError" ? "blocked" : "error");
    });
  }

  return (
    <>
      <div className="weddingBackdrop" aria-hidden="true">
        <span className="pendant">
          <span className="happiness" />
        </span>
        <span className="pendant">
          <span className="happiness" />
        </span>
      </div>
      <audio
        ref={music}
        loop
        preload="auto"
        onPlaying={() => setMusicState("playing")}
        onPause={({ currentTarget }) => {
          if (currentTarget.paused && !currentTarget.error) setMusicState("idle");
        }}
        onEnded={() => setMusicState("idle")}
        onError={({ target, currentTarget }) => {
          // A failed <source> bubbles in React. Let the browser try the next one.
          if (target === currentTarget) setMusicState("error");
        }}
      >
        <source src={w.music} type="audio/mpeg" />
        <source
          src={w.musicFallback}
          type="audio/mp4"
          onError={() => setMusicState("error")}
        />
      </audio>
      {requested && (
        <button
          className="round music"
          aria-label={loading ? "Hủy phát nhạc" : playing ? "Tắt nhạc" : "Bật nhạc"}
          aria-pressed={playing}
          aria-busy={loading}
          onClick={() => {
            if (playing || loading) music.current?.pause();
            else playMusic();
          }}
        >
          <MusicIcon />
          {musicState === "blocked" && <span role="status">Bấm để bật nhạc</span>}
          {musicState === "error" && (
            <span role="status">Lỗi tải nhạc · Bấm thử lại</span>
          )}
        </button>
      )}
      <Invitation
        active={phase === "open"}
        revealing={phase === "leaving" || phase === "open"}
      />
      {phase !== "open" && (
        <div ref={opening} className={`opening ${phase}`}>
          <div className="paper">
            <div className="names">
              <Monogram />
              <div className="small">Thiệp cưới</div>
              <h1>
                {groom}
                <br />
                {bride}
              </h1>
            </div>
            <div className="theater" aria-hidden="true">
              <img className="stage roof" src="/artwork/stage.webp" alt="" />
              <img
                className="stage platform"
                src="/artwork/stage.webp"
                alt=""
              />
              <div className="couple">
                <img className="bride" src="/artwork/bride.webp" alt="" />
                <img className="groom" src="/artwork/groom.webp" alt="" />
              </div>
              <img className="stage stools" src="/artwork/stage.webp" alt="" />
            </div>
          </div>
          <div className="guest">
            <div className="salutation">
              <div className="small">Trân trọng kính mời</div>
              <em data-name-size={guestSize}>{guestName}</em>
            </div>
            <button
              className="action"
              disabled={requested}
              onClick={() => {
                playMusic();
                setRequested(true);
                if (
                  window.matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  setPhase("open");
              }}
            >
              Xem thiệp
            </button>
          </div>
          <div className="fold" aria-hidden="true">
            <span className="happiness" />
          </div>
        </div>
      )}
    </>
  );
}
