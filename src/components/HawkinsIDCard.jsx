export default function HawkinsIDCard({ profile }) {
  const card = profile?.idCard ?? {};

  const {
    school = "HAWKINS HIGH SCHOOL",
    labelTop = "STUDENT I.D.",
    name = "Your Name",
    studentId = "00000",
    year = "1983 / 1984",
    issueDate = "1983-09",
    notes = [],
    signature = "",
    personal = [],
  } = card;

  return (
    <section className="mt-8">
      <div className="mx-auto max-w-6xl">
        <div className="mx-auto max-w-3xl">
          <div className="relative">
            {/* カード本体（ダークレッド寄り） */}
            <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#2a0b10,#12070a)] p-5 text-zinc-100 shadow-[0_25px_90px_rgba(0,0,0,0.75)]">
              {/* 赤いグロー（背景と統一） */}
              <div className="pointer-events-none absolute inset-0 opacity-40">
                <div className="absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-red-600/25 blur-3xl" />
                <div className="absolute -bottom-28 left-10 h-80 w-80 rounded-full bg-red-900/20 blur-3xl" />
              </div>

              {/* 紙ノイズ */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.09]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 15% 20%, rgba(255,255,255,0.08), transparent 42%), radial-gradient(circle at 80% 85%, rgba(0,0,0,0.45), transparent 50%)",
                  mixBlendMode: "overlay",
                }}
              />
              {/* 走査線 */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.06] [background:repeating-linear-gradient(180deg,rgba(0,0,0,0.9)_0px,rgba(0,0,0,0.9)_1px,transparent_4px,transparent_9px)]" />

              {/* 上部 */}
              <div className="relative flex items-center justify-between">
                <div className="inline-flex rounded-sm border border-red-500/35 bg-black/35 px-3 py-1 text-[11px] font-semibold tracking-[0.25em] text-zinc-100 shadow-[0_0_18px_rgba(255,0,60,0.12)]">
                  {labelTop}
                </div>
                <div className="text-[10px] tracking-[0.22em] text-zinc-300/70">
                  AUTHORIZED
                </div>
              </div>

              {/* 学校名（暗めの赤×くすみ） */}
              <div className="relative mt-3 border-y border-white/10 py-2">
                <div className="text-center text-[17px] font-extrabold tracking-[0.18em] text-red-200/85">
                  {school}
                </div>
              </div>

              {/* 中身 */}
              <div className="relative mt-4 grid gap-4 sm:grid-cols-[150px,1fr]">
                {/* 写真 */}
                <div className="relative">
                  <div className="aspect-[3/4] overflow-hidden rounded-md border border-white/10 bg-black/30">
                    <img
                      src="src\assets\MyPic.jpeg"
                      alt={`${name} profile`}
                      className="h-full w-full object-cover opacity-90"
                    />
                  </div>
                  <div className="pointer-events-none absolute inset-0 rounded-md ring-1 ring-red-500/10" />
                </div>

                {/* 情報 */}
                <div className="space-y-2">
                  <Field label="NAME" value={name} />
                  <Field label="STUDENT I.D." value={studentId} />
                  <Field label="YEAR" value={year} />
                  <Field label="ISSUE DATE" value={issueDate} />

                  {/* ✅ STATUS を廃止 → PERSONAL に */}
                  {Array.isArray(personal) && personal.length > 0 ? (
                    <div className="mt-3 rounded-md border border-white/10 bg-black/25 p-3">
                      <div className="text-[10px] tracking-[0.22em] text-zinc-300/70">
                        PROFILE
                      </div>
                      <div className="mt-2 space-y-2">
                        {personal.slice(0, 4).map((p, i) => (
                          <Field
                            key={i}
                            label={p?.label ?? "INFO"}
                            value={p?.value ?? ""}
                            dense
                          />
                        ))}
                      </div>
                    </div>
                  ) : null}

                  {Array.isArray(notes) && notes.length > 0 ? (
                    <div className="mt-3 rounded-md border border-white/10 bg-black/25 p-3">
                      <div className="text-[10px] tracking-[0.22em] text-zinc-300/70">
                        NOTES
                      </div>
                      <ul className="mt-2 list-disc space-y-1 pl-5 text-[12px] text-zinc-200/85">
                        {notes.slice(0, 4).map((n, i) => (
                          <li key={i}>{n}</li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </div>
              </div>

              {/* 下部 */}
              <div className="relative mt-4 grid grid-cols-[1fr,120px] items-end gap-4">
                {/* サイン */}
                <div>
                  <div className="text-[10px] tracking-[0.22em] text-zinc-300/70">
                    SIGNATURE
                  </div>
                  <div className="mt-1 border-b border-white/15 pb-1 text-[18px] italic text-zinc-100">
                    {signature || "—"}
                  </div>
                </div>

                {/* スタンプ（暗赤） */}
                <div className="relative h-20">
                  <div className="absolute inset-0 rotate-[-12deg] rounded-full border-2 border-red-500/35 bg-red-500/5" />
                  <div className="absolute inset-0 grid place-items-center rotate-[-12deg] text-[10px] font-bold tracking-[0.18em] text-red-200/60">
                    VERIFIED
                    <span className="block text-[9px] tracking-[0.12em]">
                      HAWKINS
                    </span>
                  </div>
                </div>
              </div>

              {/* フッター */}
              <div className="relative mt-3 flex justify-between text-[10px] tracking-[0.22em] text-zinc-400/70">
                <span>PROPERTY OF SCHOOL</span>
                <span>DO NOT DUPLICATE</span>
              </div>
            </div>

            <div className="pointer-events-none absolute inset-0 -rotate-[0.4deg]" />
          </div>
        </div>
      </div>
    </section>
  );
}

function Field({ label, value, dense = false }) {
  return (
    <div className={`grid ${dense ? "grid-cols-[70px,1fr]" : "grid-cols-[110px,1fr]"} gap-3`}>
      <div className="text-[10px] tracking-[0.22em] text-zinc-300/70">
        {label}
      </div>
      <div className="border-b border-white/15 pb-[2px] text-[13px] text-zinc-100">
        {value}
      </div>
    </div>
  );
}
