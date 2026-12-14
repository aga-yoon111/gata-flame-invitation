import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import {
  CalendarPlus,
  Check,
  ChevronLeft,
  Clapperboard,
  Hourglass,
  MapPin,
  Shirt,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";

import seal from "@/assets/panem-seal-hd.png.asset.json";
import parachute from "@/assets/sponsor-parachute.webp.asset.json";
import lighter from "@/assets/lighter-symbol.webp.asset.json";
import rose from "@/assets/white-rose.webp.asset.json";
import song from "@/assets/hanging-tree.mp3.asset.json";
import giftTops from "@/assets/gift-tops-updated.webp.asset.json";
import giftBottoms from "@/assets/gift-bottoms.webp.asset.json";
import giftMakeup from "@/assets/gift-makeup.webp.asset.json";
import giftAccessories from "@/assets/gift-accessories-updated.webp.asset.json";
import { confirmPresence } from "@/lib/rsvp.functions";
import { rsvpSchema } from "@/lib/rsvp";
import { CALENDAR_URL, PIX_KEY, whatsappConfirmationUrl } from "@/lib/party";
import { cn } from "@/lib/utils";
import { Embers } from "./Embers";

const MAPS_URL = "https://maps.app.goo.gl/LSXXJSFoQuLCC36A9";
// 20 de fevereiro de 2027, 19:45 no horário de Brasília.
const PARTY_START = Date.UTC(2027, 1, 20, 22, 45);
const LAST_PAGE = 9;

type PageProps = { next: () => void };

export function Invite() {
  const [page, setPage] = useState(0);
  const [opening, setOpening] = useState(false);
  const [muted, setMuted] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const open = () => {
    if (opening) return;
    void audioRef.current?.play().catch(() => undefined);
    setOpening(true);
    window.setTimeout(() => setPage(1), 750);
    window.setTimeout(() => setOpening(false), 1600);
  };
  const next = () => setPage((p) => Math.min(p + 1, LAST_PAGE));

  const pages: ReactNode[] = [
    <Summons key="p1" next={open} />,
    <Story key="p2" next={next} />,
    <Countdown key="p3" next={next} />,
    <Spark key="p4" next={next} />,
    <Venue key="p5" next={next} />,
    <DressCode key="p6" next={next} />,
    <Warning key="p7" next={next} />,
    <Gifts key="p8" next={next} />,
    <Rose key="p9" next={next} />,
    <Rsvp key="p10" />,
  ];

  return (
    <div className="relative min-h-dvh overflow-hidden bg-background text-foreground">
      <div aria-hidden className="bg-arena pointer-events-none fixed inset-0 z-0" />
      <Embers />
      <audio ref={audioRef} src={song.url} loop preload="auto" muted={muted} />

      {page > 0 && (
        <div className="fixed inset-x-0 top-0 z-20 mx-auto flex w-full max-w-[430px] items-center justify-between p-4">
          <button
            type="button"
            aria-label="Voltar"
            onClick={() => setPage((p) => Math.max(p - 1, 0))}
            className="flex size-11 items-center justify-center rounded-full border border-border bg-background/60 text-primary backdrop-blur-sm transition-colors hover:border-primary hover:text-gold-light"
          >
            <ChevronLeft className="size-6" />
          </button>
          <button
            type="button"
            aria-label={muted ? "Ativar som" : "Silenciar"}
            onClick={() => setMuted((m) => !m)}
            className="flex size-11 items-center justify-center rounded-full border border-border bg-background/60 text-primary backdrop-blur-sm transition-colors hover:border-primary hover:text-gold-light"
          >
            {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
          </button>
        </div>
      )}

      <main
        key={page}
        className="reveal relative z-10 mx-auto flex min-h-dvh w-full max-w-[430px] flex-col items-center justify-center gap-7 px-7 pt-20 pb-12 text-center"
      >
        {pages[page]}
      </main>

      {opening && (
        <div
          aria-hidden
          className="animate-flare pointer-events-none fixed inset-0 z-30 bg-[radial-gradient(circle_at_50%_40%,var(--gold-light),var(--ember)_30%,var(--ember-deep)_60%,var(--background)_100%)]"
        />
      )}
    </div>
  );
}

/* ---------- peças compartilhadas ---------- */

function Divider({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn("flex w-full items-center justify-center gap-3", className)}>
      <span className="h-px w-16 bg-linear-to-r from-transparent to-primary" />
      <span className="size-1.5 rotate-45 bg-primary" />
      <span className="h-px w-16 bg-linear-to-l from-transparent to-primary" />
    </div>
  );
}

/** Moldura aberta: linhas nos cantos e um filete ornamental no topo. */
function Frame({ children }: { children: ReactNode }) {
  const corner = "absolute size-8 border-primary/90";
  return (
    <div className="relative w-full bg-linear-to-b from-card/70 to-card/20 px-7 py-10 shadow-[0_20px_55px_-38px_var(--primary)] backdrop-blur-[2px]">
      <span
        aria-hidden
        className="absolute top-0 right-8 left-8 h-px bg-linear-to-r from-transparent via-gold-light to-transparent shadow-[0_0_12px_var(--primary)]"
      />
      <span
        aria-hidden
        className="absolute top-1 right-14 left-14 h-px bg-linear-to-r from-transparent via-primary/50 to-transparent"
      />
      <span aria-hidden className={cn(corner, "top-0 left-0 border-t border-l")} />
      <span aria-hidden className={cn(corner, "top-0 right-0 border-t border-r")} />
      <span aria-hidden className={cn(corner, "bottom-0 left-0 border-b border-l")} />
      <span aria-hidden className={cn(corner, "right-0 bottom-0 border-r border-b")} />
      <span
        aria-hidden
        className="absolute -top-1 left-1/2 size-2 -translate-x-1/2 rotate-45 border border-primary bg-background shadow-[0_0_12px_var(--ember)]"
      />
      {children}
    </div>
  );
}

function Box({
  tone,
  title,
  titleClassName,
  children,
  icon,
}: {
  tone: "gold" | "ember" | "red";
  title: string;
  titleClassName?: string;
  children: ReactNode;
  icon?: ReactNode;
}) {
  const top = { gold: "text-primary", ember: "text-ember", red: "text-destructive" }[
    tone
  ];
  return (
    <section className="relative w-full border border-primary/30 bg-linear-to-b from-card/90 to-card/55 px-6 py-7 shadow-[0_18px_45px_-35px_var(--primary),inset_0_0_28px_oklch(1_0_0/0.015)]">
      <span
        aria-hidden
        className={cn(
          "pointer-events-none absolute -top-px right-0 left-0 h-0.5 bg-linear-to-r from-transparent via-current to-transparent shadow-[0_0_14px_1px_currentColor]",
          top,
        )}
      />
      <span
        aria-hidden
        className={cn("pointer-events-none absolute top-0 left-0 h-5 w-5 border-t border-l", top)}
      />
      <span
        aria-hidden
        className={cn("pointer-events-none absolute top-0 right-0 h-5 w-5 border-r border-t", top)}
      />
      {icon && <div className="mb-3 flex justify-center">{icon}</div>}
      <h2 className={cn("title-capitol text-gold mb-3 text-2xl", titleClassName)}>{title}</h2>
      <div className="space-y-3 text-xl leading-snug">{children}</div>
    </section>
  );
}

function NextButton({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} className="btn-capitol">
      {children}
    </button>
  );
}

