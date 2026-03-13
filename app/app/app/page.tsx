export default function ApexAthletePortalPreview() {
  const shell = "rounded-[28px] border border-gray-200 bg-white shadow-xl";
  const panel = "rounded-[24px] border border-gray-200 bg-white";
  const label = "text-[11px] uppercase tracking-[0.22em] text-[#00D9E8]";
  const valueCard = "rounded-xl border border-gray-200 bg-white p-3";
  const input = "w-full rounded-2xl border border-gray-300 bg-white px-4 py-3 text-sm text-gray-900 placeholder:text-gray-400 outline-none focus:border-[#00D9E8]";

  const navItems = ["Dashboard", "Athletes", "Testing", "Reports", "Admin"];
  const profileStats = [
    ["Height", "5'6\""],
    ["Weight", "138 lb"],
    ["Status", "Cleared"],
    ["Last Test", "Mar 2026"],
  ];
  const indexScores = [
    ["Power", 88],
    ["Speed", 90],
    ["Arm", 84],
    ["Movement", 86],
    ["Grip", 91],
  ];
  const intakeFields = [
    ["First Name", "Emma"],
    ["Last Name", "Rodriguez"],
    ["Email", "athlete@email.com"],
    ["Grad Year", "2028"],
    ["Primary Position", "SS"],
    ["Secondary Position", "OF"],
    ["Bats", "Left"],
    ["Throws", "Right"],
  ];
  const metrics = [
    ["Concentric Jump", "27.8 in"],
    ["Drop Jump RSI", "1.92"],
    ["10-5 Hop", "2.88 sec"],
    ["20 Yard Sprint", "3.12 sec"],
    ["Exit Velocity", "74 mph"],
    ["Home to First", "2.97 sec"],
    ["Grip Strength (Right)", "97 lb"],
    ["Grip Strength (Left)", "92 lb"],
    ["Prone ISO Y", "182 N"],
    ["Prone ISO I", "176 N"],
  ];
  const eventStats = [
    ["Checked In", "42"],
    ["Testing", "6"],
    ["Complete", "19"],
    ["Waiting", "17"],
  ];
  const queue = [
    ["Emma Rodriguez", "2028 • SS / OF", "Ready"],
    ["Maya Thompson", "2027 • C / UTL", "Waiting"],
    ["Jade Kim", "2029 • P / 1B", "Testing"],
    ["Ava Nelson", "2028 • OF", "Ready"],
  ];

  return (
    <div className="min-h-screen bg-[#F4F6F8] px-4 py-6 text-gray-900 md:px-6">
      <div className="mx-auto max-w-7xl">
        <div className={`${shell} overflow-hidden`}>
          <header className="border-b border-gray-200 bg-white px-6 py-5 md:px-8">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-black text-lg font-semibold text-white">
                  A
                </div>
                <div>
                  <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">Apex Athlete Portal</h1>
                  <p className="mt-1 text-sm text-gray-500">Athlete intake • combine testing • performance analytics</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 text-sm">
                {navItems.map((item, i) => (
                  <button
                    key={item}
                    className={`rounded-full px-4 py-2 transition ${
                      i === 0
                        ? 'bg-[#00D9E8] text-black font-semibold'
                        : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>
            </div>
          </header>

          <div className="grid gap-6 p-6 md:p-8 xl:grid-cols-[1.3fr_0.7fr]">
            <section className="space-y-6">
              <div className={`${panel} p-6`}>
                <p className={label}>Featured Athlete</p>
                <div className="mt-3 flex flex-wrap items-center gap-3">
                  <h2 className="text-3xl font-semibold">Emma Rodriguez</h2>
                  <span className="rounded-full bg-[#00D9E8] px-3 py-1 text-xs font-semibold text-black">
                    Active Profile
                  </span>
                </div>
                <p className="mt-2 text-sm text-gray-500">2028 • SS / OF • Bats L / Throws R • Liberty HS</p>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {profileStats.map(([k, v]) => (
                    <div key={k} className={valueCard}>
                      <p className="text-xs text-gray-400">{k}</p>
                      <p className="mt-1 font-semibold text-gray-900">{v}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${panel} p-6`}>
                <div className="mb-5 flex items-center justify-between">
                  <div>
                    <p className={label}>Apex Performance Index</p>
                    <h3 className="mt-1 text-xl font-semibold">Athlete Snapshot</h3>
                  </div>
                  <div className="rounded-xl bg-[#00D9E8] px-5 py-3 text-center text-black">
                    <p className="text-xs uppercase">Score</p>
                    <p className="text-2xl font-bold">92</p>
                  </div>
                </div>

                <div className="grid gap-4 lg:grid-cols-2">
                  <div className="space-y-4">
                    {indexScores.map(([name, val]) => (
                      <div key={name}>
                        <div className="mb-1 flex justify-between text-sm">
                          <span className="text-gray-600">{name}</span>
                          <span className="font-semibold text-[#00A8B5]">{val}</span>
                        </div>
                        <div className="h-2 rounded-full bg-gray-200">
                          <div className="h-2 rounded-full bg-[#00D9E8]" style={{ width: `${val}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      ["Exit Velo", "74", "mph"],
                      ["20 Yard", "3.12", "sec"],
                      ["Grip R", "97", "lb"],
                      ["Grip L", "92", "lb"],
                    ].map(([name, num, unit]) => (
                      <div key={name} className="rounded-2xl border border-gray-200 bg-[#F9FAFB] p-4 text-center">
                        <p className="text-xs uppercase tracking-[0.18em] text-gray-400">{name}</p>
                        <p className="mt-2 text-3xl font-bold text-gray-900">{num}</p>
                        <p className="text-sm font-medium text-[#00A8B5]">{unit}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid gap-6 lg:grid-cols-2">
                <div className={`${panel} p-6`}>
                  <div className="mb-4 flex items-center justify-between">
                    <div>
                      <p className={label}>Athlete Intake</p>
                      <h3 className="text-lg font-semibold">Profile Setup</h3>
                    </div>
                    <button className="rounded-lg bg-[#00D9E8] px-4 py-2 text-sm font-semibold text-black">Save</button>
                  </div>

                  <div className="grid gap-4 md:grid-cols-2">
                    {intakeFields.map(([field, value]) => (
                      <div key={field}>
                        <p className="mb-1 text-xs text-gray-500">{field}</p>
                        <input className={input} placeholder={value} readOnly />
                      </div>
                    ))}
                  </div>
                </div>

                <div className={`${panel} p-6`}>
                  <p className={label}>Testing Entry</p>
                  <h3 className="mb-4 text-lg font-semibold">Combine Metrics</h3>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {metrics.map(([metric, score]) => (
                      <div key={metric} className={valueCard}>
                        <p className="text-xs text-gray-500">{metric}</p>
                        <p className="text-lg font-bold text-gray-900">{score}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            <aside className="space-y-6">
              <div className={`${panel} p-6`}>
                <p className={label}>Event Overview</p>
                <h3 className="mb-4 mt-1 text-lg font-semibold">Today's Combine</h3>
                <div className="grid grid-cols-2 gap-3">
                  {eventStats.map(([k, v]) => (
                    <div key={k} className={valueCard}>
                      <p className="text-xs text-gray-400">{k}</p>
                      <p className="text-xl font-bold text-gray-900">{v}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className={`${panel} p-6`}>
                <p className={label}>Athlete Queue</p>
                <h3 className="mb-4 mt-1 text-lg font-semibold">Staff Workflow</h3>
                <div className="space-y-3">
                  {queue.map(([name, detail, status]) => (
                    <div key={name} className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-3">
                      <div>
                        <p className="font-semibold text-gray-900">{name}</p>
                        <p className="text-sm text-gray-500">{detail}</p>
                      </div>
                      <span className="rounded px-2 py-1 text-xs font-semibold text-black bg-[#00D9E8]">
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
