/* ===================================================================
   ProcureAI — App Logic & Interactivity
   AI Procurement OS for Small Businesses
   =================================================================== */

// =====================================================================
// PARTICLES BACKGROUND
// =====================================================================
(function initParticles() {
  const canvas = document.getElementById('particles-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let particles = [];
  const PARTICLE_COUNT = 60;

  function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function createParticle() {
    return {
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 0.5,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      opacity: Math.random() * 0.5 + 0.1,
    };
  }

  function init() {
    resize();
    particles = Array.from({ length: PARTICLE_COUNT }, createParticle);
  }

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(96, 165, 250, ${p.opacity})`;
      ctx.fill();
      p.x += p.speedX;
      p.y += p.speedY;
      if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
      if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.strokeStyle = `rgba(96, 165, 250, ${0.06 * (1 - dist / 150)})`;
          ctx.lineWidth = 0.5;
          ctx.stroke();
        }
      }
    }
    requestAnimationFrame(draw);
  }

  window.addEventListener('resize', resize);
  init();
  draw();
})();

// =====================================================================
// NAVBAR SCROLL EFFECT
// =====================================================================
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger-btn');
  const mobileNav = document.getElementById('mobile-nav');
  const closeBtn = document.getElementById('mobile-close-btn');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  if (hamburger) {
    hamburger.addEventListener('click', () => {
      mobileNav.classList.add('open');
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      mobileNav.classList.remove('open');
    });
  }
})();

function closeMobileNav() {
  const mobileNav = document.getElementById('mobile-nav');
  if (mobileNav) mobileNav.classList.remove('open');
}

// =====================================================================
// SCROLL REVEAL ANIMATION
// =====================================================================
(function initReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    },
    { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
})();

// =====================================================================
// ANIMATED COUNTERS
// =====================================================================
(function initCounters() {
  const counters = document.querySelectorAll('.hero-stat .number');
  let animated = false;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !animated) {
          animated = true;
          counters.forEach((counter) => {
            const target = parseInt(counter.dataset.count);
            const duration = 2000;
            const start = performance.now();

            function update(now) {
              const elapsed = now - start;
              const progress = Math.min(elapsed / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const current = Math.floor(eased * target);

              if (target >= 1000) {
                counter.textContent = current.toLocaleString() + '+';
              } else {
                counter.textContent = current + '%';
              }

              if (progress < 1) {
                requestAnimationFrame(update);
              }
            }
            requestAnimationFrame(update);
          });
        }
      });
    },
    { threshold: 0.5 }
  );

  if (counters.length > 0) {
    observer.observe(counters[0].closest('.hero-stats'));
  }
})();

// =====================================================================
// MOCK DATA
// =====================================================================
const MOCK = {
  suppliers: [
    {
      rank: 1,
      name: 'Bangkok Dairy Co., Ltd. · บริษัท กรุงเทพแดรี่ จำกัด',
      details: '📍 Pathum Thani · ปทุมธานี | ⭐ 4.8 | 🚚 Free delivery · ส่งฟรี',
      price: '฿185/kg',
      badge: 'Best Price · ราคาดีสุด',
      badgeClass: 'badge-emerald',
    },
    {
      rank: 2,
      name: 'Makro Wholesale · แม็คโครค้าส่ง',
      details: '📍 All branches · ทุกสาขา | ⭐ 4.5 | MOQ: 5kg',
      price: '฿198/kg',
      badge: 'Trusted · น่าเชื่อถือ',
      badgeClass: 'badge-blue',
    },
    {
      rank: 3,
      name: 'Zhongshan Dairy Factory · โรงงานนมจงซาน',
      details: '📍 Guangdong, China · กวางตุ้ง จีน | ⭐ 4.3 | via 1688.com | 🚚 7-14 days',
      price: '฿152/kg',
      badge: 'Lowest Price · ราคาต่ำสุด',
      badgeClass: 'badge-amber',
    },
    {
      rank: 4,
      name: 'Thai Agro Foods · ไทยอะโกรฟู้ดส์',
      details: '📍 Samut Prakan · สมุทรปราการ | ⭐ 4.6 | 🚚 Next day · ส่งวันถัดไป',
      price: '฿192/kg',
      badge: 'Fast Delivery · ส่งเร็ว',
      badgeClass: 'badge-cyan',
    },
    {
      rank: 5,
      name: 'Alibaba Global Dairy · อาลีบาบา โกลบอล แดรี่',
      details: '📍 Multiple origins | ⭐ 4.1 | MOQ: 100kg | 🚚 14-21 days',
      price: '฿140/kg',
      badge: 'Bulk Only · ซื้อขั้นต่ำสูง',
      badgeClass: 'badge-violet',
    },
  ],

  priceData: [
    {
      product: 'Butter (Unsalted) · เนย (จืด)',
      emoji: '🧈',
      category: 'dairy',
      makro: 198,
      local: 220,
      t1688: 152,
      alibaba: 140,
      rating: 4.5,
      best: '1688',
    },
    {
      product: 'All-Purpose Flour · แป้งอเนกประสงค์',
      emoji: '🌾',
      category: 'flour',
      makro: 32,
      local: 38,
      t1688: 28,
      alibaba: 25,
      rating: 4.2,
      best: 'Alibaba',
    },
    {
      product: 'Palm Oil (5L) · น้ำมันปาล์ม (5L)',
      emoji: '🫒',
      category: 'oil',
      makro: 189,
      local: 210,
      t1688: 165,
      alibaba: 158,
      rating: 4.3,
      best: 'Alibaba',
    },
    {
      product: 'White Sugar · น้ำตาลทราย',
      emoji: '🍬',
      category: 'sugar',
      makro: 28,
      local: 32,
      t1688: 22,
      alibaba: 20,
      rating: 4.1,
      best: 'Alibaba',
    },
    {
      product: 'Fresh Eggs (30) · ไข่ไก่ (30 ฟอง)',
      emoji: '🥚',
      category: 'dairy',
      makro: 125,
      local: 110,
      t1688: null,
      alibaba: null,
      rating: 4.7,
      best: 'Local',
    },
    {
      product: 'Bread Flour · แป้งขนมปัง',
      emoji: '🍞',
      category: 'flour',
      makro: 45,
      local: 52,
      t1688: 38,
      alibaba: 35,
      rating: 4.4,
      best: 'Alibaba',
    },
    {
      product: 'Cream Cheese · ครีมชีส',
      emoji: '🧀',
      category: 'dairy',
      makro: 320,
      local: 350,
      t1688: 280,
      alibaba: 265,
      rating: 4.6,
      best: 'Alibaba',
    },
    {
      product: 'Soybean Oil (5L) · น้ำมันถั่วเหลือง (5L)',
      emoji: '🛢️',
      category: 'oil',
      makro: 175,
      local: 195,
      t1688: 145,
      alibaba: 138,
      rating: 4.0,
      best: 'Alibaba',
    },
  ],

  groupBuys: [
    {
      product: 'Unsalted Butter (Anchor) · เนยจืด (แองเคอร์)',
      emoji: '🧈',
      target: 500,
      current: 380,
      unit: 'kg',
      normalPrice: '฿210/kg',
      groupPrice: '฿168/kg',
      savings: '20%',
      members: 8,
      location: 'Bangkok · กรุงเทพฯ',
      timeLeft: '2d 14h · 2 วัน 14 ชม.',
      colors: ['#3B82F6', '#8B5CF6', '#EC4899', '#06B6D4', '#F59E0B', '#10B981', '#F97316', '#F43F5E'],
      initials: ['BK', 'SP', 'ML', 'KT', 'NP', 'SW', 'RT', '3+'],
    },
    {
      product: 'All-Purpose Flour (UFM) · แป้งสาลี (ยูเอฟเอ็ม)',
      emoji: '🌾',
      target: 1000,
      current: 720,
      unit: 'kg',
      normalPrice: '฿38/kg',
      groupPrice: '฿29/kg',
      savings: '24%',
      members: 12,
      location: 'Chiang Mai · เชียงใหม่',
      timeLeft: '1d 8h · 1 วัน 8 ชม.',
      colors: ['#8B5CF6', '#3B82F6', '#10B981', '#F59E0B', '#EC4899', '#06B6D4'],
      initials: ['CM', 'YT', 'RS', 'PK', 'ND', '7+'],
    },
    {
      product: 'Palm Oil (Morakot) · น้ำมันปาล์ม (มรกต)',
      emoji: '🫒',
      target: 200,
      current: 145,
      unit: 'units (5L)',
      normalPrice: '฿210/unit',
      groupPrice: '฿172/unit',
      savings: '18%',
      members: 5,
      location: 'Phuket · ภูเก็ต',
      timeLeft: '4d 6h · 4 วัน 6 ชม.',
      colors: ['#06B6D4', '#3B82F6', '#8B5CF6', '#10B981', '#F59E0B'],
      initials: ['PK', 'KR', 'ST', 'WN', 'BT'],
    },
  ],

  billItems: [
    { name: 'Butter 1kg · เนย 1 กก.', current: 220, best: 185, source: 'Bangkok Dairy' },
    { name: 'Flour 5kg · แป้ง 5 กก.', current: 190, best: 145, source: '1688.com' },
    { name: 'Sugar 2kg · น้ำตาล 2 กก.', current: 64, best: 44, source: 'Alibaba' },
    { name: 'Eggs x30 · ไข่ 30 ฟอง', current: 125, best: 108, source: 'Talad Thai · ตลาดไท' },
    { name: 'Palm Oil 5L · น้ำมันปาล์ม 5L', current: 210, best: 172, source: 'Group Buy · ซื้อรวม' },
    { name: 'Cream Cheese · ครีมชีส', current: 350, best: 280, source: '1688.com' },
    { name: 'Vanilla Extract · วานิลลา', current: 180, best: 120, source: 'Alibaba' },
  ],

  surplusItems: [
    {
      emoji: '🧈',
      name: 'Anchor Butter 1kg · เนยแองเคอร์ 1 กก.',
      supplier: 'CP Foods Factory · โรงงาน ซีพี ฟู้ดส์',
      reason: 'Near expiry · ใกล้หมดอายุ',
      oldPrice: '฿210',
      newPrice: '฿126',
      discount: '-40%',
      countdown: '5d left · เหลือ 5 วัน',
    },
    {
      emoji: '🌾',
      name: 'UFM Bread Flour 22.5kg · แป้งขนมปัง UFM',
      supplier: 'United Flour Mill · ยูไนเต็ดแป้ง',
      reason: 'Old packaging · บรรจุภัณฑ์เก่า',
      oldPrice: '฿890',
      newPrice: '฿534',
      discount: '-40%',
      countdown: '12d left · เหลือ 12 วัน',
    },
    {
      emoji: '🧀',
      name: 'Philadelphia Cream Cheese · ครีมชีสฟิลาเดลเฟีย',
      supplier: 'Mondelez Thailand · มอนเดลิซ ไทยแลนด์',
      reason: 'Overstock · สินค้าค้างสต็อก',
      oldPrice: '฿350',
      newPrice: '฿210',
      discount: '-40%',
      countdown: '8d left · เหลือ 8 วัน',
    },
    {
      emoji: '🫒',
      name: 'Morakot Palm Oil 5L · น้ำมันปาล์มมรกต',
      supplier: 'Lam Soon Thailand · แลม ซูน ไทยแลนด์',
      reason: 'B-grade label · ฉลากเกรดรอง',
      oldPrice: '฿210',
      newPrice: '฿147',
      discount: '-30%',
      countdown: '15d left · เหลือ 15 วัน',
    },
  ],

  deadstockItems: [
    {
      name: 'Chocolate Chips 2kg · ช็อกโกแลตชิพ 2 กก.',
      seller: 'Sweet Bakery BKK · เบเกอรี่สวีท กทม.',
      distance: '3.2 km',
      price: '฿180',
      originalPrice: '฿350',
      reason: 'Excess stock · สต็อกส่วนเกิน',
      qty: '15 bags · 15 ถุง',
    },
    {
      name: 'Whipping Cream 1L · วิปปิ้งครีม 1L',
      seller: 'Café Latte Chiang Mai · คาเฟ่ลาเต้ เชียงใหม่',
      distance: '1.8 km',
      price: '฿95',
      originalPrice: '฿165',
      reason: 'Near expiry (7 days) · ใกล้หมดอายุ (7 วัน)',
      qty: '24 units · 24 กล่อง',
    },
    {
      name: 'Sesame Oil 500ml · น้ำมันงา 500ml',
      seller: 'Dim Sum House · ร้านติ่มซำ',
      distance: '5.1 km',
      price: '฿60',
      originalPrice: '฿120',
      reason: 'Menu change · เปลี่ยนเมนู',
      qty: '30 bottles · 30 ขวด',
    },
  ],

  marketData: [
    {
      name: 'Talad Thai · ตลาดไท',
      location: 'Pathum Thani · ปทุมธานี',
      open: true,
      hours: '04:00 - 18:00',
      items: [
        { name: 'Pork · หมู', price: '฿145/kg', change: '+2.1%', up: true },
        { name: 'Chicken · ไก่', price: '฿78/kg', change: '-1.3%', up: false },
        { name: 'Shrimp · กุ้ง', price: '฿280/kg', change: '+5.2%', up: true },
        { name: 'Rice · ข้าว', price: '฿28/kg', change: '-0.5%', up: false },
      ],
    },
    {
      name: 'Simummuang Market · ตลาดสี่มุมเมือง',
      location: 'Rangsit · รังสิต',
      open: true,
      hours: '02:00 - 14:00',
      items: [
        { name: 'Onion · หัวหอม', price: '฿35/kg', change: '-3.2%', up: false },
        { name: 'Garlic · กระเทียม', price: '฿85/kg', change: '+1.8%', up: true },
        { name: 'Chili · พริก', price: '฿120/kg', change: '+8.5%', up: true },
        { name: 'Tomato · มะเขือเทศ', price: '฿45/kg', change: '-2.1%', up: false },
      ],
    },
    {
      name: 'Khlong Toei Market · ตลาดคลองเตย',
      location: 'Bangkok · กรุงเทพฯ',
      open: false,
      hours: '03:00 - 12:00',
      items: [
        { name: 'Squid · ปลาหมึก', price: '฿220/kg', change: '+3.4%', up: true },
        { name: 'Crab · ปู', price: '฿380/kg', change: '-1.7%', up: false },
        { name: 'Fish · ปลา', price: '฿95/kg', change: '+0.8%', up: true },
        { name: 'Coconut · มะพร้าว', price: '฿25/pcs', change: '+4.2%', up: true },
      ],
    },
  ],

  tickerItems: [
    { name: '🧈 Butter · เนย', price: '฿198', change: '+2.4%', up: true },
    { name: '🌾 Flour · แป้ง', price: '฿32', change: '-1.2%', up: false },
    { name: '🫒 Palm Oil · น้ำมันปาล์ม', price: '฿189', change: '+0.8%', up: true },
    { name: '🍬 Sugar · น้ำตาล', price: '฿28', change: '-0.5%', up: false },
    { name: '🥚 Eggs · ไข่', price: '฿125', change: '+3.1%', up: true },
    { name: '🧀 Cheese · ชีส', price: '฿320', change: '+1.5%', up: true },
    { name: '🥩 Pork · หมู', price: '฿145', change: '+2.1%', up: true },
    { name: '🍗 Chicken · ไก่', price: '฿78', change: '-1.3%', up: false },
    { name: '🦐 Shrimp · กุ้ง', price: '฿280', change: '+5.2%', up: true },
    { name: '🍚 Rice · ข้าว', price: '฿28', change: '-0.5%', up: false },
  ],

  negotiationMessages: [
    {
      who: 'ai',
      text: '您好！我们对大量购买黄油感兴趣。您的最低数量是多少？',
      translation: 'Hello! We are interested in bulk purchasing butter. What is your minimum order quantity?',
      lang: 'Chinese → English · จีน → อังกฤษ',
    },
    {
      who: 'supplier',
      text: '你好！MOQ是500公斤，价格是每公斤152泰铢。',
      translation: 'Hi! MOQ is 500kg, price is 152 THB per kg.',
      lang: 'Chinese → Thai · จีน → ไทย',
    },
    {
      who: 'ai',
      text: '我们有8家面包店的联合订单，总计800公斤。能否以每公斤140泰铢的价格？包含运费吗？',
      translation: 'We have a combined order of 8 bakeries totaling 800kg. Can we get 140 THB/kg? Does it include shipping?',
      lang: 'Auto-translated · แปลอัตโนมัติ',
    },
    {
      who: 'supplier',
      text: '800公斤的话，可以给145泰铢/公斤，包括到曼谷的运费。',
      translation: 'For 800kg, I can do 145 THB/kg including shipping to Bangkok.',
      lang: 'Chinese → English · จีน → อังกฤษ',
    },
    {
      who: 'ai',
      text: '如果我们签一年合同，每月800公斤，能不能140泰铢？我们可以预付第一批。',
      translation: "For a 1-year contract, 800kg/month, can we do 140 THB? We'll prepay the first batch.",
      lang: 'Auto-negotiation · ต่อรองอัตโนมัติ',
    },
    {
      who: 'supplier',
      text: '好的，成交！140泰铢/公斤，年度合同。我会发正式报价单。',
      translation: "Deal! 140 THB/kg for annual contract. I'll send the formal quotation.",
      lang: 'Chinese → English · จีน → อังกฤษ',
    },
  ],
};

// =====================================================================
// AI CHAT SIMULATION
// =====================================================================
(function initAIChat() {
  const chatMessages = document.getElementById('chat-messages');
  const chatInput = document.getElementById('chat-input');
  const chatSendBtn = document.getElementById('chat-send-btn');
  const heroSearchInput = document.getElementById('hero-search-input');
  const heroSearchBtn = document.getElementById('hero-search-btn');

  if (!chatMessages) return;

  function addMessage(type, content) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${type}`;
    const emoji = type === 'user' ? '👤' : '🤖';
    msg.innerHTML = `
      <div class="avatar">${emoji}</div>
      <div class="bubble">${content}</div>
    `;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  function typewriterEffect(element, text, speed = 15) {
    return new Promise((resolve) => {
      let i = 0;
      element.textContent = '';
      function type() {
        if (i < text.length) {
          element.textContent += text.charAt(i);
          i++;
          setTimeout(type, speed);
        } else {
          resolve();
        }
      }
      type();
    });
  }

  function showSupplierResults() {
    const msg = document.createElement('div');
    msg.className = 'chat-msg ai';
    let suppHTML = `<div class="avatar">🤖</div><div class="bubble">
      <strong>🔍 Found 5 suppliers for butter · พบ 5 ซัพพลายเออร์สำหรับเนย</strong>
      <p style="font-size:0.85rem; color:var(--t-muted); margin: 8px 0;">Ranked by total cost (price + shipping + quality) · จัดอันดับตามต้นทุนรวม</p>
      <div class="supplier-results">`;

    MOCK.suppliers.forEach((s) => {
      suppHTML += `
        <div class="supplier-card">
          <div class="rank ${s.rank === 1 ? 'gold' : ''}">${s.rank}</div>
          <div class="info">
            <div class="name">${s.name}</div>
            <div class="details">${s.details}</div>
            <span class="badge ${s.badgeClass}" style="margin-top:4px">${s.badge}</span>
          </div>
          <div class="price">
            <div class="amount">${s.price}</div>
            <div class="unit">per kg · ต่อ กก.</div>
          </div>
        </div>`;
    });

    suppHTML += '</div></div>';
    msg.innerHTML = suppHTML;
    chatMessages.appendChild(msg);
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  async function handleSearch(query) {
    if (!query.trim()) return;

    addMessage('user', query);

    // Thinking delay
    const thinking = document.createElement('div');
    thinking.className = 'chat-msg ai';
    thinking.innerHTML = `<div class="avatar">🤖</div><div class="bubble"><em style="color:var(--t-muted)">🔍 Searching suppliers... · กำลังค้นหาซัพพลายเออร์...</em></div>`;
    chatMessages.appendChild(thinking);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    await new Promise((r) => setTimeout(r, 1500));
    thinking.remove();

    showSupplierResults();
  }

  chatSendBtn?.addEventListener('click', () => {
    handleSearch(chatInput.value);
    chatInput.value = '';
  });

  chatInput?.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
      handleSearch(chatInput.value);
      chatInput.value = '';
    }
  });

  heroSearchBtn?.addEventListener('click', () => {
    const query = heroSearchInput.value || 'Where can I buy butter at wholesale price? · ซื้อเนยราคาส่งได้ที่ไหน?';
    heroSearchInput.value = '';
    // Scroll to chat
    document.getElementById('ai-search')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => handleSearch(query), 800);
  });
})();

