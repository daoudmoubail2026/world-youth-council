const proposals = [
  { id: 1, category: "المناخ والبيئة", title: "اتفاقية المناخ للشباب", summary: "خطة عربية وعالمية لتوسيع المشاركة الشبابية في صنع سياسات المناخ.", progress: 78, support: "12.4 ألف", status: "التصويت مفتوح" },
  { id: 2, category: "التعليم والعمل", title: "جسر الوظائف الرقمية", summary: "برنامج توسيع المهارات الرقمية وربط الشباب بفرص العمل العالمية.", progress: 64, support: "9.8 ألف", status: "قيد النقاش" },
  { id: 3, category: "الصحة والرفاه", title: "الصحة النفسية بلا حدود", summary: "شبكة إقليمية لدعم الصحة النفسية وإتاحة خدمات آمنة للشباب.", progress: 86, support: "15.1 ألف", status: "التصويت مفتوح" },
  { id: 4, category: "الابتكار والتقنية", title: "صندوق الابتكار الشبابي", summary: "تمويل ومواكبة المشاريع التقنية التي تقدم حلولًا مجتمعية قابلة للتوسع.", progress: 52, support: "7.6 ألف", status: "قيد النقاش" },
  { id: 5, category: "السلام والمواطنة", title: "شباب لبناء السلام", summary: "برنامج تبادل وحوار ميداني لتعزيز التسامح والمشاركة المدنية.", progress: 71, support: "11.3 ألف", status: "التصويت مفتوح" },
  { id: 6, category: "التعليم والعمل", title: "تعليم مفتوح للجميع", summary: "منصة موارد تعليمية مجانية ومترجمة متاحة للشباب حول العالم.", progress: 48, support: "6.9 ألف", status: "قيد النقاش" }
];

const members = [
  { name: "ليان أحمد", region: "الشرق الأوسط وشمال أفريقيا", role: "رئيسة المجلس", initials: "لا" },
  { name: "ماركو سانتوس", region: "أمريكا اللاتينية والكاريبي", role: "نائب رئيس المجلس", initials: "م.س" },
  { name: "أميناتا ديالو", region: "أفريقيا جنوب الصحراء", role: "المشاركة والشباب", initials: "أ.د" },
  { name: "مايا تشن", region: "شرق آسيا والمحيط الهادئ", role: "الابتكار والتقنية", initials: "م.ت" },
  { name: "ألكسندر نوفيك", region: "أوروبا وآسيا الوسطى", role: "التعليم والعمل", initials: "أ.ن" },
  { name: "ميرا باتيل", region: "جنوب آسيا", role: "الصحة والرفاه", initials: "م.ب" },
  { name: "صوفي ويلسون", region: "أمريكا الشمالية", role: "المناخ والبيئة", initials: "س.و" },
  { name: "يوسف عبدالله", region: "شمال أفريقيا", role: "السلام والمواطنة", initials: "ي.ع" }
];

const app = document.querySelector("#app");
const joinDialog = document.querySelector("#joinDialog");
const searchDialog = document.querySelector("#searchDialog");
const donationDialog = document.querySelector("#donationDialog");

function proposalCard(item) {
  const voted = getVotes().includes(item.id);
  return `
    <article class="proposal-card">
      <div class="proposal-meta"><span class="tag">${item.category}</span><small>${item.status}</small></div>
      <h3>${item.title}</h3>
      <p>${item.summary}</p>
      <div class="progress"><span style="width:${item.progress}%"></span></div>
      <div class="progress-info"><span>${item.support} مؤيد</span><button class="text-link vote-button" data-id="${item.id}">${voted ? "تم التصويت ✓" : "أيد المبادرة"}</button></div>
    </article>`;
}

