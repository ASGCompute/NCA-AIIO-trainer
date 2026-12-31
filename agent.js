// AI tutor: a machine-readable view of the course and the learner's progress, for the learner's own agent
// (Claude, ChatGPT, Gemini, ...), plus setup for the ASG Academy MCP server.
// Self-contained: Settings mounts agentPanel(); data-agent opens renderAgent(). Needs window.APP from app.js.
(() => {
'use strict';
const SITE = 'https://learn.asgcompute.com/';
// Address of the hosted MCP server; empty until it is deployed (then ChatGPT and claude.ai can connect by URL).
const REMOTE = 'https://learn.asgcompute.com/mcp';
// Personal connector address: ?u= keeps the learner's progress in every new chat without an account (one id per device).
const MY = (() => {
  try {
    let u = localStorage.getItem('asg-mcp-u');
    if (!/^[\w-]{16,64}$/.test(u || '')) { u = crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 14); localStorage.setItem('asg-mcp-u', u); }
    return REMOTE + '?u=' + u;
  } catch (e) { return REMOTE; }
})();

// Strings: Russian originals, translated here so this file does not touch the shared tables.
const T = {
  en: {
    'ИИ-репетитор': 'AI tutor',
    'Дай свой курс ИИ-агенту (Claude, ChatGPT, Gemini), и он будет учить тебя по методике тренажёра.': 'Give your course to an AI agent (Claude, ChatGPT, Gemini) and it will teach you with the trainer\'s method.',
    'Открыть': 'Open',
    'Учись с ИИ-агентом': 'Learn with an AI agent',
    'Твой ассистент получает весь курс в машиночитаемом виде, твой прогресс и инструкцию, как учить: сначала вопрос, потом объяснение, повторение в нужный день.': 'Your assistant gets the whole course in machine-readable form, your progress and instructions on how to teach: question first, then the explanation, reviews on the right day.',
    'Быстрый старт': 'Quick start',
    'Скопируй промпт и вставь в чат с любым ассистентом. Если он не открывает ссылки, приложи файл курса из шага 2.': 'Copy the prompt and paste it into a chat with any assistant. If it can\'t open links, attach the course file from step 2.',
    'Добавить мой прогресс': 'Include my progress',
    'Скопировать промпт': 'Copy prompt',
    'Посмотреть промпт': 'Preview prompt',
    'Промпт скопирован. Вставь его в чат с ассистентом': 'Prompt copied. Paste it into a chat with your assistant',
    'Файл курса': 'Course file',
    'Весь курс одним файлом: программа экзамена, конспект, карточки и {0} вопросов с ответами и объяснениями.': 'The whole course in one file: exam blueprint, cheat sheet, flashcards and {0} questions with answers and explanations.',
    'Скачать Markdown': 'Download Markdown',
    'Скачать JSON': 'Download JSON',
    'Поделиться': 'Share',
    'Ссылка на файл': 'File link',
    'Ссылка скопирована': 'Link copied',
    'Файл сохранён': 'File saved',
    'Markdown удобнее для чата, JSON — для программ и своих агентов.': 'Markdown suits chats; JSON suits programs and your own agents.',
    'Подключить MCP-сервер': 'Connect the MCP server',
    'Самый мощный вариант: агент сам берёт вопросы, проверяет ответы, ведёт интервальное повторение и показывает интерактивные карточки прямо в чате.': 'The most powerful option: the agent fetches questions, checks answers, runs spaced repetition and shows interactive cards right in the chat.',
    'Нужен Node.js 18+. Добавь в файл настроек:': 'Requires Node.js 18+. Add to the settings file:',
    'Выполни в терминале:': 'Run in a terminal:',
    'ChatGPT и claude.ai подключают серверы по адресу. Адрес появится, когда сервер будет размещён в интернете; пока используй Claude Desktop, Claude Code, Cursor или VS Code.': 'ChatGPT and claude.ai connect servers by URL. The URL will appear once the server is hosted online; until then use Claude Desktop, Claude Code, Cursor or VS Code.',
    'Добавь коннектор по адресу:': 'Add a connector with this URL:',
    'Скопировано': 'Copied',
    'Скопировать': 'Copy',
    'Синхронизация с приложением': 'Sync with the app',
    'Скопируй код прогресса и дай его агенту: он подхватит твои ошибки и повторения (инструмент import_app_progress). Чтобы вернуть результаты, попроси агента сделать код (export_app_progress) и вставь его в Профиле.': 'Copy your progress code and give it to the agent: it picks up your mistakes and reviews (import_app_progress tool). To bring results back, ask the agent for a code (export_app_progress) and paste it in Profile.',
    'Скопировать код прогресса': 'Copy progress code',
    'Код скопирован': 'Code copied',
    'Инструменты сервера': 'Server tools',
    'Подробнее и для разработчиков': 'More, and for developers',
    'Независимые учебные материалы по открытой программе экзамена. Твои данные никуда не отправляются: всё копируется только по твоей команде.': 'Independent educational material based on the public exam blueprint. Nothing is sent anywhere: everything is copied only when you tap.',
    'Выдели текст и скопируй вручную': 'Select the text and copy it manually',
    'Не удалось подготовить файл': 'Could not prepare the file',
    'Подключи ASG Academy к своему ассистенту. Он сам будет давать уроки, тесты и пробные экзамены с карточками прямо в чате и помнить твой прогресс.': 'Connect ASG Academy to your assistant. It will give you lessons, quizzes and practice exams with cards right in the chat, and remember your progress.',
    'Это твой личный адрес: по нему ассистент помнит твой прогресс в каждом новом чате. Не публикуй его.': 'This is your personal address: with it the assistant remembers your progress in every new chat. Don\'t post it publicly.',
    'Адрес коннектора': 'Connector address',
    'Выбери ассистента:': 'Pick your assistant:',
    'Потом просто напиши ассистенту: «Учи меня по {0}».': 'Then just tell it: "Teach me {0}".',
    'Адрес скопирован. В Claude: «Добавить свой коннектор» → вставь адрес → «Подключить».': 'Address copied. In Claude: "Add custom connector" → paste it → "Connect".',
    'Адрес скопирован. В ChatGPT: «Приложения и коннекторы» → «Создать» → вставь адрес.': 'Address copied. In ChatGPT: "Apps & Connectors" → "Create" → paste it.',
    'Адрес скопирован. В Grok: «Коннекторы» → «Новый коннектор» → «Свой» → вставь адрес.': 'Address copied. In Grok: "Connectors" → "New Connector" → "Custom" → paste it.',
    'Адрес скопирован. В Gemini (на компьютере): «Настройки» → «Подключённые приложения» → «Добавить своё приложение» → вставь адрес. Пока это есть только в США, для личных аккаунтов 18+. Если такого пункта нет, открой «Без MCP» ниже и вставь промпт в чат.': 'Address copied. In Gemini (on a computer): Settings → Connected Apps → Add a custom app → paste it. For now this is US only, for personal accounts 18+. If you don\'t see it, open "Without MCP" below and paste the prompt into the chat.',
    'Подключи ASG Academy как MCP-коннектор (Настройки → Коннекторы → Добавить свой) по моему личному адресу:\n{0}\nПотом учи меня по {1}. Если коннекторы недоступны, учи по файлу курса: {2}': 'Add ASG Academy as an MCP connector (Settings → Connectors → Add custom) with my personal address:\n{0}\nThen teach me {1}. If you can\'t use connectors, teach me from the course file: {2}',
    'Короткая инструкция': 'Short instructions',
    'Команда скопирована. Выполни её в терминале.': 'Command copied. Run it in a terminal.',
    'Открываем {0}…': 'Opening {0}…',
    'Без MCP: промпт и файл курса': 'Without MCP: prompt and course file',
    'Для ассистентов без коннекторов: скопируй промпт или дай им файл курса.': 'For assistants without connectors: copy the prompt or give them the course file.',
  },
    pt: {
      "ИИ-репетитор": "Tutor de IA",
      "Дай свой курс ИИ-агенту (Claude, ChatGPT, Gemini), и он будет учить тебя по методике тренажёра.": "Dê seu curso a um agente de IA (Claude, ChatGPT, Gemini) e ele vai te ensinar com o método do instrutor.",
      "Открыть": "Aberto",
      "Учись с ИИ-агентом": "Aprenda com um agente de IA",
      "Твой ассистент получает весь курс в машиночитаемом виде, твой прогресс и инструкцию, как учить: сначала вопрос, потом объяснение, повторение в нужный день.": "Seu assistente recebe o curso inteiro em formato legível por máquina, seu progresso e instruções de como ensinar: primeiro a pergunta, depois a explicação, revisões no dia certo.",
      "Быстрый старт": "Início rápido",
      "Скопируй промпт и вставь в чат с любым ассистентом. Если он не открывает ссылки, приложи файл курса из шага 2.": "Copie o prompt e cole em um chat com qualquer assistente. Se não conseguir abrir links, anexe o arquivo do curso do passo 2.",
      "Добавить мой прогресс": "Inclua meu progresso",
      "Скопировать промпт": "Cópia do prompt",
      "Посмотреть промпт": "Prompt de pré-visualização",
      "Промпт скопирован. Вставь его в чат с ассистентом": "Prompt copiado. Cole isso em um chat com seu assistente",
      "Файл курса": "Arquivo de curso",
      "Весь курс одним файлом: программа экзамена, конспект, карточки и {0} вопросов с ответами и объяснениями.": "O curso inteiro em um único arquivo: planta do exame, folha de dicas, flashcards e perguntas de {0} com respostas e explicações.",
      "Скачать Markdown": "Baixar o Markdown",
      "Скачать JSON": "Baixar JSON",
      "Поделиться": "Compartilhar",
      "Ссылка на файл": "Link do arquivo",
      "Ссылка скопирована": "Link copiado",
      "Файл сохранён": "Arquivo salvo",
      "Markdown удобнее для чата, JSON — для программ и своих агентов.": "Chats de Markdown combina com combinação; JSON combina com programas e seus próprios agentes.",
      "Подключить MCP-сервер": "Conecte o servidor MCP",
      "Самый мощный вариант: агент сам берёт вопросы, проверяет ответы, ведёт интервальное повторение и показывает интерактивные карточки прямо в чате.": "A opção mais poderosa: o agente busca perguntas, verifica respostas, faz repetições espaçadas e mostra cartões interativos diretamente no chat.",
      "Нужен Node.js 18+. Добавь в файл настроек:": "Requer Node.js 18+. Adicione ao arquivo de configurações:",
      "Выполни в терминале:": "Executar em um terminal:",
      "ChatGPT и claude.ai подключают серверы по адресу. Адрес появится, когда сервер будет размещён в интернете; пока используй Claude Desktop, Claude Code, Cursor или VS Code.": "ChatGPT e claude.ai conectam servidores por URL. A URL aparecerá assim que o servidor estiver hospedado online; até lá, use Claude Desktop, Claude Code, Cursor ou VS Code.",
      "Добавь коннектор по адресу:": "Adicione um conector com esta URL:",
      "Скопировано": "Copiado",
      "Скопировать": "Cópia",
      "Синхронизация с приложением": "Sincronize com o aplicativo",
      "Скопируй код прогресса и дай его агенту: он подхватит твои ошибки и повторения (инструмент import_app_progress). Чтобы вернуть результаты, попроси агента сделать код (export_app_progress) и вставь его в Профиле.": "Copie seu código de progresso e entregue para o agente: ele detecta seus erros e revisa (import_app_progress ferramenta). Para trazer resultados de volta, peça ao agente um código (export_app_progress) e cole-o no Perfil.",
      "Скопировать код прогресса": "Copiar código de progresso",
      "Код скопирован": "Código copiado",
      "Инструменты сервера": "Ferramentas de servidor",
      "Подробнее и для разработчиков": "Mais e para desenvolvedores",
      "Независимые учебные материалы по открытой программе экзамена. Твои данные никуда не отправляются: всё копируется только по твоей команде.": "Material educacional independente baseado no plano público do exame. Nada é enviado a lugar nenhum: tudo é copiado somente quando você toca.",
      "Выдели текст и скопируй вручную": "Selecione o texto e copie manualmente",
      "Не удалось подготовить файл": "Não foi possível preparar o arquivo",
      "Подключи ASG Academy к своему ассистенту. Он сам будет давать уроки, тесты и пробные экзамены с карточками прямо в чате и помнить твой прогресс.": "Conecte o ASG Academy ao seu assistente. Ele vai te dar aulas, testes e exames de prática com cartões diretamente no chat, e lembrará seu progresso.",
      "Это твой личный адрес: по нему ассистент помнит твой прогресс в каждом новом чате. Не публикуй его.": "Este é o seu endereço pessoal: com ele o assistente lembra seu progresso em cada novo chat. Não publique publicamente.",
      "Адрес коннектора": "Endereço do conector",
      "Выбери ассистента:": "Escolha seu assistente:",
      "Потом просто напиши ассистенту: «Учи меня по {0}».": "Então só diga: \"Me ensine {0}\".",
      "Адрес скопирован. В Claude: «Добавить свой коннектор» → вставь адрес → «Подключить».": "Endereço copiado. No Claude: \"Adicionar conector personalizado\" → cole → \"Conectar\".",
      "Адрес скопирован. В ChatGPT: «Приложения и коннекторы» → «Создать» → вставь адрес.": "Endereço copiado. No ChatGPT: \"Apps & Connectors\" → \"Criar\" → cole.",
      "Адрес скопирован. В Grok: «Коннекторы» → «Новый коннектор» → «Свой» → вставь адрес.": "Endereço copiado. No Grok: \"Connectors\" → \"New Connector\" → \"Custom\" → colar.",
      "Адрес скопирован. В Gemini (на компьютере): «Настройки» → «Подключённые приложения» → «Добавить своё приложение» → вставь адрес. Пока это есть только в США, для личных аккаунтов 18+. Если такого пункта нет, открой «Без MCP» ниже и вставь промпт в чат.": "Endereço copiado. No Gemini (no computador): Configurações → Aplicativos Conectados → Adicione um aplicativo personalizado → cole-o. Por enquanto, isso é só nos EUA, para contas pessoais 18+. Se você não o vir, abra \"Sem MCP\" abaixo e cole o prompt no chat.",
      "Подключи ASG Academy как MCP-коннектор (Настройки → Коннекторы → Добавить свой) по моему личному адресу:\n{0}\nПотом учи меня по {1}. Если коннекторы недоступны, учи по файлу курса: {2}": "Adicione o ASG Academy como conector MCP (Configurações → Conectores → Adicionar personalizado) com meu endereço pessoal:\n{0}\nEntão me ensine {1}. Se você não consegue usar conectores, me ensine pelo arquivo do curso: {2}",
      "Короткая инструкция": "Instruções curtas",
      "Команда скопирована. Выполни её в терминале.": "Comando copiado. Rode em um terminal.",
      "Открываем {0}…": "Abrindo {0}...",
      "Без MCP: промпт и файл курса": "Sem MCP: prompt e arquivo de curso",
      "Для ассистентов без коннекторов: скопируй промпт или дай им файл курса.": "Para assistentes sem conectores: copie o prompt ou entregue a eles o arquivo do curso."
    },
    ar: {
      "ИИ-репетитор": "مدرس ذكاء اصطناعي",
      "Дай свой курс ИИ-агенту (Claude, ChatGPT, Gemini), и он будет учить тебя по методике тренажёра.": "أعط دورتك لوكيل ذكاء اصطناعي (كلود، ChatGPT، Gemini) وسيعلمك ذلك بطريقة المدرب.",
      "Открыть": "افتح",
      "Учись с ИИ-агентом": "تعلم مع وكيل ذكاء اصطناعي",
      "Твой ассистент получает весь курс в машиночитаемом виде, твой прогресс и инструкцию, как учить: сначала вопрос, потом объяснение, повторение в нужный день.": "مساعدك يحصل على الدورة كاملة بصيغة قابلة للقراءة آليا، تقدمك وتعليمات كيفية التدريس: السؤال أولا، ثم الشرح، والمراجعات في اليوم المناسب.",
      "Быстрый старт": "بدء سريع",
      "Скопируй промпт и вставь в чат с любым ассистентом. Если он не открывает ссылки, приложи файл курса из шага 2.": "انسخ الرسالة والصقها في دردشة مع أي مساعد. إذا لم يتمكن من فتح الروابط، أرفق ملف الدورة من الخطوة 2.",
      "Добавить мой прогресс": "أدرج تقدمي",
      "Скопировать промпт": "نسخ موجه",
      "Посмотреть промпт": "مطالبة المعاينة",
      "Промпт скопирован. Вставь его в чат с ассистентом": "تم نسخ الطلب. الصقه في دردشة مع مساعدك",
      "Файл курса": "ملف الدورة",
      "Весь курс одним файлом: программа экзамена, конспект, карточки и {0} вопросов с ответами и объяснениями.": "الدورة كاملة في ملف واحد: مخطط الامتحان، ورقة الغش، بطاقات تعليمية وأسئلة {0} مع إجابات وشرح.",
      "Скачать Markdown": "تحميل ماركداون",
      "Скачать JSON": "تحميل JSON",
      "Поделиться": "مشاركة",
      "Ссылка на файл": "رابط الملف",
      "Ссылка скопирована": "تم نسخ الرابط",
      "Файл сохранён": "ملف محفوظ",
      "Markdown удобнее для чата, JSON — для программ и своих агентов.": "ماركداون يناسب الدردشات؛ JSON تناسب البرامج ووكلائك الخاصين.",
      "Подключить MCP-сервер": "قم بتوصيل خادم MCP",
      "Самый мощный вариант: агент сам берёт вопросы, проверяет ответы, ведёт интервальное повторение и показывает интерактивные карточки прямо в чате.": "الخيار الأقوى: الوكيل يجلب الأسئلة، يتحقق من الإجابات، يدير التكرار المتباعد ويعرض البطاقات التفاعلية مباشرة في الدردشة.",
      "Нужен Node.js 18+. Добавь в файл настроек:": "يتطلب Node.js 18+. أضف إلى ملف الإعدادات:",
      "Выполни в терминале:": "تشغيل في محطة طرفية:",
      "ChatGPT и claude.ai подключают серверы по адресу. Адрес появится, когда сервер будет размещён в интернете; пока используй Claude Desktop, Claude Code, Cursor или VS Code.": "ChatGPT و claude.ai يربطان الخوادم عبر URL. سيظهر عنوان URL بمجرد استضافة الخادم عبر الإنترنت؛ حتى ذلك الحين، استخدم Claude Desktop أو Claude Code أو Cursor أو VS Code.",
      "Добавь коннектор по адресу:": "أضف موصولا بهذا العنوان:",
      "Скопировано": "تم النسخ",
      "Скопировать": "نسخ",
      "Синхронизация с приложением": "المزامنة مع التطبيق",
      "Скопируй код прогресса и дай его агенту: он подхватит твои ошибки и повторения (инструмент import_app_progress). Чтобы вернуть результаты, попроси агента сделать код (export_app_progress) и вставь его в Профиле.": "انسخ رمز التقدم وأعطه للوكيل: فهو يلتقط أخطائك ومراجعاتك (import_app_progress الأداة). لإعادة النتائج، اطلب من الوكيل رمزا (export_app_progress) والصقه في ملف الشخصي.",
      "Скопировать код прогресса": "نسخ رمز التقدم",
      "Код скопирован": "تم نسخ الكود",
      "Инструменты сервера": "أدوات الخادم",
      "Подробнее и для разработчиков": "المزيد، وللمطورين",
      "Независимые учебные материалы по открытой программе экзамена. Твои данные никуда не отправляются: всё копируется только по твоей команде.": "مواد تعليمية مستقلة تعتمد على مخطط الامتحان العام. لا يتم إرسال أي شيء إلى أي مكان: كل شيء يتم نسخه فقط عند النقر.",
      "Выдели текст и скопируй вручную": "اختر النص وانسخه يدويا",
      "Не удалось подготовить файл": "تعذر تحضير الملف",
      "Подключи ASG Academy к своему ассистенту. Он сам будет давать уроки, тесты и пробные экзамены с карточками прямо в чате и помнить твой прогресс.": "قم بتوصيل ASG Academy بمساعدك. سيعطيك دروسا، واختبارات اختبارية، واختبارات تدريبية مع بطاقات مباشرة في الدردشة، ويتذكر تقدمك.",
      "Это твой личный адрес: по нему ассистент помнит твой прогресс в каждом новом чате. Не публикуй его.": "هذا هو عنوانك الشخصي: من خلاله يتذكر المساعد تقدمك في كل دردشة جديدة. لا تنشره علنا.",
      "Адрес коннектора": "عنوان الموصل",
      "Выбери ассистента:": "اختر مساعدك:",
      "Потом просто напиши ассистенту: «Учи меня по {0}».": "ثم فقط قل له: \"علمني {0}\".",
      "Адрес скопирован. В Claude: «Добавить свой коннектор» → вставь адрес → «Подключить».": "تم نسخ العنوان. في Claude: \"إضافة موصل مخصص\" → الصقه → \"Connect\".",
      "Адрес скопирован. В ChatGPT: «Приложения и коннекторы» → «Создать» → вставь адрес.": "تم نسخ العنوان. في ChatGPT: \"التطبيقات والموصلات\" → \"إنشاء\" → لصقه.",
      "Адрес скопирован. В Grok: «Коннекторы» → «Новый коннектор» → «Свой» → вставь адрес.": "تم نسخ العنوان. في Grok: \"Connectors\" → \"New Connector\" → \"Custom\" → لصقها.",
      "Адрес скопирован. В Gemini (на компьютере): «Настройки» → «Подключённые приложения» → «Добавить своё приложение» → вставь адрес. Пока это есть только в США, для личных аккаунтов 18+. Если такого пункта нет, открой «Без MCP» ниже и вставь промпт в чат.": "تم نسخ العنوان. في Gemini (على الكمبيوتر): الإعدادات → التطبيقات المتصلة → أضف تطبيقا مخصصا → لصقه. حاليا هذا للحسابات الشخصية 18+. إذا لم تجده، افتح \"بدون MCP\" أدناه والصق الإشعار في الدردشة.",
      "Подключи ASG Academy как MCP-коннектор (Настройки → Коннекторы → Добавить свой) по моему личному адресу:\n{0}\nПотом учи меня по {1}. Если коннекторы недоступны, учи по файлу курса: {2}": "أضف ASG Academy كموصل MCP (الإعدادات → الموصلات → إضافة مخصصة) مع عنواني الشخصي:\n{0}\nثم علمني {1}. إذا لم تستطع استخدام الموصلات، علمني من ملف الدورة: {2}",
      "Короткая инструкция": "تعليمات مختصرة",
      "Команда скопирована. Выполни её в терминале.": "تم نسخ الأمر. شغلها في محطة التشغيل.",
      "Открываем {0}…": "فتح {0}...",
      "Без MCP: промпт и файл курса": "بدون MCP: ملف المطالبة والدورة",
      "Для ассистентов без коннекторов: скопируй промпт или дай им файл курса.": "للمساعدين الذين لا يملكون موصلات: انسخ المطالبة أو أعطهم ملف الدورة."
    },
    id: {
      "ИИ-репетитор": "Tutor AI",
      "Дай свой курс ИИ-агенту (Claude, ChatGPT, Gemini), и он будет учить тебя по методике тренажёра.": "Berikan kursus Anda kepada agen AI (Claude, ChatGPT, Gemini) dan kursus itu akan mengajarkan Anda dengan metode pelatih.",
      "Открыть": "Buka",
      "Учись с ИИ-агентом": "Belajar dengan agen AI",
      "Твой ассистент получает весь курс в машиночитаемом виде, твой прогресс и инструкцию, как учить: сначала вопрос, потом объяснение, повторение в нужный день.": "Asisten Anda mendapatkan seluruh kursus dalam bentuk yang dapat dibaca mesin, kemajuan Anda, dan instruksi cara mengajar: pertanyaan dulu, lalu penjelasan, tinjauan pada hari yang tepat.",
      "Быстрый старт": "Mulai cepat",
      "Скопируй промпт и вставь в чат с любым ассистентом. Если он не открывает ссылки, приложи файл курса из шага 2.": "Salin prompt dan tempelkan ke dalam chat dengan asisten mana pun. Jika tidak bisa membuka tautan, lampirkan file kursus dari langkah 2.",
      "Добавить мой прогресс": "Sertakan kemajuan saya",
      "Скопировать промпт": "Prompt salin",
      "Посмотреть промпт": "Prompt pratinjau",
      "Промпт скопирован. Вставь его в чат с ассистентом": "Prompt disalin. Tempelkan ke dalam chat dengan asisten Anda",
      "Файл курса": "Berkas kursus",
      "Весь курс одним файлом: программа экзамена, конспект, карточки и {0} вопросов с ответами и объяснениями.": "Seluruh kursus dalam satu file: cetak biru ujian, lembar contekan, kartu flash, dan soal {0} dengan jawaban dan penjelasan.",
      "Скачать Markdown": "Unduh Markdown",
      "Скачать JSON": "Unduh JSON",
      "Поделиться": "Bagikan",
      "Ссылка на файл": "Tautan file",
      "Ссылка скопирована": "Tautan disalin",
      "Файл сохранён": "File disimpan",
      "Markdown удобнее для чата, JSON — для программ и своих агентов.": "Diskon cocok untuk obrolan; JSON cocok untuk program dan agen Anda sendiri.",
      "Подключить MCP-сервер": "Hubungkan server MCP",
      "Самый мощный вариант: агент сам берёт вопросы, проверяет ответы, ведёт интервальное повторение и показывает интерактивные карточки прямо в чате.": "Pilihan paling kuat: agen mengambil pertanyaan, memeriksa jawaban, menjalankan pengulangan berjarak dan menampilkan kartu interaktif langsung di chat.",
      "Нужен Node.js 18+. Добавь в файл настроек:": "Membutuhkan Node.js 18+. Tambahkan ke file pengaturan:",
      "Выполни в терминале:": "Jalankan di terminal:",
      "ChatGPT и claude.ai подключают серверы по адресу. Адрес появится, когда сервер будет размещён в интернете; пока используй Claude Desktop, Claude Code, Cursor или VS Code.": "ChatGPT dan claude.ai menghubungkan server berdasarkan URL. URL akan muncul setelah server dihosting secara online; sampai saat itu gunakan Claude Desktop, Claude Code, Cursor, atau VS Code.",
      "Добавь коннектор по адресу:": "Tambahkan konektor dengan URL ini:",
      "Скопировано": "Disalin",
      "Скопировать": "Salin",
      "Синхронизация с приложением": "Sinkronisasi dengan aplikasi",
      "Скопируй код прогресса и дай его агенту: он подхватит твои ошибки и повторения (инструмент import_app_progress). Чтобы вернуть результаты, попроси агента сделать код (export_app_progress) и вставь его в Профиле.": "Salin kode kemajuan Anda dan berikan ke agen: itu akan menangkap kesalahan dan meninjau Anda (alat import_app_progress). Untuk mengembalikan hasil, minta kode (export_app_progress) dari agen dan tempelkan di Profil.",
      "Скопировать код прогресса": "Salin kode kemajuan",
      "Код скопирован": "Kode yang disalin",
      "Инструменты сервера": "Alat server",
      "Подробнее и для разработчиков": "Lebih banyak, dan untuk pengembang",
      "Независимые учебные материалы по открытой программе экзамена. Твои данные никуда не отправляются: всё копируется только по твоей команде.": "Materi pendidikan independen berdasarkan cetak biru ujian publik. Tidak ada yang dikirim ke mana pun: semuanya hanya disalin saat Anda mengetuk.",
      "Выдели текст и скопируй вручную": "Pilih teks dan salin secara manual",
      "Не удалось подготовить файл": "Tidak dapat menyiapkan file",
      "Подключи ASG Academy к своему ассистенту. Он сам будет давать уроки, тесты и пробные экзамены с карточками прямо в чате и помнить твой прогресс.": "Hubungkan ASG Academy ke asisten Anda. Chat akan memberikan pelajaran, kuis, dan ujian latihan dengan kartu langsung di chat, serta mengingat kemajuan Anda.",
      "Это твой личный адрес: по нему ассистент помнит твой прогресс в каждом новом чате. Не публикуй его.": "Ini adalah alamat pribadi Anda: dengan alamat tersebut asisten mengingat kemajuan Anda di setiap obrolan baru. Jangan diposting secara publik.",
      "Адрес коннектора": "Alamat konektor",
      "Выбери ассистента:": "Pilih asisten Anda:",
      "Потом просто напиши ассистенту: «Учи меня по {0}».": "Lalu cukup katakan: \"Ajari aku {0}\".",
      "Адрес скопирован. В Claude: «Добавить свой коннектор» → вставь адрес → «Подключить».": "Alamat disalin. Di Claude: \"Tambahkan konektor kustom\" → tempelkan → \"Hubungkan\".",
      "Адрес скопирован. В ChatGPT: «Приложения и коннекторы» → «Создать» → вставь адрес.": "Alamat disalin. Di ChatGPT: \"Apps & Connectors\" → \"Create\" → tempelkan.",
      "Адрес скопирован. В Grok: «Коннекторы» → «Новый коннектор» → «Свой» → вставь адрес.": "Alamat disalin. Di Grok: \"Konektor\" → \"Konektor Baru\" → \"Kustom\" → tempelkan.",
      "Адрес скопирован. В Gemini (на компьютере): «Настройки» → «Подключённые приложения» → «Добавить своё приложение» → вставь адрес. Пока это есть только в США, для личных аккаунтов 18+. Если такого пункта нет, открой «Без MCP» ниже и вставь промпт в чат.": "Alamat disalin. Di Gemini (di komputer): Pengaturan → Aplikasi Terhubung → Tambahkan aplikasi kustom → tempelkan. Untuk saat ini ini hanya untuk AS, untuk akun pribadi 18+. Jika Anda tidak melihatnya, buka \"Without MCP\" di bawah dan tempelkan prompt ke dalam chat.",
      "Подключи ASG Academy как MCP-коннектор (Настройки → Коннекторы → Добавить свой) по моему личному адресу:\n{0}\nПотом учи меня по {1}. Если коннекторы недоступны, учи по файлу курса: {2}": "Tambahkan ASG Academy sebagai konektor MCP (Pengaturan → Konektor → Tambahkan kustom) dengan alamat pribadi saya:\n{0}\nKalau begitu, ajari saya {1}. Jika Anda tidak bisa menggunakan konektor, ajari saya dari file kursus: {2}",
      "Короткая инструкция": "Instruksi singkat",
      "Команда скопирована. Выполни её в терминале.": "Perintah diterima. Jalankan di terminal.",
      "Открываем {0}…": "Membuka {0}...",
      "Без MCP: промпт и файл курса": "Tanpa MCP: prompt dan file kursus",
      "Для ассистентов без коннекторов: скопируй промпт или дай им файл курса.": "Untuk asisten tanpa konektor: salin prompt atau berikan file kursus."
    },
  es: {
    'ИИ-репетитор': 'Tutor de IA',
    'Дай свой курс ИИ-агенту (Claude, ChatGPT, Gemini), и он будет учить тебя по методике тренажёра.': 'Dale tu curso a un agente de IA (Claude, ChatGPT, Gemini) y te enseñará con el método de la app.',
    'Открыть': 'Abrir',
    'Учись с ИИ-агентом': 'Aprende con un agente de IA',
    'Твой ассистент получает весь курс в машиночитаемом виде, твой прогресс и инструкцию, как учить: сначала вопрос, потом объяснение, повторение в нужный день.': 'Tu asistente recibe todo el curso en formato legible por máquina, tu progreso e instrucciones para enseñar: primero la pregunta, luego la explicación, repasos el día justo.',
    'Быстрый старт': 'Inicio rápido',
    'Скопируй промпт и вставь в чат с любым ассистентом. Если он не открывает ссылки, приложи файл курса из шага 2.': 'Copia el prompt y pégalo en el chat de cualquier asistente. Si no abre enlaces, adjunta el archivo del curso del paso 2.',
    'Добавить мой прогресс': 'Incluir mi progreso',
    'Скопировать промпт': 'Copiar prompt',
    'Посмотреть промпт': 'Ver el prompt',
    'Промпт скопирован. Вставь его в чат с ассистентом': 'Prompt copiado. Pégalo en el chat con tu asistente',
    'Файл курса': 'Archivo del curso',
    'Весь курс одним файлом: программа экзамена, конспект, карточки и {0} вопросов с ответами и объяснениями.': 'Todo el curso en un archivo: temario del examen, resumen, tarjetas y {0} preguntas con respuestas y explicaciones.',
    'Скачать Markdown': 'Descargar Markdown',
    'Скачать JSON': 'Descargar JSON',
    'Поделиться': 'Compartir',
    'Ссылка на файл': 'Enlace al archivo',
    'Ссылка скопирована': 'Enlace copiado',
    'Файл сохранён': 'Archivo guardado',
    'Markdown удобнее для чата, JSON — для программ и своих агентов.': 'Markdown va mejor en chats; JSON, en programas y agentes propios.',
    'Подключить MCP-сервер': 'Conectar el servidor MCP',
    'Самый мощный вариант: агент сам берёт вопросы, проверяет ответы, ведёт интервальное повторение и показывает интерактивные карточки прямо в чате.': 'La opción más potente: el agente toma preguntas, corrige respuestas, lleva el repaso espaciado y muestra tarjetas interactivas en el chat.',
    'Нужен Node.js 18+. Добавь в файл настроек:': 'Requiere Node.js 18+. Añade al archivo de configuración:',
    'Выполни в терминале:': 'Ejecuta en una terminal:',
    'ChatGPT и claude.ai подключают серверы по адресу. Адрес появится, когда сервер будет размещён в интернете; пока используй Claude Desktop, Claude Code, Cursor или VS Code.': 'ChatGPT y claude.ai conectan servidores por URL. La URL aparecerá cuando el servidor esté publicado; mientras tanto usa Claude Desktop, Claude Code, Cursor o VS Code.',
    'Добавь коннектор по адресу:': 'Añade un conector con esta URL:',
    'Скопировано': 'Copiado',
    'Скопировать': 'Copiar',
    'Синхронизация с приложением': 'Sincronizar con la app',
    'Скопируй код прогресса и дай его агенту: он подхватит твои ошибки и повторения (инструмент import_app_progress). Чтобы вернуть результаты, попроси агента сделать код (export_app_progress) и вставь его в Профиле.': 'Copia tu código de progreso y dáselo al agente: recogerá tus errores y repasos (herramienta import_app_progress). Para traer los resultados, pide un código al agente (export_app_progress) y pégalo en Perfil.',
    'Скопировать код прогресса': 'Copiar código de progreso',
    'Код скопирован': 'Código copiado',
    'Инструменты сервера': 'Herramientas del servidor',
    'Подробнее и для разработчиков': 'Más detalles y para desarrolladores',
    'Независимые учебные материалы по открытой программе экзамена. Твои данные никуда не отправляются: всё копируется только по твоей команде.': 'Material educativo independiente basado en el temario público. No se envía nada: todo se copia solo cuando tú lo pides.',
    'Выдели текст и скопируй вручную': 'Selecciona el texto y cópialo a mano',
    'Не удалось подготовить файл': 'No se pudo preparar el archivo',
    'Подключи ASG Academy к своему ассистенту. Он сам будет давать уроки, тесты и пробные экзамены с карточками прямо в чате и помнить твой прогресс.': 'Conecta ASG Academy a tu asistente. Te dará lecciones, tests y exámenes de práctica con tarjetas en el chat y recordará tu progreso.',
    'Это твой личный адрес: по нему ассистент помнит твой прогресс в каждом новом чате. Не публикуй его.': 'Es tu dirección personal: con ella el asistente recuerda tu progreso en cada chat nuevo. No la publiques.',
    'Адрес коннектора': 'Dirección del conector',
    'Выбери ассистента:': 'Elige tu asistente:',
    'Потом просто напиши ассистенту: «Учи меня по {0}».': 'Luego dile: «Enséñame {0}».',
    'Адрес скопирован. В Claude: «Добавить свой коннектор» → вставь адрес → «Подключить».': 'Dirección copiada. En Claude: «Añadir conector personalizado» → pégala → «Conectar».',
    'Адрес скопирован. В ChatGPT: «Приложения и коннекторы» → «Создать» → вставь адрес.': 'Dirección copiada. En ChatGPT: «Apps y conectores» → «Crear» → pégala.',
    'Адрес скопирован. В Grok: «Коннекторы» → «Новый коннектор» → «Свой» → вставь адрес.': 'Dirección copiada. En Grok: «Connectors» → «New Connector» → «Custom» → pégala.',
    'Адрес скопирован. В Gemini (на компьютере): «Настройки» → «Подключённые приложения» → «Добавить своё приложение» → вставь адрес. Пока это есть только в США, для личных аккаунтов 18+. Если такого пункта нет, открой «Без MCP» ниже и вставь промпт в чат.': 'Dirección copiada. En Gemini (en el ordenador): Ajustes → Apps conectadas → Añadir una app personalizada → pégala. Por ahora solo en EE. UU., para cuentas personales de 18+. Si no lo ves, abre «Sin MCP» abajo y pega el prompt en el chat.',
    'Подключи ASG Academy как MCP-коннектор (Настройки → Коннекторы → Добавить свой) по моему личному адресу:\n{0}\nПотом учи меня по {1}. Если коннекторы недоступны, учи по файлу курса: {2}': 'Añade ASG Academy como conector MCP (Ajustes → Conectores → Añadir personalizado) con mi dirección personal:\n{0}\nLuego enséñame {1}. Si no puedes usar conectores, enséñame con el archivo del curso: {2}',
    'Короткая инструкция': 'Instrucciones breves',
    'Команда скопирована. Выполни её в терминале.': 'Comando copiado. Ejecútalo en una terminal.',
    'Открываем {0}…': 'Abriendo {0}…',
    'Без MCP: промпт и файл курса': 'Sin MCP: prompt y archivo del curso',
    'Для ассистентов без коннекторов: скопируй промпт или дай им файл курса.': 'Para asistentes sin conectores: copia el prompt o dales el archivo del curso.',
  },
    vi: {
      "ИИ-репетитор": "Gia sư AI",
      "Дай свой курс ИИ-агенту (Claude, ChatGPT, Gemini), и он будет учить тебя по методике тренажёра.": "Cung cấp khóa học của bạn cho một tác nhân AI (Claude, ChatGPT, Gemini) và tác nhân đó sẽ dạy bạn theo phương pháp của giảng viên.",
      "Открыть": "Mở",
      "Учись с ИИ-агентом": "Học cùng nhân viên hỗ trợ AI",
      "Твой ассистент получает весь курс в машиночитаемом виде, твой прогресс и инструкцию, как учить: сначала вопрос, потом объяснение, повторение в нужный день.": "Trợ lý của bạn nhận được toàn bộ khóa học ở định dạng máy có thể đọc được, tiến độ của bạn và hướng dẫn về cách giảng dạy: trước tiên là câu hỏi, sau đó là phần giải thích, bài ôn tập vào đúng ngày.",
      "Быстрый старт": "Khởi động nhanh",
      "Скопируй промпт и вставь в чат с любым ассистентом. Если он не открывает ссылки, приложи файл курса из шага 2.": "Sao chép lời nhắc và dán vào cuộc trò chuyện với bất kỳ trợ lý nào. Nếu trợ lý không thể mở liên kết, hãy đính kèm tệp khóa học từ bước 2.",
      "Добавить мой прогресс": "Bao gồm tiến trình của tôi",
      "Скопировать промпт": "Sao chép lời nhắc",
      "Посмотреть промпт": "Xem trước lời nhắc",
      "Промпт скопирован. Вставь его в чат с ассистентом": "Đã sao chép lời nhắc. Hãy dán lời nhắc vào cuộc trò chuyện với trợ lý của bạn",
      "Файл курса": "Tệp khóa học",
      "Весь курс одним файлом: программа экзамена, конспект, карточки и {0} вопросов с ответами и объяснениями.": "Toàn bộ khóa học trong một tệp: đề cương kỳ thi, tờ ghi nhớ, thẻ ghi nhớ và {0} câu hỏi kèm đáp án và lời giải thích.",
      "Скачать Markdown": "Tải xuống Markdown",
      "Скачать JSON": "Tải xuống tệp JSON",
      "Поделиться": "Chia sẻ màn hình",
      "Ссылка на файл": "Liên kết tệp",
      "Ссылка скопирована": "Đã sao chép liên kết",
      "Файл сохранён": "Đã lưu tập tin",
      "Markdown удобнее для чата, JSON — для программ и своих агентов.": "Markdown phù hợp với các cuộc trò chuyện; JSON phù hợp với các chương trình và các tác nhân của riêng bạn.",
      "Подключить MCP-сервер": "Kết nối máy chủ MCP",
      "Самый мощный вариант: агент сам берёт вопросы, проверяет ответы, ведёт интервальное повторение и показывает интерактивные карточки прямо в чате.": "Tùy chọn mạnh mẽ nhất: nhân viên hỗ trợ sẽ lấy câu hỏi, kiểm tra câu trả lời, thực hiện lặp lại ngắt quãng và hiển thị các thẻ tương tác ngay trong cuộc trò chuyện.",
      "Нужен Node.js 18+. Добавь в файл настроек:": "Yêu cầu Node.js 18 trở lên. Thêm vào tệp cài đặt:",
      "Выполни в терминале:": "Chạy trong thiết bị đầu cuối",
      "ChatGPT и claude.ai подключают серверы по адресу. Адрес появится, когда сервер будет размещён в интернете; пока используй Claude Desktop, Claude Code, Cursor или VS Code.": "ChatGPT và claude.ai kết nối các máy chủ theo URL. URL sẽ xuất hiện khi máy chủ được lưu trữ trực tuyến; trước thời điểm đó, hãy sử dụng Claude Desktop, Claude Code, Cursor hoặc VS Code.",
      "Добавь коннектор по адресу:": "Thêm một trình kết nối có URL này:",
      "Скопировано": "Đã sao chép",
      "Скопировать": "Sao chép",
      "Синхронизация с приложением": "Đồng bộ hóa với ứng dụng",
      "Скопируй код прогресса и дай его агенту: он подхватит твои ошибки и повторения (инструмент import_app_progress). Чтобы вернуть результаты, попроси агента сделать код (export_app_progress) и вставь его в Профиле.": "Sao chép mã tiến trình của bạn và cung cấp cho nhân viên hỗ trợ: mã này sẽ ghi nhận các lỗi và đánh giá của bạn (công cụ import_app_progress). Để lấy lại kết quả, hãy yêu cầu nhân viên hỗ trợ cung cấp mã (export_app_progress) và dán mã đó vào Hồ sơ.",
      "Скопировать код прогресса": "Sao chép mã tiến trình",
      "Код скопирован": "Đã sao chép!",
      "Инструменты сервера": "Công cụ máy chủ",
      "Подробнее и для разработчиков": "Thêm thông tin và thông tin dành cho nhà phát triển",
      "Независимые учебные материалы по открытой программе экзамена. Твои данные никуда не отправляются: всё копируется только по твоей команде.": "Tài liệu giáo dục độc lập dựa trên đề cương kỳ thi công khai. Không có gì được gửi đi đâu cả: mọi thứ chỉ được sao chép khi bạn nhấn.",
      "Выдели текст и скопируй вручную": "Chọn văn bản và sao chép thủ công",
      "Не удалось подготовить файл": "Không thể chuẩn bị tệp",
      "Подключи ASG Academy к своему ассистенту. Он сам будет давать уроки, тесты и пробные экзамены с карточками прямо в чате и помнить твой прогресс.": "Kết nối ASG Academy với trợ lý của bạn. Học viện sẽ cung cấp cho bạn các bài học, bài kiểm tra và đề thi thử với các thẻ ngay trong cuộc trò chuyện, đồng thời ghi nhớ tiến độ của bạn.",
      "Это твой личный адрес: по нему ассистент помнит твой прогресс в каждом новом чате. Не публикуй его.": "Đây là địa chỉ cá nhân của bạn: với địa chỉ này, trợ lý sẽ ghi nhớ tiến trình của bạn trong mỗi cuộc trò chuyện mới. Đừng đăng công khai địa chỉ này.",
      "Адрес коннектора": "Địa chỉ của trình kết nối",
      "Выбери ассистента:": "Chọn trợ lý của bạn:",
      "Потом просто напиши ассистенту: «Учи меня по {0}».": "Sau đó, chỉ cần nói: \"Dạy tôi {0}\".",
      "Адрес скопирован. В Claude: «Добавить свой коннектор» → вставь адрес → «Подключить».": "Đã sao chép địa chỉ. Trong Claude: \"Thêm trình kết nối tùy chỉnh\" → dán địa chỉ → \"Kết nối\".",
      "Адрес скопирован. В ChatGPT: «Приложения и коннекторы» → «Создать» → вставь адрес.": "Đã sao chép địa chỉ. Trong ChatGPT: \"Ứng dụng & Trình kết nối\" → \"Tạo\" → dán địa chỉ.",
      "Адрес скопирован. В Grok: «Коннекторы» → «Новый коннектор» → «Свой» → вставь адрес.": "Đã sao chép địa chỉ. Trong Grok: \"Trình kết nối\" → \"Trình kết nối mới\" → \"Tùy chỉnh\" → dán địa chỉ.",
      "Адрес скопирован. В Gemini (на компьютере): «Настройки» → «Подключённые приложения» → «Добавить своё приложение» → вставь адрес. Пока это есть только в США, для личных аккаунтов 18+. Если такого пункта нет, открой «Без MCP» ниже и вставь промпт в чат.": "Đã sao chép địa chỉ. Trong Gemini (trên máy tính): Cài đặt → Ứng dụng được kết nối → Thêm ứng dụng tùy chỉnh → dán địa chỉ. Hiện tại, tính năng này chỉ áp dụng tại Hoa Kỳ, cho các tài khoản cá nhân từ 18 tuổi trở lên. Nếu bạn không thấy tùy chọn này, hãy mở \"Không có MCP\" bên dưới và dán lời nhắc vào cuộc trò chuyện.",
      "Подключи ASG Academy как MCP-коннектор (Настройки → Коннекторы → Добавить свой) по моему личному адресу:\n{0}\nПотом учи меня по {1}. Если коннекторы недоступны, учи по файлу курса: {2}": "Thêm ASG Academy làm trình kết nối MCP (Cài đặt → Trình kết nối → Thêm tùy chỉnh) với địa chỉ cá nhân của tôi:\n{0}\nSau đó, hãy dạy tôi {1}. Nếu bạn không thể sử dụng các trình kết nối, hãy dạy tôi từ tệp khóa học: {2}",
      "Короткая инструкция": "Hướng dẫn ngắn gọn",
      "Команда скопирована. Выполни её в терминале.": "Đã sao chép lệnh. Hãy chạy lệnh trong cửa sổ dòng lệnh.",
      "Открываем {0}…": "Opening {0}…",
      "Без MCP: промпт и файл курса": "Không có MCP: lời nhắc và tệp khóa học",
      "Для ассистентов без коннекторов: скопируй промпт или дай им файл курса.": "Đối với các trợ lý không có trình kết nối: hãy sao chép lời nhắc hoặc cung cấp cho họ tệp khóa học."
    },
};
if (typeof LANG !== 'undefined' && T[LANG] && typeof DICT !== 'undefined') Object.keys(T[LANG]).forEach(k => { if (!Object.prototype.hasOwnProperty.call(DICT, k)) DICT[k] = T[LANG][k]; });
const t = (k, ...a) => tr(k, ...a);
const A = () => window.APP || null;
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const toast = m => (A() && A().toast ? A().toast(m) : null);
const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return (h >>> 0).toString(36); };