/* ---------- página 1 ---------- */

function Summons({ next }: PageProps) {
  return (
    <>
      <div className="relative flex size-60 items-center justify-center">
        <div
          aria-hidden
          className="animate-glow-pulse absolute inset-0 rounded-full bg-[radial-gradient(circle,var(--ember)_0%,var(--ember-deep)_35%,transparent_70%)] blur-xl"
        />
        <img
          src={seal.url}
          alt="Símbolo de Panem"
          width={960}
          height={960}
          fetchPriority="high"
          className="relative size-52 drop-shadow-[0_0_10px_var(--ember-deep)]"
        />
      </div>
      <h1 className="title-capitol mt-2">
        <span className="text-gold block text-4xl">Você foi</span>
        <span className="text-fire mt-2 block text-[2.6rem]">escolhido</span>
      </h1>
      <div className="mt-4 flex w-full flex-col items-center gap-4">
        <NextButton onClick={next}>Abrir convite</NextButton>
        <p className="flex items-center gap-2 text-base tracking-wide text-muted-foreground">
          <Volume2 className="size-5 text-primary" aria-hidden />
          Aumente o volume para melhor experiência
        </p>
      </div>
    </>
  );
}

/* ---------- página 2 ---------- */

function Story({ next }: PageProps) {
  return (
    <>
      <Frame>
        <div className="reveal flex flex-col text-2xl leading-snug">
          <p>Há pessoas que fazem parte da minha história.</p>
          <p className="title-capitol text-fire mt-3 text-xl">Você é uma delas.</p>
          <p className="mt-9">Uma noite muito especial foi preparada.</p>
          <p className="mt-9 font-semibold text-gold-light italic">
            Venha viver esse momento comigo!
          </p>
        </div>
      </Frame>
      <NextButton onClick={next}>Toque para revelar o que te espera</NextButton>
    </>
  );
}