// =====================================================================
// PRICE COMPARISON TABLE
// =====================================================================
(function initPriceTable() {
  const tbody = document.getElementById('price-table-body');
  if (!tbody) return;

  function renderTable(data) {
    tbody.innerHTML = '';
    data.forEach((item) => {
      const prices = [
        { key: 'makro', val: item.makro },
        { key: 'local', val: item.local },
        { key: '1688', val: item.t1688 },
        { key: 'alibaba', val: item.alibaba },
      ];
      const validPrices = prices.filter((p) => p.val !== null);
      const minPrice = Math.min(...validPrices.map((p) => p.val));

      const row = document.createElement('tr');
      row.innerHTML = `
        <td>
          <div class="supplier-cell">
            <div class="supplier-logo">${item.emoji}</div>
            <span>${item.product}</span>
          </div>
        </td>
        <td class="${item.makro === minPrice ? 'best-price' : ''}">
          ${item.makro ? '฿' + item.makro + '/kg' : '—'}
        </td>
        <td class="${item.local === minPrice ? 'best-price' : ''}">
          ${item.local ? '฿' + item.local + '/kg' : '—'}
        </td>
        <td class="${item.t1688 === minPrice ? 'best-price' : ''}">
          ${item.t1688 ? '฿' + item.t1688 + '/kg' : '—'}
        </td>
        <td class="${item.alibaba === minPrice ? 'best-price' : ''}">
          ${item.alibaba ? '฿' + item.alibaba + '/kg' : '—'}
        </td>
        <td><span class="star-rating">${'★'.repeat(Math.floor(item.rating))}${'☆'.repeat(5 - Math.floor(item.rating))}</span> ${item.rating}</td>
        <td><span class="badge badge-emerald">${item.best}</span></td>
      `;
      tbody.appendChild(row);
    });
  }

  renderTable(MOCK.priceData);

  // Category tabs
  document.querySelectorAll('[data-category]').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('[data-category]').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      const cat = tab.dataset.category;
      const filtered = cat === 'all' ? MOCK.priceData : MOCK.priceData.filter((p) => p.category === cat);
      renderTable(filtered);
    });
  });
})();

