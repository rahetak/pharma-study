/* مذاكرة صيدلة — أداة مذاكرة: اسأل + مكتبة مصادر + مذكرتي */
(function () {
  'use strict';

  var SUBJECTS = [window.DATA_ANAT, window.DATA_ORGCHEM, window.DATA_CELLBIO, window.DATA_HISTO, window.DATA_PHYSIO, window.DATA_ORGCHEM2, window.DATA_ANALYT1, window.DATA_PHYPHARM, window.DATA_ANALYT2, window.DATA_PHARMACOG, window.DATA_MEDPLANTS, window.DATA_MEDTERM, window.DATA_PHARMORIENT, window.DATA_PHYSIO2, window.DATA_BIOCHEM, window.DATA_ANALYT3, window.DATA_PATHOLOGY, window.DATA_INSTRUMENT, window.DATA_ORGCHEM3, window.DATA_ORGCHEM4, window.DATA_PHARMACEUTICS2, window.DATA_MICRO2, window.DATA_PATHOLOGY2, window.DATA_PHARMACOG2, window.DATA_ORGCHEM3B, window.DATA_INSTRUMENT2, window.DATA_PHARM, window.DATA_PHARMCEUTICS, window.DATA_MICRO].filter(Boolean);
  var CUR = window.CURRICULUM;
  var REPO = 'https://github.com/rahetak/pharma-study';
  var TOPICS = [];
  SUBJECTS.forEach(function (s) {
    s.topics.forEach(function (t) {
      TOPICS.push(Object.assign({}, t, { subjectId: s.id, subjectTitle: s.title }));
    });
  });
  var BY_ID = {};
  TOPICS.forEach(function (t) { BY_ID[t.id] = t; });

  var SUBJ_ICONS = {
    anat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="12" cy="4.6" r="2.2"/><path d="M12 7v6m0 0-3 7m3-7 3 7M7 10.5h10"/></svg>',
    orgchem: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="6" cy="17" r="2.4"/><circle cx="12.5" cy="7" r="2.4"/><circle cx="19" cy="17" r="2.4"/><path d="M8.2 15.8 10.4 9m4.2 0 2.2 6.8"/></svg>',
    pharm: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-45 12 12)"><rect x="3" y="8.6" width="18" height="6.8" rx="3.4"/><path d="M12 8.6v6.8"/><path d="M3 12a3.4 3.4 0 0 1 3.4-3.4H12v6.8H6.4A3.4 3.4 0 0 1 3 12z" fill="currentColor" stroke="none"/></g></svg>',
    pharmcx: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6M10 3v6.2L5.6 17a2.2 2.2 0 0 0 2 3.2h8.8a2.2 2.2 0 0 0 2-3.2L14 9.2V3"/><path d="M7.4 14.5h9.2"/></svg>',
    micro: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5.6"/><path d="M12 2.4v3M12 18.6v3M2.4 12h3M18.6 12h3M5.4 5.4l2.1 2.1M16.5 16.5l2.1 2.1M18.6 5.4l-2.1 2.1M7.5 16.5l-2.1 2.1"/><circle cx="10.2" cy="10.8" r=".9" fill="currentColor" stroke="none"/><circle cx="13.6" cy="13.4" r=".9" fill="currentColor" stroke="none"/></svg>'
  };

  /* مواضيع مترابطة */
  var REL = {
    pd: ['pk', 'auton', 'nsaid'],
    pk: ['pd', 'absorb', 'bioav', 'distrib', 'metab', 'halflife'],
    auton: ['pd', 'nsaid'],
    nsaid: ['pd', 'auton'],
    betalactam: ['antibacterial', 'prokaryote'],
    routes: ['absorb', 'bioav', 'firstpass'],
    absorb: ['routes', 'bioav', 'pk', 'distrib'],
    bioav: ['absorb', 'routes', 'metab', 'halflife', 'pk'],
    distrib: ['pk', 'absorb', 'metab'],
    metab: ['pk', 'firstpass', 'bioav', 'halflife', 'distrib'],
    halflife: ['pk', 'metab', 'bioav'],
    prokaryote: ['growth', 'antibacterial', 'betalactam'],
    growth: ['prokaryote', 'control'],
    control: ['growth', 'antibacterial'],
    antibacterial: ['betalactam', 'prokaryote', 'control']
  };
  var relMap = {};
  Object.keys(REL).forEach(function (k) {
    (REL[k] || []).forEach(function (v) {
      relMap[k] = relMap[k] || [];
      relMap[v] = relMap[v] || [];
      if (relMap[k].indexOf(v) === -1) relMap[k].push(v);
      if (relMap[v].indexOf(k) === -1) relMap[v].push(k);
    });
  });

  var STORE_KEY = 'pharma-study-v2';
  var MEMO_KEY = 'pharma-memo-v1';
  var state = load();

  function load() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return { quiz: {}, known: {} };
  }
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); } catch (e) {}
  }
  function getMemo() {
    try { return JSON.parse(localStorage.getItem(MEMO_KEY) || '[]'); } catch (e) { return []; }
  }
  function setMemo(list) {
    try { localStorage.setItem(MEMO_KEY, JSON.stringify(list)); } catch (e) {}
  }

  function esc(s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }
  function norm(s) {
    return String(s || '')
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ى/g, 'ي')
      .replace(/ة/g, 'ه')
      .replace(/[ؤئ]/g, 'ء')
      .toLowerCase();
  }

  /* مرادفات تساعد البحث العربي/الإنجليزي */
  var SYN = {
    'امتصاص': ['absorption', 'absorb'],
    'توافر': ['bioavailability', 'bioav'],
    'حيوي': ['bioavailability'],
    'توزيع': ['distribution', 'distrib'],
    'استقلاب': ['metabolism', 'metab'],
    'ايض': ['metabolism'],
    'اخراج': ['elimination', 'excretion', 'clearance'],
    'نص العمر': ['half-life', 'halflife'],
    'عمر النص': ['half-life', 'halflife'],
    'مستقبل': ['receptor'],
    'مستقبلات': ['receptor'],
    'منبه': ['agonist'],
    'مضاد': ['antagonist'],
    'انزيم': ['enzyme'],
    'التهاب': ['inflammation', 'nsaid'],
    'مسكن': ['analgesic', 'nsaid'],
    'خافض حرارة': ['antipyretic', 'nsaid'],
    'مضاد حيوي': ['antibiotic', 'antibacterial'],
    'مضادات حيوية': ['antibiotic', 'antibacterial'],
    'بنسلين': ['penicillin', 'beta-lactam'],
    'سيفالوسبورين': ['cephalosporin', 'beta-lactam'],
    'مقاومة': ['resistance'],
    'بكتيريا': ['bacteria', 'prokaryote', 'micro'],
    'جرثومة': ['bacteria'],
    'تعقيم': ['sterilization', 'control'],
    'تطهير': ['disinfection', 'control'],
    'نمو': ['growth'],
    'فلاجيلا': ['flagella'],
    'سوط': ['flagellum'],
    'بلازميد': ['plasmid'],
    'نواة': ['nucleoid', 'prokaryote'],
    'جدار الخلية': ['cell wall', 'peptidoglycan'],
    'ببتيدوغليكان': ['peptidoglycan'],
    'مرور اول': ['first-pass', 'firstpass'],
    'طريق اعطاء': ['routes', 'administration'],
    'حقن': ['injection', 'parenteral', 'routes'],
    'وريدي': ['intravenous', 'iv'],
    'فم': ['oral', 'enteral'],
    'كبد': ['liver', 'hepatic'],
    'كلي': ['kidney', 'renal'],
    'بروتين': ['protein', 'binding'],
    'ارتباط': ['binding'],
    'جرعة': ['dose'],
    'سمية': ['toxicity'],
    'خلية': ['cell'],
    'عدوى': ['infection'],
    'ميكروب': ['microbe', 'micro'],
    'فارماكوديناميكس': ['pharmacodynamics', 'pd'],
    'فارماكوكينيتكس': ['pharmacokinetics', 'pk']
  };

  var app = document.getElementById('app');
  var tabbar = document.getElementById('tabbar');

  /* ---------------- routing ---------------- */
  function route() {
    var h = location.hash.replace(/^#/, '') || '/';
    var qi = h.indexOf('?');
    var path = qi === -1 ? h : h.slice(0, qi);
    var parts = path.split('/').filter(Boolean);
    window.scrollTo(0, 0);
    setTab(parts[0] || 'home');
    if (!parts.length) return renderHome();
    if (parts[0] === 'ask') return renderAsk();
    if (parts[0] === 'y' && parts[1]) return renderYear(+parts[1]);
    if (parts[0] === 'c' && parts[1]) return renderCourse(parts[1]);
    if (parts[0] === 'about') return renderAbout();
    if (parts[0] === 'memo') return renderMemo();
    if (parts[0] === 's' && parts[1]) return renderSubject(parts[1]);
    if (parts[0] === 't' && parts[1]) return renderTopic(parts[1]);
    if (parts[0] === 'cards') return renderCards();
    if (parts[0] === 'sources') return renderSources();
    return renderHome();
  }
  function setTab(name) {
    var map = { '': 'home', ask: 'ask', memo: 'memo', s: 'home', t: 'home', y: 'home', c: 'home', about: 'home', cards: 'cards', sources: 'sources' };
    var active = map[name] || 'home';
    Array.prototype.forEach.call(tabbar.querySelectorAll('a'), function (a) {
      a.classList.toggle('active', a.getAttribute('data-tab') === active);
    });
  }
  window.addEventListener('hashchange', route);

  /* ---------------- shared ---------------- */
  function topbar(title, sub, backHref) {
    return '<div class="topbar">' +
      (backHref ? '<a class="back" href="' + backHref + '" aria-label="رجوع"><svg viewBox="0 0 24 24"><path d="M14.7 5.3 8 12l6.7 6.7 1.4-1.4L10.8 12l5.3-5.3z"/></svg></a>' : '') +
      '<div class="grow"><h1>' + esc(title) + '</h1>' + (sub ? '<div class="sub">' + esc(sub) + '</div>' : '') + '</div></div>';
  }
  function notice() {
    return '<div class="notice"><svg viewBox="0 0 24 24"><path d="M12 2 1 21h22zm0 5 7.5 12h-15zM11 10h2v5h-2zm0 6h2v2h-2z"/></svg>' +
      '<div>الموقع للمذاكرة النظرية فقط. مفيش فيه جرعات ولا أرقام علاجية ولا تعليمات استخدام سريري — أي قرار علاجي يرجع للطبيب أو الصيدلي المسؤول.</div></div>';
  }
  function srcLine(s) {
    return '<div class="srcrow"><span class="srcname">' + esc(s.n) + '</span>' +
      '<a href="' + esc(s.u) + '" target="_blank" rel="noopener">المصدر ↗</a></div>';
  }
  function sourceBox(t) {
    var rows = [t.src, t.src2].filter(Boolean).map(function (s) {
      return '<div class="row"><div class="name">' + esc(s.n) + '</div>' +
        '<div class="meta">' + esc(s.pub) + (s.s ? ' — ' + esc(s.s) : '') + '</div>' +
        '<a class="url" href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.u) + '</a></div>';
    }).join('');
    return '<div class="sourcebox"><h4>المصدر (الشرح ملخص بالعربي منه)</h4>' + rows + '</div>';
  }

  /* ---------------- segments (وحدات الشرح) ---------------- */
  var SEGS = [];
  TOPICS.forEach(function (t) {
    (t.summary || []).forEach(function (p, i) {
      SEGS.push({
        key: t.id + '#p' + i, topicId: t.id, kind: 'شرح',
        title: t.title, text: p, src: t.src, order: i
      });
    });
    if (t.points && t.points.length) {
      SEGS.push({
        key: t.id + '#points', topicId: t.id, kind: 'نقاط أساسية',
        title: t.title, text: t.points.join(' • '), src: t.src, order: 90
      });
    }
    if (t.terms && t.terms.length) {
      SEGS.push({
        key: t.id + '#terms', topicId: t.id, kind: 'مصطلحات',
        title: t.title, text: t.terms.map(function (x) { return x[0] + ' = ' + x[1]; }).join(' • '),
        src: t.src, order: 91
      });
    }
  });
  var SEG_BY_KEY = {};
  SEGS.forEach(function (s) { SEG_BY_KEY[s.key] = s; });

  function segTitle(seg) {
    var t = BY_ID[seg.topicId];
    return t ? t.title : seg.title;
  }

  /* ---------------- search / ask ---------------- */
  function tokens(q) {
    var n = norm(q);
    var parts = n.split(/[^\u0621-\u064Aa-z0-9\-]+/).filter(function (x) { return x.length > 1; });
    var out = [];
    parts.forEach(function (p) {
      out.push(p);
      if (SYN[p]) SYN[p].forEach(function (s) { out.push(norm(s)); });
    });
    // مطابقة عبارة كاملة عربيًا
    if (parts.length > 1) out.push(parts.join(' '));
    return out.filter(function (v, i, a) { return a.indexOf(v) === i; });
  }

  function scoreSeg(seg, toks, intent) {
    var text = norm(seg.text);
    var title = norm(segTitle(seg));
    var terms = norm((BY_ID[seg.topicId].terms || []).map(function (x) { return x[0]; }).join(' '));
    var score = 0;
    toks.forEach(function (tk) {
      if (!tk) return;
      var inTitle = title.indexOf(tk) !== -1;
      var inTerms = terms.indexOf(tk) !== -1;
      var inText = text.indexOf(tk) !== -1;
      if (inTitle) score += 6;
      if (inTerms) score += 4;
      if (inText) {
        score += 2;
        var count = text.split(tk).length - 1;
        if (count > 1) score += Math.min(count - 1, 3);
      }
    });
    // سؤال عن «إزاي/ليه» → قدّم الجزء اللي بيشرح الآلية
    if (intent) {
      var mech = ['اليه', 'بيشتغل', 'بتشتغل', 'بيقتل', 'بتقتل', 'بتوقف', 'بتثبط', 'بيمنع', 'بيمنع', 'بيحصل', 'mechanism', 'osmotic', 'action'];
      for (var i = 0; i < mech.length; i++) {
        if (text.indexOf(mech[i]) !== -1) { score += 4; break; }
      }
    }
    return score;
  }

  function searchSegments(q) {
    var toks = tokens(q);
    if (!toks.length) return [];
    var intent = /(ازاي|كيف|ليه|لماذا|طريقه|طريقة|اليه|آلية|mechanism|how|why)/.test(norm(q));
    var hits = SEGS.map(function (s) { return { seg: s, score: scoreSeg(s, toks, intent) }; })
      .filter(function (h) { return h.score > 0; });
    hits.sort(function (a, b) {
      if (b.score !== a.score) return b.score - a.score;
      return a.seg.order - b.seg.order;
    });
    return hits;
  }

  function footer() {
    return '<div class="divider"></div><p class="footnote">الكود مفتوح المصدر برخصة MIT — ' +
      '<a class="repolink" href="' + REPO + '" target="_blank" rel="noopener"><span dir="ltr">github.com/rahetak/pharma-study</span></a>' +
      ' · <a href="#/about">عن الموقع</a> · <a href="#/sources">المصادر</a></p>';
  }

  function courseInfo(code) {
    var out = null;
    (CUR.years || []).forEach(function (y) {
      (y.sems || []).forEach(function (sm) {
        (sm.courses || []).forEach(function (c) {
          if (c.id === code) out = { course: c, year: y, sem: sm.sem };
        });
      });
    });
    return out;
  }

  function allCourses() {
    var list = [];
    (CUR.years || []).forEach(function (y) {
      (y.sems || []).forEach(function (sm) {
        (sm.courses || []).forEach(function (c) { list.push(c); });
      });
    });
    return list;
  }

  function renderHome() {
    var nTopics = TOPICS.length;
    var nQ = TOPICS.reduce(function (a, t) { return a + (t.mcq ? t.mcq.length : 0); }, 0);
    var courses = allCourses();
    var readyCourses = courses.filter(function (c) { return c.topics && c.topics.length; }).length;
    var memo = getMemo();

    var html = '<div class="hero hero-ask">' +
      '<p class="kicker">أداة مذاكرة لطلاب الصيدلة</p>' +
      '<h2>اسأل عن أي حاجة… وهات الشرح بمصدره</h2>' +
      '<form class="askform" id="askform" action="#/ask">' +
        '<input id="askinput" name="q" type="search" placeholder="مثال: يعني إيه توافر حيوي؟ / إزاي البنسلين بيقتل البكتيريا؟" autocomplete="off" enterkeyhint="search">' +
        '<button class="askbtn" type="submit" aria-label="اسأل">' +
          '<svg viewBox="0 0 24 24"><path d="M10.5 3a7.5 7.5 0 1 0 4.6 13.4l4.4 4.4 1.4-1.4-4.4-4.4A7.5 7.5 0 0 0 10.5 3zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z"/></svg>' +
        '</button>' +
      '</form>' +
      '<div class="sugg">' +
        ['توافر حيوي', 'COX', 'بيتا لاكتام', 'نص العمر', 'تعقيم', 'المجموعات الوظيفية'].map(function (s) {
          return '<a class="sugchip" href="#/ask?q=' + encodeURIComponent(s) + '">' + esc(s) + '</a>';
        }).join('') +
      '</div>' +
      '<div class="stats">' +
        '<div class="stat"><b>' + nTopics + '</b>موضوع جاهز</div>' +
        '<div class="stat"><b>' + nQ + '</b>سؤال</div>' +
        '<div class="stat"><b>' + readyCourses + '/' + courses.length + '</b>مادة ليها محتوى</div>' +
      '</div></div>';

    html += notice();

    html += '<a class="memobar" href="#/memo"><div class="mb-txt"><b>مذكرتي</b><span>' +
      (memo.length ? memo.length + ' جزء محفوظ — راجعهم أو اطبعهم' : 'اجمع الأجزاء اللي تحتاجها في مذكرة واحدة') +
      '</span></div><div class="mb-go">‹</div></a>';

    html += '<div class="section"><h3>تصفح بالسنوات</h3></div><div class="years">';
    (CUR.years || []).forEach(function (y) {
      var cs = [];
      (y.sems || []).forEach(function (sm) { cs = cs.concat(sm.courses || []); });
      var ready = cs.filter(function (c) { return c.topics && c.topics.length; }).length;
      html += '<a class="yearcard" href="#/y/' + y.y + '">' +
        '<div class="ynum">' + y.y + '</div>' +
        '<div class="ytxt"><b>' + esc(y.title) + '</b><span>' + cs.length + ' مادة · ' + ready + ' ليها محتوى</span></div>' +
        '<div class="go">‹</div></a>';
    });
    html += '</div>';

    html += '<div class="section"><h3>مواد جاهزة للمذاكرة</h3></div><div class="subjects">';
    SUBJECTS.forEach(function (s) {
      if (!s.topics || !s.topics.length) return;
      var course = null;
      allCourses().forEach(function (c) {
        if (c.topics && c.topics.indexOf(s.topics[0].id) !== -1) course = c;
      });
      html += '<a class="subject" href="#/s/' + esc(s.id) + '">' +
        '<div class="ic">' + (SUBJ_ICONS[s.id] || '') + '</div>' +
        '<div class="txt"><b>' + esc(s.title) + '</b><span>' + esc(s.en) + '</span>' +
        '<em>' + s.topics.length + ' مواضيع' + (course ? ' · ' + esc(course.id) + ' ' + esc(course.ar) : '') + '</em></div>' +
        '<div class="go">‹</div></a>';
    });
    html += '</div>';

    html += footer();
    app.innerHTML = html;

    var form = document.getElementById('askform');
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var q = document.getElementById('askinput').value.trim();
      location.hash = '#/ask' + (q ? '?q=' + encodeURIComponent(q) : '');
    });
  }

  function renderYear(n) {
    var y = (CUR.years || []).filter(function (x) { return x.y === n; })[0];
    if (!y) return renderHome();
    var html = topbar(y.title, y.en, '#/');
    (y.sems || []).forEach(function (sm) {
      html += '<div class="section"><h3>الفصل الدراسي ' + (sm.sem % 2 === 1 ? 'الأول' : 'الثاني') + ' — ' + (sm.courses || []).length + ' مواد</h3></div>';
      html += '<div class="topics">';
      (sm.courses || []).forEach(function (c, idx) {
        var n = (c.topics || []).length;
        html += '<a class="topic" href="#/c/' + esc(c.id) + '">' +
          '<div class="n">' + (idx + 1) + '</div>' +
          '<div class="txt"><b>' + esc(c.ar) + '</b><span>' + esc(c.en) + ' · ' + esc(c.id) + '</span></div>' +
          '<div class="badge' + (n ? '' : ' pending') + '">' + (n ? n + ' مواضيع' : 'قيد الإضافة') + '</div></a>';
      });
      html += '</div>';
    });
    html += '<p class="footnote">الهيكل وأسماء المواد من لائحة كلية الصيدلة جامعة القاهرة (PharmD): ' +
      '<a href="' + CUR.source.u + '" target="_blank" rel="noopener">اللائحة</a>. المواد الاختيارية مش مدرجة.</p>';
    html += footer();
    app.innerHTML = html;
  }

  function renderCourse(code) {
    var info = courseInfo(code);
    if (!info) return renderHome();
    var c = info.course;
    var n = (c.topics || []).length;
    var html = topbar(c.ar, c.en + ' · ' + c.id, '#/y/' + info.year.y);

    if (!n) {
      html += '<div class="pendingbox">' +
        '<div class="pbtitle">قيد الإضافة</div>' +
        '<p>المادة دي موجودة في اللائحة، لكن المحتوى بتاعها لسه مش مكتوب. قاعدة الموقع إن أي موضوع لازم يكون له مصدر مفتوح مسمّى، فمش بنكتب حاجة من دماغنا ولا بنسيب صفحة فاضية.</p>' +
        '<p>لو عندك سؤال فيها، جرّب تسأل في المكتبة — ممكن يكون جزء من الموضوع متغطي في مادة تانية.</p>' +
        '<div class="ansactions"><a class="btn small" href="#/ask?q=' + encodeURIComponent(c.ar) + '">اسأل في المكتبة</a>' +
        '<a class="btn ghost small" href="#/sources">شوف المصادر</a></div></div>';
      html += footer();
      app.innerHTML = html;
      return;
    }

    html += '<div class="article" style="padding:16px"><p style="margin:0;font-size:14.5px;color:var(--ink-soft);line-height:1.8">' +
      n + ' مواضيع جاهزة في المادة دي، وكل موضوع فيه شرح ونقاط ومصطلحات وأسئلة.</p></div>';
    html += '<div class="section"><h3>المواضيع</h3></div><div class="topics">';
    c.topics.forEach(function (tid, i) {
      var t = BY_ID[tid];
      if (!t) return;
      var res = state.quiz[tid];
      var badge = res ? res.correct + '/' + res.total + ' صح' : (t.mcq ? t.mcq.length + ' سؤال' : '');
      html += '<a class="topic" href="#/t/' + esc(tid) + '">' +
        '<div class="n">' + (i + 1) + '</div>' +
        '<div class="txt"><b>' + esc(t.title) + '</b><span>' + esc(t.en) + '</span></div>' +
        '<div class="badge">' + esc(badge) + '</div></a>';
    });
    html += '</div>' + notice() + footer();
    app.innerHTML = html;
  }

  function renderAbout() {
    var courses = allCourses();
    var html = topbar('عن الموقع', 'مذاكرة صيدلة', '#/');
    html += '<div class="article">' +
      '<h2>عن الموقع</h2>' +
      '<p>أداة مذاكرة لطلاب كليات الصيدلة: تسأل عن موضوع، تاخد شرح مبسط بالعربي مع المصطلح الإنجليزي، وكل جزء تحته اسم مصدره المفتوح. وتقدر تضيف الأجزاء اللي تحتاجها في مذكرة تذاكر منها أو تطبعها.</p>' +
      '<p>المحتوى ملخص بالعربي (إعادة صياغة) من مصادر مفتوحة مرخّصة، وأهمها StatPearls على NCBI Bookshelf و OpenStax. مفيش معلومة طبية من غير مصدر مسمّى، ولو موضوع مالوش مصدر واضح مبيتكتبش.</p>' +
      '<p>الموقع للمذاكرة النظرية فقط: مفيش جرعات ولا أرقام علاجية ولا تعليمات استخدام سريري.</p>' +
      '<p>هيكل المواد والأسماء الرسمية مأخوذة من لائحة كلية الصيدلة جامعة القاهرة (برنامج PharmD). المواد اللي لسه ملهاش محتوى مكتوب عليها «قيد الإضافة».</p>' +
      '<div class="divider"></div>' +
      '<h2>الكود والرخصة</h2>' +
      '<p>كود الموقع والبيانات منشورين كمصدر مفتوح برخصة MIT: <a href="' + REPO + '" target="_blank" rel="noopener"><span dir="ltr">' + REPO.replace('https://', '') + '</span></a>. الرخصة بتسمح بالاستخدام والتعديل والتوزيع مع ذكر حقوق النشر.</p>' +
      '<p>محتوى الشرح ملخص من مصادر مفتوحة، وكل مصدر مذكور في صفحة <a href="#/sources">المصادر</a> بترخيصه.</p>' +
      '<div class="divider"></div>' +
      '<h2>الهيكل بالأرقام</h2>' +
      '<ul class="points">' +
        '<li>' + CUR.years.length + ' سنوات دراسية (٥ مستويات).</li>' +
        '<li>' + courses.length + ' مادة أساسية في اللائحة.</li>' +
        '<li>' + courses.filter(function (c) { return c.topics && c.topics.length; }).length + ' مادة ليها محتوى جاهز دلوقتي.</li>' +
        '<li>' + TOPICS.length + ' موضوع مكتوب من مصادر مفتوحة.</li>' +
      '</ul></div>';
    html += footer();
    app.innerHTML = html;
  }

  function uniqueSources() {
    var seen = {};
    TOPICS.forEach(function (t) {
      [t.src, t.src2].filter(Boolean).forEach(function (s) { seen[s.u] = 1; });
    });
    return Object.keys(seen);
  }

  /* ---------------- ask / answer ---------------- */
  function renderAsk() {
    var q = qFromHash();
    var html = topbar('اسأل', 'شرح من المكتبة، وكل جزء بمصدره', '#/');
    html += '<form class="askform inline" id="askform2" action="#/ask">' +
      '<input id="askinput" name="q" type="search" value="' + esc(q) + '" placeholder="اكتب سؤالك أو الموضوع…" autocomplete="off">' +
      '<button class="askbtn" type="submit" aria-label="اسأل"><svg viewBox="0 0 24 24"><path d="M10.5 3a7.5 7.5 0 1 0 4.6 13.4l4.4 4.4 1.4-1.4-4.4-4.4A7.5 7.5 0 0 0 10.5 3zm0 2a5.5 5.5 0 1 1 0 11 5.5 5.5 0 0 1 0-11z"/></svg></button></form>';

    if (!q) {
      html += '<div class="empty">اكتب سؤالك فوق. البحث بيلف على ' + SEGS.length + ' جزء شرح في ' + TOPICS.length + ' موضوع.</div>';
      app.innerHTML = html;
      wireAskForm();
      return;
    }

    var hits = searchSegments(q);
    if (!hits.length) {
      html += '<div class="empty">مفيش جزء في المكتبة بيجاوب على «' + esc(q) + '» لحد الآن.<br>' +
        'جرّب كلمة أبسط (زي «توافر حيوي» أو «تعقيم») أو بص في <a href="#/sources">المصادر</a>.</div>';
      app.innerHTML = html;
      wireAskForm();
      return;
    }

    // تجميع أفضل الأجزاء في شرح مرتب
    var top = hits.slice(0, 6);
    var primary = top[0].seg;
    var topic = BY_ID[primary.topicId];

    html += '<div class="answer">';
    html += '<div class="anshead"><span class="anslabel">شرح من المكتبة</span>' +
      '<span class="anssub">' + esc(topic.title) + ' · ' + esc(topic.subjectTitle) + '</span></div>';
    html += '<p class="anslead">' + esc(primary.text) + '</p>';

    // تكملة الشرح من نفس الموضوع لو الفقرة اللي بعدها مكملة للمعنى
    var follow = null;
    if (primary.kind === 'شرح') {
      for (var fi = 0; fi < hits.length; fi++) {
        var cand = hits[fi].seg;
        if (cand.topicId === primary.topicId && cand.kind === 'شرح' && cand.order === primary.order + 1) {
          if ((primary.text.length + cand.text.length) < 1200) follow = cand;
          break;
        }
      }
    }
    if (follow) html += '<p class="anslead">' + esc(follow.text) + '</p>';

    html += '<div class="anssrc">' + srcLine(primary.src) + '</div>';
    html += '<div class="ansactions">' +
      '<button class="btn small addseg" data-seg="' + esc(primary.key) + '">+ أضف للمذكرة</button>' +
      '<a class="btn ghost small" href="#/t/' + esc(topic.id) + '">افتح الموضوع كامل</a></div>';
    html += '</div>';

    // أجزاء متعلقة من مواضيع مختلفة الأول
    var seenT = {};
    seenT[primary.topicId] = 1;
    // استبعاد الفقرة التكملية من «أجزاء متعلقة»
    var rest = [];
    top.slice(1).forEach(function (h) {
      if (rest.length >= 3) return;
      if (follow && h.seg.key === follow.key) return;
      if (seenT[h.seg.topicId]) return;
      seenT[h.seg.topicId] = 1;
      rest.push(h);
    });
    if (!rest.length) {
      top.slice(1, 3).forEach(function (h) { rest.push(h); });
    }
    if (rest.length) {
      html += '<div class="section"><h3>أجزاء متعلقة</h3></div><div class="results">';
      rest.forEach(function (h) {
        var seg = h.seg, t = BY_ID[seg.topicId];
        html += '<div class="result seg">' +
          '<span class="kind">' + esc(seg.kind) + '</span>' +
          '<b>' + esc(t.title) + '</b>' +
          '<p>' + snippet(seg.text, q) + '</p>' +
          '<div class="anssrc">' + srcLine(seg.src) + '</div>' +
          '<div class="ansactions">' +
            '<button class="btn small addseg" data-seg="' + esc(seg.key) + '">+ أضف للمذكرة</button>' +
            '<a class="btn ghost small" href="#/t/' + esc(seg.topicId) + '">الموضوع</a>' +
          '</div></div>';
      });
      html += '</div>';
    }

    var rel = relMap[topic.id] || [];
    if (rel.length) {
      html += '<div class="section"><h3>متعلق بـ</h3></div><div class="chips">';
      rel.forEach(function (id) {
        var rt = BY_ID[id];
        if (!rt) return;
        html += '<a class="chip" href="#/t/' + esc(id) + '">' + esc(rt.title) + '</a>';
      });
      html += '</div>';
    }

    app.innerHTML = html;
    wireAskForm();
    wireAddButtons();
  }

  function qFromHash() {
    var h = location.hash.replace(/^#/, '');
    var i = h.indexOf('?');
    if (i === -1) return '';
    var params = new URLSearchParams(h.slice(i + 1));
    return (params.get('q') || '').trim();
  }

  function wireAskForm() {
    var form = document.getElementById('askform2');
    if (!form) return;
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var q = document.getElementById('askinput').value.trim();
      location.hash = '#/ask' + (q ? '?q=' + encodeURIComponent(q) : '');
      if (qFromHash() === q) renderAsk();
    });
  }

  function wireAddButtons() {
    Array.prototype.forEach.call(document.querySelectorAll('.addseg'), function (b) {
      b.addEventListener('click', function () {
        addToMemo(b.getAttribute('data-seg'));
        b.textContent = '✓ اتضاف';
        b.classList.add('added');
      });
    });
  }

  function addToMemo(key) {
    var seg = SEG_BY_KEY[key];
    if (!seg) return;
    var memo = getMemo();
    if (memo.some(function (m) { return m.key === key; })) return;
    memo.push({
      key: key,
      topicId: seg.topicId,
      kind: seg.kind,
      title: segTitle(seg),
      text: seg.text,
      srcName: seg.src.n,
      srcUrl: seg.src.u
    });
    setMemo(memo);
  }

  function snippet(text, q) {
    var n = norm(text);
    var toks = tokens(q);
    var pos = -1;
    for (var i = 0; i < toks.length; i++) {
      pos = n.indexOf(toks[i]);
      if (pos !== -1) break;
    }
    if (pos === -1) return esc(text.slice(0, 190)) + (text.length > 190 ? '…' : '');
    var start = Math.max(0, pos - 60);
    var part = text.slice(start, start + 200);
    var pre = start > 0 ? '…' : '';
    var post = start + 200 < text.length ? '…' : '';
    var hit = '';
    for (var j = 0; j < toks.length; j++) {
      if (norm(part).indexOf(toks[j]) !== -1) { hit = toks[j]; break; }
    }
    if (!hit) return esc(pre + part + post);
    var idx = norm(part).indexOf(hit);
    return esc(pre + part.slice(0, idx)) + '<mark>' + esc(part.slice(idx, idx + hit.length)) + '</mark>' +
      esc(part.slice(idx + hit.length) + post);
  }

  /* ---------------- memo ---------------- */
  function renderMemo() {
    var memo = getMemo();
    var html = topbar('مذكرتي', memo.length ? memo.length + ' جزء' : 'لسه فاضية', '#/');

    if (!memo.length) {
      html += '<div class="empty">مفيش أجزاء محفوظة.<br>من صفحة <a href="#/ask">اسأل</a> اضغط «+ أضف للمذكرة» على أي جزء يعجبك.</div>';
      app.innerHTML = html;
      return;
    }

    html += '<div class="memoactions">' +
      '<button class="btn" id="printMemo">طباعة / PDF</button>' +
      '<button class="btn ghost" id="exportMemo">تنزيل ملف</button>' +
      '<button class="btn ghost danger" id="clearMemo">مسح</button></div>';

    html += '<div class="memo" id="memo">';
    memo.forEach(function (m, i) {
      html += '<article class="memoitem">' +
        '<div class="memohead"><span class="memonum">' + (i + 1) + '</span>' +
        '<div class="memotitle"><b>' + esc(m.title) + '</b><span>' + esc(m.kind) + '</span></div>' +
        '<div class="memomove"><button data-move="up" data-i="' + i + '" aria-label="لأعلى">↑</button>' +
        '<button data-move="down" data-i="' + i + '" aria-label="لأسفل">↓</button>' +
        '<button data-move="del" data-i="' + i + '" aria-label="حذف">×</button></div></div>' +
        '<p>' + esc(m.text) + '</p>' +
        '<div class="memosrc">المصدر: <a href="' + esc(m.srcUrl) + '" target="_blank" rel="noopener">' + esc(m.srcName) + '</a>' +
        ' · <a href="#/t/' + esc(m.topicId) + '">الموضوع كامل</a></div>' +
        '</article>';
    });
    html += '</div>';
    html += '<p class="footnote">المذكرة محفوظة على جهازك. الطباعة بتطلع نسخة مرتبة من غير القوائم.</p>';

    app.innerHTML = html;

    document.getElementById('printMemo').addEventListener('click', function () { window.print(); });
    document.getElementById('exportMemo').addEventListener('click', exportMemo);
    document.getElementById('clearMemo').addEventListener('click', function () {
      if (confirm('تمسح كل أجزاء المذكرة؟')) { setMemo([]); renderMemo(); }
    });
    Array.prototype.forEach.call(document.querySelectorAll('.memomove button'), function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-i'), act = b.getAttribute('data-move');
        var list = getMemo();
        if (act === 'del') list.splice(i, 1);
        else if (act === 'up' && i > 0) { var tmp = list[i - 1]; list[i - 1] = list[i]; list[i] = tmp; }
        else if (act === 'down' && i < list.length - 1) { var t2 = list[i + 1]; list[i + 1] = list[i]; list[i] = t2; }
        setMemo(list);
        renderMemo();
      });
    });
  }

  function exportMemo() {
    var memo = getMemo();
    var lines = ['# مذكرتي — مذاكرة صيدلة', '', '> المحتوى ملخص من مصادر مفتوحة مسمّاة. للمذاكرة النظرية فقط، بلا جرعات أو تعليمات سريرية.', ''];
    memo.forEach(function (m, i) {
      lines.push('## ' + (i + 1) + '. ' + m.title + ' — ' + m.kind);
      lines.push('');
      lines.push(m.text);
      lines.push('');
      lines.push('المصدر: ' + m.srcName + ' — ' + m.srcUrl);
      lines.push('');
    });
    var blob = new Blob([lines.join('\n')], { type: 'text/markdown;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'مذكرتي-مذاكرة-صيدلة.md';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }

  /* ---------------- subject ---------------- */
  function renderSubject(id) {
    var s = SUBJECTS.filter(function (x) { return x.id === id; })[0];
    if (!s) return renderHome();
    var html = topbar(s.title, s.en, '#/');
    html += '<div class="article" style="padding:16px"><p style="margin:0;font-size:14.5px;color:var(--ink-soft);line-height:1.8">' + esc(s.blurb) + '</p></div>';
    html += '<div class="section"><h3>' + s.topics.length + ' مواضيع</h3></div><div class="topics">';
    s.topics.forEach(function (t, i) {
      var res = state.quiz[t.id];
      var badge = res ? res.correct + '/' + res.total + ' صح' : (t.mcq ? t.mcq.length + ' سؤال' : '');
      html += '<a class="topic" href="#/t/' + esc(t.id) + '">' +
        '<div class="n">' + (i + 1) + '</div>' +
        '<div class="txt"><b>' + esc(t.title) + '</b><span>' + esc(t.en) + '</span></div>' +
        '<div class="badge">' + esc(badge) + '</div></a>';
    });
    html += '</div>' + notice();
    app.innerHTML = html;
  }

  /* ---------------- topic ---------------- */
  function renderTopic(id) {
    var t = BY_ID[id];
    if (!t) return renderHome();
    var s = SUBJECTS.filter(function (x) { return x.id === t.subjectId; })[0];

    var html = topbar(t.title, t.en, '#/s/' + t.subjectId);
    html += '<div class="article">';
    html += '<h2>' + esc(t.title) + '</h2><div class="en">' + esc(t.en) + ' <span class="pill">' + esc(s.title) + '</span></div>';
    (t.summary || []).forEach(function (p, i) {
      html += '<div class="pblock"><p>' + esc(p) + '</p>' +
        '<button class="minibtn addseg" data-seg="' + esc(t.id + '#p' + i) + '">+ أضف للمذكرة</button></div>';
    });
    html += '</div>';

    html += '<div class="ansactions" style="margin-top:10px"><button class="btn small" id="addWhole">+ أضف الموضوع كله للمذكرة</button>' +
      '<a class="btn ghost small" href="#/ask?q=' + encodeURIComponent(t.title) + '">اسأل عنه</a></div>';

    if (t.points && t.points.length) {
      html += '<div class="section"><h3>نقاط أساسية</h3></div><div class="article">' +
        '<button class="minibtn addseg" data-seg="' + esc(t.id + '#points') + '">+ أضف النقاط للمذكرة</button>' +
        '<ul class="points">' + t.points.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join('') + '</ul></div>';
    }

    if (t.terms && t.terms.length) {
      html += '<div class="section"><h3>مصطلحات</h3></div><div class="article">' +
        '<button class="minibtn addseg" data-seg="' + esc(t.id + '#terms') + '">+ أضف المصطلحات للمذكرة</button>' +
        '<div class="terms">' + t.terms.map(function (x) {
          return '<div class="term"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span></div>';
        }).join('') + '</div></div>';
    }

    if (t.mcq && t.mcq.length) {
      html += '<div class="section"><h3>أسئلة على الموضوع</h3></div>';
      html += '<div class="quizbar"><span>اختر إجابة واعرف التصحيح فورًا</span><span class="score" id="quizScore">0 من ' + t.mcq.length + '</span></div>';
      html += '<div class="quiz" id="quiz" data-topic="' + esc(t.id) + '">';
      t.mcq.forEach(function (q, qi) {
        html += '<div class="q" data-qi="' + qi + '"><div class="qt"><span class="num">' + (qi + 1) + '.</span>' + esc(q.q) + '</div><div class="opts">';
        q.c.forEach(function (c, oi) {
          html += '<button class="opt" data-qi="' + qi + '" data-oi="' + oi + '">' + esc(c) + '</button>';
        });
        html += '</div><div class="why" hidden></div></div>';
      });
      html += '</div>';
    }

    html += sourceBox(t);

    var rel = relMap[t.id] || [];
    if (rel.length) {
      html += '<div class="section"><h3>متعلق بـ</h3></div><div class="chips">';
      rel.forEach(function (rid) {
        var rt = BY_ID[rid];
        if (!rt) return;
        html += '<a class="chip" href="#/t/' + esc(rid) + '">' + esc(rt.title) + '</a>';
      });
      html += '</div>';
    }

    html += notice();
    app.innerHTML = html;
    if (t.mcq) wireQuiz(t);
    wireAddButtons();
    var whole = document.getElementById('addWhole');
    if (whole) {
      whole.addEventListener('click', function () {
        (t.summary || []).forEach(function (_, i) { addToMemo(t.id + '#p' + i); });
        whole.textContent = '✓ الموضوع اتضاف للمذكرة';
        whole.classList.add('added');
      });
    }
  }

  function wireQuiz(t) {
    var quiz = document.getElementById('quiz');
    var scoreEl = document.getElementById('quizScore');
    var answered = {};
    var correct = 0;

    quiz.addEventListener('click', function (ev) {
      var btn = ev.target.closest('.opt');
      if (!btn) return;
      var qi = +btn.getAttribute('data-qi');
      if (answered[qi]) return;
      answered[qi] = true;
      var q = t.mcq[qi];
      var card = quiz.querySelector('.q[data-qi="' + qi + '"]');
      Array.prototype.forEach.call(card.querySelectorAll('.opt'), function (o) {
        o.disabled = true;
        if (+o.getAttribute('data-oi') === q.a) o.classList.add('correct');
      });
      var picked = +btn.getAttribute('data-oi');
      if (picked === q.a) { correct++; } else { btn.classList.add('wrong'); }
      var why = card.querySelector('.why');
      why.innerHTML = '<b>' + (picked === q.a ? 'صح. ' : 'الإجابة الصحيحة: ' + esc(q.c[q.a]) + '. ') + '</b>' + esc(q.why);
      why.hidden = false;
      scoreEl.textContent = correct + ' من ' + t.mcq.length;
      if (Object.keys(answered).length === t.mcq.length) {
        state.quiz[t.id] = { correct: correct, total: t.mcq.length };
        save();
      }
    });
  }

  /* ---------------- flashcards ---------------- */
  var cardState = { subj: 'all', idx: 0, list: [], flip: false };

  function buildCards(subj) {
    var list = [];
    TOPICS.forEach(function (t) {
      if (subj !== 'all' && t.subjectId !== subj) return;
      (t.cards || []).forEach(function (c) {
        list.push({ term: c[0], def: c[1], topic: t.title, topicId: t.id, key: t.id + '|' + c[0] });
      });
    });
    return list;
  }

  function renderCards() {
    if (!cardState.list.length || cardState.subj !== cardState.builtFor) {
      cardState.list = buildCards(cardState.subj);
      cardState.builtFor = cardState.subj;
      cardState.idx = 0;
      cardState.flip = false;
    }
    var list = cardState.list;
    var c = list[Math.min(cardState.idx, list.length - 1)];
    var known = Object.keys(state.known || {}).filter(function (k) { return state.known[k]; }).length;

    var html = topbar('فلاش كاردز', 'مصطلح إنجليزي ← شرح عربي', '#/');
    html += '<div class="chips">';
    html += '<button class="chip ' + (cardState.subj === 'all' ? 'on' : '') + '" data-subj="all">الكل</button>';
    SUBJECTS.forEach(function (s) {
      html += '<button class="chip ' + (cardState.subj === s.id ? 'on' : '') + '" data-subj="' + esc(s.id) + '">' + esc(s.title) + '</button>';
    });
    html += '</div>';

    if (!c) { app.innerHTML = html + '<div class="empty">مفيش كروت هنا.</div>'; wireChips(); return; }

    html += '<div class="fcard ' + (cardState.flip ? 'flip' : '') + '" id="fcard"><div class="inner">' +
      '<div class="face front"><div class="word">' + esc(c.term) + '</div><div class="hint">اضغط الكارت تشوف الشرح</div></div>' +
      '<div class="face back"><div class="def">' + esc(c.def) + '</div><div class="tag">' + esc(c.topic) + '</div></div>' +
      '</div></div>';

    html += '<div class="cardnav">' +
      '<button class="btn ghost" id="dontKnow">راجعها تاني</button>' +
      '<button class="btn" id="knowIt">عارفها</button></div>';

    html += '<div class="cardmeta"><span>' + Math.min(cardState.idx + 1, list.length) + ' من ' + list.length + '</span>' +
      '<span>عارفها: ' + known + '</span></div>';
    html += '<p class="footnote">الكروت بتتحفظ على جهازك.</p>';

    app.innerHTML = html;
    wireChips();

    var fc = document.getElementById('fcard');
    fc.addEventListener('click', function () {
      cardState.flip = !cardState.flip;
      fc.classList.toggle('flip', cardState.flip);
    });
    document.getElementById('knowIt').addEventListener('click', function () { markCard(c.key, true); });
    document.getElementById('dontKnow').addEventListener('click', function () { markCard(c.key, false); });
  }

  function wireChips() {
    Array.prototype.forEach.call(document.querySelectorAll('.chip[data-subj]'), function (ch) {
      ch.addEventListener('click', function () {
        cardState.subj = ch.getAttribute('data-subj');
        cardState.list = [];
        renderCards();
      });
    });
  }

  function markCard(key, known) {
    state.known[key] = known;
    save();
    cardState.idx = (cardState.idx + 1) % cardState.list.length;
    cardState.flip = false;
    renderCards();
  }

  /* ---------------- sources ---------------- */
  function renderSources() {
    var map = {};
    TOPICS.forEach(function (t) {
      [t.src, t.src2].filter(Boolean).forEach(function (s) {
        if (!map[s.u]) map[s.u] = { n: s.n, pub: s.pub, u: s.u, used: [] };
        map[s.u].used.push(t.title);
      });
    });
    var list = Object.keys(map).map(function (k) { return map[k]; });

    var html = topbar('المصادر', 'كل جزء شرح تحته مصدره', '#/');
    html += '<div class="article" style="padding:16px"><p style="margin:0;font-size:14px;line-height:1.8">' +
      'المحتوى ملخص بالعربي (إعادة صياغة) من المصادر المفتوحة دي، وكل جزء في المكتبة مذكور تحته المصدر اللي اتكتب منه. ' +
      'التراخيص: StatPearls على NCBI Bookshelf بترخيص CC BY 4.0، و OpenStax Microbiology بترخيص CC BY 4.0.</p></div>';

    html += '<div class="srclist">';
    list.forEach(function (s) {
      html += '<div class="srccard"><b>' + esc(s.n) + '</b><div class="pub">' + esc(s.pub) + '</div>' +
        '<a href="' + esc(s.u) + '" target="_blank" rel="noopener">' + esc(s.u) + '</a>' +
        '<div class="used">مستخدم في: ' + esc(s.used.join('، ')) + '</div></div>';
    });
    html += '</div>';

    html += '<div class="section"><h3>قاعدة المحتوى</h3></div><div class="article"><ul class="points">' +
      '<li>كل جزء في المكتبة ليه مصدر مسمّى، ومكتوب تحته في صفحة الموضوع والمذكرة.</li>' +
      '<li>مفيش جرعات ولا أرقام علاجية ولا تعليمات استخدام سريري.</li>' +
      '<li>لو موضوع مالوش مصدر مفتوح واضح، مبيتكتبش.</li>' +
      '<li>الشرح مجمّع من مكتبة المحتوى، مش إجابة مولّدة آليًا.</li>' +
      '</ul></div>';
    app.innerHTML = html;
  }

  route();
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').catch(function () {});
    });
  }
})();
