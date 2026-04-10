import { useEffect, useRef, useState } from "react";

const navItems = ["首页", "实时特价", "我的订阅", "帮助中心"];

const airlineOptions = ["中国国航", "东方航空", "南方航空", "海南航空", "厦门航空"];

const flightDeals = [
  {
    tag: "历史低价",
    route: "上海浦东 PVG -> 大阪关西 KIX",
    depart: "07:20",
    arrive: "10:55",
    airline: "春秋航空",
    duration: "2h35m",
    logo: "9C",
    policy: ["不可退改", "含20kg托运"],
    originalPrice: 2399,
    dealPrice: 1299,
    savingText: "省 ¥1100",
  },
  {
    tag: "周末快闪",
    route: "北京首都 PEK -> 新加坡 SIN",
    depart: "13:45",
    arrive: "20:15",
    airline: "国航",
    duration: "6h30m",
    logo: "CA",
    policy: ["起飞前24小时可改", "含23kg托运"],
    originalPrice: 3290,
    dealPrice: 1980,
    savingText: "低至 6 折",
  },
  {
    tag: "大促最后一天",
    route: "广州白云 CAN -> 曼谷 BKK",
    depart: "09:30",
    arrive: "11:50",
    airline: "南方航空",
    duration: "2h20m",
    logo: "CZ",
    policy: ["免费改签1次", "含20kg托运"],
    originalPrice: 1999,
    dealPrice: 999,
    savingText: "省 ¥1000",
  },
  {
    tag: "限量放票",
    route: "深圳宝安 SZX -> 首尔仁川 ICN",
    depart: "22:10",
    arrive: "02:15+1",
    airline: "海南航空",
    duration: "4h05m",
    logo: "HU",
    policy: ["不可退票", "手提7kg + 托运15kg"],
    originalPrice: 2680,
    dealPrice: 1560,
    savingText: "低至 5.8 折",
  },
  {
    tag: "App专享价",
    route: "杭州萧山 HGH -> 吉隆坡 KUL",
    depart: "15:05",
    arrive: "20:35",
    airline: "厦门航空",
    duration: "5h30m",
    logo: "MF",
    policy: ["退票手续费 ¥200 起", "含20kg托运"],
    originalPrice: 2899,
    dealPrice: 1499,
    savingText: "省 ¥1400",
  },
];