// =====================================================================
// GROUP BUYING CARDS
// =====================================================================
(function initGroupBuy() {
  const container = document.getElementById('group-buy-cards');
  if (!container) return;

  MOCK.groupBuys.forEach((gb) => {
    const pct = Math.round((gb.current / gb.target) * 100);
    const card = document.createElement('div');
    card.className = 'group-buy-card reveal';
    card.innerHTML = `
      <div style="font-size:2rem; margin-bottom: var(--space-md);">${gb.emoji}</div>
      <div class="product-name">${gb.product}</div>
      <div class="group-meta">
        <span class="badge badge-blue">📍 ${gb.location}</span>
        <span class="badge badge-amber">⏰ ${gb.timeLeft}</span>
      </div>
      <div class="progress-bar">
        <div class="fill" style="width: 0%;" data-target="${pct}"></div>
      </div>
      <div class="progress-info">
        <span>${gb.current}/${gb.target} ${gb.unit}</span>
        <span>${pct}% reached · ถึงแล้ว</span>
      </div>
      <div class="group-avatars">
        ${gb.initials
          .slice(0, 6)
          .map((init, i) => `<div class="avatar-circle" style="background:${gb.colors[i]}">${init}</div>`)
          .join('')}
      </div>
      <div class="group-savings">
        <span>💰</span>
        <div>
          <div><span style="color:var(--t-muted)">Normal: </span><s>${gb.normalPrice}</s> → <span class="save-amount">${gb.groupPrice}</span></div>
          <div style="font-size:0.8rem; color:var(--c-emerald)">Save ${gb.savings} · ประหยัด ${gb.savings}</div>
        </div>
      </div>
      <button class="btn btn-primary btn-sm" style="width:100%; margin-top: var(--space-lg);">
        Join Group · เข้าร่วมกลุ่ม
      </button>
    `;
    container.appendChild(card);
  });

  // Animate progress bars on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const fill = entry.target.querySelector('.fill');
          if (fill) {
            setTimeout(() => {
              fill.style.width = fill.dataset.target + '%';
            }, 300);
          }
        }
      });
    },
    { threshold: 0.3 }
  );

  container.querySelectorAll('.group-buy-card').forEach((card) => observer.observe(card));
})();