const PROMPT_TXT = {
  en: { intro: 'You are my tutor for the {0} ({1}) certification exam.', file: 'Course material: {0}\nRead it first and teach only from it. If you cannot open links, tell me and I will attach the file.', mcp: 'Best way: the ASG Academy MCP server, ' + MY + ' (add it as a connector). If it is connected, use its tools (get_progress, get_lesson, get_quiz, check_answer) instead of the file.', prog: 'My progress from the ASG Academy app ({0}):', start: 'Start by asking what I want to do today and how much time I have. Talk to me in English.', ready: 'readiness', answered: 'answered', acc: 'accuracy', exam: 'last practice exam', weak: 'weakest topics', due: 'due for review now', none: 'not started yet', mistakes: 'questions I got wrong (ids)' },
  ru: { intro: 'Ты мой репетитор по экзамену {0} ({1}).', file: 'Материалы курса: {0}\nСначала прочитай их и учи только по ним. Если не можешь открыть ссылку, скажи, и я приложу файл.', mcp: 'Лучший способ: MCP-сервер ASG Academy, ' + MY + ' (добавь как коннектор). Если он подключён, используй его инструменты (get_progress, get_lesson, get_quiz, check_answer) вместо файла.', prog: 'Мой прогресс в приложении ASG Academy ({0}):', start: 'Начни с вопроса, чем я хочу заняться сегодня и сколько у меня времени. Говори со мной по-русски.', ready: 'готовность', answered: 'ответов', acc: 'точность', exam: 'последний пробный экзамен', weak: 'слабые темы', due: 'пора повторить сейчас', none: 'ещё не начинал', mistakes: 'вопросы, где я ошибся (id)' },
  es: { intro: 'Eres mi tutor para el examen de certificación {0} ({1}).', file: 'Material del curso: {0}\nLéelo primero y enseña solo con él. Si no puedes abrir enlaces, dímelo y adjuntaré el archivo.', mcp: 'La mejor opción: el servidor MCP de ASG Academy, ' + MY + ' (añádelo como conector). Si está conectado, usa sus herramientas (get_progress, get_lesson, get_quiz, check_answer) en lugar del archivo.', prog: 'Mi progreso en la app ASG Academy ({0}):', start: 'Empieza preguntando qué quiero hacer hoy y cuánto tiempo tengo. Háblame en español.', ready: 'preparación', answered: 'respondidas', acc: 'acierto', exam: 'último examen de práctica', weak: 'temas más débiles', due: 'pendientes de repaso ahora', none: 'aún sin empezar', mistakes: 'preguntas falladas (ids)' },
  vi: { intro: 'Bạn là gia sư của tôi cho kỳ thi chứng chỉ {0} ({1}).', file: 'Tài liệu khóa học: {0}\nHãy đọc trước và chỉ dạy theo đó. Nếu không mở được liên kết, hãy nói để tôi đính kèm tệp.', mcp: 'Cách tốt nhất: máy chủ MCP của ASG Academy, ' + MY + ' (thêm làm connector). Nếu đã kết nối, hãy dùng các công cụ của nó (get_progress, get_lesson, get_quiz, check_answer) thay cho tệp.', prog: 'Tiến độ của tôi trong ứng dụng ASG Academy ({0}):', start: 'Hãy bắt đầu bằng cách hỏi hôm nay tôi muốn làm gì và có bao nhiêu thời gian. Nói với tôi bằng tiếng Việt.', ready: 'mức sẵn sàng', answered: 'đã trả lời', acc: 'độ chính xác', exam: 'đề thi thử gần nhất', weak: 'chủ đề yếu nhất', due: 'đến hạn ôn ngay', none: 'chưa bắt đầu', mistakes: 'câu tôi làm sai (id)' },
  pt: { intro: 'Você é meu tutor para o exame de certificação {0} ({1}).', file: 'Material do curso: {0}\nLeia primeiro e ensine só com ele. Se não puder abrir links, avise e eu anexo o arquivo.', mcp: 'Melhor caminho: o servidor MCP da ASG Academy, ' + MY + ' (adicione como conector). Se estiver conectado, use as ferramentas (get_progress, get_lesson, get_quiz, check_answer) em vez do arquivo.', prog: 'Meu progresso no app ASG Academy ({0}):', start: 'Comece perguntando o que eu quero fazer hoje e quanto tempo tenho. Fale comigo em português.', ready: 'prontidão', answered: 'respondidas', acc: 'acerto', exam: 'último exame de prática', weak: 'temas mais fracos', due: 'revisar agora', none: 'ainda não começou', mistakes: 'questões que errei (ids)' },
  ar: { intro: 'أنت معلمي لامتحان شهادة {0} ({1}).', file: 'مادة الدورة: {0}\nاقرأها أولًا وعلّم منها فقط. إذا لم تستطع فتح الروابط فأخبرني وسأرفق الملف.', mcp: 'أفضل طريقة: خادم MCP الخاص بـ ASG Academy، ' + MY + ' (أضفه كموصل). إذا كان متصلًا فاستخدم أدواته (get_progress, get_lesson, get_quiz, check_answer) بدل الملف.', prog: 'تقدمي في تطبيق ASG Academy ({0}):', start: 'ابدأ بسؤالي عما أريد فعله اليوم وكم من الوقت لدي. تحدث معي بالعربية.', ready: 'الجاهزية', answered: 'أُجيب', acc: 'الدقة', exam: 'آخر اختبار تدريبي', weak: 'أضعف المواضيع', due: 'حان وقت المراجعة', none: 'لم يبدأ بعد', mistakes: 'الأسئلة التي أخطأت فيها (المعرفات)' },
  id: { intro: 'Anda tutor saya untuk ujian sertifikasi {0} ({1}).', file: 'Materi kursus: {0}\nBaca dulu dan ajar hanya dari situ. Jika tautan tidak bisa dibuka, beri tahu saya dan saya lampirkan berkasnya.', mcp: 'Cara terbaik: server MCP ASG Academy, ' + MY + ' (tambahkan sebagai konektor). Jika sudah terhubung, gunakan alatnya (get_progress, get_lesson, get_quiz, check_answer) sebagai ganti berkas.', prog: 'Progres saya di aplikasi ASG Academy ({0}):', start: 'Mulailah dengan bertanya apa yang ingin saya lakukan hari ini dan berapa waktu yang saya punya. Bicara kepada saya dalam bahasa Indonesia.', ready: 'kesiapan', answered: 'dijawab', acc: 'akurasi', exam: 'ujian latihan terakhir', weak: 'topik terlemah', due: 'jatuh tempo sekarang', none: 'belum dimulai', mistakes: 'soal yang saya salah (id)' },
};

