const prodentsServices = [
    {
        num: "01",
        title: "Organisational Analysis",
        icon: "briefcase",
        desc: "A structured study of structure, roles, processes and gaps, giving leadership a clear picture of what to fix first.",
        href: "business-management.html"
    },
    {
        num: "02",
        title: "Market Research and Competitor Intelligence",
        icon: "megaphone",
        desc: "Evidence-based market studies, competitor benchmarking and market intelligence to guide positioning, pricing and expansion..",
        href: "marketing-brand.html"
    },
    {
        num: "03",
        title: "Branding Strategy",
        icon: "search",
        desc: "Brand positioning, identity and messaging that make a business recognisable and trusted in its market.",
        href: "research-intelligence.html"
    },
    {
        num: "04",
        title: "Physical, Digital and Phygital Marketing",
        icon: "rocket",
        desc: "On-ground campaigns, performance-driven digital marketing and integrated phygital experiences that generate leads and grow sales..",
        href: "startup-advisory.html"
    },
    {
        num: "05",
        title: "Financial Advisory",
        icon: "award",
        desc: "Practical guidance on costing, budgeting, cash flow and funding decisions for sound financial health.",
        href: "training-development.html"
    },
    {
        num: "06",
        title: "Technology and Digital Transformation",
        icon: "kanban",
        desc: "Right-sized digital tools, MIS and process automation that modernise operations without overwhelming the team..",
        href: "project-management.html"
    },
    {
        num: "07",
        title: "HR Strategy and Performance Management",
        icon: "cpu",
        desc: "Workforce planning, role design, HR policies and fair appraisal systems that attract, reward and retain talent.",
        href: "technology-transformation.html"
    },
    {
        num: "08",
        title: "Training, Development and Mentoring",
        icon: "users",
        desc: "Skill-building programmes and one-to-one corporate mentoring that grow capability from the shop floor to leadership..",
        href: "hr-organisational.html"
    },
    {
        num: "09",
        title: "Project Management",
        icon: "landmark",
        desc: "Planning, execution and tracking of business initiatives so they are delivered on time and within scope..",
        href: "financial-advisory.html"
    },
    {
        num: "10",
        title: "Academic Guidance",
        icon: "graduation-cap",
        desc: "Guidance for students and institutions on projects, case studies and industry exposure that connect learning to real business..",
        href: "education-academic.html"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const gridContainer = document.getElementById('services-grid-mount');
    const scrollStage = document.getElementById('services-scroll-stage');
    const progressBar = document.getElementById('unfold-progress-bar');
    const statusText = document.getElementById('unfold-status-text');

    if (!gridContainer) return;

    // 1. Render all 10 clickable service cards
    gridContainer.innerHTML = prodentsServices.map((service, idx) => `
        <a 
           data-index="${idx}"
           class="service-card group block rounded-3xl bg-slate-50 hover:bg-[#0a1930] border border-slate-200/90 hover:border-[#60a5fa]/35 p-6 flex flex-col justify-between shadow-md">
            
            <span class="service-watermark pointer-events-none select-none absolute -bottom-3 -right-2 font-display font-extrabold text-7xl text-slate-200/55 group-hover:text-[#132c52]/80 z-0">
                ${service.num}
            </span>

            <div class="relative z-10">
                <div class="flex items-center justify-between mb-5">
                    <div class="w-11 h-11 rounded-2xl bg-white group-hover:bg-gradient-to-br group-hover:from-[#2563eb] group-hover:to-[#3b82f6] border border-slate-200 group-hover:border-transparent text-[#2563eb] group-hover:text-white flex items-center justify-center shadow-sm transition-all duration-300">
                        <i data-lucide="${service.icon}" class="w-5 h-5"></i>
                    </div>
                    <span class="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-400 group-hover:text-[#93c5fd] transition-colors">
                        ${service.num}
                    </span>
                </div>

                <h3 class="font-display font-bold text-lg text-[#0a1930] group-hover:text-white transition-colors mb-2 leading-snug">
                    ${service.title}
                </h3>
                <p class="text-xs sm:text-sm text-slate-600 group-hover:text-slate-300/95 leading-relaxed transition-colors">
                    ${service.desc}
                </p>
            </div>

            <div class="relative z-10 pt-4 mt-5 border-t border-slate-200/80 group-hover:border-[#60a5fa]/20 flex items-center justify-between text-[11px] font-bold uppercase tracking-widest text-[#2563eb] group-hover:text-[#60a5fa] transition-colors">
               
            </div>
        </a>
    `).join('');

    if (window.lucide) {
        lucide.createIcons();
    }

    const cards = Array.from(gridContainer.querySelectorAll('.service-card'));
    let isFullyUnfolded = false;

    // Smooth cubic ease-out curve
    const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);

    // 2. Scroll-Driven Fold -> Unfold Calculation
    function updateCardUnfold() {
        if (!scrollStage || window.innerWidth < 1024) {
            // Reset transforms cleanly on mobile/tablet
            cards.forEach(card => {
                card.style.transform = '';
                card.style.opacity = '1';
                card.style.zIndex = '';
            });
            isFullyUnfolded = true;
            return;
        }

        const stageRect = scrollStage.getBoundingClientRect();
        const scrollableDistance = stageRect.height - window.innerHeight;
        if (scrollableDistance <= 0) return;

        // Calculate normalized scroll progress (0 = folded stack, 1 = fully unfolded grid)
        const rawProgress = -stageRect.top / scrollableDistance;
        const progress = Math.max(0, Math.min(1, rawProgress));
        const eased = easeOutCubic(progress);
        const foldAmount = 1 - eased; // 1 = completely folded, 0 = flat in grid

        isFullyUnfolded = progress >= 0.96;

        // Update UI progress bar & label
        if (progressBar) progressBar.style.width = `${Math.round(progress * 100)}%`;
        if (statusText) {
            statusText.textContent = isFullyUnfolded
                ? '10 Practices Unlocked'
                : `Unfolding Deck (${Math.round(progress * 100)}%)`;
        }

        const gridRect = gridContainer.getBoundingClientRect();
        const gridCenterX = gridRect.left + gridRect.width / 2;
        const gridCenterY = gridRect.top + gridRect.height / 2;

        cards.forEach((card, index) => {
            // Measure natural grid cell position without active transform
            const prevTransform = card.style.transform;
            card.style.transform = 'none';
            const cardRect = card.getBoundingClientRect();
            card.style.transform = prevTransform;

            const cardCenterX = cardRect.left + cardRect.width / 2;
            const cardCenterY = cardRect.top + cardRect.height / 2;

            // Offset needed to pull card into the central folded stack
            const deltaX = (gridCenterX - cardCenterX) * foldAmount;
            const deltaY = (gridCenterY - cardCenterY + index * 3) * foldAmount;

            // Alternating fan angle & 3D folder tilt when stacked
            const fanAngle = ((index - 4.5) * 2.6) * foldAmount;
            const foldRotateX = 16 * foldAmount;
            const foldScale = 1 - (0.08 * foldAmount);

            // Stack order: Card 01 sits on top of the folded deck
            card.style.zIndex = foldAmount > 0.05 ? String(20 - index) : '1';
            card.style.pointerEvents = progress > 0.75 ? 'auto' : 'none';

            if (!isFullyUnfolded) {
                card.style.transform = `
                    perspective(1100px)
                    translate3d(${deltaX.toFixed(1)}px, ${deltaY.toFixed(1)}px, 0px)
                    rotateZ(${fanAngle.toFixed(2)}deg)
                    rotateX(${foldRotateX.toFixed(2)}deg)
                    scale(${foldScale.toFixed(3)})
                `;
            }
        });
    }

    // 3. Hover 3D Tilt & Spotlight (Active once unfolded)
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            if (!isFullyUnfolded) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            const rotateX = ((y - centerY) / centerY) * -4;
            const rotateY = ((x - centerX) / centerX) * 4;

            card.style.transform = `perspective(900px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-6px)`;
        });

        card.addEventListener('mouseleave', () => {
            if (!isFullyUnfolded) return;
            card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
        });
    });

    // Smooth scroll listener using requestAnimationFrame
    let ticking = false;
    window.addEventListener('scroll', () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                updateCardUnfold();
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });

    window.addEventListener('resize', updateCardUnfold);
    updateCardUnfold();
});