// =====================================================================
// PRICE FORECAST CHART
// =====================================================================
(function initForecastChart() {
  const canvas = document.getElementById('forecast-chart');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  function drawChart() {
    const w = canvas.parentElement.offsetWidth;
    const h = 300;
    canvas.width = w * 2;
    canvas.height = h * 2;
    canvas.style.width = w + 'px';
    canvas.style.height = h + 'px';
    ctx.scale(2, 2);

    const padding = { top: 30, right: 30, bottom: 40, left: 60 };
    const chartW = w - padding.left - padding.right;
    const chartH = h - padding.top - padding.bottom;

    // Generate price data (historical + forecast)
    const historicalPoints = 20;
    const forecastPoints = 8;
    const totalPoints = historicalPoints + forecastPoints;

    const basePrice = 190;
    const prices = [];
    let currentPrice = basePrice;

    for (let i = 0; i < historicalPoints; i++) {
      currentPrice += (Math.random() - 0.45) * 8;
      currentPrice = Math.max(170, Math.min(220, currentPrice));
      prices.push(currentPrice);
    }

    // Forecast: trending up
    for (let i = 0; i < forecastPoints; i++) {
      currentPrice += Math.random() * 4 + 1;
      currentPrice = Math.min(235, currentPrice);
      prices.push(currentPrice);
    }

    const minP = Math.min(...prices) - 10;
    const maxP = Math.max(...prices) + 10;

    function xPos(i) {
      return padding.left + (i / (totalPoints - 1)) * chartW;
    }
    function yPos(val) {
      return padding.top + (1 - (val - minP) / (maxP - minP)) * chartH;
    }

    // Background grid
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 0.5;
    for (let i = 0; i <= 5; i++) {
      const y = padding.top + (i / 5) * chartH;
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(w - padding.right, y);
      ctx.stroke();

      const val = maxP - (i / 5) * (maxP - minP);
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.font = '11px Inter';
      ctx.textAlign = 'right';
      ctx.fillText('฿' + Math.round(val), padding.left - 8, y + 4);
    }

    // X-axis labels
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct'];
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.font = '11px Inter';
    ctx.textAlign = 'center';
    for (let i = 0; i < months.length; i++) {
      const x = padding.left + (i / (months.length - 1)) * chartW;
      ctx.fillText(months[i], x, h - 10);
    }

    // Forecast zone
    const fxStart = xPos(historicalPoints - 1);
    ctx.fillStyle = 'rgba(245, 158, 11, 0.05)';
    ctx.fillRect(fxStart, padding.top, w - padding.right - fxStart, chartH);

    // Forecast label
    ctx.fillStyle = 'rgba(245, 158, 11, 0.5)';
    ctx.font = '11px Inter';
    ctx.textAlign = 'center';
    ctx.fillText('AI Forecast · พยากรณ์', (fxStart + w - padding.right) / 2, padding.top + 18);

    // Dashed line at forecast start
    ctx.strokeStyle = 'rgba(245, 158, 11, 0.3)';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.moveTo(fxStart, padding.top);
    ctx.lineTo(fxStart, padding.top + chartH);
    ctx.stroke();
    ctx.setLineDash([]);

    // Historical line - gradient fill
    const gradientFill = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartH);
    gradientFill.addColorStop(0, 'rgba(59, 130, 246, 0.15)');
    gradientFill.addColorStop(1, 'rgba(59, 130, 246, 0)');

    ctx.beginPath();
    ctx.moveTo(xPos(0), padding.top + chartH);
    for (let i = 0; i < historicalPoints; i++) {
      ctx.lineTo(xPos(i), yPos(prices[i]));
    }
    ctx.lineTo(xPos(historicalPoints - 1), padding.top + chartH);
    ctx.fillStyle = gradientFill;
    ctx.fill();

    // Historical line
    const lineGrad = ctx.createLinearGradient(xPos(0), 0, xPos(historicalPoints - 1), 0);
    lineGrad.addColorStop(0, '#3B82F6');
    lineGrad.addColorStop(1, '#06B6D4');

    ctx.beginPath();
    for (let i = 0; i < historicalPoints; i++) {
      if (i === 0) ctx.moveTo(xPos(i), yPos(prices[i]));
      else ctx.lineTo(xPos(i), yPos(prices[i]));
    }
    ctx.strokeStyle = lineGrad;
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Forecast line (dashed)
    ctx.beginPath();
    ctx.moveTo(xPos(historicalPoints - 1), yPos(prices[historicalPoints - 1]));
    for (let i = historicalPoints; i < totalPoints; i++) {
      ctx.lineTo(xPos(i), yPos(prices[i]));
    }
    ctx.strokeStyle = '#F59E0B';
    ctx.lineWidth = 2.5;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Forecast fill
    const fGrad = ctx.createLinearGradient(0, padding.top, 0, padding.top + chartH);
    fGrad.addColorStop(0, 'rgba(245, 158, 11, 0.1)');
    fGrad.addColorStop(1, 'rgba(245, 158, 11, 0)');

    ctx.beginPath();
    ctx.moveTo(xPos(historicalPoints - 1), padding.top + chartH);
    ctx.lineTo(xPos(historicalPoints - 1), yPos(prices[historicalPoints - 1]));
    for (let i = historicalPoints; i < totalPoints; i++) {
      ctx.lineTo(xPos(i), yPos(prices[i]));
    }
    ctx.lineTo(xPos(totalPoints - 1), padding.top + chartH);
    ctx.fillStyle = fGrad;
    ctx.fill();

    // Dots on historical
    for (let i = 0; i < historicalPoints; i++) {
      ctx.beginPath();
      ctx.arc(xPos(i), yPos(prices[i]), 3, 0, Math.PI * 2);
      ctx.fillStyle = '#3B82F6';
      ctx.fill();
    }

    // Dots on forecast
    for (let i = historicalPoints; i < totalPoints; i++) {
      ctx.beginPath();
      ctx.arc(xPos(i), yPos(prices[i]), 3, 0, Math.PI * 2);
      ctx.fillStyle = '#F59E0B';
      ctx.fill();
    }

    // Current price label
    const lastHistPrice = prices[historicalPoints - 1];
    ctx.fillStyle = '#06B6D4';
    ctx.font = 'bold 12px Inter';
    ctx.textAlign = 'left';
    ctx.fillText('฿' + Math.round(lastHistPrice), xPos(historicalPoints - 1) + 8, yPos(lastHistPrice) - 8);

    // Predicted price label
    const lastPrice = prices[totalPoints - 1];
    ctx.fillStyle = '#F59E0B';
    ctx.fillText('฿' + Math.round(lastPrice), xPos(totalPoints - 1) + 8, yPos(lastPrice) - 8);
  }

  drawChart();
  window.addEventListener('resize', drawChart);
})();

