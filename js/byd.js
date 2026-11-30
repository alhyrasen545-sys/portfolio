$(function () {

  /* ================= الوضع الليلي / النهاري ================= */
  const $html = $('html');

  function applyTheme(theme) {
    $html.attr('data-bs-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
    $('#themeToggle i').attr('class', theme === 'dark' ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill');
  }

  applyTheme(localStorage.getItem('portfolio-theme') || 'light');

  $('#themeToggle').on('click', function () {
    applyTheme($html.attr('data-bs-theme') === 'dark' ? 'light' : 'dark');
  });

  /* ================= إشعارات Toast ================= */
  function showToast(message, type = 'danger') {
    const icon = type === 'success' ? 'check-circle-fill' : 'exclamation-triangle-fill';
    const $toast = $(`
      <div class="toast align-items-center text-bg-${type} border-0 mb-2" role="alert">
        <div class="d-flex">
          <div class="toast-body"><i class="bi bi-${icon} me-1"></i> ${message}</div>
          <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
        </div>
      </div>
    `);
    $('#toastBox').append($toast);
    new bootstrap.Toast($toast[0], { delay: 4000 }).show();
    $toast.on('hidden.bs.toast', () => $toast.remove());
  }
  /* ================= التعليم ================= */
const education = [
  {
    degree: 'بكالوريوس هندسة الحاسوب',
    school: 'جامعة صنعاء',
    year: '2022 – حتى الآن',
    grade: 'المعدل التراكمي: 3.7 / 4.0',
    icon: 'bi-mortarboard-fill',
    details: [
      'تخصص: هندسة الحاسوب — مسار تطوير البرمجيات.',
      'مواد أساسية: هياكل البيانات، قواعد البيانات، شبكات الحاسوب، هندسة البرمجيات.',
      'مشروع التخرج: نظام إدارة مكتبة إلكتروني بواجهة ويب.'
    ]
  },
  {
    degree: 'شهادة الثانوية العامة',
    school: 'ثانوية الأمل النموذجية',
    year: '2019 – 2022',
    grade: 'النتيجة: 95% (ممتاز)',
    icon: 'bi-book-fill',
    details: [
      'شعبة: علمي (رياضيات وفيزياء).',
      'شاركت في أولمبياد الرياضيات على مستوى المدرسة.',
      'حصلت على المركز الثالث في مسابقة البرمجة المدرسية.'
    ]
  },
  {
    degree: 'دورة تطوير الويب المتكامل',
    school: 'منصة Coursera (شهادة معتمدة)',
    year: '2024',
    grade: 'شهادة إتمام بنجاح',
    icon: 'bi-award-fill',
    details: [
      'دورة شاملة في HTML5, CSS3, JavaScript, React.',
      'مشاريع عملية: متجر إلكتروني، لوحة تحكم، تطبيق طقس.',
      'شهادة موثقة يمكن التحقق منها عبر الرابط الرسمي.'
    ]
  }
];

$('#educationGrid').html(education.map(e => `
  <div class="col-md-6 col-lg-4">
    <div class="card edu-card h-100 border-0 shadow-sm">
      <div class="card-body p-4">
        <div class="d-flex align-items-start gap-3 mb-3">
          <div class="edu-icon"><i class="bi ${e.icon}"></i></div>
          <div>
            <h5 class="fw-bold mb-1">${e.degree}</h5>
            <p class="text-primary fw-semibold mb-1">${e.school}</p>
            <span class="badge text-bg-secondary">${e.year}</span>
          </div>
        </div>
        <p class="text-body-secondary small mb-3"><i class="bi bi-trophy me-1"></i>${e.grade}</p>
        <ul class="small mb-0 ps-3">
          ${e.details.map(d => `<li class="mb-1">${d}</li>`).join('')}
        </ul>
      </div>
    </div>
  </div>`).join(''));


/* ================= الخبرة العملية ================= */
const experience = [
  {
    role: 'مطوّر ويب متدرب',
    company: 'شركة التقنية الحديثة',
    period: 'يونيو 2024 – سبتمبر 2024',
    type: 'تدريب صيفي',
    icon: 'bi-briefcase-fill',
    desc: 'تدريب عملي على تطوير واجهات المستخدم باستخدام HTML وCSS وBootstrap وJavaScript.',
    tasks: [
      'المساهمة في تطوير واجهة لوحة تحكم داخلية للشركة.',
      'تحسين سرعة تحميل الصفحات بنسبة 30% عبر تحسين الصور والكود.',
      'كتابة اختبارات يدوية وإصلاح أخطاء الواجهة.'
    ]
  },
  {
    role: 'مطوّر واجهات أمامية (Freelance)',
    company: 'العمل الحر — عملاء متعددون',
    period: 'مارس 2024 – حتى الآن',
    type: 'عمل حر',
    icon: 'bi-laptop',
    desc: 'تصميم وتطوير مواقع شخصية ومتاجر صغيرة لعملاء مختلفين.',
    tasks: [
      'تسليم أكثر من 8 مشاريع ويب متجاوبة لعملاء في 3 دول.',
      'استخدام HTML5 + CSS3 + Bootstrap 5 + JavaScript + jQuery.',
      'تطبيق التحقق الفوري من المدخلات في كل نموذج تواصل.'
    ]
  },
  {
    role: 'رئيس فريق مشروع جامعي',
    company: 'جامعة صنعاء — كلية الهندسة',
    period: 'أكتوبر 2023 – فبراير 2024',
    type: 'مشروع أكاديمي',
    icon: 'bi-people-fill',
    desc: 'قيادة فريق من 4 طلاب لتطوير نظام إدارة مكتبة إلكتروني.',
    tasks: [
      'توزيع المهام ومتابعة سير العمل عبر Trello وGitHub.',
      'تطوير الواجهة الأمامية بالكامل باستخدام Bootstrap.',
      'عرض المشروع أمام لجنة التقييم وحصل على تقدير ممتاز.'
    ]
  }
];

$('#experienceGrid').html(`
  <div class="col-lg-10 mx-auto">
    <div class="timeline">
      ${experience.map(x => `
        <div class="timeline-item">
          <div class="timeline-dot"></div>
          <div class="card exp-card border-0 shadow-sm">
            <div class="card-body p-4">
              <div class="d-flex justify-content-between align-items-start flex-wrap gap-2 mb-2">
                <div>
                  <h5 class="fw-bold mb-1">
                    <i class="bi ${x.icon} text-primary me-1"></i>${x.role}
                  </h5>
                  <p class="text-primary fw-semibold mb-1">${x.company}</p>
                </div>
                <div class="text-end">
                  <span class="badge text-bg-primary mb-1">${x.type}</span><br>
                  <small class="text-body-secondary"><i class="bi bi-calendar3 me-1"></i>${x.period}</small>
                </div>
              </div>
              <p class="text-body-secondary small mb-3">${x.desc}</p>
              <ul class="small mb-0 ps-3">
                ${x.tasks.map(t => `<li class="mb-1">${t}</li>`).join('')}
              </ul>
            </div>
          </div>
        </div>`).join('')}
    </div>
  </div>`);

  /* ================= المهارات ================= */
  const skills = [
    { name: 'HTML5', icon: 'bi-filetype-html', level: 95 },
    { name: 'CSS3', icon: 'bi-filetype-css', level: 90 },
    { name: 'Bootstrap 5', icon: 'bi-bootstrap-fill', level: 90 },
    { name: 'JavaScript', icon: 'bi-filetype-js', level: 85 },
    { name: 'jQuery', icon: 'bi-code-slash', level: 80 },
    { name: 'React', icon: 'bi-braces', level: 70 },
    { name: 'Node.js', icon: 'bi-hdd-network', level: 65 },
    { name: 'Python', icon: 'bi-filetype-py', level: 75 },
    { name: 'MySQL', icon: 'bi-database', level: 70 },
    { name: 'Git & GitHub', icon: 'bi-git', level: 80 },
    { name: 'Figma', icon: 'bi-pen', level: 65 },
    { name: 'Responsive Design', icon: 'bi-phone', level: 90 }
  ];

  $('#skillsGrid').html(skills.map(s => `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card skill-card h-100 border-0 shadow-sm">
        <div class="card-body text-center py-4">
          <i class="bi ${s.icon} fs-1" style="color: var(--brand)"></i>
          <h6 class="fw-bold mt-2 mb-3">${s.name}</h6>
          <div class="progress skill-bar">
            <div class="progress-bar" data-width="${s.level}"></div>
          </div>
          <small class="text-body-secondary d-block mt-2">${s.level}%</small>
        </div>
      </div>
    </div>`).join(''));

  /* ================= المشاريع ================= */
  const projects = [
    {
      id: 1, title: 'متجر إلكتروني متكامل', category: 'web', categoryName: 'تطوير الويب',
      img: 'https://picsum.photos/seed/webshop/640/400',
      short: 'متجر إلكتروني لعرض المنتجات مع سلة مشتريات وفلترة.',
      desc: 'واجهة أمامية لمتجر إلكتروني متكامل تتيح تصفح المنتجات والبحث عنها وفلترتها، وإضافتها إلى السلة.',
      tech: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery'],
      features: ['سلة مشتريات تفاعلية', 'فلترة وبحث فوري', 'تصميم متجاوب', 'تحقق من البيانات'],
      link: '#'
    },
    {
      id: 2, title: 'موقع Portfolio شخصي', category: 'web', categoryName: 'تطوير الويب',
      img: 'https://picsum.photos/seed/portfolio2025/640/400',
      short: 'موقع شخصي لعرض المهارات والمشاريع مع وضع ليلي ونهاري.',
      desc: 'الموقع الذي تتصفحه الآن! يعرض نبذة ومهارات ومشاريع، مع فلترة ونوافذ منبثقة ووضع ليلي/نهاري.',
      tech: ['HTML5', 'CSS3', 'Bootstrap 5', 'JavaScript', 'jQuery'],
      features: ['فلترة المشاريع', 'نوافذ منبثقة', 'وضع ليلي/نهاري', 'تحقق فوري'],
      link: '#'
    },
    {
      id: 3, title: 'تطبيق الطقس', category: 'mobile', categoryName: 'تطبيقات الجوال',
      img: 'https://picsum.photos/seed/weather-app/640/400',
      short: 'تطبيق جوال يعرض حالة الطقس والتوقعات.',
      desc: 'تطبيق جوال يعتمد على API الطقس لعرض درجة الحرارة والرطوبة والتوقعات.',
      tech: ['React Native', 'JavaScript', 'OpenWeather API'],
      features: ['بحث عن المدن', 'توقعات 5 أيام', 'وضع ليلي', 'حفظ المدن المفضلة'],
      link: '#'
    },
    {
      id: 4, title: 'تطبيق إدارة المهام', category: 'mobile', categoryName: 'تطبيقات الجوال',
      img: 'https://picsum.photos/seed/tasks-app/640/400',
      short: 'تطبيق لتنظيم المهام اليومية مع تذكيرات.',
      desc: 'تطبيق لإدارة المهام يتيح الإضافة والتعديل والحذف والتصنيف مع مزامنة سحابية.',
      tech: ['React Native', 'Firebase', 'JavaScript'],
      features: ['إضافة/تعديل/حذف', 'تصنيفات', 'تذكيرات', 'مزامنة سحابية'],
      link: '#'
    },
    {
      id: 5, title: 'لوحة تحليل البيانات', category: 'data', categoryName: 'تحليل البيانات',
      img: 'https://picsum.photos/seed/dashboard-data/640/400',
      short: 'لوحة تفاعلية لعرض مؤشرات ورسوم بيانية.',
      desc: 'لوحة تعرض مؤشرات أداء رئيسية ورسوم بيانية لبيانات مبيعات تجريبية.',
      tech: ['Python', 'Pandas', 'Chart.js', 'HTML5', 'CSS3'],
      features: ['KPIs', 'رسوم تفاعلية', 'تصفية زمنية', 'تصميم متجاوب'],
      link: '#'
    },
    {
      id: 6, title: 'تصميم واجهة تطبيق مطعم', category: 'ui', categoryName: 'تصميم UI/UX',
      img: 'https://picsum.photos/seed/restaurant-ui/640/400',
      short: 'نموذج تصميم واجهة تطبيق طلب طعام.',
      desc: 'تصميم كامل لواجهة تطبيق طلب طعام مع نظام ألوان موحد ونموذج تفاعلي في Figma.',
      tech: ['Figma', 'UI Design', 'UX Research', 'Prototyping'],
      features: ['نظام تصميم موحد', 'نموذج تفاعلي', 'سهولة استخدام', 'تصميم متجاوب'],
      link: '#'
    }
  ];

  $('#projectsGrid').html(projects.map(p => `
    <div class="col-md-6 col-lg-4 project-item" data-category="${p.category}">
      <div class="card project-card h-100 border-0 shadow-sm">
        <div class="position-relative overflow-hidden">
          <img src="${p.img}" class="card-img-top" alt="${p.title}" loading="lazy">
          <span class="badge text-bg-primary position-absolute top-0 start-0 m-3">${p.categoryName}</span>
        </div>
        <div class="card-body d-flex flex-column">
          <h5 class="card-title fw-bold">${p.title}</h5>
          <p class="card-text text-body-secondary small flex-grow-1">${p.short}</p>
          <button class="btn btn-outline-primary btn-sm mt-2 project-details-btn" data-id="${p.id}">
            <i class="bi bi-eye me-1"></i> عرض التفاصيل
          </button>
        </div>
      </div>
    </div>`).join(''));

  /* ================= الفلترة ================= */
  $('#projectFilters').on('click', '.filter-btn', function () {
    const filter = $(this).data('filter');
    $('#projectFilters .filter-btn').removeClass('active btn-primary').addClass('btn-outline-primary');
    $(this).addClass('active btn-primary').removeClass('btn-outline-primary');

    $('.project-item').each(function () {
      const show = filter === 'all' || $(this).data('category') === filter;
      show ? $(this).stop(true, true).fadeIn(250) : $(this).stop(true, true).fadeOut(250);
    });
  });

  /* ================= النافذة المنبثقة ================= */
  $(document).on('click', '.project-details-btn', function () {
    const project = projects.find(p => p.id === Number($(this).data('id')));
    if (!project) return;

    $('#projectModal .modal-title').text(project.title);
    $('#projectModal .modal-body').html(`
      <img src="${project.img}" class="img-fluid rounded mb-4" alt="${project.title}">
      <span class="badge text-bg-primary mb-3">${project.categoryName}</span>
      <p class="mb-4">${project.desc}</p>
      <h6 class="fw-bold">التقنيات</h6>
      <div class="d-flex flex-wrap gap-2 mb-4">
        ${project.tech.map(t => `<span class="badge text-bg-secondary">${t}</span>`).join('')}
      </div>
      <h6 class="fw-bold">المميزات</h6>
      <ul class="mb-4">${project.features.map(f => `<li>${f}</li>`).join('')}</ul>
      <a href="${project.link}" target="_blank" class="btn btn-primary w-100">
        <i class="bi bi-box-arrow-up-left me-1"></i> زيارة المشروع
      </a>
    `);
    bootstrap.Modal.getOrCreateInstance(document.getElementById('projectModal')).show();
  });

  /* ================= أنيميشن المهارات + القائمة النشطة ================= */
  let skillsAnimated = false;
  function onScroll() {
    const scrollPos = $(window).scrollTop();

    if (!skillsAnimated && scrollPos + $(window).height() * 0.85 > $('#skills').offset().top) {
      skillsAnimated = true;
      $('.skill-bar .progress-bar').each(function () {
        $(this).css('width', $(this).data('width') + '%');
      });
    }

    $('header[id], section[id]').each(function () {
      const top = $(this).offset().top - 120;
      const bottom = top + $(this).outerHeight();
      if (scrollPos >= top && scrollPos < bottom) {
        $('.navbar .nav-link').removeClass('active');
        $('.navbar .nav-link[href="#' + this.id + '"]').addClass('active');
      }
    });
  }
  $(window).on('scroll resize', onScroll);
  onScroll();

  /* ================= التحقق من نموذج التواصل ================= */
  function setFieldState($field, isValid, message) {
    $field.toggleClass('is-valid', isValid).toggleClass('is-invalid', !isValid);
    $field.siblings('.invalid-feedback').text(message);
  }

  const validators = {
    name() {
      const v = $('#name').val().trim();
      let msg = '';
      if (!v) msg = 'الرجاء إدخال الاسم.';
      else if (v.length < 3) msg = 'الاسم يجب أن يكون 3 أحرف على الأقل.';
      else if (!/^[\u0600-\u06FFa-zA-Z\s]+$/.test(v)) msg = 'الاسم يجب أن يحتوي على حروف فقط.';
      setFieldState($('#name'), !msg, msg);
      return !msg;
    },
    email() {
  const v = $('#email').val().trim();
  let msg = '';

  if (!v) {
    msg = 'الرجاء إدخال البريد الإلكتروني.';
  }
  else if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/i.test(v)) {
    msg = 'يجب استخدام بريد Gmail فقط (مثال: name@gmail.com).';
  }

  setFieldState($('#email'), !msg, msg);
  return !msg;
},
    },
    message() {
      const v = $('#message').val().trim();
      let msg = '';
      if (!v) msg = 'الرجاء كتابة الرسالة.';
      else if (v.length < 10) msg = 'الرسالة يجب أن تكون 10 أحرف على الأقل.';
      setFieldState($('#message'), !msg, msg);
      return !msg;
    }
  };

  $('#name').on('input blur', validators.name);
  $('#email').on('input blur', validators.email);
  $('#message').on('input blur', validators.message);

  $('#contactForm').on('submit', function (e) {
    e.preventDefault();
    const ok = validators.name() & validators.email() & validators.message();
    const $alert = $('#formSuccess');

    if (ok) {
      $alert.removeClass('d-none').hide().fadeIn(300);
      showToast('تم إرسال رسالتك بنجاح!', 'success');
      this.reset();
      $('#contactForm .form-control').removeClass('is-valid is-invalid');
      setTimeout(() => $alert.fadeOut(500), 6000);
    } else {
      $alert.addClass('d-none');
      showToast('الرجاء تصحيح الحقول المظللة.', 'danger');
      $('#contactForm .is-invalid').first().trigger('focus');
    }
  });
});