function homePage() {
  app.innerHTML = `
    <section class="hero">
      <div class="hero-copy">
        <p class="eyebrow">صوت الشباب يصنع المستقبل</p>
        <h1>نبدأ التغيير.<br><em>معًا.</em></h1>
        <p>منصة عالمية تجمع أصحاب الرأي والمبادرات والطموح، ليصبح صوت الشباب حاضرًا في القرارات التي تشكل مستقبلنا المشترك.</p>
        <div class="hero-actions">
          <button class="primary-button" id="heroJoin">انضم إلى المجلس</button>
          <button class="secondary-button" data-page="proposals">استكشف المبادرات</button>
        </div>
      </div>
      <div class="hero-art" aria-hidden="true">
        <div class="globe"></div>
        <div class="orbit-card card-one"><span class="dot">🌍</span><div><b>126 دولة</b><small>تمثيل حقيقي</small></div></div>
        <div class="orbit-card card-two"><span class="dot">⚡</span><div><b>48 مبادرة</b><small>تحت التنفيذ</small></div></div>
        <div class="orbit-card card-three"><span class="dot">◉</span><div><b>نصف مليون</b><small>شاب مشارك</small></div></div>
      </div>
    </section>
    <section class="stats-strip">
      <div class="stat"><strong>126</strong><span>دولة مشاركة</span></div>
      <div class="stat"><strong>+500 ألف</strong><span>عضو شاب</span></div>
      <div class="stat"><strong>48</strong><span>مبادرة فعالة</span></div>
      <div class="stat"><strong>32</strong><span>شراكة عالمية</span></div>
    </section>
    <section class="section">
      <div class="section-heading"><div><p class="eyebrow">الأولوية الآن</p><h2>مبادرات نعمل عليها</h2></div><button class="text-link" data-page="proposals">عرض جميع المبادرات ←</button></div>
      <div class="proposal-grid">${proposals.slice(0,3).map(proposalCard).join("")}</div>
    </section>`;
  bindPageActions();
  bindVoteButtons();
  document.querySelector("#heroJoin").addEventListener("click", () => joinDialog.showModal());
}