// =====================================================================
// BILL SCANNER
// =====================================================================
(function initBillScanner() {
  const demoBtn = document.getElementById('demo-scan-btn');
  const uploadZone = document.getElementById('bill-upload-zone');
  const results = document.getElementById('scan-results');
  const itemsContainer = document.getElementById('scan-items');

  if (!demoBtn) return;

  demoBtn.addEventListener('click', () => {
    uploadZone.style.display = 'none';
    results.style.display = 'block';

    let totalSaved = 0;
    itemsContainer.innerHTML = '';

    MOCK.billItems.forEach((item, idx) => {
      const saved = item.current - item.best;
      totalSaved += saved;

      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'scan-item';
        el.style.animation = 'fadeInUp 0.4s var(--ease-out)';
        el.innerHTML = `
          <span class="item-name">${item.name}</span>
          <span class="original-price">฿${item.current}</span>
          <span class="best-price">฿${item.best}</span>
          <span class="saving badge badge-emerald">-฿${saved} (${item.source})</span>
        `;
        itemsContainer.appendChild(el);

        // Update totals
        const runningTotal = MOCK.billItems.slice(0, idx + 1).reduce((s, i) => s + (i.current - i.best), 0);
        document.getElementById('total-savings').textContent = '฿' + (runningTotal * 4).toLocaleString();
        document.getElementById('yearly-savings').textContent = '฿' + (runningTotal * 48).toLocaleString();
      }, idx * 300);
    });
  });
})();