// ── data ──
let core = null;
const loadCore = () => core || (core = import('./mcp/pack-core.mjs'));
const meta = () => COURSES[COURSE] || {};
const packUrl = (ext, lang = LANG) => `${SITE}ai/packs/${COURSE}/${lang}.${ext}`;
async function buildPack() {
  const m = await loadCore();
  const raw = { Q, G, DOMAINS, TOPICS, NOTES, BASICS, COURSE_UI: typeof COURSE_UI !== 'undefined' ? COURSE_UI : null, VIDEOS: typeof VIDEOS !== 'undefined' ? VIDEOS : null };
  return { m, pack: m.packFromRaw(JSON.parse(JSON.stringify(raw)), meta(), COURSE, LANG) };
}
// Learner snapshot from the app state, in the same terms the MCP server uses.
// Recall probability with the app's FSRS model (same formula as app.js and mcp/tutor.mjs).
const recallOf = (c, t) => { if (!c) return 0; let s = c.s, l = c.l; if (!s && c.b) { s = [0, 0.4, 1, 3, 7, 16][c.b]; l = c.due ? c.due - [0, 6e5, 864e5, 2592e5, 6048e5, 13824e5][c.b] : t; } return s ? Math.pow(1 + 19 / 81 * Math.max(0, t - l) / 864e5 / s, -0.5) : 0; };
function snapshot() {
  const S = A() && A().S; if (!S) return null;
  const cards = S.cards || {}, now = Date.now();
  const ids = Q.map(q => ({ id: 'q' + hash(q.key), t: q.t, d: q.d }));
  const topics = Object.keys(TOPICS).map(k => { const qs = ids.filter(q => q.t === k); const m = qs.length ? qs.reduce((a, q) => a + recallOf(cards[q.id], now), 0) / qs.length : 0; return { id: k, title: TOPICS[k], mastery: Math.round(m * 100), seen: qs.filter(q => cards[q.id]).length }; });
  const doms = Object.keys(DOMAINS).map(d => { const ts = topics.filter(x => 'd' + x.id.split('.')[0] === d); return { id: d, w: DOMAINS[d].w || 1, m: ts.length ? ts.reduce((a, x) => a + x.mastery, 0) / ts.length : 0 }; });
  const wsum = doms.reduce((a, d) => a + d.w, 0) || 1;
  const due = Object.values(cards).filter(c => c && c.due <= now).length;
  const wrong = ids.filter(q => cards[q.id] && cards[q.id].w > cards[q.id].c).map(q => q.id).slice(0, 20);
  const st = S.stats || {}, last = (S.exams || [])[S.exams.length - 1];
  return {
    readiness: Math.round(doms.reduce((a, d) => a + d.w * d.m, 0) / wsum), answered: st.answered || 0, accuracy: st.answered ? Math.round(st.correct / st.answered * 100) : null,
    lastExam: last ? Math.round(last.score * 100) : null, due, wrong,
    weak: topics.filter(x => x.seen).sort((a, b) => a.mastery - b.mastery).slice(0, 4),
    started: !!(st.answered || Object.keys(cards).length),
  };
}
function prompt(pack, withProgress) {
  const P = PROMPT_TXT[LANG] || PROMPT_TXT.en, c = meta();
  const L = [P.intro.replace('{0}', c.code).replace('{1}', c.name), '', P.file.replace('{0}', packUrl('md')), P.mcp, '', pack.tutor.instructions, '', ...pack.tutor.method.map(x => `- ${x.name}: ${x.how}`), '', pack.tutor.answerFormat];
  if (withProgress) {
    const s = snapshot();
    L.push('', P.prog.replace('{0}', new Date().toISOString().slice(0, 10)));
    if (!s || !s.started) L.push('- ' + P.none);
    else {
      L.push(`- ${P.ready} ${s.readiness}%, ${P.answered} ${s.answered}${s.accuracy != null ? `, ${P.acc} ${s.accuracy}%` : ''}${s.lastExam != null ? `, ${P.exam} ${s.lastExam}%` : ''}`);
      if (s.weak.length) L.push(`- ${P.weak}: ${s.weak.map(w => `${w.id} ${w.title} (${w.mastery}%)`).join('; ')}`);
      L.push(`- ${P.due}: ${s.due}`);
      if (s.wrong.length) L.push(`- ${P.mistakes}: ${s.wrong.join(', ')}`);
    }
  }
  L.push('', P.start);
  return L.join('\n');
}
function progressCode() {
  const S = A() && A().S; if (!S) return '';
  const json = JSON.stringify(S), k = hash('aiio-path' + (meta().ls || '') + ':' + json + ':' + json.length);
  return btoa(unescape(encodeURIComponent(JSON.stringify({ s: S, k }))));
}

