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
            {/* カード本体 */}
            <div className="relative overflow-hidden rounded-2xl bg-[linear-gradient(180deg,#21080d,#0f0608)] p-5 text-zinc-100 shadow-[0_25px_90px_rgba(0,0,0,0.75)]">
              {/* 控えめグロー（赤を弱める） */}
              <div className="pointer-events-none absolute inset-0 opacity-30">
                <div className="absolute -top-28 left-1/2 h-80 w-80 -translate-x-1/2 rounded-full bg-white/10 blur-3xl" />
                <div className="absolute -bottom-28 left-10 h-80 w-80 rounded-full bg-black/40 blur-3xl" />
              </div>

              {/* 紙ノイズ */}
              <div
                className="pointer-events-none absolute inset-0 opacity-[0.08]"
                style={{
                  backgroundImage:
                    "radial-gradient(circle at 15% 20%, rgba(255,255,255,0.08), transparent 42%), radial-gradient(circle at 80% 85%, rgba(0,0,0,0.5), transparent 50%)",
                  mixBlendMode: "overlay",
                }}
              />

              {/* 走査線 */}
              <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background:repeating-linear-gradient(180deg,rgba(0,0,0,0.85)_0px,rgba(0,0,0,0.85)_1px,transparent_4px,transparent_10px)]" />

              {/* 上部バー（身分証っぽい見出し帯） */}
              <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
                <div className="inline-flex rounded-sm border border-white/15 bg-black/35 px-3 py-1 text-[11px] font-semibold tracking-[0.25em] text-zinc-100">
                  {labelTop}
                </div>

                <div className="flex items-center gap-3">
                  <span className="text-[10px] tracking-[0.22em] text-zinc-300/70">
                    AUTHORIZED
                  </span>
                  {/* 小さいホログラム風 */}
                  <span className="h-3 w-10 rounded-full border border-white/10 bg-white/5 shadow-[0_0_18px_rgba(255,255,255,0.07)]" />
                </div>
              </div>

              {/* 学校名 */}
              <div className="relative mt-3 border-b border-white/10 pb-3">
                <div className="text-center text-[17px] font-extrabold tracking-[0.18em] text-zinc-100/90">
                  {school}
                </div>
                <div className="mt-1 text-center text-[10px] tracking-[0.22em] text-zinc-300/60">
                  IDENTIFICATION CARD
                </div>
              </div>

              {/* 中身 */}
              <div className="relative mt-4 grid gap-4 sm:grid-cols-[170px,1fr]">
                {/* 写真枠（LINE初期アイコン風・証明写真レイアウト） */}
                <div className="relative">
                  <div className="rounded-md border border-black bg-black/25 p-2">
                    <div className="relative aspect-[3/4] overflow-hidden rounded-sm border border-white/15 bg-gradient-to-b from-zinc-700/30 to-zinc-950/70">
                      {/* シルエット（中央） */}
                      <div className="absolute inset-0 grid place-items-center">
                        <div className="relative h-24 w-24 -translate-y-1">
                          <div className="mx-auto h-12 w-12 rounded-full bg-zinc-200/55" />
                          <div className="mx-auto mt-2 h-12 w-16 rounded-b-full bg-zinc-200/45" />
                        </div>
                      </div>

                      {/* ノイズ */}
                      <div
                        className="pointer-events-none absolute inset-0 opacity-[0.08]"
                        style={{
                          backgroundImage:
                            "radial-gradient(circle at 30% 25%, rgba(255,255,255,0.14), transparent 45%), radial-gradient(circle at 70% 80%, rgba(0,0,0,0.65), transparent 50%)",
                          mixBlendMode: "overlay",
                        }}
                      />

                      {/* CRT走査線（写真内だけ） */}
                      <div className="pointer-events-none absolute inset-0 opacity-[0.05] [background:repeating-linear-gradient(180deg,rgba(0,0,0,0.85)_0px,rgba(0,0,0,0.85)_1px,transparent_3px,transparent_6px)]" />
                    </div>

                    <div className="mt-2 flex items-center justify-between">
                      <span className="text-[9px] tracking-[0.25em] text-zinc-300/60">
                        PHOTO
                      </span>
                      <span className="text-[9px] tracking-[0.25em] text-zinc-300/60">
                        {studentId ? `ID ${studentId}` : "ID"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* 情報（帳票レイアウト強化） */}
                <div className="space-y-2">
                  <Field label="NAME" value={name} />
                  <Field label="AGE" value={year} />
                  <Field label="ISSUED" value={issueDate} />

                  {/* PROFILE（枠を“フォーム”っぽく） */}
                  {Array.isArray(personal) && personal.length > 0 ? (
                    <div className="mt-3 rounded-md  bg-black/18">
                      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
                        <div className="text-[10px] tracking-[0.22em] text-zinc-300/70">
                          PROFILE
                        </div>
                        <div className="text-[10px] tracking-[0.22em] text-zinc-300/50">
                          SECTION A
                        </div>
                      </div>

                      <div className="px-3 py-3">
                        <div className="space-y-2">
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
                    </div>
                  ) : null}

                  {/* NOTES */}
                  {Array.isArray(notes) && notes.length > 0 ? (
                    <div className="mt-3 rounded-md  bg-black/18">
                      <div className="flex items-center justify-between border-b border-white/10 px-3 py-2">
                        <div className="text-[10px] tracking-[0.22em] text-zinc-300/70">
                          NOTES
                        </div>
                        <div className="text-[10px] tracking-[0.22em] text-zinc-300/50">
                          SECTION B
                        </div>
                      </div>

                      <ul className="px-3 py-3 text-[12px] text-zinc-200/85">
                        {notes.slice(0, 4).map((n, i) => (
                          <li key={i} className="flex gap-2">
                            <span className="mt-[6px] h-1 w-1 rounded-full bg-white/35" />
                            <span className="leading-relaxed">{n}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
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
    <div
      className={`grid ${dense ? "grid-cols-[80px,1fr]" : "grid-cols-[110px,1fr]"
        } gap-3`}
    >
      <div className="text-[10px] tracking-[0.22em] text-zinc-300/70">
        {label}
      </div>
      <div className="border-b border-white/15 pb-[2px] text-[13px] text-zinc-100">
        {value}
      </div>
    </div>
  );
}