// =====================================================================
// FACTORY SURPLUS
// =====================================================================
(function initSurplus() {
  const grid = document.getElementById('surplus-grid');
  if (!grid) return;

  MOCK.surplusItems.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'surplus-card reveal';
    card.innerHTML = `
      <div class="card-img">
        ${item.emoji}
        <div class="countdown">⏰ ${item.countdown}</div>
        <div class="discount-badge">${item.discount}</div>
      </div>
      <div class="card-body">
        <h4>${item.name}</h4>
        <div class="supplier-name">🏭 ${item.supplier}</div>
        <span class="badge badge-amber" style="margin-bottom: var(--space-md); display:inline-flex;">${item.reason}</span>
        <div class="price-row">
          <span class="old-price">${item.oldPrice}</span>
          <span class="new-price">${item.newPrice}</span>
        </div>
        <button class="btn btn-primary btn-sm" style="width:100%; margin-top: var(--space-md);">
          Order Now · สั่งซื้อเลย
        </button>
      </div>
    `;
    grid.appendChild(card);
  });
})();

// =====================================================================
// VOICE ASSISTANT
// =====================================================================
(function initVoice() {
  const voiceBtn = document.getElementById('voice-btn');
  const waveform = document.getElementById('voice-waveform');
  const response = document.getElementById('voice-response');

  if (!voiceBtn) return;

  // Create waveform bars
  for (let i = 0; i < 30; i++) {
    const bar = document.createElement('div');
    bar.className = 'bar';
    bar.style.height = '4px';
    waveform.appendChild(bar);
  }

  let isListening = false;
  let waveInterval;

  voiceBtn.addEventListener('click', () => {
    if (isListening) return;
    isListening = true;
    voiceBtn.classList.add('listening');
    waveform.style.display = 'flex';
    response.classList.remove('visible');

    // Animate waveform
    waveInterval = setInterval(() => {
      waveform.querySelectorAll('.bar').forEach((bar) => {
        const h = Math.random() * 40 + 4;
        bar.style.height = h + 'px';
        bar.style.background = `linear-gradient(to top, #3B82F6, #06B6D4)`;
      });
    }, 100);

    // Stop after 3 seconds
    setTimeout(() => {
      clearInterval(waveInterval);
      voiceBtn.classList.remove('listening');
      isListening = false;

      // Reset bars
      waveform.querySelectorAll('.bar').forEach((bar) => {
        bar.style.height = '4px';
      });

      // Show response
      setTimeout(() => {
        waveform.style.display = 'none';
        response.innerHTML = `
          <div style="display:flex; align-items:center; gap: var(--space-md); margin-bottom: var(--space-lg);">
            <div style="width:40px; height:40px; border-radius:var(--r-md); background: var(--g-primary); display:flex; align-items:center; justify-content:center;">🤖</div>
            <div>
              <strong>AI Found 3 Options · AI พบ 3 ตัวเลือก</strong>
              <div style="font-size:0.8rem; color:var(--t-muted)">for "real butter under 200 THB, deliver tomorrow" · สำหรับ "เนยแท้ไม่เกิน 200 บาท ส่งพรุ่งนี้"</div>
            </div>
          </div>
          <div style="display:flex; flex-direction:column; gap:var(--space-sm);">
            <div class="supplier-card">
              <div class="rank gold">1</div>
              <div class="info">
                <div class="name">Bangkok Dairy · กรุงเทพแดรี่</div>
                <div class="details">📍 Pathum Thani · 🚚 Tomorrow AM · พรุ่งนี้เช้า</div>
              </div>
              <div class="price"><div class="amount">฿185/kg</div></div>
            </div>
            <div class="supplier-card">
              <div class="rank">2</div>
              <div class="info">
                <div class="name">Thai Agro Foods · ไทยอะโกร</div>
                <div class="details">📍 Samut Prakan · 🚚 Tomorrow PM · พรุ่งนี้บ่าย</div>
              </div>
              <div class="price"><div class="amount">฿192/kg</div></div>
            </div>
            <div class="supplier-card">
              <div class="rank">3</div>
              <div class="info">
                <div class="name">Makro Online · แม็คโครออนไลน์</div>
                <div class="details">📍 All branches · 🚚 Tomorrow · พรุ่งนี้</div>
              </div>
              <div class="price"><div class="amount">฿198/kg</div></div>
            </div>
          </div>
        `;
        response.classList.add('visible');
      }, 300);
    }, 3000);
  });
})();