// ── helpers ──
function copy(text, ok) {
  const done = () => toast(ok || t('Скопировано'));
  if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
  fallbackCopy(text, done);
}
function fallbackCopy(text, done) {
  const ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;opacity:0;top:0'; document.body.appendChild(ta); ta.select();
  let ok = false; try { ok = document.execCommand('copy'); } catch (e) {} ta.remove(); ok ? done() : toast(t('Выдели текст и скопируй вручную'));
}
function download(name, text, type) {
  try {
    const url = URL.createObjectURL(new Blob([text], { type })); const a = document.createElement('a');
    a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 4000); toast(t('Файл сохранён'));
  } catch (e) { toast(t('Не удалось подготовить файл')); }
}
const fileName = ext => `${(meta().code || COURSE).toLowerCase()}-${LANG}.${ext}`;

// ── view ──
const CSS = `
.ag{display:grid;gap:14px;min-width:0}.ag>*,.ag-hero>*{min-width:0}
.ag-hero{display:grid;gap:10px;padding:18px;border-radius:var(--r,18px);background:radial-gradient(120% 140% at 100% 0,color-mix(in srgb,var(--green,#76b900) 28%,transparent),transparent 60%),var(--surface,#121212);border:1px solid var(--line,#2a2a2a)}
.ag-hero h1{font-size:1.5rem;line-height:1.15}
.ag-logos{display:flex;gap:6px;flex-wrap:wrap}
.ag-logos span{font:700 .72rem/1 var(--mono,monospace);padding:5px 8px;border-radius:8px;background:var(--surface-2,#1b1b1b);color:var(--muted,#aaa)}
.ag-step{display:grid;gap:10px;padding:16px;border-radius:var(--r,18px);background:var(--surface,#121212);border:1px solid var(--line,#2a2a2a)}
.ag-step>header{display:flex;gap:12px;align-items:center}
.ag-n{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:10px;background:var(--green,#76b900);color:var(--on-green,#050505);font:800 1rem/1 var(--f-display,system-ui)}
.ag-step h2{font-size:1.1rem;margin:0}
.ag-sw{display:flex;align-items:center;gap:10px;font-weight:700;cursor:pointer}
.ag-sw input{width:20px;height:20px;accent-color:var(--green,#76b900)}
.ag-btns{display:flex;flex-wrap:wrap;gap:8px}.ag-btns .btn{flex:1 1 140px;width:auto}
.ag pre{margin:0;max-height:260px;overflow:auto;white-space:pre-wrap;word-break:break-word;font:500 .78rem/1.5 var(--mono,monospace);background:var(--surface-2,#1b1b1b);border:1px solid var(--line,#2a2a2a);border-radius:12px;padding:12px}
.ag details>summary{cursor:pointer;font-weight:700;color:var(--green-l,#9be12a)}
.ag-tabs{display:flex;gap:6px;overflow-x:auto;scrollbar-width:none}.ag-tabs::-webkit-scrollbar{display:none}
.ag-tabs button{flex:none;padding:8px 12px;border-radius:10px;background:var(--surface-2,#1b1b1b);color:var(--muted,#aaa);font-weight:800;font-size:.82rem;border:1px solid transparent}
.ag-tabs button.on{color:var(--ink,#fff);border-color:var(--green,#76b900);background:color-mix(in srgb,var(--green,#76b900) 16%,var(--surface-2,#1b1b1b))}
.ag-code{position:relative}.ag-code .ag-cp{position:absolute;top:8px;right:8px;padding:6px 10px;border-radius:8px;background:var(--surface-3,#242424);font-weight:800;font-size:.75rem;color:var(--ink,#fff)}
.ag-tools{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px}
.ag-tools span{font:600 .74rem/1.3 var(--mono,monospace);padding:7px 9px;border-radius:9px;background:var(--surface-2,#1b1b1b)}
.ag-tools b{display:block;color:var(--green-l,#9be12a);font-weight:800}
.ag-one{display:flex;gap:8px;align-items:center;padding:6px 6px 6px 14px;border-radius:14px;background:var(--surface-2,#1b1b1b);border:1px solid var(--green,#76b900)}
.ag-one code{flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;font:700 .86rem/1.2 var(--mono,monospace)}
.ag-one .btn{flex:none;width:auto;padding:10px 14px}
.ag-cl{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:8px}
.ag-cl button{display:flex;gap:8px;align-items:center;justify-content:center;padding:12px 10px;border-radius:12px;background:var(--surface-2,#1b1b1b);border:1px solid var(--line,#2a2a2a);font-weight:800;color:var(--ink,#fff)}
.ag-cl button:active{transform:scale(.98)}.ag-cl i{font-style:normal;width:22px;height:22px;border-radius:6px;display:grid;place-items:center;font-size:.7rem;font-weight:900;background:var(--surface-3,#242424)}.ag-cl i.lg{background:none;width:24px;height:24px}.ag-cl i.lg svg{width:100%;height:100%;display:block}
.ag-hint{padding:10px 12px;border-radius:12px;background:color-mix(in srgb,var(--green,#76b900) 12%,transparent);font-size:.86rem;line-height:1.4}
.ag-panel{display:grid;grid-template-columns:48px 1fr auto;gap:12px;align-items:center;text-align:left;width:100%;padding:16px 18px;border-radius:var(--r,18px);background:radial-gradient(120% 160% at 100% 0,color-mix(in srgb,var(--green,#76b900) 20%,transparent),transparent 55%),var(--surface,#121212);border:1px solid var(--line,#2a2a2a);color:inherit;font:inherit;cursor:pointer}
.ag-panel .ag-ic{width:48px;height:48px;border-radius:14px;display:grid;place-items:center;background:var(--green,#76b900);color:var(--on-green,#050505)}
.ag-panel .ag-ic svg,.ag-hero svg{width:28px;height:28px}
.ag-panel h3{margin:0 0 2px;font-size:1.02rem}
.ag-panel .ag-go{font-weight:800;color:var(--green-l,#9be12a);font-size:.85rem}
`;
const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="6" width="16" height="12" rx="4"/><path d="M9 11v1M15 11v1M12 2v4M8 18v2M16 18v2"/><path d="M2 12h2M20 12h2"/></svg>';
function css() { if (!document.getElementById('ag-css')) { const s = document.createElement('style'); s.id = 'ag-css'; s.textContent = CSS; document.head.appendChild(s); } }