/* ---------- página 3 ---------- */

function useCountdown() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  if (now === null) return null;
  const s = Math.max(0, Math.floor((PARTY_START - now) / 1000));
  return {
    dias: Math.floor(s / 86400),
    horas: Math.floor((s % 86400) / 3600),
    min: Math.floor((s % 3600) / 60),
    seg: s % 60,
  };
}

function Countdown({ next }: PageProps) {
  const left = useCountdown();
  const cells: [string, number | undefined][] = [
    ["Dias", left?.dias],
    ["Horas", left?.horas],
    ["Min", left?.min],
    ["Seg", left?.seg],
  ];
  return (
    <>
      <h1 className="title-capitol text-foreground">
        <span className="block text-2xl tracking-[0.18em]">XVI anos de</span>
        <span className="text-fire mt-3 block text-6xl">Ágata</span>
      </h1>
      <Divider />
      <div>
        <p className="title-capitol text-[clamp(1rem,5vw,1.35rem)] tracking-[0.04em] whitespace-nowrap text-foreground">
          20 · Fevereiro · 2027
        </p>
        <p className="title-capitol mt-3 text-base tracking-[0.14em] text-foreground">
          Sábado · das 19:45 às 2h
        </p>
      </div>
      <div className="w-full">
        <div
          className="grid w-full grid-cols-4 gap-2"
          role="timer"
          aria-label="Contagem regressiva"
        >
          {cells.map(([label, value]) => (
            <div
              key={label}
              className="relative border border-primary/30 bg-linear-to-b from-card/90 to-card/50 py-4 shadow-[inset_0_1px_12px_oklch(1_0_0/0.02)]"
            >
              <span
                aria-hidden
                className="absolute top-0 right-3 left-3 h-px bg-linear-to-r from-transparent via-primary/80 to-transparent"
              />
              <div className="font-serif text-4xl font-bold text-primary tabular-nums">
                {value === undefined ? "--" : String(value).padStart(2, "0")}
              </div>
              <div className="title-capitol mt-1 text-[0.7rem] tracking-[0.14em] text-muted-foreground">
                {label}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 text-2xl text-gold-light italic">até o início da colheita</p>
      </div>
      <NextButton onClick={next}>Descubra</NextButton>
    </>
  );
}

/* ---------- página 4 ---------- */

function Spark({ next }: PageProps) {
  return (
    <>
      <Frame>
        <div className="reveal flex flex-col gap-7 text-2xl leading-snug">
          <p>A Capital preparou o cenário.</p>
          <p className="title-capitol text-fire text-xl">Mas a faísca é inevitável.</p>
          <p>O espetáculo está prestes a começar.</p>
        </div>
      </Frame>
      <div className="relative flex h-40 items-center justify-center">
        <div
          aria-hidden
          className="animate-glow-pulse absolute size-32 rounded-full bg-[radial-gradient(circle,var(--ember)_0%,transparent_70%)] opacity-60 blur-xl"
        />
        <img
          src={lighter.url}
          alt="Símbolo do acendedor de Haymitch"
          width={371}
          height={600}
          loading="lazy"
          className="animate-hover-float relative h-36 w-auto"
        />
      </div>
      <NextButton onClick={next}>Veja onde</NextButton>
    </>
  );
}

/* ---------- página 5 ---------- */

function Venue({ next }: PageProps) {
  return (
    <>
      <div className="flex flex-col items-center gap-3">
        <MapPin className="size-9 text-destructive" aria-hidden />
        <h1 className="title-capitol text-fire text-4xl">Espaço Gattai</h1>
      </div>
      <p className="text-xl leading-snug">
        R. Líbero Carnicelli, 199 – Bela Vista
        <br />
        Osasco – SP, 06060-190
      </p>
      <Divider />
      <div>
        <p className="title-capitol text-[clamp(1rem,5vw,1.5rem)] tracking-[0.04em] whitespace-nowrap text-gold-light">
          20 · Fevereiro · 2027
        </p>
        <p className="title-capitol mt-3 text-xl tracking-[0.14em] text-foreground">19:45 – 2h</p>
      </div>
      <div className="flex w-full flex-col gap-4">
        <a href={MAPS_URL} target="_blank" rel="noopener noreferrer" className="btn-capitol">
          <MapPin className="size-4 text-destructive" aria-hidden />
          Abrir no mapa
        </a>
        <NextButton onClick={next}>Traje &amp; Imersão</NextButton>
      </div>
    </>
  );
}

/* ---------- página 6 ---------- */

function DressCode({ next }: PageProps) {
  return (
    <>
      <Box
        tone="ember"
        title="Traje"
        icon={<Shirt className="size-8 text-destructive" strokeWidth={1.5} aria-hidden />}
      >
        <p className="text-balance">
          Venha inspirado no universo de Jogos Vorazes! Distritos, Capital ou{" "}
          <span className="whitespace-nowrap">do seu jeito.</span>
        </p>
        <p className="title-capitol mt-4 bg-[radial-gradient(ellipse_at_center,color-mix(in_oklab,var(--destructive)_22%,transparent),transparent_72%)] px-3 py-2.5 text-sm tracking-[0.12em] text-destructive [text-shadow:0_0_12px_color-mix(in_oklab,var(--destructive)_55%,transparent)]">
          (não venha de vermelho)
        </p>
      </Box>
      <Box
        tone="gold"
        title="Imersão"
        icon={<Clapperboard className="size-8 text-destructive" strokeWidth={1.5} aria-hidden />}
      >
        <p className="text-balance">Quer entrar no clima? Assista aos filmes.</p>
      </Box>
      <NextButton onClick={next}>Aviso</NextButton>
    </>
  );
}

/* ---------- página 7 ---------- */

function Warning({ next }: PageProps) {
  return (
    <>
      <p className="title-capitol text-base tracking-[0.16em] text-destructive">
        Recado muito importante
      </p>
      <Box
        tone="red"
        title="Não se atrase"
        titleClassName="text-[1.75rem]"
        icon={<Hourglass className="size-8 text-destructive" strokeWidth={1.5} aria-hidden />}
      >
        <p>
          Às 19:45 começa a Colheita, e a noite tem uma programação{" "}
          <span className="whitespace-nowrap">
            <em className="font-semibold text-gold-light">muito</em> específica.
          </span>
        </p>
        <p className="text-balance">
          Por isso, é extremamente <span className="whitespace-nowrap">importante ser pontual.</span>
        </p>
        <p>
          Caso contrário, perderá{" "}
          <span className="whitespace-nowrap">
            <strong className="font-bold text-ember uppercase underline decoration-2 underline-offset-4">
              muito
            </strong>{" "}
            da experiência.
          </span>
        </p>
      </Box>
      <NextButton onClick={next}>Sugestões</NextButton>
    </>
  );
}

/* ---------- página 8 ---------- */

function Parachute() {
  return (
    <span className="relative flex items-center justify-center">
      <span
        aria-hidden
        className="animate-glow-pulse absolute size-44 rounded-full bg-[radial-gradient(circle,var(--ember)_0%,var(--ember-deep)_40%,transparent_72%)] opacity-70 blur-xl"
      />
      <img
        src={parachute.url}
        alt=""
        width={498}
        height={700}
        loading="lazy"
        className="relative h-52 w-auto drop-shadow-[0_0_14px_var(--gold-light)]"
      />
    </span>
  );
}

function GiftCard({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div
      className={cn(
        "relative flex min-h-36 flex-col items-center justify-center gap-2 border border-primary/30 bg-linear-to-b from-card to-card/60 p-2.5 text-center shadow-[0_12px_25px_-22px_var(--primary)]",
        className,
      )}
    >
      <span
        aria-hidden
        className="absolute top-0 right-4 left-4 h-px bg-linear-to-r from-transparent via-primary/70 to-transparent"
      />
      {children}
    </div>
  );
}

function GiftImage({ src, alt, w, h }: { src: string; alt: string; w: number; h: number }) {
  return (
    <img
      src={src}
      alt={alt}
      width={w}
      height={h}
      loading="lazy"
      className="aspect-[4/3] w-full rounded-sm bg-paper object-contain p-1"
    />
  );
}

function Gifts({ next }: PageProps) {
  const [copied, setCopied] = useState(false);
  const copyPix = async () => {
    try {
      await navigator.clipboard.writeText(PIX_KEY);
    } catch {
      const el = document.createElement("textarea");
      el.value = PIX_KEY;
      document.body.appendChild(el);
      el.select();
      document.execCommand("copy");
      el.remove();
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2500);
  };
  const label = "title-capitol text-xs tracking-[0.1em] text-gold-light";

  return (
    <>
      <p className="text-2xl leading-snug">
        Caso queira, seguem algumas sugestões de presente para referência
      </p>
      <Dialog.Root>
        <Dialog.Trigger asChild>
          <button
            type="button"
            aria-label="Abrir sugestões de presente"
            className="group flex flex-col items-center gap-2 outline-hidden"
          >
            <span className="animate-hover-float block transition-transform group-active:scale-95">
              <Parachute />
            </span>
            <span className="title-capitol text-xs tracking-[0.2em] text-primary group-focus-visible:underline">
              Toque no paraquedas
            </span>
          </button>
        </Dialog.Trigger>
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-40 bg-background/35 backdrop-blur-sm data-[state=open]:animate-in data-[state=open]:fade-in" />
          <Dialog.Content className="fixed top-1/2 left-1/2 z-50 max-h-[86dvh] w-[calc(100%-2.5rem)] max-w-[370px] -translate-x-1/2 -translate-y-1/2 overflow-y-auto border border-primary/70 bg-popover p-5 pt-12 text-center text-popover-foreground outline outline-primary/15 outline-offset-4 shadow-[0_0_50px_-10px_var(--ember)] data-[state=open]:animate-in data-[state=open]:fade-in data-[state=open]:zoom-in-95">
            <Dialog.Close
              aria-label="Fechar"
              className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full border border-border text-primary hover:border-primary"
            >
              <X className="size-5" />
            </Dialog.Close>
            <Dialog.Title className="title-capitol mb-4 text-lg text-gold-light">
              Sugestões de presente
            </Dialog.Title>
            <Dialog.Description className="sr-only">
              Seis sugestões de presente para a Ágata
            </Dialog.Description>
            <div className="grid grid-cols-2 gap-3">
              <GiftCard>
                <GiftImage src={giftTops.url} alt="Roupas de cima" w={1310} h={1201} />
                <p className={cn(label, "flex flex-col gap-1")}>
                  <span>Top</span>
                  <span>Tamanho P</span>
                </p>
              </GiftCard>
              <GiftCard>
                <GiftImage src={giftBottoms.url} alt="Roupas de baixo" w={520} h={475} />
                <p className={cn(label, "flex flex-col gap-1")}>
                  <span>Bottom</span>
                  <span>Tamanho 36 a 38</span>
                </p>
              </GiftCard>
              <GiftCard>
                <GiftImage src={giftMakeup.url} alt="Maquiagens e perfumes" w={640} h={320} />
                <p className={label}>Maquiagens e perfumes</p>
              </GiftCard>
              <GiftCard>
                <GiftImage src={giftAccessories.url} alt="Bijuterias e bolsas" w={1774} h={887} />
                <p className={label}>Bijuterias e bolsas</p>
              </GiftCard>
              <GiftCard>
                <p className="text-lg leading-tight">
                  Ou o que você achar que combina comigo! <span aria-hidden>❤️</span>
                </p>
              </GiftCard>
              <GiftCard>
                <p className={label}>Pix</p>
                <button
                  type="button"
                  onClick={copyPix}
                  aria-label="Copiar chave Pix"
                  className="flex size-16 items-center justify-center rounded-full border border-destructive bg-background text-4xl shadow-[0_0_18px_-4px_var(--destructive)] transition-transform active:scale-90"
                >
                  <span aria-hidden>🌹</span>
                </button>
                <p className="text-sm leading-tight text-muted-foreground" aria-live="polite">
                  {copied ? (
                    <span className="inline-flex items-center gap-1 font-semibold text-gold-light">
                      <Check className="size-4" aria-hidden /> Chave copiada!
                    </span>
                  ) : (
                    "Toque na rosa para copiar"
                  )}
                </p>
              </GiftCard>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
      <p className="text-2xl leading-snug">
        <strong className="title-capitol text-fire text-xl">Maaas</strong>, o{" "}
        <strong className="font-bold text-gold-light italic">melhor</strong> presente para mim é a
        sua presença! <span aria-hidden>❤️✨</span>
      </p>
      <NextButton onClick={next}>Avançar</NextButton>
    </>
  );
}

/* ---------- página 9 ---------- */

function Rose({ next }: PageProps) {
  return (
    <>
      <div className="relative flex justify-center">
        <div
          aria-hidden
          className="animate-glow-pulse absolute top-4 size-48 rounded-full bg-[radial-gradient(circle,var(--foreground)_0%,transparent_70%)] opacity-25 blur-2xl"
        />
        <img
          src={rose.url}
          alt="Rosa branca do Presidente Snow"
          width={410}
          height={900}
          loading="lazy"
          className="relative h-[44dvh] max-h-96 w-auto drop-shadow-[0_0_24px_oklch(1_0_0/0.25)]"
        />
      </div>
      <p className="title-capitol text-gold text-2xl leading-snug">
        Que a sorte esteja sempre ao seu favor
      </p>
      <NextButton onClick={next}>Diga sim</NextButton>
    </>
  );
}

/* ---------- página 10 ---------- */

function Note({ n, children }: { n: number; children: ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-left font-serif text-lg font-normal">
      <span className="flex size-7 shrink-0 items-center justify-center rounded-full border border-primary text-primary">
        {n}
      </span>
      <span
        className="pt-0.5 leading-snug"
      >
        {children}
      </span>
    </li>
  );
}

function Rsvp() {
  const confirm = useServerFn(confirmPresence);
  const [name, setName] = useState("");
  const [trap, setTrap] = useState("");
  const [problem, setProblem] = useState<string | null>(null);
  const mutation = useMutation({
    mutationFn: confirm,
    onSuccess: (res) => {
      if (!res.ok) setProblem("Não foi possível confirmar agora. Tente de novo.");
    },
    onError: () => setProblem("Não foi possível confirmar agora. Tente de novo."),
  });
  const done = mutation.isSuccess && mutation.data.ok;

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = rsvpSchema.safeParse({ fullName: name, ...(trap ? { trap } : {}) });
    if (!parsed.success) {
      setProblem("Escreva seu nome e sobrenome.");
      return;
    }
    setProblem(null);
    window.open(whatsappConfirmationUrl(parsed.data.fullName), "_blank", "noopener,noreferrer");
    mutation.mutate({ data: parsed.data });
  };

  if (done) {
    return (
      <>
        <div className="flex size-20 items-center justify-center rounded-full border border-primary text-primary shadow-[0_0_30px_-6px_var(--ember)]">
          <Check className="size-10" aria-hidden />
        </div>
        <h1 className="title-capitol text-fire text-3xl">Presença confirmada</h1>
        <p className="text-2xl leading-snug">{name.trim()}, seu lugar nos jogos está garantido.</p>
        <p className="text-xl text-gold-light italic">Que a sorte esteja sempre ao seu favor.</p>
        <a href={CALENDAR_URL} target="_blank" rel="noopener noreferrer" className="btn-capitol">
          <CalendarPlus className="size-5" aria-hidden />
          Adicionar ao calendário
        </a>
      </>
    );
  }

  return (
    <>
      <div>
        <p className="title-capitol text-sm tracking-[0.22em] text-ember">Último chamado</p>
        <h1 className="title-capitol text-fire mt-3 text-3xl">Confirme sua presença</h1>
      </div>
      <div className="space-y-1 text-xl leading-snug">
        <p>Esse dia não será o mesmo sem você.</p>
        <p className="text-gold-light italic">Faça parte dessa noite inesquecível!</p>
      </div>
      <form onSubmit={submit} className="flex w-full flex-col gap-4" noValidate>
        <label htmlFor="rsvp-name" className="sr-only">
          Nome e sobrenome
        </label>
        <input
          id="rsvp-name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Nome e sobrenome"
          autoComplete="name"
          maxLength={120}
          className="h-14 w-full border border-input bg-card/70 px-4 text-center text-xl text-foreground outline-hidden placeholder:text-muted-foreground/70 focus:border-primary"
        />
        <input
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          className="hidden"
        />
        {problem && (
          <p role="alert" className="text-lg font-semibold text-destructive">
            {problem}
          </p>
        )}
        <button type="submit" disabled={mutation.isPending || !name.trim()} className="btn-capitol">
          {mutation.isPending ? "Confirmando..." : "Confirmar presença"}
        </button>
      </form>
      <ol className="flex w-full flex-col gap-3">
        <Note n={1}>
          Confirme até dia <span className="text-primary">10 de janeiro</span>
        </Note>
        <Note n={2}>
          Ao confirmar sua presença, você também confirma sua presença nos jogos
        </Note>
        <Note n={3}>
          Não se preocupe, os jogos serão coletivos
        </Note>
      </ol>
    </>
  );
}