// =====================================================================
// VISUAL SEARCH
// =====================================================================
(function initVisualSearch() {
  const demoBtn = document.getElementById('visual-demo-btn');
  const results = document.getElementById('visual-results');
  const uploadZone = document.getElementById('visual-upload-zone');

  if (!demoBtn) return;

  demoBtn.addEventListener('click', () => {
    uploadZone.innerHTML = `
      <div style="font-size:4rem; margin-bottom: var(--space-md);">🧈</div>
      <h3>Product Identified! · ระบุสินค้าได้!</h3>
      <p style="margin-top: var(--space-sm); font-size: 0.9rem; color: var(--c-emerald);">
        ✓ Anchor Unsalted Butter 1kg · เนยจืดแองเคอร์ 1 กก.
      </p>
    `;
    uploadZone.style.borderColor = 'var(--c-emerald)';
    uploadZone.style.background = 'rgba(16, 185, 129, 0.05)';

    results.style.display = 'flex';
    results.innerHTML = `
      <div class="visual-result-item" style="animation: fadeInUp 0.4s var(--ease-out);">
        <div>
          <div style="font-weight:600;">🏭 Manufacturer · ผู้ผลิต</div>
          <div style="font-size:0.85rem; color:var(--t-muted)">Fonterra Co-operative Group, New Zealand</div>
        </div>
      </div>
      <div class="visual-result-item" style="animation: fadeInUp 0.4s var(--ease-out) 0.1s both;">
        <div>
          <div style="font-weight:600;">💰 Retail Price · ราคาปลีก</div>
          <div style="font-size:0.85rem; color:var(--t-muted)">฿259 (Tops, Villa Market)</div>
        </div>
      </div>
      <div class="visual-result-item" style="animation: fadeInUp 0.4s var(--ease-out) 0.2s both;">
        <div>
          <div style="font-weight:600;">📦 Wholesale Price · ราคาส่ง</div>
          <div style="font-size:0.85rem; color:var(--c-emerald); font-weight:700;">฿185/kg (Bangkok Dairy)</div>
        </div>
      </div>
      <div class="visual-result-item" style="animation: fadeInUp 0.4s var(--ease-out) 0.3s both;">
        <div>
          <div style="font-weight:600;">🌏 Factory Direct · จากโรงงาน</div>
          <div style="font-size:0.85rem; color:var(--t-muted)">฿140/kg via 1688.com (MOQ: 500kg)</div>
        </div>
      </div>
      <div class="visual-result-item" style="animation: fadeInUp 0.4s var(--ease-out) 0.4s both;">
        <div>
          <div style="font-weight:600;">🚚 Shipping Cost · ค่าจัดส่ง</div>
          <div style="font-size:0.85rem; color:var(--t-muted)">Free (local) · ฿15/kg (China import)</div>
        </div>
      </div>
      <div class="visual-result-item" style="animation: fadeInUp 0.4s var(--ease-out) 0.5s both;">
        <div>
          <div style="font-weight:600;">📈 Est. Profit Margin · กำไรโดยประมาณ</div>
          <div style="font-size:0.85rem; color:var(--c-emerald); font-weight:700;">28-40% (if resold at retail)</div>
        </div>
      </div>
    `;
  });
})();

// =====================================================================
// AI NEGOTIATION
// =====================================================================
(function initNegotiation() {
  const container = document.getElementById('negotiation-messages');
  const demoBtn = document.getElementById('negotiation-demo-btn');

  if (!demoBtn) return;

  let isPlaying = false;

  demoBtn.addEventListener('click', () => {
    if (isPlaying) return;
    isPlaying = true;
    container.innerHTML = '';
    demoBtn.textContent = '⏸ Playing... · กำลังเล่น...';

    MOCK.negotiationMessages.forEach((msg, idx) => {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = `neg-msg ${msg.who}`;
        el.innerHTML = `
          <div class="msg-avatar">${msg.who === 'ai' ? '🤖' : '🏭'}</div>
          <div>
            <div class="msg-bubble">
              <div style="margin-bottom:4px;">${msg.text}</div>
              <div style="font-size:0.8rem; color:var(--t-muted); font-style:italic;">📝 ${msg.translation}</div>
            </div>
            <div class="neg-lang-tag">🌐 ${msg.lang}</div>
          </div>
        `;
        container.appendChild(el);
        container.scrollTop = container.scrollHeight;

        if (idx === MOCK.negotiationMessages.length - 1) {
          setTimeout(() => {
            // Show success
            const success = document.createElement('div');
            success.style.cssText = 'text-align:center; padding: var(--space-lg); animation: fadeInUp 0.4s var(--ease-out);';
            success.innerHTML = `
              <span class="badge badge-emerald" style="font-size: 0.9rem; padding: 0.5rem 1rem;">
                ✅ Deal Closed! · ปิดดีลสำเร็จ! — ฿140/kg (saved 27% · ประหยัด 27%)
              </span>
            `;
            container.appendChild(success);
            container.scrollTop = container.scrollHeight;

            isPlaying = false;
            demoBtn.textContent = '▶ Play Again · เล่นอีกครั้ง';
          }, 800);
        }
      }, idx * 1200);
    });
  });
})();