let shortText = '', withProg = true, showPrompt = false, cached = null;

// Original product logos on the assistant buttons (shapes from @lobehub/icons, MIT, and vscode-icons, MIT). The App Store
// build sets window.ASG_STORE_BUILD and shows letters instead, like the vendor logos in the course picker.
const AG_LOGOS = window.ASG_STORE_BUILD ? {} : {"claude": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" aria-hidden=\"true\"><path d=\"M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z\" fill=\"#D97757\" fill-rule=\"nonzero\"></path></svg>", "chatgpt": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" fill-rule=\"evenodd\" aria-hidden=\"true\"><path d=\"M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z\"></path></svg>", "grok": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" fill-rule=\"evenodd\" aria-hidden=\"true\"><path d=\"M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815\"></path></svg>", "cursor": "<svg viewBox=\"0 0 24 24\" fill=\"currentColor\" fill-rule=\"evenodd\" aria-hidden=\"true\"><path d=\"M22.106 5.68L12.5.135a.998.998 0 00-.998 0L1.893 5.68a.84.84 0 00-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 00.998 0l9.608-5.547a.84.84 0 00.42-.727V6.407a.84.84 0 00-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 00-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z\"></path></svg>", "vscode": "<svg viewBox=\"0 0 32 32\" aria-hidden=\"true\"><path fill=\"#0065a9\" d=\"m29.01 5.03-5.766-2.776a1.74 1.74 0 0 0-1.989.338L2.38 19.8a1.166 1.166 0 0 0-.08 1.647q.037.04.077.077l1.541 1.4a1.165 1.165 0 0 0 1.489.066L28.142 5.75A1.158 1.158 0 0 1 30 6.672v-.067a1.75 1.75 0 0 0-.99-1.575\"/><path fill=\"#007acc\" d=\"m29.01 26.97-5.766 2.777a1.745 1.745 0 0 1-1.989-.338L2.38 12.2a1.166 1.166 0 0 1-.08-1.647q.037-.04.077-.077l1.541-1.4A1.165 1.165 0 0 1 5.41 9.01l22.732 17.24A1.158 1.158 0 0 0 30 25.328v.072a1.75 1.75 0 0 1-.99 1.57\"/><path fill=\"#1f9cf0\" d=\"M23.244 29.747a1.745 1.745 0 0 1-1.989-.338A1.025 1.025 0 0 0 23 28.684V3.316a1.024 1.024 0 0 0-1.749-.724 1.74 1.74 0 0 1 1.989-.339l5.765 2.772A1.75 1.75 0 0 1 30 6.6v18.8a1.75 1.75 0 0 1-.991 1.576Z\"/></svg>", "gemini": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"#3186FF\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#lobe-icons-gemini-0-_R_0_)\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#lobe-icons-gemini-1-_R_0_)\"></path><path d=\"M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z\" fill=\"url(#lobe-icons-gemini-2-_R_0_)\"></path><defs><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"lobe-icons-gemini-0-_R_0_\" x1=\"7\" x2=\"11\" y1=\"15.5\" y2=\"12\"><stop stop-color=\"#08B962\"></stop><stop offset=\"1\" stop-color=\"#08B962\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"lobe-icons-gemini-1-_R_0_\" x1=\"8\" x2=\"11.5\" y1=\"5.5\" y2=\"11\"><stop stop-color=\"#F94543\"></stop><stop offset=\"1\" stop-color=\"#F94543\" stop-opacity=\"0\"></stop></linearGradient><linearGradient gradientUnits=\"userSpaceOnUse\" id=\"lobe-icons-gemini-2-_R_0_\" x1=\"3.5\" x2=\"17.5\" y1=\"13.5\" y2=\"12\"><stop stop-color=\"#FABC12\"></stop><stop offset=\".46\" stop-color=\"#FABC12\" stop-opacity=\"0\"></stop></linearGradient></defs></svg>"};
const CLIENTS = [
  ['claude', 'Claude', 'C', '#d97757'], ['chatgpt', 'ChatGPT', 'G', '#fff'], ['grok', 'Grok', 'X', '#fff'], ['cursor', 'Cursor', '⌘', '#fff'], ['vscode', 'VS Code', 'V', '#2f80ed'], ['gemini', 'Gemini', 'G', '#8ab4f8'],
];
const CC_CMD = `claude mcp add --transport http asg-academy '${MY}'`;
function connectClient(k) {
  const hint = document.querySelector('[data-agent-hint]');
  const say = txt => { if (hint) { hint.textContent = txt; hint.hidden = false; } };
  if (k === 'claude') { copy(MY, t('Скопировано')); say(t('Адрес скопирован. В Claude: «Добавить свой коннектор» → вставь адрес → «Подключить».')); return window.open('https://claude.ai/settings/connectors', '_blank', 'noopener'); }
  if (k === 'chatgpt') { copy(MY, t('Скопировано')); say(t('Адрес скопирован. В ChatGPT: «Приложения и коннекторы» → «Создать» → вставь адрес.')); return window.open('https://chatgpt.com/#settings/Connectors', '_blank', 'noopener'); }
  if (k === 'grok') { copy(MY, t('Скопировано')); say(t('Адрес скопирован. В Grok: «Коннекторы» → «Новый коннектор» → «Свой» → вставь адрес.')); return window.open('https://grok.com/connectors', '_blank', 'noopener'); }
  if (k === 'cursor') { say(t('Открываем {0}…', 'Cursor')); location.href = 'cursor://anysphere.cursor-deeplink/mcp/install?name=asg-academy&config=' + encodeURIComponent(btoa(JSON.stringify({ url: MY }))); return; }
  if (k === 'vscode') { say(t('Открываем {0}…', 'VS Code')); location.href = 'vscode:mcp/install?' + encodeURIComponent(JSON.stringify({ name: 'asg-academy', type: 'http', url: MY })); return; }
  if (k === 'gemini') { copy(MY, t('Скопировано')); say(t('Адрес скопирован. В Gemini (на компьютере): «Настройки» → «Подключённые приложения» → «Добавить своё приложение» → вставь адрес. Пока это есть только в США, для личных аккаунтов 18+. Если такого пункта нет, открой «Без MCP» ниже и вставь промпт в чат.')); const d = document.querySelector('.ag details.ag-step'); if (d) d.open = true; return window.open('https://gemini.google.com/apps', '_blank', 'noopener'); }
  if (k === 'claudecode') { copy(CC_CMD, t('Скопировано')); say(t('Команда скопирована. Выполни её в терминале.') + '\n' + CC_CMD); }
}