function proposalsPage() {
  app.innerHTML = `
    <section class="page">
      <div class="page-title"><div><p class="eyebrow">شارك صوتك</p><h1>المبادرات العالمية</h1></div>
        <div class="filters" id="filters">
          ${["الكل","المناخ والبيئة","التعليم والعمل","الصحة والرفاه","الابتكار والتقنية","السلام والمواطنة"].map((f,i)=>`<button class="filter-button ${i===0?"active":""}" data-filter="${f}">${f}</button>`).join("")}
        </div>
      </div>
      <div class="large-grid" id="proposalList">${proposals.map(proposalCard).join("")}</div>
    </section>`;
  bindVoteButtons();
  document.querySelectorAll(".filter-button").forEach(button => button.addEventListener("click", () => {
    document.querySelectorAll(".filter-button").forEach(b => b.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    const list = filter === "الكل" ? proposals : proposals.filter(p => p.category === filter);
    document.querySelector("#proposalList").innerHTML = list.map(proposalCard).join("");
    bindVoteButtons();
  }));
}

function councilPage() {
  app.innerHTML = `
    <section class="page">
      <div class="page-title"><div><p class="eyebrow">قيادة متنوعة ومتوازنة</p><h1>مجلس الشباب العالمي</h1></div><button class="primary-button" id="councilJoin">ترشح للمجلس</button></div>
      <div class="council-grid">${members.map(member => `
        <article class="member-card"><div class="avatar">${member.initials}</div><h3>${member.name}</h3><p>${member.role}</p><small>${member.region}</small></article>`).join("")}</div>
    </section>`;
  document.querySelector("#councilJoin").addEventListener("click", () => joinDialog.showModal());
}

function fundPage() {
  app.innerHTML = `
    <section class="page">
      <div class="fund-hero">
        <div>
          <p class="eyebrow" style="color:#80b8ff">تمويل جماعي شفّاف</p>
          <h1>حوّل الأفكار الشبابية إلى أثر ملموس</h1>
          <p>تابع كيف يُستثمر كل دولار في مشاريع الشباب حول العالم، من الموافقات الابتدائية إلى النتائج والبيانات المنشورة بانتظام.</p>
          <button class="primary-button" id="fundFeatured" style="background:white;color:var(--navy);margin-top:12px">ادعم المبادرة الأبرز</button>
        </div>
        <div class="fund-total">
          <span>إجمالي المساهمات المعلنة</span>
          <strong>$284,650</strong>
          <span>من هدف $400,000</span>
          <div class="progress"><span style="width:71%"></span></div>
          <div class="fund-metrics">
            <div><b>3,842</b><span>متبرعًا</span></div>
            <div><b>12</b><span>مشروعًا نشطًا</span></div>
            <div><b>71%</b><span>اكتمل التمويل</span></div>
          </div>
        </div>
      </div>
      <div class="section-heading"><div><p class="eyebrow">فرص الاستثمار المجتمعي</p><h2>المشاريع المعروضة للدعم</h2></div></div>
      <div class="campaign-grid">
        ${[
          ["🌱","محاور المناخ للشباب","تمكين فرق شبابية من تنفيذ مشروعات خفض الانبعاثات وقياس أثرها.","68%","$82,400"],
          ["💻","مراكز المهارات الرقمية","منح التدريب وخدمة الإنترنت للشباب الباحثين عن عمل.","54%","$61,800"],
          ["🕊️","مراكز الحوار والسلام","تمويل لقاءات آمنة لتوسيع الحوار بين المجموعات المختلفة.","76%","$92,150"]
        ].map(campaign => `
          <article class="campaign-card">
            <div class="campaign-cover">${campaign[0]}</div>
            <span class="tag">حملة نشطة</span>
            <h3>${campaign[1]}</h3>
            <p>${campaign[2]}</p>
            <div class="progress"><span style="width:${campaign[3]}"></span></div>
            <div class="progress-info"><span>${campaign[4]} جمعت</span><span>${campaign[3]} مكتمل</span></div>
            <div class="campaign-actions"><button class="primary-button donate-button" data-title="${campaign[1]}">ادعم المشروع</button></div>
          </article>`).join("")}
      </div>
      <div class="section-heading" style="margin-top:40px"><div><p class="eyebrow">المساءلة العامة</p><h2>شفافية الصندوق</h2></div></div>
      <div class="transparency-grid">
        <div class="transparency-card"><strong>82%</strong><span>للمشاريع والبرامج</span></div>
        <div class="transparency-card"><strong>11%</strong><span>للتشغيل والقياس</span></div>
        <div class="transparency-card"><strong>7%</strong><span>للمراجعة والمنصة</span></div>
        <div class="transparency-card"><strong>ربع سنوي</strong><span>تقرير رقابي منشور</span></div>
      </div>
      <div class="demo-note">هذا نموذج منتج. قبل جمع تبرعات حقيقية يلزم تحديد الجهة القانونية، وفحص الالتزام، وسياسة استرداد، ومزوّد دفع مُرخّص في الدول المستهدفة.</div>
    </section>`;
  bindDonationButtons();
  document.querySelector("#fundFeatured").addEventListener("click", () => openDonation("مراكز الحوار والسلام"));
}

function aboutPage() {
  app.innerHTML = `
    <section class="page">
      <div class="about-hero"><p class="eyebrow">من نحن</p><h1>شباب اليوم، صُنّاع القرار غدًا</h1><p>مجلس الشباب العالمي شبكة مستقلة تهدف إلى تمثيل الشباب بجدية وشفافية، وتحويل أفكارهم إلى مبادرات وقرارات قابلة للتنفيذ بالتعاون مع المجتمعات والمؤسسات وصناع القرار.</p></div>
      <div class="value-grid">
        <article class="value-card"><h3>التمثيل الحقيقي</h3><p>نضمن التنوع الجغرافي والاجتماعي وتوزيع الفرص بشكل عادل على جميع الأعضاء.</p></article>
        <article class="value-card"><h3>العمل القائم على الأدلة</h3><p>تُبنى توصياتنا على مشاورات الشباب والبحث والمقاييس القابلة للقياس.</p></article>
        <article class="value-card"><h3>الشفافية والمساءلة</h3><p>نعرض الخطط والميزانيات والنتائج، ونراقب التزام الشركاء بالمصالح العامة.</p></article>
      </div>
    </section>`;
}

function navigate(page) {
  document.querySelectorAll(".nav-link").forEach(link => link.classList.toggle("active", link.dataset.page === page));
  if (page === "fund") fundPage();
  else if (page === "proposals") proposalsPage();
  else if (page === "council") councilPage();
  else if (page === "about") aboutPage();
  else homePage();
  app.scrollIntoView({ behavior: "smooth", block: "start" });
}

function bindPageActions() {
  document.querySelectorAll("[data-page]").forEach(button => button.addEventListener("click", () => navigate(button.dataset.page)));
}

function getVotes() {
  try { return JSON.parse(localStorage.getItem("youth-council-votes") || "[]"); } catch { return []; }
}

function bindVoteButtons() {
  document.querySelectorAll(".vote-button").forEach(button => button.addEventListener("click", () => {
    const id = Number(button.dataset.id);
    const votes = getVotes();
    if (votes.includes(id)) return showToast("صوتك مسجل بالفعل لهذه المبادرة");
    votes.push(id);
    localStorage.setItem("youth-council-votes", JSON.stringify(votes));
    button.textContent = "تم التصويت ✓";
    showToast("شكرًا لمشاركة صوتك");
  }));
}

function openDonation(title) {
  document.querySelector("#donationTitle").textContent = `ادعم: ${title}`;
  donationDialog.showModal();
}

function bindDonationButtons() {
  document.querySelectorAll(".donate-button").forEach(button => {
    button.addEventListener("click", () => openDonation(button.dataset.title));
  });
}

document.querySelectorAll("#donationOptions .donation-option").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelectorAll("#donationOptions .donation-option").forEach(option => option.classList.remove("active"));
    button.classList.add("active");
    document.querySelector("#customAmount").value = button.dataset.amount;
  });
});

