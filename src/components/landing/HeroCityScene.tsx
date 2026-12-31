import { CircleCheck, MapPin, ScanEye } from "lucide-react";

/**
 * Editorial city-street scene with overlaid civic markers and UI cards.
 * Pure SVG + HTML, so it stays sharp, fast and easy to theme.
 */
export function HeroCityScene() {
  return (
    <div className="relative">
      <div
        aria-hidden="true"
        className="absolute -inset-4 -z-10 rounded-[36px] bg-dotted opacity-70"
      />

      <div className="relative aspect-[8/7] w-full overflow-hidden rounded-2xl border border-line bg-[#edf2e7] shadow-lift">
        <svg
          viewBox="0 0 640 560"
          role="img"
          aria-label="Illustration of a city street with a pothole, a streetlight and a bus, marked with civic issue pins"
          className="absolute inset-0 h-full w-full"
          preserveAspectRatio="xMidYMid slice"
        >
          {/* Sky backdrop */}
          <rect width="640" height="560" fill="#EDF2E7" />
          <circle cx="516" cy="92" r="46" fill="#C7F36B" />
          <rect x="64" y="72" width="118" height="16" rx="8" fill="#FFFFFF" opacity="0.85" />
          <rect x="104" y="94" width="72" height="12" rx="6" fill="#FFFFFF" opacity="0.7" />
          <rect x="382" y="54" width="66" height="12" rx="6" fill="#FFFFFF" opacity="0.7" />

          {/* Distant skyline */}
          <g fill="#D3E0CF">
            <rect x="0" y="232" width="86" height="118" />
            <rect x="72" y="204" width="58" height="146" />
            <rect x="236" y="238" width="72" height="112" />
            <rect x="392" y="214" width="78" height="136" />
            <rect x="556" y="240" width="84" height="110" />
          </g>

          {/* Left tower */}
          <rect x="22" y="138" width="118" height="214" rx="6" fill="#123C32" />
          <g fill="#C7F36B">
            <rect x="38" y="158" width="18" height="24" rx="3" opacity="0.9" />
            <rect x="72" y="158" width="18" height="24" rx="3" opacity="0.55" />
            <rect x="106" y="158" width="18" height="24" rx="3" opacity="0.9" />
            <rect x="38" y="198" width="18" height="24" rx="3" opacity="0.55" />
            <rect x="72" y="198" width="18" height="24" rx="3" opacity="0.9" />
            <rect x="106" y="198" width="18" height="24" rx="3" opacity="0.55" />
            <rect x="38" y="238" width="18" height="24" rx="3" opacity="0.9" />
            <rect x="72" y="238" width="18" height="24" rx="3" opacity="0.55" />
            <rect x="106" y="238" width="18" height="24" rx="3" opacity="0.9" />
          </g>
          <rect x="66" y="308" width="34" height="44" rx="4" fill="#0C2A23" />

          {/* Centre-left building with shopfront */}
          <rect x="160" y="176" width="126" height="176" rx="6" fill="#F5F0E4" stroke="#D6DCCF" strokeWidth="2" />
          <g fill="#123C32" opacity="0.78">
            <rect x="178" y="196" width="22" height="28" rx="3" />
            <rect x="212" y="196" width="22" height="28" rx="3" />
            <rect x="246" y="196" width="22" height="28" rx="3" />
            <rect x="178" y="240" width="22" height="28" rx="3" />
            <rect x="212" y="240" width="22" height="28" rx="3" />
            <rect x="246" y="240" width="22" height="28" rx="3" />
          </g>
          <rect x="172" y="312" width="104" height="12" rx="3" fill="#C7F36B" />
          <rect x="180" y="328" width="40" height="24" rx="2" fill="#123C32" opacity="0.85" />
          <rect x="228" y="328" width="40" height="24" rx="2" fill="#123C32" opacity="0.55" />

          {/* Small shop */}
          <rect x="300" y="222" width="92" height="130" rx="6" fill="#2E5D4E" />
          <rect x="314" y="240" width="28" height="26" rx="3" fill="#F7F8F2" opacity="0.85" />
          <rect x="350" y="240" width="28" height="26" rx="3" fill="#C7F36B" opacity="0.9" />
          <rect x="312" y="314" width="68" height="12" rx="3" fill="#C7F36B" />
          <rect x="320" y="330" width="52" height="22" rx="2" fill="#123C32" />

          {/* Right tower */}
          <rect x="438" y="116" width="154" height="236" rx="6" fill="#1B4A3D" />
          <rect x="438" y="116" width="154" height="10" rx="4" fill="#123C32" />
          <g fill="#F7F8F2">
            <rect x="456" y="142" width="24" height="30" rx="3" opacity="0.9" />
            <rect x="492" y="142" width="24" height="30" rx="3" opacity="0.45" />
            <rect x="528" y="142" width="24" height="30" rx="3" opacity="0.9" />
            <rect x="456" y="188" width="24" height="30" rx="3" opacity="0.45" />
            <rect x="492" y="188" width="24" height="30" rx="3" opacity="0.9" />
            <rect x="528" y="188" width="24" height="30" rx="3" opacity="0.45" />
            <rect x="456" y="234" width="24" height="30" rx="3" opacity="0.9" />
            <rect x="492" y="234" width="24" height="30" rx="3" opacity="0.45" />
            <rect x="528" y="234" width="24" height="30" rx="3" opacity="0.9" />
          </g>
          <rect x="456" y="292" width="40" height="60" rx="3" fill="#123C32" />
          <rect x="508" y="292" width="64" height="16" rx="3" fill="#C7F36B" />

          {/* Trees */}
          <g>
            <rect x="588" y="286" width="8" height="58" rx="3" fill="#6B5B45" />
            <circle cx="592" cy="268" r="32" fill="#2F6B52" />
            <circle cx="568" cy="284" r="22" fill="#3F7D60" />
            <circle cx="614" cy="282" r="20" fill="#3F7D60" />
          </g>
          <g>
            <rect x="146" y="300" width="5" height="42" rx="2" fill="#6B5B45" />
            <circle cx="148" cy="290" r="20" fill="#3F7D60" />
            <circle cx="134" cy="300" r="13" fill="#2F6B52" />
          </g>

          {/* Sidewalk */}
          <rect x="0" y="340" width="640" height="30" fill="#E3E9DC" />
          <rect x="0" y="340" width="640" height="4" fill="#D3DCCB" />

          {/* Road */}
          <rect x="0" y="370" width="640" height="190" fill="#2B3732" />
          <rect x="0" y="370" width="640" height="6" fill="#3B4B44" />
          <line
            x1="0"
            y1="458"
            x2="640"
            y2="458"
            stroke="#F7F8F2"
            strokeWidth="6"
            strokeDasharray="28 28"
            opacity="0.45"
          />

          {/* Pothole */}
          <ellipse cx="330" cy="426" rx="40" ry="13" fill="#17221E" />
          <ellipse cx="330" cy="423" rx="29" ry="8" fill="#0F1916" />
          <path
            d="M362 432 l16 7 M298 432 l-14 6"
            stroke="#17221E"
            strokeWidth="3"
            strokeLinecap="round"
          />

          {/* Streetlight */}
          <rect x="86" y="244" width="7" height="140" rx="3" fill="#17221E" />
          <path
            d="M90 248 Q90 224 118 224 L140 224"
            fill="none"
            stroke="#17221E"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <rect x="132" y="220" width="26" height="10" rx="5" fill="#17221E" />
          <circle cx="145" cy="238" r="30" fill="#C7F36B" opacity="0.22" />
          <circle cx="145" cy="234" r="6" fill="#C7F36B" />

          {/* Bus */}
          <g>
            <rect x="452" y="388" width="150" height="68" rx="14" fill="#C7F36B" />
            <rect x="464" y="400" width="48" height="24" rx="5" fill="#123C32" />
            <rect x="518" y="400" width="32" height="24" rx="5" fill="#123C32" opacity="0.8" />
            <rect x="558" y="400" width="32" height="24" rx="5" fill="#123C32" />
            <rect x="452" y="438" width="150" height="7" fill="#123C32" opacity="0.25" />
            <circle cx="484" cy="460" r="13" fill="#17221E" />
            <circle cx="484" cy="460" r="5" fill="#F7F8F2" />
            <circle cx="572" cy="460" r="13" fill="#17221E" />
            <circle cx="572" cy="460" r="5" fill="#F7F8F2" />
          </g>

          {/* Cyclist */}
          <g>
            <circle cx="188" cy="446" r="15" fill="none" stroke="#17221E" strokeWidth="4" />
            <circle cx="232" cy="446" r="15" fill="none" stroke="#17221E" strokeWidth="4" />
            <path
              d="M188 446 L206 424 L226 446 M206 424 L218 424 M218 424 L232 446"
              fill="none"
              stroke="#C7F36B"
              strokeWidth="4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="208" cy="404" r="7" fill="#123C32" />
            <path
              d="M208 411 L204 428 L216 430"
              fill="none"
              stroke="#123C32"
              strokeWidth="6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>

          {/* Pedestrians on the sidewalk */}
          <g>
            <circle cx="286" cy="330" r="6" fill="#17221E" />
            <rect x="280" y="337" width="12" height="22" rx="5" fill="#123C32" />
            <rect x="281" y="357" width="4" height="13" rx="2" fill="#17221E" />
            <rect x="287" y="357" width="4" height="13" rx="2" fill="#17221E" />
          </g>
          <g>
            <circle cx="410" cy="328" r="6" fill="#17221E" />
            <rect x="404" y="335" width="12" height="23" rx="5" fill="#C7F36B" />
            <rect x="405" y="356" width="4" height="14" rx="2" fill="#17221E" />
            <rect x="411" y="356" width="4" height="14" rx="2" fill="#17221E" />
          </g>
        </svg>

        {/* Location chip */}
        <div className="absolute left-3 top-3 flex items-center gap-1.5 rounded-full border border-line bg-surface/95 px-3 py-1.5 text-[11px] font-bold text-ink shadow-card backdrop-blur-sm sm:left-5 sm:top-5 sm:text-xs">
          <MapPin className="size-3.5 text-brand" aria-hidden="true" />
          MG Road · Ward 12
        </div>

        {/* Issue pin over the pothole */}
        <div
          aria-hidden="true"
          className="absolute left-[42%] top-[60%] flex size-8 -translate-x-1/2 -translate-y-full items-center justify-center rounded-full rounded-bl-none bg-brand text-accent shadow-lift sm:size-9"
          style={{ transform: "translate(-50%, -100%) rotate(-45deg)" }}
        >
          <ScanEye className="size-4" style={{ transform: "rotate(45deg)" }} />
        </div>

        {/* Resolved marker near the streetlight */}
        <div
          aria-hidden="true"
          className="absolute left-[22%] top-[47%] flex size-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-surface bg-success text-white shadow-lift"
        >
          <CircleCheck className="size-3.5" />
        </div>

        {/* Floating issue-report card */}
        <div className="absolute bottom-3 left-3 w-[62%] max-w-[240px] rounded-xl border border-line bg-surface/95 p-3 shadow-lift backdrop-blur-sm sm:bottom-5 sm:left-5 sm:p-3.5">
          <div className="flex items-start gap-2.5">
            <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-warning-soft text-warning">
              <ScanEye className="size-4" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                Issue report
              </p>
              <p className="truncate text-[13px] font-bold text-ink sm:text-sm">
                Pothole on MG Road
              </p>
              <p className="mt-0.5 text-[11px] text-muted">
                Reported 2 min ago · 14 supporters
              </p>
            </div>
          </div>
        </div>

        {/* Resolved issue indicator */}
        <div className="absolute right-3 top-14 flex items-center gap-2 rounded-xl border border-line bg-surface/95 px-3 py-2 shadow-lift backdrop-blur-sm sm:right-5 sm:top-16">
          <span className="flex size-7 items-center justify-center rounded-full bg-success-soft text-success">
            <CircleCheck className="size-4" aria-hidden="true" />
          </span>
          <div>
            <p className="text-[12px] font-bold leading-tight text-ink sm:text-[13px]">
              Streetlight fixed
            </p>
            <p className="text-[11px] leading-tight text-muted">
              Resolved in 3 days
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
