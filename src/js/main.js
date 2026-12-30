// ===================== RENDER PROJECTS =====================
    const projectsGrid = document.getElementById('projects-grid');

    function renderProjects(filter = 'all') {
      const list = filter === 'all' ? projects : projects.filter((p) => p.category === filter);
      projectsGrid.innerHTML = list.map((p, idx) => `
        <article data-project-id="${p.id}" class="project-card glass-card tilt-card rounded-3xl overflow-hidden flex flex-col cursor-pointer group reveal visible" style="animation-delay:${idx * 60}ms">
          <div class="relative h-48 overflow-hidden bg-slate-900">
            <img src="${p.image}" alt="${p.title}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out" />
            <div class="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/20 to-transparent"></div>
            <span class="absolute top-3.5 left-3.5 text-[11px] font-semibold px-3 py-1 rounded-full bg-slate-950/80 backdrop-blur-md border border-cyan-400/30 text-cyan-300">
              ${p.categoryLabel}
            </span>
            <span class="absolute top-3.5 right-3.5 text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-950/75 text-slate-300">
              ${p.date}
            </span>
          </div>
          <div class="p-6 flex-1 flex flex-col">
            <h3 class="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors mb-2 leading-snug">${p.title}</h3>
            <p class="text-xs sm:text-sm text-slate-400 leading-relaxed mb-4 flex-1">${p.shortDesc}</p>
            <div class="flex flex-wrap gap-1.5 mb-5">
              ${p.tech.slice(0, 4).map((t) => `<span class="text-[11px] px-2.5 py-1 rounded-lg bg-slate-800/80 border border-slate-700/70 text-slate-300">${t}</span>`).join('')}
              ${p.tech.length > 4 ? `<span class="text-[11px] px-2 py-1 rounded-lg bg-cyan-500/10 text-cyan-300">+${p.tech.length - 4}</span>` : ''}
            </div>
            <div class="flex items-center justify-between text-xs font-semibold text-cyan-400 pt-3 border-t border-slate-800/80">
              <span>Lihat Detail</span>
              <i data-lucide="arrow-up-right" class="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"></i>
            </div>
          </div>
        </article>
      `).join('');

      // Re-attach click listeners & tilt
      projectsGrid.querySelectorAll('.project-card').forEach((card) => {
        card.addEventListener('click', () => openProjectModal(card.dataset.projectId));
        bindTiltCard(card);
      });
      if (window.lucide) lucide.createIcons();
    }

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach((b) => {
          b.classList.remove('active', 'bg-cyan-500', 'text-obsidian', 'shadow-lg', 'shadow-cyan-500/25');
          b.classList.add('bg-slate-900/80', 'border', 'border-slate-700/80', 'text-slate-300');
        });
        btn.classList.add('active', 'bg-cyan-500', 'text-obsidian', 'shadow-lg', 'shadow-cyan-500/25');
        btn.classList.remove('bg-slate-900/80', 'border', 'border-slate-700/80', 'text-slate-300');
        renderProjects(btn.dataset.filter);
      });
    });

    // ===================== RENDER CERTS =====================
    const certsGrid = document.getElementById('certs-grid');
    certsGrid.innerHTML = certifications.map((c, idx) => {
      const a = accentMap[c.accent] || accentMap.cyan;
      return `
        <div class="glass-card tilt-card rounded-3xl p-6 flex flex-col justify-between reveal reveal-delay-${(idx % 3) + 1}">
          <div>
            <div class="flex items-start justify-between gap-3 mb-4">
              <div class="w-11 h-11 rounded-2xl ${a.bg} border ${a.border} flex items-center justify-center ${a.text} shrink-0">
                <i data-lucide="${c.icon}" class="w-5 h-5"></i>
              </div>
              <span class="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-slate-800/80 text-slate-300 whitespace-nowrap">${c.date}</span>
            </div>
            <h3 class="text-sm sm:text-base font-bold text-white leading-snug mb-1.5">${c.title}</h3>
            <p class="text-xs font-medium ${a.text} mb-4">${c.issuer}</p>
          </div>
          <div class="flex items-center justify-between gap-2 pt-3 border-t border-slate-800/80">
            <span class="font-mono text-[11px] text-slate-400 truncate" title="${c.credentialId}">${c.credentialId}</span>
            <button data-cred="${c.credentialId}" class="copy-cred-btn shrink-0 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-slate-800/90 hover:bg-cyan-500/20 hover:text-cyan-300 text-[11px] font-medium text-slate-300 transition-colors">
              <i data-lucide="copy" class="w-3 h-3"></i> Salin
            </button>
          </div>
        </div>
      `;
    }).join('');

    certsGrid.querySelectorAll('.copy-cred-btn').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        copyText(btn.dataset.cred, 'ID Kredensial berhasil disalin!');
      });
    });

    // ===================== RENDER SKILLS TABS =====================
    const skillContent = document.getElementById('skill-content');
    function renderSkillTab(tabKey) {
      const data = skillsData[tabKey];
      skillContent.innerHTML = `
        <div class="grid md:grid-cols-12 gap-8 items-start">
          <div class="md:col-span-5 space-y-4">
            <h3 class="text-2xl font-extrabold text-white">${data.title}</h3>
            <p class="text-sm text-slate-400 leading-relaxed">${data.desc}</p>
            <div class="flex flex-wrap gap-2 pt-2">
              ${data.tags.map((tag) => `<span class="text-xs font-medium px-3 py-1.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-slate-200 hover:border-cyan-400/50 hover:text-cyan-300 transition-colors">${tag}</span>`).join('')}
            </div>
          </div>
          <div class="md:col-span-7 space-y-5">
            ${data.bars.map((bar) => `
              <div>
                <div class="flex justify-between text-xs sm:text-sm font-medium mb-2">
                  <span class="text-slate-200">${bar.name}</span>
                  <span class="text-cyan-300 font-semibold">${bar.level}%</span>
                </div>
                <div class="h-2.5 w-full rounded-full bg-slate-800/90 overflow-hidden">
                  <div class="skill-fill h-full rounded-full bg-gradient-to-r ${data.color}" data-level="${bar.level}"></div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
      requestAnimationFrame(() => {
        skillContent.querySelectorAll('.skill-fill').forEach((el) => {
          setTimeout(() => { el.style.width = el.dataset.level + '%'; }, 60);
        });
      });
    }

    document.querySelectorAll('.skill-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        document.querySelectorAll('.skill-tab').forEach((t) => {
          t.classList.remove('active', 'bg-gradient-to-r', 'from-cyan-500', 'to-sky-600', 'text-white', 'shadow-lg', 'shadow-cyan-500/20');
          t.classList.add('bg-slate-900/80', 'border', 'border-slate-700/80', 'text-slate-300');
        });
        tab.classList.add('active', 'bg-gradient-to-r', 'from-cyan-500', 'to-sky-600', 'text-white', 'shadow-lg', 'shadow-cyan-500/20');
        tab.classList.remove('bg-slate-900/80', 'border', 'border-slate-700/80', 'text-slate-300');
        renderSkillTab(tab.dataset.tab);
      });
    });

    // ===================== MODAL LOGIC =====================
    const modal = document.getElementById('project-modal');
    function openProjectModal(id) {
      const p = projects.find((item) => item.id === id);
      if (!p) return;
      document.getElementById('modal-image').src = p.image;
      document.getElementById('modal-image').alt = p.title;
      document.getElementById('modal-category').textContent = p.categoryLabel;
      document.getElementById('modal-title').textContent = p.title;
      document.getElementById('modal-role').textContent = p.role;
      document.getElementById('modal-date').textContent = p.date;
      document.getElementById('modal-desc').textContent = p.fullDesc;
      document.getElementById('modal-highlights').innerHTML = p.highlights
        .map((h) => `<li class="flex items-start gap-2.5"><i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-400 shrink-0 mt-0.5"></i><span>${h}</span></li>`)
        .join('');
      document.getElementById('modal-tech').innerHTML = p.tech
        .map((t) => `<span class="text-xs font-medium px-3 py-1 rounded-xl bg-slate-800/90 border border-slate-700 text-cyan-200">${t}</span>`)
        .join('');
      const linkWrap = document.getElementById('modal-link-wrap');
      const linkEl = document.getElementById('modal-link');
      if (p.url) {
        linkEl.href = p.url;
        linkWrap.classList.remove('hidden');
      } else {
        linkWrap.classList.add('hidden');
      }
      modal.classList.add('open');
      document.body.style.overflow = 'hidden';
      if (window.lucide) lucide.createIcons();
    }

    function closeProjectModal() {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }

    document.getElementById('close-modal-btn').addEventListener('click', closeProjectModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeProjectModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeProjectModal();
    });

    // ===================== COPY & TOAST =====================
    let toastTimer;
    function showToast(msg) {
      const toast = document.getElementById('toast');
      document.getElementById('toast-message').textContent = msg;
      toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
    }

    function copyText(text, successMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(successMsg)).catch(() => fallbackCopy(text, successMsg));
      } else {
        fallbackCopy(text, successMsg);
      }
    }

    function fallbackCopy(text, successMsg) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); } catch (_) {}
      document.body.removeChild(ta);
      showToast(successMsg);
    }

    document.getElementById('copy-email-btn').addEventListener('click', () => {
      copyText('Defarel06@gmail.com', 'Email Defarel06@gmail.com berhasil disalin!');
    });

    // ===================== MOBILE MENU =====================
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    document.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', () => mobileMenu.classList.add('hidden'));
    });

    // ===================== 3D TILT + SPOTLIGHT =====================
    function bindTiltCard(card) {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        card.style.setProperty('--mouse-x', `${x}px`);
        card.style.setProperty('--mouse-y', `${y}px`);
        const rotateX = ((y / rect.height) - 0.5) * -6;
        const rotateY = ((x / rect.width) - 0.5) * 6;
        card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
      });
    }

    // ===================== TYPING EFFECT =====================
    const typingPhrases = [
      'IT Infrastructure & NOC Enthusiast',
      'MikroTik MTCNA & Red Hat RH124',
      'Full-Stack Web Developer',
      'Hardware Assembly & QC Operator',
      'Founder of Permana Laundry',
    ];
    let pIdx = 0, cIdx = 0, deleting = false;
    const typingEl = document.getElementById('typing-text');
    function typeLoop() {
      const current = typingPhrases[pIdx];
      if (!deleting) {
        cIdx++;
        typingEl.textContent = current.slice(0, cIdx);
        if (cIdx === current.length) {
          deleting = true;
          setTimeout(typeLoop, 1700);
          return;
        }
      } else {
        cIdx--;
        typingEl.textContent = current.slice(0, cIdx);
        if (cIdx === 0) {
          deleting = false;
          pIdx = (pIdx + 1) % typingPhrases.length;
        }
      }
      setTimeout(typeLoop, deleting ? 36 : 68);
    }

    // ===================== SCROLL EFFECTS =====================
    const progressBar = document.getElementById('scroll-progress');
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      progressBar.style.width = pct + '%';

      if (scrollTop > 40) {
        navbar.classList.add('bg-obsidian/80', 'backdrop-blur-xl', 'border-slate-800/80', 'shadow-lg');
        navbar.classList.remove('border-transparent');
      } else {
        navbar.classList.remove('bg-obsidian/80', 'backdrop-blur-xl', 'border-slate-800/80', 'shadow-lg');
        navbar.classList.add('border-transparent');
      }

      let currentId = '';
      sections.forEach((sec) => {
        const top = sec.offsetTop - 130;
        if (scrollTop >= top) currentId = sec.id;
      });
      navLinks.forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === '#' + currentId);
      });
    }, { passive: true });

    // Scroll Reveal & Counters Observer
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    function animateCounter(el) {
      const target = parseInt(el.dataset.target, 10) || 0;
      let current = 0;
      const step = Math.max(1, Math.ceil(target / 24));
      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          el.textContent = target + '+';
          clearInterval(timer);
        } else {
          el.textContent = current;
        }
      }, 55);
    }

    const counterObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          counterObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.5 });

    // ===================== INTERACTIVE PARTICLE CANVAS =====================
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let width = 0, height = 0, particles = [];
    const mouse = { x: null, y: null, radius: 130 };

    function resizeCanvas() {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      const count = Math.min(68, Math.max(28, Math.floor((width * height) / 21000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        r: Math.random() * 1.8 + 0.8,
        color: Math.random() > 0.5 ? 'rgba(34,211,238,' : 'rgba(139,92,246,',
      }));
    }

    let animFrame;
    function drawParticles() {
      ctx.clearRect(0, 0, width, height);
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.color + '0.65)';
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 130) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(34,211,238,${(1 - dist / 130) * 0.14})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        if (mouse.x !== null && mouse.y !== null) {
          const mdx = p.x - mouse.x;
          const mdy = p.y - mouse.y;
          const mdist = Math.hypot(mdx, mdy);
          if (mdist < mouse.radius) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(139,92,246,${(1 - mdist / mouse.radius) * 0.25})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }
      animFrame = requestAnimationFrame(drawParticles);
    }

    window.addEventListener('resize', resizeCanvas);
    window.addEventListener('mousemove', (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    }, { passive: true });
    window.addEventListener('mouseleave', () => {
      mouse.x = null;
      mouse.y = null;
    });

    // ===================== INIT =====================
    window.addEventListener('DOMContentLoaded', () => {
      renderProjects('all');
      renderSkillTab('networking');
      document.querySelectorAll('.tilt-card').forEach(bindTiltCard);
      document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
      document.querySelectorAll('.counter').forEach((el) => counterObserver.observe(el));
      typeLoop();
      resizeCanvas();
      if (animFrame) cancelAnimationFrame(animFrame);
      drawParticles();
      if (window.lucide) lucide.createIcons();
    });