document.querySelector("#customAmount").addEventListener("input", event => {
  document.querySelectorAll("#donationOptions .donation-option").forEach(option => option.classList.remove("active"));
  const matching = document.querySelector(`#donationOptions [data-amount="${event.target.value}"]`);
  if (matching) matching.classList.add("active");
});

document.querySelector("#donationForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const amount = Number(document.querySelector("#customAmount").value);
  if (!Number.isFinite(amount) || amount < 1) return;
  donationDialog.close();
  form.reset();
  document.querySelector("#customAmount").value = "50";
  showToast(`تم تسجيل تبرع تجريبي بقيمة $${amount}`);
});

function showToast(message) {
  document.querySelector(".toast")?.remove();
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

document.querySelectorAll(".nav-link").forEach(link => link.addEventListener("click", () => navigate(link.dataset.page)));
document.querySelector("#homeButton").addEventListener("click", () => navigate("home"));
document.querySelector("#joinButton").addEventListener("click", () => joinDialog.showModal());
document.querySelector("#joinForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = Object.fromEntries(new FormData(form));
  localStorage.setItem("youth-council-member", JSON.stringify(data));
  joinDialog.close();
  form.reset();
  showToast("تم إرسال طلب الانضمام بنجاح");
});

document.querySelector("#searchButton").addEventListener("click", () => {
  searchDialog.showModal();
  document.querySelector("#globalSearch").focus();
});
document.querySelector("#closeSearch").addEventListener("click", () => searchDialog.close());
document.querySelector("#globalSearch").addEventListener("input", event => {
  const term = event.target.value.trim().toLowerCase();
  if (!term) { document.querySelector("#searchResults").innerHTML = ""; return; }
  const items = [
    ...proposals.map(p => ({ title: p.title, detail: p.category, page: "proposals" })),
    ...members.map(m => ({ title: m.name, detail: `${m.role} — ${m.region}`, page: "council" }))
  ].filter(item => `${item.title} ${item.detail}`.toLowerCase().includes(term));
  document.querySelector("#searchResults").innerHTML = items.length
    ? items.map(item => `<button class="search-item" data-page="${item.page}"><strong>${item.title}</strong><small>${item.detail}</small></button>`).join("")
    : "<p style='color:#68758a;padding:12px'>لا توجد نتائج مطابقة</p>";
  document.querySelectorAll(".search-item").forEach(button => button.addEventListener("click", () => {
    searchDialog.close();
    navigate(button.dataset.page);
  }));
});

navigate("home");