window.agentPanel = function agentPanel() {
  css();
  return `<button class="ag-panel" data-agent><span class="ag-ic">${ICON}</span><span><h3>${t('ИИ-репетитор')}</h3><span class="muted small">${t('Дай свой курс ИИ-агенту (Claude, ChatGPT, Gemini), и он будет учить тебя по методике тренажёра.')}</span></span><span class="ag-go">${t('Открыть')} →</span></button>`;
};

window.renderAgent = async function renderAgent() {
  const app = A(); if (!app) return;
  css();
  if (!cached || cached.key !== COURSE + LANG) { try { cached = { key: COURSE + LANG, ...(await buildPack()) }; } catch (e) { cached = null; toast(t('Не удалось подготовить файл')); return; } }
  const { pack } = cached;
  app.view = 'agent';
  const P = prompt(pack, withProg);
  shortText = t('Подключи ASG Academy как MCP-коннектор (Настройки → Коннекторы → Добавить свой) по моему личному адресу:\n{0}\nПотом учи меня по {1}. Если коннекторы недоступны, учи по файлу курса: {2}', MY, pack.course.code, packUrl('md'));
  app.page(`<div class="ag">
    <div class="row" style="justify-content:flex-start"><button class="btn sm dark" data-back style="flex:none">←</button><span></span></div>
    <section class="ag-hero"><span class="ag-n" style="width:44px;height:44px;border-radius:14px">${ICON}</span><h1>${t('ИИ-репетитор')}</h1><p class="muted">${t('Подключи ASG Academy к своему ассистенту. Он сам будет давать уроки, тесты и пробные экзамены с карточками прямо в чате и помнить твой прогресс.')}</p>
      <div class="ag-one" aria-label="${t('Короткая инструкция')}"><code>${esc(shortText.split('\n')[0])}</code><button class="btn sm" data-agent-copy="remote">${t('Скопировать')}</button></div>
      <p class="muted small">${t('Выбери ассистента:')}</p>
      <div class="ag-cl">${CLIENTS.map(([k, n, ic, col]) => `<button data-agent-client="${k}"><i class="${AG_LOGOS[k] ? 'lg' : ''}" style="color:${col}">${AG_LOGOS[k] || ic}</i>${n}</button>`).join('')}</div>
      <p class="ag-hint" data-agent-hint hidden style="white-space:pre-wrap"></p>
      <p class="small"><b>${t('Потом просто напиши ассистенту: «Учи меня по {0}».', esc(pack.course.code))}</b></p>
    </section>
    <details class="ag-step"><summary>${t('Без MCP: промпт и файл курса')}</summary>
      <p class="muted small" style="margin-top:8px">${t('Для ассистентов без коннекторов: скопируй промпт или дай им файл курса.')}</p>
    <section class="ag-step"><header><span class="ag-n">A</span><h2>${t('Быстрый старт')}</h2></header>
      <p class="muted small">${t('Скопируй промпт и вставь в чат с любым ассистентом. Если он не открывает ссылки, приложи файл курса из шага 2.')}</p>
      <label class="ag-sw"><input type="checkbox" data-agent-prog ${withProg ? 'checked' : ''}> ${t('Добавить мой прогресс')}</label>
      <button class="btn" data-agent-copy="prompt">${t('Скопировать промпт')}</button>
      <details ${showPrompt ? 'open' : ''} data-agent-details><summary>${t('Посмотреть промпт')}</summary><pre style="margin-top:8px">${esc(P)}</pre></details>
    </section>
    <section class="ag-step"><header><span class="ag-n">B</span><h2>${t('Файл курса')}</h2></header>
      <p class="muted small">${t('Весь курс одним файлом: программа экзамена, конспект, карточки и {0} вопросов с ответами и объяснениями.', pack.questions.length)}</p>
      <div class="ag-btns"><button class="btn sm" data-agent-dl="md">${t('Скачать Markdown')}</button><button class="btn sm dark" data-agent-dl="json">${t('Скачать JSON')}</button>${navigator.canShare ? `<button class="btn sm dark" data-agent-share>${t('Поделиться')}</button>` : ''}<button class="btn sm dark" data-agent-copy="link">${t('Ссылка на файл')}</button></div>
      <p class="muted small">${t('Markdown удобнее для чата, JSON — для программ и своих агентов.')}</p>
    </section>
    <section class="ag-step"><header><span class="ag-n">C</span><h2>${t('Синхронизация с приложением')}</h2></header>
      <p class="muted small">${t('Скопируй код прогресса и дай его агенту: он подхватит твои ошибки и повторения (инструмент import_app_progress). Чтобы вернуть результаты, попроси агента сделать код (export_app_progress) и вставь его в Профиле.')}</p>
      <button class="btn sm dark" data-agent-copy="code">${t('Скопировать код прогресса')}</button>
    </section>
    </details>
    <a class="btn outline" href="${SITE}ai/" target="_blank" rel="noopener">${t('Подробнее и для разработчиков')} ↗</a>
    <p class="muted small" style="text-align:center">${t('Независимые учебные материалы по открытой программе экзамена. Твои данные никуда не отправляются: всё копируется только по твоей команде.')}</p>
  </div>`);
};

