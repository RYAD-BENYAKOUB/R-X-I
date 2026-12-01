export const contactContent = {
  en: {
    hero: {
      eyebrow: 'Initiate Collaboration • Direct Channels',
      headlineBefore: "Let's create something",
      headlineAccent: 'meaningful.',
      subtitle:
        'Whether you have a new venture architecture, an aggressive go-to-market trajectory, or simply an ambitious thesis to stress-test, our direct desks are open.',
      assurances: [
        'Response Time: < 12 Hours',
        'Direct Communication',
        'Zero Intermediaries',
        'Multilingual (EN / FR / AR)',
      ],
    },
    cards: {
      availableTitle: 'Available for projects',
      whatsappLabel: 'WhatsApp Direct',
      emailLabel: 'Direct Email',
      ryad: {
        eyebrow: 'Lead Architect',
        desk: 'Desk 01',
        role: 'Full-Stack Engineering & Cloud Systems',
        synopsis:
          'Architectural engineering, enterprise Next.js ecosystems, high-concurrency microservices, and bespoke technical execution for venture-backed products.',
        portfolioLabel: 'Personal Dossier',
        codeLabel: 'Code',
        journalLabel: 'Journal',
        cta: 'WhatsApp Ryad',
        emailTitle: 'Send Email to Ryad',
      },
      imad: {
        eyebrow: 'Commercial Director',
        desk: 'Desk 02',
        role: 'Marketing Strategy & Expansion',
        synopsis:
          'Commercial positioning, institutional B2B expansion, strategic conversion funnels, and enterprise client stewardship for sustainable market leadership.',
        linkedinLabel: 'Executive Profile',
        note: 'Direct corporate correspondence reserved via authenticated channels.',
        cta: 'WhatsApp Imad',
        emailTitle: 'Send Email to Imad',
      },
    },
    form: {
      eyebrow: 'Direct Studio Dispatch',
      title: 'Project or Partnership Inquiry',
      description:
        'Dispatches prepare a structured email draft addressed directly to the selected lead or joint studio desk (no automated server submission). Direct WhatsApp and email channels are also available above.',
      routingLabel: 'Target Desk / Routing Directive',
      desks: [
        {
          id: 'both',
          title: 'Collaborative Studio',
          subtitle: 'Both Ryad & Imad',
        },
        {
          id: 'ryad',
          title: 'Technical Architecture',
          subtitle: 'Ryad (Development Desk)',
        },
        {
          id: 'imad',
          title: 'Commercial & Growth',
          subtitle: 'Imad (Marketing Desk)',
        },
      ],
      nameLabel: 'Your Full Name',
      namePlaceholder: 'e.g. Jean Dupont',
      emailLabel: 'Corporate or Personal Email',
      emailPlaceholder: 'name@company.com',
      subjectLabel: 'Engagement Subject',
      subjectPlaceholder: 'e.g. Next.js SaaS Infrastructure & Commercial Launch',
      messageLabel: 'Project Objectives & Scope',
      messagePlaceholder:
        'Detail your technical prerequisites, estimated runway, strategic milestones, or partnership thesis...',
      confidentiality: 'Strict confidentiality • Mutual NDA honored upon request',
      noSpam: 'No spam • Pure engineering and market strategy',
      submitLabel: 'Prepare Email Draft',
      errors: {
        name: 'Please indicate your name or company.',
        email: 'Valid email address required for direct dispatch.',
        subject: 'Please provide a brief topic or project headline.',
        message: 'Please share basic context regarding your inquiry.',
      },
      alertTitlePrefix: 'Email Draft Prepared for',
      alertBody:
        'Your default email client was invoked with a pre-filled draft (this static website has no backend email server). If it did not open, use the direct mail or WhatsApp buttons below.',
      openMailCta: 'Open Email App',
      whatsappRyadCta: 'WhatsApp Ryad',
      whatsappImadCta: 'WhatsApp Imad',
    },
    anchor: {
      title: 'Explore Further Architecture',
      subtitle: 'Review deployed case studies and individual partner dossiers.',
      workCta: 'Selected Work',
      ryadCta: 'Ryad Dossier',
      imadCta: 'Imad Dossier',
      chatCta: 'Instant Chat',
    },
  },
  fr: {
    hero: {
      eyebrow: 'Initier une Collaboration • Canaux Directs',
      headlineBefore: 'Créons ensemble quelque chose de',
      headlineAccent: 'marquant.',
      subtitle:
        'Que vous ayez une nouvelle architecture produit, une trajectoire go-to-market ambitieuse ou un projet stratégique à structurer, nos bureaux directs sont ouverts.',
      assurances: [
        'Réponse : < 12 Heures',
        'Communication Directe',
        'Sans Intermédiaire',
        'Multilingue (EN / FR / AR)',
      ],
    },
    cards: {
      availableTitle: 'Disponible pour projets',
      whatsappLabel: 'WhatsApp Direct',
      emailLabel: 'E-mail Direct',
      ryad: {
        eyebrow: 'Architecte Technique',
        desk: 'Bureau 01',
        role: 'Ingénierie Full-Stack & Systèmes Cloud',
        synopsis:
          'Architecture logicielle, écosystèmes Next.js et React, APIs haute performance et exécution technique sur mesure pour produits digitaux.',
        portfolioLabel: 'Portfolio Personnel',
        codeLabel: 'Code',
        journalLabel: 'Journal',
        cta: 'WhatsApp Ryad',
        emailTitle: 'Envoyer un e-mail à Ryad',
      },
      imad: {
        eyebrow: 'Directeur Commercial',
        desk: 'Bureau 02',
        role: 'Stratégie Marketing & Expansion',
        synopsis:
          'Positionnement commercial, expansion B2B, tunnels de conversion stratégiques et accompagnement client pour une croissance durable.',
        linkedinLabel: 'Profil Exécutif',
        note: 'Correspondance professionnelle directe via nos canaux authentifiés.',
        cta: 'WhatsApp Imad',
        emailTitle: 'Envoyer un e-mail à Imad',
      },
    },
    form: {
      eyebrow: 'Envoi Direct au Studio',
      title: 'Demande de Projet ou Partenariat',
      description:
        'Ce formulaire prépare un brouillon d’e-mail structuré adressé directement au responsable choisi (sans serveur d’envoi automatique). Vous pouvez également utiliser WhatsApp ou l’e-mail direct ci-dessus.',
      routingLabel: 'Bureau Destinataire / Orientation',
      desks: [
        {
          id: 'both',
          title: 'Studio Collaboratif',
          subtitle: 'Ryad & Imad ensemble',
        },
        {
          id: 'ryad',
          title: 'Architecture Technique',
          subtitle: 'Ryad (Pôle Développement)',
        },
        {
          id: 'imad',
          title: 'Commercial & Croissance',
          subtitle: 'Imad (Pôle Marketing)',
        },
      ],
      nameLabel: 'Votre Nom Complet',
      namePlaceholder: 'ex. Jean Dupont',
      emailLabel: 'E-mail Professionnel ou Personnel',
      emailPlaceholder: 'nom@entreprise.com',
      subjectLabel: 'Objet de la Demande',
      subjectPlaceholder: 'ex. Plateforme SaaS Next.js & Lancement Commercial',
      messageLabel: 'Objectifs & Périmètre du Projet',
      messagePlaceholder:
        'Précisez vos besoins techniques, votre calendrier prévisionnel, vos objectifs ou votre proposition de partenariat...',
      confidentiality: 'Confidentialité stricte • NDA mutuel sur demande',
      noSpam: 'Zéro spam • Ingénierie et stratégie marché uniquement',
      submitLabel: 'Préparer le Brouillon E-mail',
      errors: {
        name: 'Veuillez indiquer votre nom ou entreprise.',
        email: 'Une adresse e-mail valide est requise.',
        subject: 'Veuillez renseigner un objet ou titre de projet.',
        message: 'Veuillez décrire le contexte de votre demande.',
      },
      alertTitlePrefix: 'Brouillon d’e-mail prêt pour',
      alertBody:
        'Votre client de messagerie a été sollicité avec un message pré-rempli (ce site statique ne dispose pas de serveur d’envoi automatique). S’il ne s’est pas ouvert, utilisez les boutons directs ci-dessous.',
      openMailCta: 'Ouvrir la messagerie',
      whatsappRyadCta: 'WhatsApp Ryad',
      whatsappImadCta: 'WhatsApp Imad',
    },
    anchor: {
      title: 'Explorer Davantage le Studio',
      subtitle: 'Consultez nos études de cas déployées et les dossiers individuels.',
      workCta: 'Projets Sélectionnés',
      ryadCta: 'Profil Ryad',
      imadCta: 'Profil Imad',
      chatCta: 'Chat Direct',
    },
  },
  ar: {
    hero: {
      eyebrow: 'ابدأ التعاون • قنوات تواصل مباشرة',
      headlineBefore: 'لنصنع معاً عملاً',
      headlineAccent: 'ذا أثر.',
      subtitle:
        'سواء كان لديك مشروع تقني جديد، أو خطة طموحة لدخول السوق، أو فكرة تحتاج إلى بناء وهيكلة متكاملة، مكاتبنا المباشرة مفتوحة لك.',
      assurances: [
        'وقت الاستجابة: < 12 ساعة',
        'تواصل مباشر',
        'بدون وسطاء',
        'متعدد اللغات (EN / FR / AR)',
      ],
    },
    cards: {
      availableTitle: 'متاح للمشاريع',
      whatsappLabel: 'واتساب مباشر',
      emailLabel: 'بريد إلكتروني مباشر',
      ryad: {
        eyebrow: 'المهندس المعماري التقني',
        desk: 'مكتب 01',
        role: 'الهندسة البرمجية المتكاملة والأنظمة السحابية',
        synopsis:
          'هندسة البرمجيات، وتطوير تطبيقات Next.js و React، وبناء واجهات برمجة عالية الاعتمادية وتنفيذ تقني مخصص للمنتجات الرقمية.',
        portfolioLabel: 'الملف الشخصي',
        codeLabel: 'الأكواد',
        journalLabel: 'المحتوى',
        cta: 'واتساب رياض',
        emailTitle: 'إرسال بريد إلى رياض',
      },
      imad: {
        eyebrow: 'المدير التجاري',
        desk: 'مكتب 02',
        role: 'استراتيجية التسويق وتطوير الأعمال',
        synopsis:
          'التموضع التجاري، وتوسيع أعمال B2B، وهيكلة مسارات التحويل الاستراتيجية ورعاية علاقات العملاء لنمو مستدام.',
        linkedinLabel: 'الملف التنفيذي',
        note: 'المراسلات المهنية المباشرة متاحة عبر قنواتنا الموثقة.',
        cta: 'واتساب عماد',
        emailTitle: 'إرسال بريد إلى عماد',
      },
    },
    form: {
      eyebrow: 'رسالة مباشرة للاستوديو',
      title: 'استفسار عن مشروع أو شراكة',
      description:
        'يقوم هذا النموذج بتجهيز مسودة بريد إلكتروني منظمة موجهة مباشرة إلى الجهة المختارة (لا يوجد إرسال خادمي تلقائي). كما يمكنك التواصل الفوري عبر واتساب أو البريد المباشر أعلاه.',
      routingLabel: 'المكتب المستهدف / التوجيه',
      desks: [
        {
          id: 'both',
          title: 'الاستوديو التعاوني',
          subtitle: 'رياض وعماد معاً',
        },
        {
          id: 'ryad',
          title: 'الهندسة والتطوير',
          subtitle: 'رياض (مكتب البرمجة)',
        },
        {
          id: 'imad',
          title: 'الأعمال والتسويق',
          subtitle: 'عماد (مكتب النمو)',
        },
      ],
      nameLabel: 'الاسم الكامل',
      namePlaceholder: 'مثال: طارق المنصور',
      emailLabel: 'البريد الإلكتروني المهني أو الشخصي',
      emailPlaceholder: 'name@company.com',
      subjectLabel: 'موضوع الاستفسار',
      subjectPlaceholder: 'مثال: تطوير منصة SaaS وإطلاق تجاري',
      messageLabel: 'أهداف المشروع ونطاق العمل',
      messagePlaceholder:
        'اشرح المتطلبات التقنية، والجدول الزمني المتوقع، والأهداف الاستراتيجية أو فكرة الشراكة...',
      confidentiality: 'سرية تامة • اتفاقية عدم إفصاح عند الطلب',
      noSpam: 'بدون رسائل مزعجة • هندسة واستراتيجية فقط',
      submitLabel: 'تجهيز مسودة البريد',
      errors: {
        name: 'يرجى إدخال الاسم أو اسم المؤسسة.',
        email: 'يرجى إدخال بريد إلكتروني صحيح للتواصل.',
        subject: 'يرجى كتابة موضوع مختصر للاستفسار.',
        message: 'يرجى توضيح تفاصيل أو سياق الاستفسار.',
      },
      alertTitlePrefix: 'تم تجهيز مسودة البريد لـ',
      alertBody:
        'تم استدعاء تطبيق البريد الإلكتروني لديك برسالة مجهزة (هذا الموقع لا يملك خادم إرسال تلقائي). إذا لم يُفتح التطبيق تلقائياً، استخدم أزرار البريد أو واتساب أدناه.',
      openMailCta: 'فتح تطبيق البريد',
      whatsappRyadCta: 'واتساب رياض',
      whatsappImadCta: 'واتساب عماد',
    },
    anchor: {
      title: 'استكشف المزيد عن الاستوديو',
      subtitle: 'اطّلع على دراسات الحالة المنفذة والملفات الفردية للشريكين.',
      workCta: 'الأعمال المختارة',
      ryadCta: 'ملف رياض',
      imadCta: 'ملف عماد',
      chatCta: 'محادثة فورية',
    },
  },
}
