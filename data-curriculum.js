/* هيكل كورس كليات الصيدلة — مبني على لائحة برنامج PharmD، كلية الصيدلة جامعة القاهرة */
window.CURRICULUM = {
  source: {
    n: 'PharmD Bylaws Courses — Faculty of Pharmacy, Cairo University',
    pub: 'كلية الصيدلة، جامعة القاهرة (لائحة PharmD)',
    u: 'https://pharma.cu.edu.eg/English/PharmD_Mainstream/LoadTable.aspx'
  },
  note: 'الهيكل والأسماء الرسمية للمواد مأخوذة من لائحة كلية الصيدلة جامعة القاهرة (برنامج PharmD، ١٠ فصول دراسية في ٥ سنوات). المواد الاختيارية مش مدرجة. اللي ليه محتوى من مصدر مفتوح مفتوح وجاهز، واللي لسه مكتوب عليه «قيد الإضافة».',
  years: [
    {
      y: 1,
      title: 'السنة الأولى',
      en: 'Level One',
      sems: [
        {
          sem: 1,
          courses: [
            { id: 'MD101', ar: 'المصطلحات الطبية', en: 'Medical Terminology', topics: ['mt-wordparts'] },
            { id: 'NP101', ar: 'تكنولوجيا المعلومات', en: 'Information Technology' },
            { id: 'PC101', ar: 'الكيمياء التحليلية الصيدلية (١)', en: 'Pharmaceutical Analytical Chemistry I', topics: ['ac1-quant', 'ac1-curves', 'ac1-gravimetric'] },
            { id: 'PC102', ar: 'الكيمياء العضوية الصيدلية (١)', en: 'Pharmaceutical Organic Chemistry I', topics: ['oc1-intro', 'oc1-acidbase', 'oc1-alkanes', 'oc1-cyclo', 'oc1-stereo', 'oc1-alkenes', 'oc1-alkynes', 'oc1-halides'] },
            { id: 'PG101', ar: 'النباتات الطبية', en: 'Medicinal Plants', topics: ['mp-authentication', 'mp-evidence'] },
            { id: 'PT101', ar: 'مدخل إلى الصيدلة', en: 'Pharmacy Orientation', topics: ['po-gpp', 'po-requirements'] },
            { id: 'UR101', ar: 'الرياضيات', en: 'Mathematics' },
            { id: 'UR102', ar: 'علم النفس', en: 'Psychology' }
          ]
        },
        {
          sem: 2,
          courses: [
            { id: 'MD202', ar: 'بيولوجيا الخلية', en: 'Cell Biology', topics: ['cb-eukaryote', 'cb-membrane', 'cb-passive', 'cb-signaling'] },
            { id: 'MD203', ar: 'التشريح', en: 'Anatomy', topics: ['anat-tissues', 'anat-blood', 'anat-endocrine'] },
            { id: 'MD204', ar: 'علم الأنسجة', en: 'Histology', topics: ['hi-epithelial', 'hi-connective', 'hi-muscle-nerve'] },
            { id: 'PC203', ar: 'الكيمياء التحليلية الصيدلية (٢)', en: 'Pharmaceutical Analytical Chemistry II', topics: ['ac2-precip', 'ac2-endpoints'] },
            { id: 'PC204', ar: 'الكيمياء العضوية الصيدلية (٢)', en: 'Pharmaceutical Organic Chemistry II', topics: ['oc2-alkanes'] },
            { id: 'PG202', ar: 'العقاقير (١)', en: 'Pharmacognosy I', topics: ['pg-traditional', 'pg-quality'] },
            { id: 'PT202', ar: 'الصيدلة الفيزيائية', en: 'Physical Pharmacy', topics: ['pp-units', 'pp-colligative', 'pp-osmosis', 'pp-buffers'] },
            { id: 'UR203', ar: 'التفكير النقدي', en: 'Critical Thinking' }
          ]
        }
      ]
    },
    {
      y: 2,
      title: 'السنة الثانية',
      en: 'Level Two',
      sems: [
        {
          sem: 3,
          courses: [
            { id: 'MD305', ar: 'الفسيولوجيا والفسيولوجيا المرضية', en: 'Physiology & Pathophysiology', topics: ['ph-homeostasis', 'ph-action-potential', 'ph-vessels', 'ph-bp'] },
            { id: 'PC305', ar: 'الكيمياء التحليلية الصيدلية (٣)', en: 'Pharmaceutical Analytical Chemistry III', topics: ['ac3-separations', 'ac3-absorption'] },
            { id: 'PC306', ar: 'الكيمياء العضوية الصيدلية (٣)', en: 'Pharmaceutical Organic Chemistry III', topics: ['oc3-alkene-addition', 'oc3-elimination'] },
            { id: 'PG303', ar: 'العقاقير (٢)', en: 'Pharmacognosy II', topics: ['pg2-secondary-metabolites', 'pg2-antioxidants'] },
            { id: 'PT303', ar: 'الصيدلانيات (١)', en: 'Pharmaceutics I', topics: ['routes'] },
            { id: 'UR304', ar: 'ريادة الأعمال', en: 'Entrepreneurship' }
          ]
        },
        {
          sem: 4,
          courses: [
            { id: 'MD406', ar: 'الباثولوجي', en: 'Pathology', topics: ['pt-inflammation', 'pt-acute-chronic', 'pt-injury-repair'] },
            { id: 'NP403', ar: 'مهارات التواصل', en: 'Communication Skills' },
            { id: 'PB401', ar: 'الكيمياء الحيوية (١)', en: 'Biochemistry I', topics: ['bc-enzymes', 'bc-glycolysis'] },
            { id: 'PC407', ar: 'التحليل الآلي', en: 'Instrumental Analysis', topics: ['ia-photometer', 'ia-hplc'] },
            { id: 'PC408', ar: 'الكيمياء العضوية الصيدلية (٤)', en: 'Pharmaceutical Organic Chemistry IV', topics: ['oc4-carbonyl', 'oc4-amines'] },
            { id: 'PM401', ar: 'الأحياء الدقيقة العامة والمناعة', en: 'General Microbiology & Immunology', topics: ['prokaryote', 'growth', 'mb-antibacterial', 'mb-resistance'] },
            { id: 'PT404', ar: 'الصيدلانيات (٢)', en: 'Pharmaceutics II', topics: ['pt2-formulation'] }
          ]
        }
      ]
    },
    {
      y: 3,
      title: 'السنة الثالثة',
      en: 'Level Three',
      sems: [
        {
          sem: 5,
          courses: [
            { id: 'PB502', ar: 'الكيمياء الحيوية (٢)', en: 'Biochemistry II' },
            { id: 'PC509', ar: 'تصميم الأدوية', en: 'Drug Design' },
            { id: 'PG504', ar: 'كيمياء النبات (١)', en: 'Phytochemistry I' },
            { id: 'PM502', ar: 'الميكروبيولوجيا الصيدلية', en: 'Pharmaceutical Microbiology', topics: ['control', 'antibacterial'] },
            { id: 'PO501', ar: 'الفارماكولوجي (١)', en: 'Pharmacology I', topics: ['pd', 'auton'] },
            { id: 'PT505', ar: 'الصيدلانيات (٣)', en: 'Pharmaceutics III' }
          ]
        },
        {
          sem: 6,
          courses: [
            { id: 'PC610', ar: 'الكيمياء الدوائية (١)', en: 'Medicinal Chemistry I' },
            { id: 'PG605', ar: 'كيمياء النبات (٢)', en: 'Phytochemistry II' },
            { id: 'PM603', ar: 'الطفيليات', en: 'Parasitology' },
            { id: 'PO602', ar: 'الفارماكولوجي (٢)', en: 'Pharmacology II', topics: ['nsaid'] },
            { id: 'PT606', ar: 'البايوفرماسيوتكس والفارماكوكينيتكس', en: 'Biopharmaceutics & Pharmacokinetics', topics: ['pk', 'absorb', 'bioav', 'distrib', 'metab', 'halflife'] },
            { id: 'PT607', ar: 'الصيدلانيات (٤)', en: 'Pharmaceutics IV' }
          ]
        }
      ]
    },
    {
      y: 4,
      title: 'السنة الرابعة',
      en: 'Level Four',
      sems: [
        {
          sem: 7,
          courses: [
            { id: 'PC711', ar: 'الكيمياء الدوائية (٢)', en: 'Medicinal Chemistry II' },
            { id: 'PG706', ar: 'العقاقير التطبيقية والشرعية', en: 'Applied & Forensic Pharmacognosy' },
            { id: 'PM704', ar: 'الميكروبيولوجيا الطبية', en: 'Medical Microbiology' },
            { id: 'PO703', ar: 'الفارماكولوجي (٣)', en: 'Pharmacology III', topics: ['betalactam'] },
            { id: 'PT708', ar: 'التقنية الصيدلية (١)', en: 'Pharmaceutical Technology I' }
          ]
        },
        {
          sem: 8,
          courses: [
            { id: 'NP804', ar: 'التشريعات الصيدلية والشؤون التنظيمية', en: 'Pharmaceutical Legislations & Regulatory Affairs' },
            { id: 'PB803', ar: 'الكيمياء الحيوية السريرية', en: 'Clinical Biochemistry' },
            { id: 'PP801', ar: 'الفارماكوكينيتكس السريري', en: 'Clinical Pharmacokinetics' },
            { id: 'PP802', ar: 'صيدلة المستشفيات', en: 'Hospital Pharmacy' },
            { id: 'PP803', ar: 'صيدلة المجتمع', en: 'Community Pharmacy Practice' },
            { id: 'PP804', ar: 'المعلومات الدوائية', en: 'Drug Information' },
            { id: 'PT809', ar: 'التقنية الصيدلية (٢)', en: 'Pharmaceutical Technology II' }
          ]
        }
      ]
    },
    {
      y: 5,
      title: 'السنة الخامسة',
      en: 'Level Five',
      sems: [
        {
          sem: 9,
          courses: [
            { id: 'NP905', ar: 'التسويق', en: 'Marketing' },
            { id: 'PM905', ar: 'التكنولوجيا الحيوية', en: 'Biotechnology' },
            { id: 'PM906', ar: 'الصحة العامة', en: 'Public Health' },
            { id: 'PO904', ar: 'السموم الأساسية والسريرية', en: 'Basic & Clinical Toxicology' },
            { id: 'PP905', ar: 'الصيدلة السريرية (١)', en: 'Clinical Pharmacy I' },
            { id: 'PP906', ar: 'اقتصاديات الدواء', en: 'Pharmacoeconomics' },
            { id: 'PT910', ar: 'أنظمة توصيل الدواء المتقدمة', en: 'Advanced Drug Delivery Systems' }
          ]
        },
        {
          sem: 10,
          courses: [
            { id: 'MD007', ar: 'الإسعافات الأولية', en: 'First Aid' },
            { id: 'NP006', ar: 'الكتابة العلمية', en: 'Scientific Writing' },
            { id: 'NP007', ar: 'أخلاقيات المهنة', en: 'Professional Ethics' },
            { id: 'PC012', ar: 'ضبط جودة المستحضرات الصيدلية', en: 'Quality Control of Pharmaceuticals' },
            { id: 'PG007', ar: 'العلاج بالنباتات والعطارة', en: 'Phytotherapy & Aromatherapy' },
            { id: 'PO005', ar: 'التداخلات الدوائية', en: 'Drug Interaction' },
            { id: 'PP007', ar: 'الصيدلة السريرية (٢)', en: 'Clinical Pharmacy 2' },
            { id: 'PP008', ar: 'علم الأدوية الوبائي واليقظة الدوائية', en: 'Pharmacoepidemiology & Pharmacovigilance' },
            { id: 'PT011', ar: 'ممارسات التصنيع الجيدة', en: 'Good Manufacturing Practice' }
          ]
        }
      ]
    }
  ]
};
