import { Dataset } from './types';

export const ALL_DATASETS: Dataset[] = [
  {
    id: '1',
    title: 'Meeting Recordings',
    description: '99,500 hours of meeting recordings in English with video, audio, transcripts, metadata, action items, and recaps across industries.',
    domains: ['Meetings'],
    type: 'video',
    locale: 'EN',
    amount: '99.5K hours',
    totalRecords: '99,500 hours',
    fileFormat: 'MP4 + JSON Transcripts',
    languages: ['English (US/UK)'],
    sampleData: [
      '{"session_id": "M_0821", "duration": "01:23:45", "transcript": [{"speaker": "A", "text": "Alright, let\'s review the quarterly sales targets."}]}',
      '{"session_id": "M_0822", "duration": "00:45:12", "transcript": [{"speaker": "B", "text": "We noticed a 15% increase in active subscriptions this month."}]}'
    ]
  },
  {
    id: '2',
    title: 'Multimodal Medical E-Learning Lessons',
    description: '400 English-language multimedia e-learning lessons for medical professionals.',
    domains: ['Academic', 'Healthcare'],
    type: 'video',
    locale: 'EN',
    amount: '400 lessons',
    totalRecords: '400 lessons (650 hours)',
    fileFormat: 'MP4 + PDF Notes + Subtitles',
    languages: ['English (Medical terminology)'],
    sampleData: [
      '[Video Segment 12] Topic: Cardiovascular Anatomy - Explaining coronary artery bifurcation using real-time 3D animation.',
      '[Assessment Document] Quiz questions and answers relating to diagnostic pathology scans.'
    ]
  },
  {
    id: '3',
    title: 'Raw Video Data',
    description: '250 hours of raw, unprocessed movie footage, and unedited video files.',
    domains: ['Entertainment'],
    type: 'video',
    locale: 'N/A',
    amount: '250 hours',
    totalRecords: '250 hours (raw)',
    fileFormat: 'RAW / MXF / ProRes',
    languages: ['Various (Ambient sound)'],
    sampleData: [
      '[Clip 482] Frame continuous capture of cityscape, 4K, 60fps, no color grading.',
      '[Clip 483] Dynamic camera panning through interior office set design with multiple focus markers.'
    ]
  },
  {
    id: '4',
    title: 'Stock Videos',
    description: '2,000 hours of stock videos covering a wide range of themes and domains, including lifestyle, family, medical, healthcare, technology, business, and animation.',
    domains: ['Stock video'],
    type: 'video',
    locale: 'N/A',
    amount: '2K hours',
    totalRecords: '2,000 hours (12,500 clips)',
    fileFormat: 'MP4 / MOV (H.264)',
    languages: ['Silent / Background music'],
    sampleData: [
      '[St_0029] Active lifestyle concept: A group of friends doing yoga in a bright park environment.',
      '[St_0182] Technology concept: Hands typing on a backlit keyboard close-up with neon overlays.'
    ]
  },
  {
    id: '5',
    title: 'Food Videos',
    description: '8,030 hours of videos in English showcasing a wide variety of dishes from multiple cuisines.',
    domains: ['Entertainment', 'Culinary'],
    type: 'video',
    locale: 'EN',
    amount: '8K hours',
    totalRecords: '8,030 hours',
    fileFormat: 'MP4 (1080p) + Step Tags',
    languages: ['English (Voiceover)'],
    sampleData: [
      '[Recipe F_21] Preparing Traditional French Ratatouille. Video cuts aligned with cooking actions (chopping onion, stewing).',
      '[Recipe F_98] Street Food preparation of Pad Thai, recorded in high fidelity with atmospheric city noise.'
    ]
  },
  {
    id: '6',
    title: 'English Animation Videos',
    description: '1,622 hours of animated videos in English across various genres such as history, science, nature, culture, sports, entertainment, etc.',
    domains: ['Entertainment', 'Animation'],
    type: 'video',
    locale: 'EN',
    amount: '8.5K hours',
    totalRecords: '1,622 core hours (over 8.5K clips)',
    fileFormat: 'MP4 + SRT Subtitles + Audio tracks',
    languages: ['English'],
    sampleData: [
      '[Anim_001] Educational style explaining atomic structures to middle school students. Highly simplified vectors.',
      '[Anim_054] Traditional hand-drawn illustration style featuring nature elements, bird chirping audio tracks separated.'
    ]
  },
  {
    id: '7',
    title: 'Indian English Media Content Videos',
    description: '142 hours of podcast videos in Indian English across various genres such as history, science, nature, culture, sports, entertainment, etc.',
    domains: ['Entertainment'],
    type: 'video',
    locale: 'en-IN (+1)',
    amount: '142 hours',
    totalRecords: '142 hours',
    fileFormat: 'MOV + WAV + VTT',
    languages: ['Indian English (en-IN)'],
    sampleData: [
      '[Pod_092] Topic: Digital payments rise in India. Guest discussing UPI adoption rates in rural states.',
      '[Pod_093] Interview with a modern Bangalore-based software entrepreneur with clean en-IN accent.'
    ]
  },
  {
    id: '8',
    title: 'Thai Media Content Videos',
    description: '3,134 hours of media content videos in Thai across various genres such as history, science, nature, culture, sports, entertainment, etc.',
    domains: ['Entertainment'],
    type: 'video',
    locale: 'TH',
    amount: '3.1K hours',
    totalRecords: '3,134 hours',
    fileFormat: 'MP4 + JSON text alignment',
    languages: ['Thai (th-TH)'],
    sampleData: [
      '[Thai_048] Travel vlog from Chiang Mai, showcasing temple historical events in native Thai dialect.',
      '[Thai_109] Cooking segment detailing traditional Green Curry soup preparation with subtitle tags.'
    ]
  },
  {
    id: '9',
    title: 'Hindi Podcast Videos',
    description: '696 hours of podcast videos in Hindi across various genres such as history, science, nature, culture, sports, entertainment, etc.',
    domains: ['Entertainment', 'Video cast'],
    type: 'video',
    locale: 'hi-IN',
    amount: '696 hours',
    totalRecords: '696 hours',
    fileFormat: 'MP4 + แยกไฟล์ Audio (WAV)',
    languages: ['Hindi (hi-IN)'],
    sampleData: [
      '[Pod_H_11] Discussing traditional folklore and the evolution of regional Indian literature.',
      '[Pod_H_44] Modern startup economy in Noida and Delhi NCR, recorded in a dual-mic soundproof studio.'
    ]
  },
  {
    id: '10',
    title: 'English Media Content Videos',
    description: '8,030 hours of media content videos in English across various genres such as history, science, nature, culture, sports, entertainment, etc.',
    domains: ['Entertainment'],
    type: 'video',
    locale: 'EN',
    amount: '8K hours',
    totalRecords: '8,030 hours',
    fileFormat: 'MP4 + JSON segment metadata',
    languages: ['English (Global accents)'],
    sampleData: [
      '[Med_E_11] Science documentary style explaining standard ocean current shifts and weather trends.',
      '[Med_E_88] Interactive digital lecture on renaissance art features, optimized for visual description models.'
    ]
  },
  // Custom High-Quality Datasets for More Variety / Flitto Specialist Data
  {
    id: '11',
    title: 'Korean Slang & Dialect Speech Corpora',
    description: '1,500 hours of natural conversational speech recordings across five distinct Korean provinces (Gyeongsang, Jeolla, Chungcheong, Gangwon, Jeju) with phonetic transcripts.',
    domains: ['Language', 'Social'],
    type: 'audio',
    locale: 'KO',
    amount: '1.5K hours',
    totalRecords: '1,500 hours (approx. 200 speakers)',
    fileFormat: 'WAV (16kHz 16bit) + TXT + JSON',
    languages: ['Korean (ko-KR, various dialects)'],
    sampleData: [
      '{"audio": "ko_gyeongsang_0411.wav", "orthographic": "맞나? 진짜 신기하네 예전에는 몰랐다 아이가.", "phonetic": "만나? 진짜 신기하네 예전에는 몰랃따 아이가."}',
      '{"audio": "ko_jeonnam_0932.wav", "orthographic": "아따 어째야 쓸까 어제 비가 뽀짝 오더만은 오늘 날 좋네잉.", "phonetic": "아따 어째야 쓸까 어제 비가 뽀짝 오더만은 오늘 날 존네잉."}'
    ]
  },
  {
    id: '12',
    title: 'Multilingual Asian Restaurant Menus OCR Dataset',
    description: '120,000 highly annotated images of restaurant menus, signs, and receipt boards across Korea, Japan, and China with precise bounding boxes and translation matching.',
    domains: ['OCR', 'Culinary'],
    type: 'image',
    locale: 'KO, JA, ZH',
    amount: '120K images',
    totalRecords: '120,000 images',
    fileFormat: 'JPEG + JSON (COCO format)',
    languages: ['Korean', 'Japanese', 'Simplified Chinese', 'Traditional Chinese'],
    sampleData: [
      '{"image_id": "menu_ko_084.jpg", "annotations": [{"box": [120, 45, 230, 80], "text": "김치찌개", "translation_en": "Kimchi Stew", "price": "₩9,000"}]}',
      '{"image_id": "receipt_ja_102.jpg", "annotations": [{"box": [45, 10, 110, 300], "text": "味噌ラーメン", "translation_en": "Miso Ramen", "price": "¥850"}]}'
    ]
  },
  {
    id: '13',
    title: 'E-Commerce Review Sentiment Translation Pairs',
    description: '500,000 parallel sentence translation pairs of user-generated reviews from leading e-commerce platforms, covering slang, emojis, typo-ridden reviews, and brand names.',
    domains: ['Academic', 'Marketing'],
    type: 'text',
    locale: 'KO-EN',
    amount: '500K pairs',
    totalRecords: '500,000 parallel pairs',
    fileFormat: 'CSV / TSV / JSON',
    languages: ['Korean', 'English'],
    sampleData: [
      '{"src_ko": "배송 개빠름요;; 옷 재질도 낫배드 한철 입기 좋음ㅋ", "tgt_en": "Super fast shipping! The fabric is not bad either, totally fine for a seasonal wear."}',
      '{"src_ko": "존예탱인데 제 발볼에는 쬐끔 쨍김ㅠㅠ 한사이즈 업 추천여", "tgt_en": "Extremely pretty, but a bit tight on my wide feet. Recommend sizing up."}'
    ]
  },
  {
    id: '14',
    title: 'Web Novel Parallel Corpus for Machine Translation',
    description: '1.2 million parallel sentences from popular Korean web novels translated into English and Indonesian, featuring expressive dialogue, sound effects, and fantasy terminology.',
    domains: ['Academic', 'Entertainment'],
    type: 'text',
    locale: 'KO-EN (-ID)',
    amount: '1.2M sentences',
    totalRecords: '1,200,000 sentences',
    fileFormat: 'JSON / Parquet',
    languages: ['Korean', 'English', 'Indonesian'],
    sampleData: [
      '{"character": "Hero", "context": "Battlefield", "ko": "어차피 대륙 최강의 검사는 나다. 덤벼라!", "en": "I am the strongest swordsman on this continent anyway. Bring it on!"}',
      '{"character": "Narrator", "context": "Action", "ko": "콰아아앙! 마력의 폭풍이 대지를 집어삼켰다.", "en": "Kaa-booom! The storm of mana devoured the earth."}'
    ]
  },
  {
    id: '15',
    title: 'Arabic News Translation Corpus',
    description: '850,000 sentences of formal Arabic (MSA) text parsed from major news portals, aligned with expert English translations for neural translation calibration.',
    domains: ['Academic', 'News'],
    type: 'text',
    locale: 'AR-EN',
    amount: '850K lines',
    totalRecords: '850,000 sentences',
    fileFormat: 'JSON / TSV',
    languages: ['Arabic (msa)', 'English'],
    sampleData: [
      '{"arabic": "أعلن المتحدث الرسمي عن تمديد فترة التقديم.", "english": "The official spokesperson announced the extension of the application period."}',
      '{"arabic": "يسعى المؤتمر لتعزيز التعاون الدولي في مجالات التنمية المستدامة.", "english": "The conference seeks to strengthen international cooperation in areas of sustainable development."}'
    ]
  },
  {
    id: '16',
    title: 'Hindi Conversational Speech Recordings',
    description: '500 hours of spontaneous telephone and face-to-face dialogues in Hindi with high-fidelity orthographic transcriptions and acoustic tokens.',
    domains: ['Language', 'Call Center'],
    type: 'audio',
    locale: 'hi-IN',
    amount: '500 hours',
    totalRecords: '500 hours (150 speakers)',
    fileFormat: 'WAV + JSON timed transcripts',
    languages: ['Hindi (hi-IN)'],
    sampleData: [
      '{"audio_file": "hi_in_conv_015.wav", "transcript": "नमस्ते, मैं आज आपकी क्या सहायता कर सकता हूँ?"}',
      '{"audio_file": "hi_in_conv_016.wav", "transcript": "क्या आप मुझे इस प्लान की वैधता के बारे में बता सकते हैं?"}'
    ]
  },

  // Widgets Side panel Data:
  // ★ New datasets:
  {
    id: 'new-1',
    title: 'Medical Claims Data for AI Model Training',
    description: 'Anonymized medical billing statements, claim files, diagnostic codings (ICD-10-CM), treatment procedures, and hospital demographic data for AI diagnostics and automated billing software.',
    domains: ['Healthcare'],
    type: 'text',
    locale: 'EN',
    amount: '12.5M words',
    isNew: true,
    totalRecords: '1,250,500 claims',
    fileFormat: 'FHIR JSON / HIPAA Compliant CSV',
    languages: ['English (US)'],
    sampleData: [
      '{"claim_id": "CL_50412", "diagnoses": ["I10 (Essential hypertension)", "E11.9 (Type 2 diabetes mellitus)"], "procedures": ["99214 (Outpatient visit)"], "charges": 320.00}',
      '{"claim_id": "CL_50413", "diagnoses": ["M17.11 (Unilateral osteoarthritis, right knee)"], "procedures": ["20610 (Arthrocentesis joint injection)"], "charges": 150.00}'
    ]
  },
  {
    id: 'new-2',
    title: 'Longitudinal Data in Oncology for AI Model Development',
    description: 'Long-term patient recording timelines for oncology clinics, showing tumor mutation logs, progression notes, medication prescriptions, and therapy response metrics.',
    domains: ['Healthcare'],
    type: 'text',
    locale: 'EN',
    amount: '5.4M words',
    isNew: true,
    totalRecords: '12,400 cohorts',
    fileFormat: 'JSON / XML',
    languages: ['English'],
    sampleData: [
      '[Patient Cohort ONCO-94] Month 0: Baseline MRI detected right lower lobe nodule. Month 3: Post-chemotherapy scan indicated a 20% size reduction. Month 6: Stable condition.',
      '[Pathology Log] Cell morphology analysis with detailed stromal tumor-infiltrating lymphocyte (sTIL) counts.'
    ]
  },
  {
    id: 'new-3',
    title: 'Wearable Health Data for AI Model Training',
    description: 'Correlations of smart wearable metrics including photoplethysmogram (PPG) waveform readings, sleep stage classifications, heart rate variability, and steps over 18 months.',
    domains: ['Healthcare'],
    type: 'text',
    locale: 'EN',
    amount: '3.2M rows',
    isNew: true,
    totalRecords: '3.2M records (120 users)',
    fileFormat: 'CSV / Timeseries database dump',
    languages: ['N/A'],
    sampleData: [
      '{"timestamp": "2026-05-29T00:00:10Z", "heart_rate": 72, "spo2": 98.4, "g_sensor_x": 0.02, "g_sensor_y": 0.12, "ppg_signal": [124, 128, 142, 131]}',
      '{"timestamp": "2026-05-29T00:00:20Z", "heart_rate": 74, "spo2": 98.5, "sleep_stage": "REM_SLEEP"}'
    ]
  },

  // 🔥 Hot datasets:
  {
    id: 'hot-1',
    title: 'Live Spanish Call Center Audio Dataset',
    description: '1,200 hours of acoustic recording of client interactions in Spanish, showcasing Latin American accents, customer support dialog trees, and transcriptions with token timings.',
    domains: ['Call Center'],
    type: 'audio',
    locale: 'ES',
    amount: '1.2K hours',
    isHot: true,
    totalRecords: '1,200 hours (stereo, 8kHz)',
    fileFormat: 'WAV + JSON Transcripts',
    languages: ['Spanish (Mexican, Colombian, Argentinian)'],
    sampleData: [
      '{"audio_file": "es_mx_cc_0910.wav", "speaker_agent": "Hola, gracias por llamar a atención al cliente. ¿En qué le puedo asistir?", "speaker_customer": "Sí, hola. Quería consultar sobre el cobro extra en mi factura mensual."}',
      '{"audio_file": "es_co_cc_1130.wav", "speaker_agent": "Comprendo perfectamente su consulta. ¿Me podría confirmar su número de cuenta?", "speaker_customer": "Claro, mi cuenta es el ochenta y dos once cinco."}'
    ]
  },
  {
    id: 'hot-2',
    title: 'DICOM Medical Imaging Dataset with Clinical Reports',
    description: '45,000 standard high-resolution DICOM chest radiographs, CT scans, and brain MRIs, annotated by certified radiologists with clinical inspection summaries.',
    domains: ['Healthcare'],
    type: 'image',
    locale: 'EN',
    amount: '45K images',
    isHot: true,
    totalRecords: '45,000 DICOM scans',
    fileFormat: 'DCM / JPEG + TXT Report',
    languages: ['English (Reports)'],
    sampleData: [
      '[Patient Scan DIC_9011] View: Posterior-Anterior (PA) Chest X-ray. Findings: Lungs are clear without focal consolidation. No pleural effusion. Impression: Normal chest radiograph.',
      '[Pathology Scan DIC_3345] View: Brain MRI T2-Weighted. Findings: High signal focus observed in left white matter, indicative of minor demyelination.'
    ]
  },
  {
    id: 'hot-3',
    title: 'Multimodal Dataset for Household Robotics',
    description: 'Synchronized sensory video-audio feed from indoor robots, including RGB video cameras, depth estimations, LiDAR point clouds, and tactile gripper feedback during clean-up chores.',
    domains: ['Robotics', '3D & LiDAR'],
    type: '3D / Multimodal',
    locale: 'EN',
    amount: '4.5K sessions',
    isHot: true,
    totalRecords: '4,500 interactive loops',
    fileFormat: 'ROSbag / MP4 + PCD Coordinate files',
    languages: ['N/A'],
    sampleData: [
      '[ROSal_084] Task: Grabbing fragile mug. Gripper force feedback: 1.2N. Camera frame: Mug detected at (x:0.42m, y:0.11m, z:-0.05m).',
      '[ROSal_209] Task: Navigating dining area obstacle. LiDAR point cloud density: 85,000 points. Navigation outcome: Route rerouted via hallway.'
    ]
  }
];
