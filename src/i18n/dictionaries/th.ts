import type { Dictionary } from "./en";

/**
 * Thai UI strings. Brand names, project names and technical or loan terms (brief, concept, FF&E,
 * tender, 2700K, CRI…) stay in English where Thai designers and clients use them that way.
 */
export const th: Dictionary = {
  langName: "ไทย",
  langGroup: "ภาษา",
  switchTo: "เปลี่ยนภาษาเป็น{language}",
  languages: { en: "อังกฤษ", th: "ไทย" },
  skip: "ข้ามไปยังเนื้อหา",
  hours: "จันทร์–ศุกร์ 09:00–18:00",
  responseSla: "2 วันทำการ",
  studioLocation: "กรุงเทพฯ ประเทศไทย",
  backToTop: "กลับขึ้นด้านบน",

  meta: {
    homeTitle: "Atrium | สตูดิโอออกแบบตกแต่งภายในเชิงสถาปัตยกรรม",
    description:
      "Atrium คือสตูดิโอออกแบบตกแต่งภายในเชิงสถาปัตยกรรม สร้างสรรค์ออฟฟิศ พื้นที่ Hospitality และบ้านพักอาศัยแบบมินิมอล จากคอนกรีตเปลือย ไม้ธรรมชาติ และแสงที่ออกแบบอย่างแม่นยำ",
    notFound: "ไม่พบหน้านี้",
    pages: {
      projects: { title: "ผลงาน", description: "ชมงานออกแบบภายในของ Atrium ทั้งบ้าน ออฟฟิศ ร้านอาหาร และงานนิทรรศการ" },
      services: {
        title: "บริการ",
        description: "งานสถาปัตยกรรมภายใน แสงและอะคูสติก เฟอร์นิเจอร์สั่งทำ และการส่งมอบงานครบวงจรจาก Atrium",
      },
      materials: { title: "วัสดุ", description: "ทำความรู้จักคอนกรีต ไม้โอ๊ก เหล็ก และขนสัตว์ในงานของ Atrium พร้อมข้อมูลผิวสัมผัสและการดูแลรักษา" },
      studio: {
        title: "เกี่ยวกับเรา",
        description: "รู้จัก Atrium สตูดิโอออกแบบตกแต่งภายในในกรุงเทพฯ เรื่องราว หลักการทำงาน Workshop และสตูดิโอของเรา",
      },
      contact: { title: "ติดต่อเรา", description: "ติดต่อ Atrium และเตรียม Brief โครงการพร้อมผลงานที่คุณบันทึกไว้" },
      privacy: {
        title: "นโยบายความเป็นส่วนตัว",
        description: "วิธีที่ Atrium เก็บรวบรวม ใช้ และคุ้มครองข้อมูลส่วนบุคคลตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล พ.ศ. 2562 (PDPA)",
      },
      terms: { title: "ข้อกำหนดการใช้บริการ", description: "ข้อกำหนดที่ใช้เมื่อคุณใช้งานเว็บไซต์ Atrium" },
    },
  },

  nav: {
    "/projects": "ผลงาน",
    "/services": "บริการ",
    "/materials": "วัสดุ",
    "/studio": "เกี่ยวกับเรา",
    "/contact": "ติดต่อ",
  },

  navbar: {
    primary: "เมนูหลัก",
    mobile: "เมนูมือถือ",
    menu: "เมนู",
    openMenu: "เปิดเมนู",
    closeMenu: "ปิดเมนู",
    start: "เริ่มโครงการ",
    email: "อีเมล",
    studio: "สตูดิโอ",
    hoursLabel: "เวลาทำการ",
  },

  footer: {
    blurb: "สตูดิโอออกแบบตกแต่งภายในในกรุงเทพฯ เราออกแบบบ้าน ออฟฟิศ และร้านอาหาร โดยยึดแสงธรรมชาติ วัสดุที่สัมผัสได้จริง และกิจวัตรของชีวิตประจำวันเป็นตัวตั้ง",
    explore: "สำรวจ",
    connect: "ติดตามเรา",
    footerNav: "เมนูท้ายหน้า",
    social: "โซเชียลมีเดีย",
    legal: "ข้อกำหนดทางกฎหมาย",
    interiorDesign: "INTERIOR DESIGN",
    privacy: "นโยบายความเป็นส่วนตัว",
    terms: "ข้อกำหนดการใช้บริการ",
  },

  hero: {
    region: "ผลงานเด่น",
    eyebrow: "สตูดิโอออกแบบตกแต่งภายใน",
    headline: "Quiet spaces\nLasting form",
    sub: "บ้าน ออฟฟิศ และร้านอาหารในกรุงเทพฯ ที่ถูกหล่อหลอมด้วยแสงธรรมชาติและวัสดุที่ซื่อตรง",
    cta: "ดูผลงาน",
    group: "โครงการเด่น",
    show: "ดู {name}",
    prev: "โครงการก่อนหน้า",
    next: "โครงการถัดไป",
  },

  collection: {
    savedProjects: "Saved projects",
    savedCount: "โครงการที่บันทึกไว้ ({count})",
    atriumSaved: "Atrium / บันทึกแล้ว {count}",
    close: "ปิดรายการที่บันทึกไว้",
    withItems: "โครงการเหล่านี้จะแนบไปกับ Brief ของคุณเป็นแรงบันดาลใจ",
    empty: "กดไอคอนบุ๊กมาร์กที่โครงการเพื่อเก็บไว้ที่นี่สำหรับ Brief ของคุณ",
    start: "เริ่มโครงการ",
    explore: "ดูผลงาน",
    save: "บันทึก {name}",
    saveTitle: "บันทึกโครงการ",
    removeTitle: "นำออกจากรายการที่บันทึกไว้",
  },

  drawer: {
    close: "ปิดรายละเอียดโครงการ",
    viewFull: "ดูโครงการฉบับเต็ม",
    start: "เริ่มโครงการ",
  },

  spaces: {
    allProjects: "ผลงานทั้งหมด",
    filterLabel: "กรองผลงานตามประเภท",
    sqm: "{area} ตร.ม.",
    filters: { ALL: "ALL", WORKSPACE: "WORKSPACE", RESIDENTIAL: "RESIDENTIAL", HOSPITALITY: "HOSPITALITY", EXHIBITION: "EXHIBITION" },
  },

  project: {
    notFound: "ไม่พบโครงการนี้",
    aiNote: "ภาพจำลองแนวคิดที่สร้างด้วย AI",
    facts: {
      year: "ปี",
      type: "ประเภท",
      area: "พื้นที่",
      location: "สถานที่",
      lighting: "แสง",
      delivery: "ระยะเวลาส่งมอบ",
      buildTime: "ระยะเวลาก่อสร้าง",
    },
    glance: "ตัวเลขสำคัญ",
    contextEyebrow: "01 · บริบทและทิศทาง",
    challenge: "ความท้าทาย",
    insight: "ข้อค้นพบเชิงพื้นที่",
    concept: "แนวคิดสถาปัตยกรรม",
    siteNotes: "บันทึกการออกแบบหน้างาน",
    visualEyebrow: "02 · ทิศทางภาพและ moodboard",
    samples: "ตัวอย่างวัสดุที่สัมผัสได้",
    colourEyebrow: "03 · ระบบสีและพื้นผิว",
    flowEyebrow: "04 · ไฮไลต์การไหลของพื้นที่",
    detailsEyebrow: "05 · รายละเอียดของพื้นที่",
    engineeringEyebrow: "วิศวกรรมและประสิทธิภาพ",
    outcome: "ผลลัพธ์และผลกระทบ",
    delivered: "ส่งมอบภายใน {duration} · {location}",
    built: "ก่อสร้างภายใน {duration} · {location}",
    similar: "กำลังวางแผนงานแบบนี้อยู่หรือเปล่า",
    start: "เริ่มโครงการ",
    more: "โครงการอื่นๆ",
  },

  disciplines: {
    intro: "สามศาสตร์ในที่เดียว ให้สถาปัตยกรรม แสง และเฟอร์นิเจอร์ได้รับการแก้ไปพร้อมกันตั้งแต่วันแรก",
    discuss: "คุยเรื่องขอบเขตงานของคุณ",
    tablist: "บริการของสตูดิโอ",
    idealFor: "เหมาะกับ",
    included: "สิ่งที่รวมอยู่ในบริการ",
    inquire: "สอบถามบริการนี้",
    seeWork: "ดูผลงานที่เสร็จแล้ว",
  },

  process: {
    select: "เลือกขั้นตอนเพื่อดูสิ่งที่จะได้รับ",
    viewing: "กำลังดูรายละเอียด",
    viewStage: "ดูขั้นตอน · {timeline}",
    stageOf: "ขั้นตอนที่ {n} จาก {total} · {title}",
    prev: "ขั้นตอนก่อนหน้า",
    next: "ขั้นตอนถัดไป",
    timeline: "ระยะเวลาโดยทั่วไป",
    deliverables: "งานที่ส่งมอบ",
  },

  materials: {
    viewAll: "ดูวัสดุทั้งหมด",
    specs: "ข้อมูลจำเพาะของวัสดุ",
    sample: "ตัวอย่างสี {hex}",
    origin: "ที่มา",
    finish: "ผิวสัมผัส",
    acoustics: "อะคูสติก",
    care: "การดูแลรักษา",
  },

  studioPreview: {
    meet: "รู้จักสตูดิโอ",
    imageAlt: "เครื่องเซรามิกจัดแสดงใต้สกายไลท์ในพื้นที่นิทรรศการของ Atrium",
  },

  studioPage: {
    principles: "หลักการ",
    howWeWork: "How we work",
    craftEyebrow: "งานฝีมือและ Workshop",
    craftTitle: "Tested in light before it reaches site",
    recognitionEyebrow: "รางวัลและการยอมรับ",
    recognitionTitle: "Press & awards",
    studioEyebrow: "สตูดิโอ",
    reach: "เราทำงานทั่วเอเชียตะวันออกเฉียงใต้ และรับบางโครงการในพื้นที่อื่น",
    sectors: "ประเภทงาน",
    headStudio: "สตูดิโอหลัก",
    nextSteps: "ขั้นตอนถัดไป",
    seeProjects: "See {count} selected projects, or tell us about yours.",
    viewProjects: "ดูผลงาน",
    contactUs: "ติดต่อ {name}",
  },

  servicesPage: {
    cta: "เริ่มโครงการ",
    nextStep: "ขั้นตอนถัดไป",
    ready: "พร้อมคุยเรื่องขอบเขตงาน ระยะเวลา และงบประมาณแล้วหรือยัง",
  },

  faq: { eyebrow: "FAQ", heading: "Before you get in touch" },

  contact: {
    briefTitle: "Atrium: Project brief",
    inspiration: "แรงบันดาลใจ: ",
    email: "อีเมล",
    studio: "สตูดิโอ",
    hours: "เวลาทำการ",
    received: "Inquiry received.",
    thanks: "ขอบคุณที่ติดต่อมา ผู้ก่อตั้งสตูดิโอจะตอบกลับภายใน {sla}",
    another: "ส่ง Brief อีกฉบับ",
    attached: "แรงบันดาลใจที่แนบมา",
    name: "ชื่อ",
    namePlaceholder: "ชื่อ-นามสกุล",
    emailLabel: "อีเมล",
    emailPlaceholder: "name@company.com",
    projectType: "ประเภทโครงการ",
    selectType: "เลือกประเภท",
    area: "พื้นที่โดยประมาณ (ตร.ม.)",
    areaPlaceholder: "เช่น 250",
    note: "รายละเอียดโครงการ",
    notePlaceholder: "สถานที่ ระยะเวลา และสิ่งที่คุณอยากได้",
    sending: "กำลังส่ง…",
    submit: "ส่งข้อความ",
    preview: "ดูตัวอย่างข้อความ",
    demo: "ฟอร์มตัวอย่าง ไม่มีการส่งหรือเก็บข้อมูลใดๆ ตัวอย่างจะอยู่ในเบราว์เซอร์ของคุณเท่านั้น",
    download: "ดาวน์โหลด Brief",
    error: "เกิดข้อผิดพลาด กรุณาส่งอีเมลมาที่ {email}",
    consentBefore: "เมื่อกดส่ง ถือว่าคุณยินยอมให้ Atrium ใช้ข้อมูลนี้เพื่อตอบกลับคำถามของคุณ ตามที่ระบุไว้ใน",
    consentMid: " (PDPA) และ",
    consentAfter: "",
  },

  legalPage: {
    eyebrow: "ข้อกำหนดทางกฎหมาย · อัปเดตล่าสุด {date}",
    updated: "22 ธันวาคม 2569",
    titles: { "/privacy": "Privacy Policy", "/terms": "Terms of Service" } as Record<string, string>,
    docs: "เอกสารทางกฎหมาย",
    onThisPage: "ในหน้านี้",
    notice: "ฉบับภาษาไทยนี้จัดทำเพื่อความสะดวกในการอ่าน หากมีความแตกต่างกัน ให้ถือฉบับภาษาอังกฤษเป็นหลัก",
  },

  notFound: {
    code: "ข้อผิดพลาด 404",
    title: "This room isn’t on the plan.",
    body: "หน้าที่คุณมองหาอาจย้ายไปแล้วหรือไม่เคยมีอยู่ ลองดูผลงานของเราแทนได้เลย",
    projects: "ดูผลงาน",
    home: "กลับหน้าแรก",
  },

  error: {
    eyebrow: "เกิดข้อผิดพลาด",
    title: "We couldn’t load this page.",
    body: "กรุณาลองอีกครั้ง หากยังเป็นอยู่ ให้กลับไปที่หน้าแรก",
    retry: "ลองอีกครั้ง",
    home: "หน้าแรก",
  },
};