document.addEventListener('click', e => {
  const b = e.target.closest('[data-agent],[data-agent-copy],[data-agent-dl],[data-agent-share],[data-agent-client]'); if (!b) return;
  const d = b.dataset;
  if ('agent' in d) { e.stopPropagation(); return window.renderAgent(); }
  if (d.agentClient) return connectClient(d.agentClient);
  if (d.agentCopy === 'remote') return copy(shortText, t('Скопировано'));
  if (!cached) return;
  const { pack, m } = cached;
  if (d.agentCopy === 'prompt') return copy(prompt(pack, withProg), t('Промпт скопирован. Вставь его в чат с ассистентом'));
  if (d.agentCopy === 'link') return copy(packUrl('md'), t('Ссылка скопирована'));
  if (d.agentCopy === 'code') return copy(progressCode(), t('Код скопирован'));
  if (d.agentDl === 'md') return download(fileName('md'), m.packMarkdown(pack), 'text/markdown;charset=utf-8');
  if (d.agentDl === 'json') return download(fileName('json'), JSON.stringify(pack, null, 1), 'application/json');
  if ('agentShare' in d) { try { const f = new File([m.packMarkdown(pack)], fileName('md'), { type: 'text/markdown' }); if (navigator.canShare({ files: [f] })) return navigator.share({ files: [f], title: meta().code }).catch(() => {}); navigator.share({ url: packUrl('md'), title: meta().code }).catch(() => {}); } catch (err) {} return; }
}, true);
document.addEventListener('change', e => {
  if (e.target.matches('[data-agent-prog]')) { withProg = e.target.checked; const det = document.querySelector('[data-agent-details]'); showPrompt = !!(det && det.open); if (cached) { const pre = det && det.querySelector('pre'); if (pre) pre.textContent = prompt(cached.pack, withProg); } }
});
// If Settings was drawn before this file ran (slow first launch), draw it again so the tutor card appears.
if (window.APP && window.APP.view === 'settings' && !document.querySelector('[data-agent]')) window.APP.renderSettings();
})();
