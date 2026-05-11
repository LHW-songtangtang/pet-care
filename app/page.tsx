import Image from "next/image";

const navLinks = [
  { href: "#services", label: "服务" },
  { href: "#price", label: "价目" },
  { href: "#process", label: "流程" },
  { href: "#booking", label: "位置" },
  { href: "#booking", label: "预约" }
];

const stats = [
  { value: "8年+", label: "洗护经验" },
  { value: "12000+", label: "服务宠物" },
  { value: "4.9分", label: "顾客评分" }
];

const services = [
  {
    title: "精致洗护",
    body: "温和沐浴、耳道清洁、指甲修剪、脚底毛处理和蓬松吹干，适合日常护理。",
    image:
      "https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=900&q=80",
    alt: "小狗洗澡"
  },
  {
    title: "猫咪专护",
    body: "低刺激、低噪音、分段安抚式洗护，减少紧张感，长毛猫可加做开结护理。",
    image:
      "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?auto=format&fit=crop&w=900&q=80",
    alt: "猫咪护理"
  },
  {
    title: "美容造型",
    body: "圆脸、短腿、泰迪、雪纳瑞等常见造型，保留毛量质感，也方便日常打理。",
    image: "/assets/bichon-grooming.jpg",
    alt: "美容造型后的白色小狗"
  }
];

const salonSlides = [
  {
    title: "前台接待区",
    note: "温润木色、产品陈列和玻璃隔断",
    image: "/assets/salon-reception.png",
    alt: "中国高端宠物洗护店前台接待区"
  },
  {
    title: "专业洗护区",
    note: "独立浴池、护理台和整洁动线",
    image: "/assets/salon-wash-zone.png",
    alt: "中国高端宠物洗护店洗护操作区"
  },
  {
    title: "VIP 美容区",
    note: "主人等候、可视护理和安静休息",
    image: "/assets/salon-vip-suite.png",
    alt: "中国高端宠物洗护店VIP美容等候区"
  }
];

const prices = [
  {
    title: "小型犬基础洗护",
    body: "适合柯基、比熊、贵宾、博美等，含基础四项护理。",
    price: "¥98起"
  },
  {
    title: "中大型犬深层洗护",
    body: "加强去浮毛、底绒梳理和除味清洁，适合换毛期。",
    price: "¥168起"
  },
  {
    title: "猫咪温和洗护",
    body: "预约制独立时段，减少等待和环境刺激。",
    price: "¥158起"
  },
  {
    title: "全身美容造型",
    body: "含洗护、修剪、造型设计和完成后照片记录。",
    price: "¥238起"
  }
];

const steps = [
  {
    title: "到店评估",
    body: "检查皮肤、耳朵、毛结和情绪状态，确认可洗护方案。"
  },
  {
    title: "温和清洁",
    body: "按皮毛类型选择洗剂，使用恒温水和分区清洁方式。"
  },
  {
    title: "护理吹干",
    body: "梳通底毛、修剪指甲脚毛，低温分段吹干到位。"
  },
  {
    title: "交付反馈",
    body: "说明本次发现的问题，并给出居家梳毛和洗护建议。"
  }
];

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=900&q=82",
    alt: "两只狗在户外",
    className: "min-[861px]:row-span-2"
  },
  {
    src: "https://images.unsplash.com/photo-1530281700549-e82e7bf110d6?auto=format&fit=crop&w=700&q=82",
    alt: "干净的小狗"
  },
  {
    src: "https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=700&q=82",
    alt: "猫咪肖像"
  },
  {
    src: "/assets/sleepy-bichon-bed.jpg",
    alt: "躺在粉色宠物床里的白色小狗"
  },
  {
    src: "https://images.unsplash.com/photo-1583511655826-05700d52f4d9?auto=format&fit=crop&w=700&q=82",
    alt: "小狗肖像"
  }
];

const reviews = [
  {
    body: "我家狗怕吹风，这里会分段安抚，洗完蓬松但不炸毛，香味也很自然。",
    author: "Lucky 主人"
  },
  {
    body: "猫咪全程单独时段，接回家没有明显应激，耳朵和脚底都清理得很仔细。",
    author: "雪球 主人"
  },
  {
    body: "价格讲得清楚，洗前会先说毛结情况，造型修完非常清爽，夏天舒服多了。",
    author: "豆包 主人"
  }
];