export default function App() {
  const [showSubscribeToast, setShowSubscribeToast] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const toastTimerRef = useRef(null);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    setShowSubscribeToast(true);
    toastTimerRef.current = window.setTimeout(() => {
      setShowSubscribeToast(false);
      toastTimerRef.current = null;
    }, 2200);
  };

  const handleBookNow = () => {
    setShowBookingModal(true);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
        <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-10">
            <a href="#" className="text-2xl font-bold tracking-tight text-blue-600">
              特惠飞
            </a>
            <ul className="hidden items-center gap-7 md:flex">
              {navItems.map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm font-medium text-slate-700 transition hover:text-blue-600">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98]">
            登录/注册
          </button>
        </nav>
      </header>

      <section className="relative pb-20">
        <div className="relative h-[360px] overflow-hidden sm:h-[430px]">
          <img
            src="https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=80"
            alt="蓝天与旅行场景"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-900/55" />
          <div className="absolute inset-0">
            <div className="mx-auto flex h-full w-full max-w-7xl items-center px-4 sm:px-6 lg:px-8">
              <div className="max-w-3xl text-white">
                <h1 className="text-3xl font-bold leading-tight sm:text-5xl">发现全网隐藏的特价机票</h1>
                <p className="mt-4 text-sm text-slate-100 sm:text-lg">
                  聚合各大航司优惠，规则再复杂我们帮您算清
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="pointer-events-none absolute inset-x-0 bottom-0 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="pointer-events-auto -mb-10 rounded-2xl border border-slate-200 bg-white p-4 shadow-2xl sm:p-5">
            <form className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-6">
              <label className="flex flex-col gap-1 xl:col-span-1">
                <span className="text-xs font-semibold text-slate-500">出发地</span>
                <input
                  type="text"
                  placeholder="例如：上海"
                  className="h-11 rounded-lg border border-slate-300 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </label>
              <label className="flex flex-col gap-1 xl:col-span-1">
                <span className="text-xs font-semibold text-slate-500">目的地</span>
                <input
                  type="text"
                  placeholder="例如：东京"
                  className="h-11 rounded-lg border border-slate-300 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </label>
              <label className="flex flex-col gap-1 xl:col-span-1">
                <span className="text-xs font-semibold text-slate-500">行程类型</span>
                <select className="h-11 rounded-lg border border-slate-300 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                  <option>单程</option>
                  <option>往返</option>
                </select>
              </label>
              <label className="flex flex-col gap-1 xl:col-span-1">
                <span className="text-xs font-semibold text-slate-500">日期选择</span>
                <input
                  type="date"
                  className="h-11 rounded-lg border border-slate-300 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </label>
              <label className="flex flex-col gap-1 xl:col-span-1">
                <span className="text-xs font-semibold text-slate-500">乘客人数</span>
                <select className="h-11 rounded-lg border border-slate-300 px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100">
                  <option>1 位成人</option>
                  <option>2 位成人</option>
                  <option>2 成人 1 儿童</option>
                  <option>家庭出行 (4 人)</option>
                </select>
              </label>
              <div className="flex items-end xl:col-span-1">
                <button
                  type="button"
                  className="h-11 w-full rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98]"
                >
                  搜索特价
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      <main className="mx-auto grid w-full max-w-7xl grid-cols-1 gap-6 px-4 pb-10 pt-6 sm:px-6 lg:grid-cols-12 lg:px-8">
        <aside className="hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md lg:col-span-3 lg:block">
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">筛选条件</h2>
            <button className="text-xs font-medium text-blue-600 hover:text-blue-700">重置</button>
          </div>

          <div className="space-y-6">
            <section>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-700">预算范围</h3>
                <span className="text-xs text-slate-500">¥500 - ¥2500</span>
              </div>
              <input type="range" min="500" max="6000" defaultValue="2500" className="w-full accent-blue-600" />
              <div className="mt-2 flex justify-between text-xs text-slate-400">
                <span>¥500</span>
                <span>¥6000+</span>
              </div>
            </section>

            <section>
              <h3 className="mb-2 text-sm font-semibold text-slate-700">经停偏好</h3>
              <div className="space-y-2">
                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                  <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-slate-300 text-blue-600" />
                  <span>仅看直飞</span>
                </label>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                  <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600" />
                  <span>接受 1 次转机</span>
                </label>
              </div>
            </section>

            <section>
              <h3 className="mb-2 text-sm font-semibold text-slate-700">行李规则</h3>
              <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-slate-300 text-blue-600" />
                <span>仅看包含免费托运行李</span>
              </label>
            </section>

            <section>
              <h3 className="mb-2 text-sm font-semibold text-slate-700">航司选择</h3>
              <div className="space-y-2">
                {airlineOptions.map((airline) => (
                  <label key={airline} className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                    <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600" />
                    <span>{airline}</span>
                  </label>
                ))}
              </div>
            </section>
          </div>
        </aside>

        <section className="space-y-4 lg:col-span-9">
          <article className="rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-sky-50 p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md sm:p-5">
            <h2 className="text-lg font-bold text-slate-900">没找到合适的机票？开启降价提醒！</h2>
            <p className="mt-1 text-sm text-slate-600">输入目标航线和理想价格，系统将在降价时第一时间通知你。</p>
            <form onSubmit={handleSubscribe} className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-slate-500">目标航线</span>
                <input
                  type="text"
                  placeholder="例如：北京-东京"
                  className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-semibold text-slate-500">期望价格</span>
                <input
                  type="text"
                  placeholder="例如：低于 ¥1500"
                  className="h-11 rounded-lg border border-slate-300 bg-white px-3 text-sm text-slate-700 outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </label>
              <div className="flex items-end">
                <button
                  type="submit"
                  className="h-11 w-full rounded-lg bg-blue-600 px-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98]"
                >
                  开启微信/邮件提醒
                </button>
              </div>
            </form>
          </article>

          <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-md">
            <h2 className="text-lg font-semibold text-slate-900">今日特价列表</h2>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowMobileFilters(true)}
                className="rounded-md border border-slate-200 px-3 py-1.5 text-sm text-slate-600 transition-all duration-300 hover:border-blue-200 hover:text-blue-600 lg:hidden"
              >
                筛选
              </button>
              <button className="rounded-md border border-slate-200 px-3 py-1.5 text-sm text-slate-600 transition-all duration-300 hover:border-blue-200 hover:text-blue-600">
                按价格排序
              </button>
            </div>
          </div>

          {flightDeals.map((flight) => (
            <article
              key={`${flight.route}-${flight.dealPrice}`}
              className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-semibold text-rose-700">
                  {flight.tag}
                </span>
                <span className="text-xs text-slate-400">余票紧张 · 建议尽快下单</span>
              </div>

              <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
                <div className="space-y-3">
                  <h3 className="text-lg font-semibold text-slate-900">{flight.route}</h3>

                  <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
                    <div className="flex items-center gap-2">
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                        {flight.logo}
                      </span>
                      <span>{flight.airline}</span>
                    </div>
                    <span className="text-slate-300">|</span>
                    <span>
                      {flight.depart} - {flight.arrive}
                    </span>
                    <span className="text-slate-300">|</span>
                    <span>全程 {flight.duration}</span>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs">
                    <span className="rounded-md bg-slate-100 px-2.5 py-1 text-slate-600">📌 {flight.policy[0]}</span>
                    <span className="rounded-md bg-emerald-50 px-2.5 py-1 text-emerald-700">🧳 {flight.policy[1]}</span>
                  </div>
                </div>

                <div className="flex w-full min-w-[190px] flex-col items-start gap-2 rounded-xl bg-slate-50 p-3 sm:w-auto lg:items-end">
                  <p className="text-sm text-slate-400 line-through">原价 ¥{flight.originalPrice}</p>
                  <p className="text-3xl font-bold text-blue-600">¥{flight.dealPrice}</p>
                  <p className="text-sm font-semibold text-rose-600">{flight.savingText}</p>
                  <button
                    onClick={handleBookNow}
                    className="mt-1 rounded-lg bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg active:scale-[0.98]"
                  >
                    去抢票
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-3 px-4 py-6 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <p>© {new Date().getFullYear()} 特惠飞 · 特价机票发现平台</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-blue-600">
              用户协议
            </a>
            <a href="#" className="hover:text-blue-600">
              隐私政策
            </a>
            <a href="#" className="hover:text-blue-600">
              联系我们
            </a>
          </div>
        </div>
      </footer>

      {showSubscribeToast && (
        <div className="fixed bottom-6 right-6 z-50 rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white shadow-2xl">
          订阅成功，降价将第一时间通知您
        </div>
      )}

      {showMobileFilters && (
        <div className="fixed inset-0 z-40 bg-slate-900/40 lg:hidden" onClick={() => setShowMobileFilters(false)}>
          <div
            className="absolute bottom-0 left-0 right-0 max-h-[78vh] overflow-y-auto rounded-t-2xl bg-white p-5 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold text-slate-900">筛选条件</h3>
              <button
                onClick={() => setShowMobileFilters(false)}
                className="rounded-md border border-slate-200 px-3 py-1.5 text-sm text-slate-600 transition-all duration-300 hover:border-blue-200 hover:text-blue-600"
              >
                完成
              </button>
            </div>

            <div className="space-y-6">
              <section>
                <div className="mb-2 flex items-center justify-between">
                  <h3 className="text-sm font-semibold text-slate-700">预算范围</h3>
                  <span className="text-xs text-slate-500">¥500 - ¥2500</span>
                </div>
                <input type="range" min="500" max="6000" defaultValue="2500" className="w-full accent-blue-600" />
                <div className="mt-2 flex justify-between text-xs text-slate-400">
                  <span>¥500</span>
                  <span>¥6000+</span>
                </div>
              </section>

              <section>
                <h3 className="mb-2 text-sm font-semibold text-slate-700">经停偏好</h3>
                <div className="space-y-2">
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                    <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-slate-300 text-blue-600" />
                    <span>仅看直飞</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                    <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600" />
                    <span>接受 1 次转机</span>
                  </label>
                </div>
              </section>

              <section>
                <h3 className="mb-2 text-sm font-semibold text-slate-700">行李规则</h3>
                <label className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                  <input type="checkbox" defaultChecked className="h-4 w-4 rounded border-slate-300 text-blue-600" />
                  <span>仅看包含免费托运行李</span>
                </label>
              </section>

              <section>
                <h3 className="mb-2 text-sm font-semibold text-slate-700">航司选择</h3>
                <div className="space-y-2">
                  {airlineOptions.map((airline) => (
                    <label key={airline} className="flex cursor-pointer items-center gap-2 text-sm text-slate-600">
                      <input type="checkbox" className="h-4 w-4 rounded border-slate-300 text-blue-600" />
                      <span>{airline}</span>
                    </label>
                  ))}
                </div>
              </section>
            </div>
          </div>
        </div>
      )}

      {showBookingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/45 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-center gap-3">
              <span className="h-7 w-7 animate-spin rounded-full border-2 border-blue-200 border-t-blue-600" />
              <h3 className="text-lg font-semibold text-slate-900">正在为您跳转</h3>
            </div>
            <p className="mt-3 text-sm text-slate-600">正在为您跳转至航司官网/OTA平台以锁定特价...</p>
            <button
              onClick={() => setShowBookingModal(false)}
              className="mt-5 w-full rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition-all duration-300 hover:border-blue-200 hover:text-blue-600"
            >
              关闭
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