// =====================================================================
// TRUST SCORE
// =====================================================================
(function initTrustScore() {
  const scoreRing = document.getElementById('score-ring');
  const scoreNumber = document.getElementById('score-number');
  const metricsContainer = document.getElementById('score-metrics');

  if (!scoreRing) return;

  const score = 92;
  const circumference = 2 * Math.PI * 90; // r=90

  const metrics = [
    { name: 'Price Competitiveness · ราคาแข่งขันได้', value: 88, color: '#3B82F6' },
    { name: 'Product Quality · คุณภาพสินค้า', value: 95, color: '#10B981' },
    { name: 'Delivery Performance · ประสิทธิภาพการส่ง', value: 91, color: '#06B6D4' },
    { name: 'Customer Reviews · รีวิวลูกค้า', value: 94, color: '#8B5CF6' },
    { name: 'Reliability · ความน่าเชื่อถือ', value: 90, color: '#F59E0B' },
  ];

  // Render metrics
  metricsContainer.innerHTML = metrics
    .map(
      (m) => `
    <div class="score-metric">
      <div class="metric-header">
        <span>${m.name}</span>
        <span style="color:${m.color}; font-weight:600;">${m.value}%</span>
      </div>
      <div class="metric-bar">
        <div class="metric-fill" style="width: 0%; background: ${m.color};" data-target="${m.value}"></div>
      </div>
    </div>
  `
    )
    .join('');

  // Animate on scroll
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // Animate ring
          const offset = circumference - (score / 100) * circumference;
          scoreRing.style.strokeDashoffset = offset;

          // Animate number
          let current = 0;
          const duration = 2000;
          const start = performance.now();
          function animate(now) {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            current = Math.floor(eased * score);
            scoreNumber.textContent = current;
            if (progress < 1) requestAnimationFrame(animate);
          }
          requestAnimationFrame(animate);

          // Animate metric bars
          document.querySelectorAll('.metric-fill').forEach((fill, i) => {
            setTimeout(() => {
              fill.style.width = fill.dataset.target + '%';
            }, i * 200);
          });

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.3 }
  );

  observer.observe(document.getElementById('trust-score-circle'));
})();

// =====================================================================
// DEADSTOCK MARKETPLACE
// =====================================================================
(function initDeadstock() {
  const grid = document.getElementById('deadstock-grid');
  if (!grid) return;

  MOCK.deadstockItems.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'deadstock-card reveal';
    card.innerHTML = `
      <div class="ds-header">
        <h4>${item.name}</h4>
        <span class="badge badge-rose">${item.reason}</span>
      </div>
      <div class="ds-meta">
        <div class="ds-meta-row">🏪 ${item.seller}</div>
        <div class="ds-meta-row">📍 ${item.distance} away · ห่าง ${item.distance}</div>
        <div class="ds-meta-row">📦 ${item.qty}</div>
      </div>
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom: var(--space-md);">
        <div>
          <span style="text-decoration: line-through; color: var(--t-muted);">${item.originalPrice}</span>
          <span style="font-weight:800; font-size:1.2rem; color:var(--c-emerald); margin-left: var(--space-sm);">${item.price}</span>
        </div>
        <span class="badge badge-emerald">-${Math.round((1 - parseInt(item.price.replace('฿', '')) / parseInt(item.originalPrice.replace('฿', ''))) * 100)}%</span>
      </div>
      <div style="display:flex; gap:var(--space-sm);">
        <button class="btn btn-primary btn-sm" style="flex:1;">Buy · ซื้อ</button>
        <button class="btn btn-secondary btn-sm" style="flex:1;">Chat · แชท</button>
      </div>
    `;
    grid.appendChild(card);
  });
})();

// =====================================================================
// LIVE MARKET DATA
// =====================================================================
(function initLiveMarket() {
  const tickerTrack = document.getElementById('ticker-track');
  const marketCards = document.getElementById('market-cards');

  if (!tickerTrack) return;

  // Ticker - duplicate for seamless loop
  const tickerHTML = MOCK.tickerItems
    .map(
      (item) => `
    <div class="ticker-item">
      <span class="item-name">${item.name}</span>
      <span class="item-price">${item.price}</span>
      <span class="item-change ${item.up ? 'up' : 'down'}">${item.up ? '▲' : '▼'} ${item.change}</span>
    </div>
  `
    )
    .join('');

  tickerTrack.innerHTML = tickerHTML + tickerHTML;

  // Market cards
  MOCK.marketData.forEach((market) => {
    const card = document.createElement('div');
    card.className = 'market-card reveal';
    card.innerHTML = `
      <div class="market-name">${market.name}</div>
      <div class="market-status">
        <div class="dot ${market.open ? 'open' : 'closed'}"></div>
        <span>${market.open ? 'Open · เปิด' : 'Closed · ปิด'}</span>
        <span style="color:var(--t-muted); margin-left: auto; font-size:0.8rem;">🕐 ${market.hours}</span>
      </div>
      <div style="font-size:0.8rem; color:var(--t-muted); margin-bottom: var(--space-md);">📍 ${market.location}</div>
      <div class="market-items">
        ${market.items
          .map(
            (item) => `
          <div class="market-item-row">
            <span>${item.name}</span>
            <span style="font-weight:600;">${item.price}</span>
            <span class="${item.up ? 'item-change up' : 'item-change down'}" style="font-size:0.8rem;">${item.up ? '▲' : '▼'} ${item.change}</span>
          </div>
        `
          )
          .join('')}
      </div>
    `;
    marketCards.appendChild(card);
  });
})();

// =====================================================================
// RE-OBSERVE DYNAMICALLY ADDED .reveal ELEMENTS
// =====================================================================
(function reObserveReveals() {
  setTimeout(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.reveal:not(.visible)').forEach((el) => observer.observe(el));
  }, 500);
})();

// =====================================================================
// SMOOTH SCROLL FOR NAV LINKS
// =====================================================================
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (e) => {
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});

console.log('%c🚀 ProcureAI — AI Procurement OS', 'font-size: 16px; font-weight: bold; color: #3B82F6;');
console.log('%cระบบจัดซื้ออัจฉริยะสำหรับธุรกิจขนาดเล็ก', 'font-size: 12px; color: #06B6D4;');