const contactItems = [
  { label: "营业时间", value: "周一至周日 10:00 - 20:30" },
  {
    label: "门店地址",
    value: "甘肃省酒泉市敦煌市沙州夜市内（地图标记：敦煌夜市）"
  },
  { label: "联系电话", value: "18093715657" }
];

const petOptions = ["小型犬", "中大型犬", "猫咪", "其他宠物"];
const serviceOptions = ["基础洗护", "深层洗护", "美容造型", "皮肤护理"];
const timeOptions = [
  "10:00 - 12:00",
  "12:00 - 14:00",
  "14:00 - 16:00",
  "16:00 - 18:00",
  "18:00 - 20:00"
];

function ButtonLink({
  href,
  children,
  variant = "primary"
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
}) {
  const variantClass =
    variant === "primary" ? "button-primary" : "button-secondary";

  return (
    <a className={`button-link ${variantClass}`} href={href}>
      {children}
    </a>
  );
}

function SectionHead({
  title,
  body
}: {
  title: string;
  body: string;
}) {
  return (
    <div className="mb-[34px] max-w-[650px]">
      <h2 className="mb-2.5 text-[clamp(30px,4vw,46px)] leading-[1.12] font-bold tracking-normal">
        {title}
      </h2>
      <p className="text-[17px] text-[var(--muted)]">{body}</p>
    </div>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-20 border-b border-[rgba(223,231,229,0.8)] bg-[rgba(255,253,248,0.9)] backdrop-blur-[14px]">
      <nav
        className="container-shell flex min-h-[72px] items-center justify-between gap-[22px] py-0 max-[860px]:items-start max-[860px]:py-3.5"
        aria-label="主导航"
      >
        <a
          className="flex items-center gap-2.5 whitespace-nowrap font-extrabold tracking-normal"
          href="#"
        >
          <span
            className="grid size-[38px] place-items-center rounded-lg bg-[var(--mint-dark)] text-[22px] text-white"
            aria-hidden="true"
          >
            ✦
          </span>
          <span>云朵宠物洗护</span>
        </a>
        <div className="flex items-center gap-6 text-[15px] text-[var(--muted)] max-[860px]:hidden">
          {navLinks.map((link) => (
            <a
              className="transition-colors hover:text-[var(--mint-dark)]"
              href={link.href}
              key={link.label}
            >
              {link.label}
            </a>
          ))}
        </div>
        <a
          className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[var(--coral)] px-[18px] font-bold text-white shadow-[0_10px_20px_rgba(239,125,104,0.24)] max-[560px]:hidden"
          href="#booking"
        >
          立即预约
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative grid min-h-[calc(100vh-72px)] items-end overflow-hidden max-[860px]:min-h-[720px] max-[560px]:min-h-[660px]">
      <Image
        src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?auto=format&fit=crop&w=1800&q=82"
        alt="宠物洗护店内的狗狗"
        fill
        priority
        sizes="100vw"
        className="object-cover object-[center_40%] max-[860px]:object-[58%_center]"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(18,47,42,0.72),rgba(18,47,42,0.28)_50%,rgba(18,47,42,0.05))]" />
      <div className="container-shell relative py-[88px] pb-[70px] text-white max-[860px]:py-[74px] max-[860px]:pb-11">
        <div className="max-w-[620px]">
          <span className="mb-[18px] inline-flex items-center gap-2 rounded-full bg-[var(--sun)] px-3 py-[7px] text-sm font-extrabold text-[#102b27]">
            一宠一巾 · 可视化洗护 · 皮毛状态记录
          </span>
          <h1 className="mb-[18px] text-[clamp(42px,8vw,82px)] leading-[0.98] font-bold tracking-normal">
            云朵宠物洗护店
          </h1>
          <p className="mb-7 max-w-[560px] text-[19px] text-[rgba(255,255,255,0.9)] max-[560px]:text-[17px]">
            给猫猫狗狗做一次干净、放松、香香的洗护。温和清洁、基础美容、皮肤护理和接送服务，一站式照顾毛孩子的体面与舒适。
          </p>
          <form
            className="mb-4 grid max-w-[620px] grid-cols-[1fr_1fr_auto] items-end gap-3 rounded-lg border border-[rgba(255,255,255,0.28)] bg-[rgba(255,255,255,0.14)] p-3.5 backdrop-blur-[14px] max-[760px]:grid-cols-1"
            action="#booking"
            aria-label="快速选择期望到店时间"
          >
            <label className="grid gap-1.5 text-[13px] font-bold text-[rgba(255,255,255,0.82)]">
              期望到店日期
              <input
                className="min-h-11 rounded-lg border border-[rgba(255,255,255,0.36)] bg-[rgba(255,255,255,0.94)] px-3 text-[15px] font-semibold text-[var(--ink)] outline-none focus:border-[var(--sun)] focus:shadow-[0_0_0_4px_rgba(255,209,102,0.24)]"
                type="date"
                name="arrival-date"
              />
            </label>
            <label className="grid gap-1.5 text-[13px] font-bold text-[rgba(255,255,255,0.82)]">
              期望到店时段
              <select
                className="min-h-11 rounded-lg border border-[rgba(255,255,255,0.36)] bg-[rgba(255,255,255,0.94)] px-3 text-[15px] font-semibold text-[var(--ink)] outline-none focus:border-[var(--sun)] focus:shadow-[0_0_0_4px_rgba(255,209,102,0.24)]"
                name="arrival-time"
                defaultValue=""
              >
                <option value="" disabled>
                  选择时段
                </option>
                {timeOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </label>
            <button
              className="inline-flex min-h-11 items-center justify-center rounded-lg border-0 bg-[var(--sun)] px-[18px] font-extrabold text-[#102b27] shadow-[0_10px_20px_rgba(255,209,102,0.22)]"
              type="submit"
            >
              带上时间预约
            </button>
          </form>
          <div className="mb-[38px] flex flex-wrap gap-3 max-[560px]:grid">
            <ButtonLink href="#booking">预约到店</ButtonLink>
            <ButtonLink href="#services" variant="secondary">
              查看服务
            </ButtonLink>
          </div>
          <div
            className="grid grid-cols-[repeat(3,minmax(100px,150px))] gap-3 max-[860px]:grid-cols-1"
            aria-label="门店数据"
          >
            {stats.map((stat) => (
              <div
                className="rounded-lg border border-[rgba(255,255,255,0.26)] bg-[rgba(255,255,255,0.12)] px-4 py-3.5 backdrop-blur-[10px]"
                key={stat.label}
              >
                <strong className="block text-2xl leading-[1.1]">
                  {stat.value}
                </strong>
                <span className="text-[13px] text-[rgba(255,255,255,0.76)]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="py-[84px] max-[560px]:py-[58px]" id="services">
      <div className="container-shell">
        <SectionHead
          title="从清洁到造型，按毛孩子状态来"
          body="洗护师会先评估体型、毛量、皮肤和情绪，再选择合适水温、洗剂和吹干方式。"
        />
        <div className="grid grid-cols-3 gap-[18px] max-[860px]:grid-cols-1">
          {services.map((service) => (
            <article
              className="card-shadow overflow-hidden rounded-lg border border-[var(--line)] bg-white"
              key={service.title}
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={service.image}
                  alt={service.alt}
                  fill
                  sizes="(max-width: 860px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-[22px]">
                <h3 className="mb-2 text-[21px] font-bold">{service.title}</h3>
                <p className="text-[var(--muted)]">{service.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Prices() {
  return (
    <section
      className="bg-[var(--soft)] py-[84px] max-[560px]:py-[58px]"
      id="price"
    >
      <div className="container-shell grid grid-cols-[0.9fr_1.1fr] items-center gap-7 max-[860px]:grid-cols-1">
        <div
          className="deep-shadow relative min-h-[470px] overflow-hidden rounded-lg bg-white max-[860px]:min-h-[330px]"
          aria-label="店内环境轮播"
        >
          {salonSlides.map((slide) => (
            <figure
              className="carousel-slide absolute inset-0 m-0 opacity-0"
              key={slide.title}
            >
              <Image
                src={slide.image}
                alt={slide.alt}
                fill
                sizes="(max-width: 860px) 100vw, 45vw"
                className="object-cover"
              />
              <figcaption className="absolute bottom-[18px] left-[18px] grid max-w-[min(280px,calc(100%_-_120px))] gap-[3px] rounded-lg bg-[rgba(23,35,31,0.74)] px-4 py-3.5 font-extrabold text-white backdrop-blur-xl">
                {slide.title}
                <span className="text-[13px] font-semibold text-[rgba(255,255,255,0.78)]">
                  {slide.note}
                </span>
              </figcaption>
            </figure>
          ))}
          <div
            className="absolute right-[18px] bottom-[18px] flex gap-2"
            aria-hidden="true"
          >
            {salonSlides.map((slide) => (
              <span
                className="carousel-dot h-[9px] w-[9px] rounded-full bg-[rgba(255,255,255,0.55)]"
                key={slide.title}
              />
            ))}
          </div>
          <div className="deep-shadow absolute top-[18px] right-[18px] max-w-[190px] rounded-lg bg-[var(--mint-dark)] px-4 py-3.5 font-extrabold text-white">
            首次到店赠送口腔清洁检查
          </div>
        </div>
        <div>
          <SectionHead
            title="透明价目，先确认再服务"
            body="价格会根据体型、毛量、打结程度略有调整，到店评估后再开始洗护。"
          />
          <div className="grid gap-3.5">
            {prices.map((item) => (
              <article
                className="card-shadow grid grid-cols-[1fr_auto] items-start gap-[18px] rounded-lg border border-[var(--line)] bg-white p-[22px] max-[560px]:grid-cols-1"
                key={item.title}
              >
                <div>
                  <h3 className="mb-2 text-[21px] font-bold">{item.title}</h3>
                  <p className="text-[var(--muted)]">{item.body}</p>
                </div>
                <div className="whitespace-nowrap text-[26px] font-black text-[var(--coral)]">
                  {item.price}
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="py-[84px] max-[560px]:py-[58px]" id="process">
      <div className="container-shell">
        <SectionHead
          title="每一步都让主人放心"
          body="预约制控制同时在店宠物数量，减少等待和应激，洗护过程可拍照同步。"
        />
        <div className="process-grid grid grid-cols-4 gap-4 max-[860px]:grid-cols-1">
          {steps.map((step) => (
            <article
              className="process-step min-h-[190px] rounded-lg border border-[var(--line)] bg-white p-6"
              key={step.title}
            >
              <h3 className="mb-2 text-[19px] font-bold">{step.title}</h3>
              <p className="text-[15px] text-[var(--muted)]">{step.body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function GalleryAndReviews() {
  return (
    <section className="bg-[var(--soft)] py-[84px] max-[560px]:py-[58px]">
      <div className="container-shell">
        <SectionHead
          title="洗完之后，清爽得很明显"
          body="记录每次洗护后的状态变化，让毛发、皮肤和情绪都有迹可循。"
        />
        <div className="grid auto-rows-[240px] grid-cols-[1.2fr_0.8fr_1fr] gap-3.5 max-[860px]:auto-rows-[190px] max-[860px]:grid-cols-2 max-[560px]:grid-cols-1">
          {galleryImages.map((image) => (
            <div
              className={`relative overflow-hidden rounded-lg ${image.className ?? ""}`}
              key={image.src}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 560px) 100vw, (max-width: 860px) 50vw, 33vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <div className="mt-[26px] grid grid-cols-3 gap-[18px] max-[860px]:grid-cols-1">
          {reviews.map((review) => (
            <article
              className="card-shadow rounded-lg border border-[var(--line)] bg-white p-6"
              key={review.author}
            >
              <div className="text-lg tracking-normal text-[#e8a600]">
                ★★★★★
              </div>
              <p className="text-[var(--muted)]">{review.body}</p>
              <strong className="mt-[18px] block">{review.author}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section className="py-[84px] max-[560px]:py-[58px]" id="booking">
      <div className="container-shell grid grid-cols-[0.95fr_1.05fr] items-stretch gap-[30px] max-[860px]:grid-cols-1">
        <div className="rounded-lg bg-[var(--mint-dark)] p-[34px] text-white">
          <h2 className="text-[clamp(30px,4vw,44px)] leading-[1.12] font-bold">
            预约一个干净舒服的洗护时段
          </h2>
          <p className="mt-0 text-[rgba(255,255,255,0.82)]">
            建议提前 1
            天预约。幼宠、老年宠、皮肤敏感或近期打疫苗的宠物，请提前备注情况。
          </p>
          <ul className="mt-[30px] grid list-none gap-3.5 p-0">
            {contactItems.map((item) => (
              <li
                className="border-b border-[rgba(255,255,255,0.18)] pb-3.5"
                key={item.label}
              >
                <strong>{item.label}</strong>
                <br />
                {item.value}
              </li>
            ))}
          </ul>
          <div
            className="mt-[26px] overflow-hidden rounded-lg border border-[rgba(255,255,255,0.24)] bg-[#f8fbf6] shadow-[inset_0_0_0_1px_rgba(53,124,107,0.08),0_18px_34px_rgba(10,40,32,0.16)]"
            aria-label="敦煌市沙州夜市门店位置示意图"
          >
            <Image
              src="/assets/dunhuang-shazhou-night-market-map.png"
              alt="可爱清爽风格的敦煌市沙州夜市门店位置地图，标出云朵宠物洗护店、敦煌夜市、沙州夜市、阳关中路、沙州南路、西门和西域西路"
              width={1200}
              height={900}
              sizes="(max-width: 860px) 100vw, 45vw"
              className="h-auto w-full"
            />
            <div className="flex items-center justify-between gap-3 bg-white px-3.5 pt-3 pb-3.5 text-[13px] font-extrabold text-[#235d51] max-[560px]:grid max-[560px]:items-start">
              <span>
                按图中爪印标记导航到“敦煌夜市”，到沙州夜市内找云朵宠物洗护。
              </span>
              <span className="whitespace-nowrap text-[var(--coral)]">
                沙州夜市
              </span>
            </div>
          </div>
        </div>
        <form className="deep-shadow rounded-lg border border-[var(--line)] bg-white p-[30px]">
          <div className="grid grid-cols-2 gap-3.5 max-[860px]:grid-cols-1">
            <Field label="主人姓名">
              <input type="text" name="name" placeholder="请输入姓名" />
            </Field>
            <Field label="联系电话">
              <input type="tel" name="phone" placeholder="请输入手机号" />
            </Field>
            <Field label="宠物类型">
              <select name="pet">
                {petOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </Field>
            <Field label="预约服务">
              <select name="service">
                {serviceOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </Field>
            <Field label="预约日期">
              <input type="date" name="date" />
            </Field>
            <Field label="期望到店时间">
              <select name="arrival-time">
                {timeOptions.map((option) => (
                  <option key={option}>{option}</option>
                ))}
              </select>
            </Field>
            <Field label="宠物情况备注" full>
              <textarea
                name="note"
                placeholder="例如：胆小、打结、皮肤敏感、需要接送等"
              />
            </Field>
            <button
              className="col-span-full inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border-0 bg-[var(--coral)] px-[18px] font-bold text-white shadow-[0_10px_20px_rgba(239,125,104,0.24)]"
              type="button"
            >
              提交预约
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}

function Field({
  label,
  children,
  full = false
}: {
  label: string;
  children: React.ReactNode;
  full?: boolean;
}) {
  return (
    <label
      className={`grid gap-[7px] text-sm font-bold text-[var(--muted)] ${full ? "col-span-full" : ""}`}
    >
      {label}
      <span className="[&>input]:min-h-12 [&>input]:w-full [&>input]:rounded-lg [&>input]:border [&>input]:border-[var(--line)] [&>input]:bg-[#fbfdfc] [&>input]:px-3 [&>input]:py-[11px] [&>input]:text-[var(--ink)] [&>input]:outline-none [&>input:focus]:border-[var(--mint)] [&>input:focus]:shadow-[0_0_0_4px_rgba(116,184,162,0.18)] [&>select]:min-h-12 [&>select]:w-full [&>select]:rounded-lg [&>select]:border [&>select]:border-[var(--line)] [&>select]:bg-[#fbfdfc] [&>select]:px-3 [&>select]:py-[11px] [&>select]:text-[var(--ink)] [&>select]:outline-none [&>select:focus]:border-[var(--mint)] [&>select:focus]:shadow-[0_0_0_4px_rgba(116,184,162,0.18)] [&>textarea]:min-h-28 [&>textarea]:w-full [&>textarea]:resize-y [&>textarea]:rounded-lg [&>textarea]:border [&>textarea]:border-[var(--line)] [&>textarea]:bg-[#fbfdfc] [&>textarea]:px-3 [&>textarea]:py-[11px] [&>textarea]:text-[var(--ink)] [&>textarea]:outline-none [&>textarea:focus]:border-[var(--mint)] [&>textarea:focus]:shadow-[0_0_0_4px_rgba(116,184,162,0.18)]">
        {children}
      </span>
    </label>
  );
}

function Footer() {
  return (
    <footer className="bg-[#17231f] py-7 text-[var(--muted)]">
      <div className="container-shell flex items-center justify-between gap-4 text-sm text-[rgba(255,255,255,0.72)] max-[560px]:grid">
        <span>© 2026 云朵宠物洗护店</span>
        <span>温柔清洁，认真护理，每一次都清清爽爽。</span>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Prices />
        <Process />
        <GalleryAndReviews />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
