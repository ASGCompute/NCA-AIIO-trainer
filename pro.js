// AIIO Path Pro: paywall, Stripe Checkout and license key. Self-contained, so the app shell only calls
//   PRO.has(feature)        -> may the user use this now? (always true while ENFORCE is false)
//   PRO.open(feature)       -> show the plans screen
//   PRO.profileCard()       -> HTML for the Profile screen ('' until billing is configured)
// The billing service is in billing/ (see billing/README.md). Nothing here changes the app until API is set.
// Sends pending A/B counters before the page leaves for Stripe (ab.js loads after this file).
const AB_FLUSH = () => (typeof AB !== 'undefined' ? Promise.race([AB.flush(), new Promise(r => setTimeout(r, 800))]) : Promise.resolve());
const PRO = (() => {
  const BRAND = 'ASG Academy';
  const SERVER = 'https://asg-aiio-billing.fly.dev';
  // Stripe is in test mode for now. Until LIVE is true the Pro screen shows only on devices opened once with ?pro_test=1
  // (?pro_test=0 hides it again), so regular users see no change.
  const LIVE = false;
  const ENFORCE = false;     // gates apply only when true (turn on together with LIVE)
  // In the iOS app consumer purchases must go through Apple (App Review 3.1.1): there we show no prices or checkout,
  // only the license key field, which team seats bought by a company may use (3.1.3(c)).
  const NATIVE = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  const API = (() => {
    try {
      const q = new URLSearchParams(location.search).get('pro_test');
      if (q === '1') localStorage.setItem('aiio-pro-test', '1');
      if (q === '0') localStorage.removeItem('aiio-pro-test');
      return LIVE || localStorage.getItem('aiio-pro-test') === '1' ? SERVER : '';
    } catch (e) { return LIVE ? SERVER : ''; }
  })();
  const FREE = new Set(['content', 'quiz', 'lesson']);
  const GRACE = 7 * 86400e3; // works offline this long after the last successful check
  const RECHECK = 12 * 3600e3;
  const KEY = 'aiio-pro';
  const L = typeof LANG === 'string' ? LANG : 'en';
  const T = {
    title: { en: BRAND + ' Pro', pt: BRAND + ' Pro', ar: BRAND + ' Pro', id: BRAND + ' Pro', ru: BRAND + ' Pro', es: BRAND + ' Pro', vi: "ASG Academy Pro" },
    sub: { en: 'Everything you need to pass, for less than a retake.', pt: "Tudo o que você precisa para passar, por menos que uma retentativa.", ar: "كل ما تحتاجه للنجاح، بأقل من إعادة الاختبار.", id: "Semua yang kamu butuhkan untuk lulus, dengan biaya kurang dari satu ujian ulang.", ru: 'Всё, чтобы сдать с первого раза. Дешевле пересдачи.', es: 'Todo para aprobar a la primera, por menos que repetir el examen.', vi: "Mọi thứ bạn cần để đậu, rẻ hơn một lần thi lại." },
    f1: { en: 'Unlimited practice exams, every day', pt: "Exames de prática ilimitados, todos os dias", ar: "اختبارات تدريبية غير محدودة، يوميا", id: "Ujian latihan tanpa batas, setiap hari", ru: 'Пробные экзамены без лимита, каждый день', es: 'Exámenes de práctica sin límite, cada día', vi: "Đề thi thử không giới hạn, mỗi ngày" },
    f2: { en: 'Full practice exams with domain breakdown', pt: "Exames de prática completos com divisão por domínio", ar: "اختبارات تدريبية كاملة مع تفصيل النطاق", id: "Ujian latihan lengkap dengan rincian domain", ru: 'Полные пробные экзамены с разбором по разделам', es: 'Exámenes de práctica completos con desglose por dominio', vi: "Đề thi thử đầy đủ, có điểm theo từng miền" },
    f3: { en: 'All courses: NVIDIA, AMD, data center build', pt: "Todos os cursos: NVIDIA, AMD, construção de data center", ar: "جميع الدورات: NVIDIA، AMD، بناء مركز البيانات", id: "Semua kursus: NVIDIA, AMD, pembangunan pusat data", ru: 'Все курсы: NVIDIA, AMD, строительство ЦОД', es: 'Todos los cursos: NVIDIA, AMD, construcción de centros de datos', vi: "Mọi khóa học: NVIDIA, AMD, xây trung tâm dữ liệu" },
    f4: { en: 'Progress sync and your own AI tutor (MCP)', pt: "Sincronize o progresso e seu próprio tutor de IA (MCP)", ar: "مزامنة التقدم ومعلم الذكاء الاصطناعي الخاص بك (MCP)", id: "Sinkronisasi kemajuan dan tutor AI Anda sendiri (MCP)", ru: 'Синхронизация прогресса и свой ИИ-репетитор (MCP)', es: 'Sincronización y tu propio tutor de IA (MCP)', vi: "Đồng bộ tiến độ và gia sư AI của bạn (MCP)" },
    monthly: { en: 'Monthly', pt: "Mensalmente", ar: "شهريا", id: "Bulanan", ru: 'Месяц', es: 'Mensual', vi: "Theo tháng" },
    pass90: { en: 'Exam Pass · 90 days', pt: "Exame Aprovado · 90 dias", ar: "نجاح الامتحان · 90 يوما", id: "Lulus Ujian · 90 hari", ru: 'Exam Pass · 90 дней', es: 'Exam Pass · 90 días', vi: "Exam Pass · 90 ngày" },
    lifetime: { en: 'Lifetime', pt: "Vida", ar: "مدى الحياة", id: "Masa Hidup", ru: 'Навсегда', es: 'De por vida', vi: "Trọn đời" },
    per_month: { en: '/ month', pt: "/ mês", ar: "/ شهريا", id: "/ bulan", ru: '/ мес', es: '/ mes', vi: "/ tháng" },
    once: { en: 'one payment', pt: "Um pagamento", ar: "دفعة واحدة", id: "satu pembayaran", ru: 'один платёж', es: 'un pago', vi: "một lần thanh toán" },
    best: { en: 'Best for one exam', pt: "Melhor para um exame", ar: "الأفضل لامتحان واحد", id: "Terbaik untuk satu ujian", ru: 'Лучше для одного экзамена', es: 'Ideal para un examen', vi: "Phù hợp cho một kỳ thi" },
    buy: { en: 'Continue to payment', pt: "Continuar com o pagamento", ar: "الاستمرار في الدفع", id: "Lanjutkan ke pembayaran", ru: 'Перейти к оплате', es: 'Ir al pago', vi: "Tiếp tục thanh toán" },
    have_key: { en: 'I have a license key', pt: "Eu tenho uma chave de licença", ar: "لدي مفتاح ترخيص", id: "Saya punya kunci lisensi", ru: 'У меня есть ключ', es: 'Tengo una clave', vi: "Tôi đã có khóa" },
    key_ph: { en: 'Paste your license key', pt: "Cole sua chave de licença", ar: "الصق مفتاح الترخيص الخاص بك", id: "Tempel kunci lisensi Anda", ru: 'Вставь ключ лицензии', es: 'Pega tu clave de licencia', vi: "Dán khóa giấy phép" },
    apply: { en: 'Activate', pt: "Ativar", ar: "تفعيل", id: "Aktifkan", ru: 'Активировать', es: 'Activar', vi: "Kích hoạt" },
    later: { en: 'Not now', pt: "Agora não", ar: "ليس الآن", id: "Tidak sekarang", ru: 'Не сейчас', es: 'Ahora no', vi: "Để sau" },
    active: { en: 'Pro is active', pt: "Pro está ativo", ar: "Pro نشط", id: "Pro aktif", ru: 'Pro активен', es: 'Pro activo', vi: "Pro đang bật" },
    until: { en: 'until', pt: "até", ar: "حتى", id: "sampai", ru: 'до', es: 'hasta', vi: "đến" },
    forever: { en: 'forever', pt: "para sempre", ar: "إلى الأبد", id: "selamanya", ru: 'навсегда', es: 'para siempre', vi: "mãi mãi" },
    agree: { en: 'By paying you agree to the', pt: "Ao pagar, você concorda com o", ar: "بدفعك، فإنك توافق على", id: "Dengan membayar, Anda setuju dengan", ru: 'Оплачивая, вы соглашаетесь с', es: 'Al pagar aceptas los', vi: "Khi thanh toán, bạn đồng ý với" },
    terms: { en: 'Terms', pt: "Termos", ar: "الشروط", id: "Ketentuan", ru: 'условиями', es: 'Términos', vi: "Điều khoản" },
    privacy: { en: 'Privacy', pt: "Privacidade", ar: "الخصوصية", id: "Privasi", ru: 'Конфиденциальность', es: 'Privacidad', vi: "Quyền riêng tư" },
    refunds: { en: 'Refunds', pt: "Reembolsos", ar: "الاستردادات", id: "Pengembalian dana", ru: 'Возвраты', es: 'Reembolsos', vi: "Hoàn tiền" },
    manage: { en: 'Manage subscription', pt: "Gerenciar assinatura", ar: "إدارة الاشتراك", id: "Kelola langganan", ru: 'Управлять подпиской', es: 'Gestionar suscripción', vi: "Quản lý đăng ký" },
    copy: { en: 'Copy license key', pt: "Copiar chave de licença", ar: "نسخ مفتاح الترخيص", id: "Salin kunci lisensi", ru: 'Скопировать ключ', es: 'Copiar clave', vi: "Sao chép khóa" },
    copied: { en: 'Key copied. Keep it to restore Pro on another device.', pt: "Chave copiada. Mantenha-o para restaurar o Pro em outro dispositivo.", ar: "تم نسخ المفتاح. احتفظ به لاستعادة Pro على جهاز آخر.", id: "Kunci disalin. Simpan untuk restore Pro di perangkat lain.", ru: 'Ключ скопирован. Сохрани его, чтобы включить Pro на другом устройстве.', es: 'Clave copiada. Guárdala para activar Pro en otro dispositivo.', vi: "Đã sao chép khóa. Hãy giữ lại để bật Pro trên thiết bị khác." },
    thanks: { en: 'Thank you! Pro is on.', pt: "Obrigado! Pro está ligado.", ar: "شكرا لك! المحترف مفعل.", id: "Terima kasih! Pro sudah dimulai.", ru: 'Спасибо! Pro включён.', es: '¡Gracias! Pro activado.', vi: "Cảm ơn! Pro đã bật." },
    wait: { en: 'Confirming payment…', pt: "Confirmando o pagamento...", ar: "تأكيد الدفع...", id: "Mengonfirmasi pembayaran...", ru: 'Подтверждаем оплату…', es: 'Confirmando el pago…', vi: "Đang xác nhận thanh toán…" },
    fail: { en: 'Could not reach the payment server. Try again in a minute.', pt: "Não foi possível alcançar o servidor de pagamento. Tente de novo daqui a pouco.", ar: "تعذر الوصول إلى خادم الدفع. حاول مرة أخرى بعد دقيقة.", id: "Tidak dapat menghubungi server pembayaran. Coba lagi sebentar lagi.", ru: 'Не удалось связаться с сервером оплаты. Попробуй через минуту.', es: 'No se pudo contactar con el servidor de pago. Inténtalo en un minuto.', vi: "Không kết nối được máy chủ thanh toán. Hãy thử lại sau một phút." },
    bad_key: { en: 'This key is not valid or has expired.', pt: "Esta chave não é válida ou expirou.", ar: "هذا المفتاح غير صالح أو انتهت صلاحيته.", id: "Kunci ini tidak valid atau telah kedaluwarsa.", ru: 'Ключ неверный или истёк.', es: 'La clave no es válida o ha caducado.', vi: "Khóa này không hợp lệ hoặc đã hết hạn." },
    locked: { en: 'This is part of Pro', pt: "Isso faz parte do Pro", ar: "هذا جزء من برنامج Pro", id: "Ini adalah bagian dari Pro", ru: 'Это часть Pro', es: 'Esto es parte de Pro', vi: "Phần này thuộc Pro" },
    secure: { en: 'Secure payment by Stripe. Cancel any time.', pt: "Pagamento seguro pela Stripe. Cancele a qualquer momento.", ar: "دفع آمن عبر Stripe. إلغاء في أي وقت.", id: "Pembayaran aman oleh Stripe. Batalkan kapan saja.", ru: 'Безопасная оплата через Stripe. Отменить можно в любой момент.', es: 'Pago seguro con Stripe. Cancela cuando quieras.', vi: "Thanh toán an toàn qua Stripe. Hủy bất cứ lúc nào." },
    team: { en: 'Team', pt: "Equipe", ar: "الفريق", id: "Tim", ru: 'Команда', es: 'Equipo', vi: "Nhóm" },
    team_note: { en: 'For companies: keys for employees, pay by card or invoice', pt: "Para empresas: chaves para funcionários, pagamento por cartão ou fatura", ar: "للشركات: مفاتيح للموظفين، الدفع بالبطاقة أو الفاتورة", id: "Untuk perusahaan: kunci untuk karyawan, bayar dengan kartu atau faktur", ru: 'Для компаний: ключи сотрудникам, оплата картой или по счёту', es: 'Para empresas: claves para empleados, pago con tarjeta o factura', vi: "Cho công ty: khóa cho nhân viên, thanh toán thẻ hoặc hóa đơn" },
    per_seat: { en: '/ seat / year', pt: "/ assento / ano", ar: "/ مقعد / سنة", id: "/ kursi / tahun", ru: '/ место в год', es: '/ plaza / año', vi: "/ chỗ / năm" },
    seats: { en: 'Seats', pt: "Assentos", ar: "المقاعد", id: "Kursi", ru: 'Мест', es: 'Plazas', vi: "Số chỗ" },
    team_admin: { en: 'Your team', pt: "Sua equipe", ar: "فريقك", id: "Tim Anda", ru: 'Твоя команда', es: 'Tu equipo', vi: "Nhóm của bạn" },
    used: { en: 'Seats in use: {0} of {1}', pt: "Assentos em uso: {0} ou {1}", ar: "المقاعد المستخدمة: {0} أو {1}", id: "Kursi yang digunakan: {0} dari {1}", ru: 'Занято мест: {0} из {1}', es: 'Plazas en uso: {0} de {1}', vi: "Chỗ đang dùng: {0} trên {1}" },
    name_ph: { en: 'Employee name', pt: "Nome do funcionário", ar: "اسم الموظف", id: "Nama karyawan", ru: 'Имя сотрудника', es: 'Nombre del empleado', vi: "Tên nhân viên" },
    issue: { en: 'Create key', pt: "Criar chave", ar: "إنشاء مفتاح", id: "Buat kunci", ru: 'Выдать ключ', es: 'Crear clave', vi: "Tạo khóa" },
    revoke: { en: 'Revoke', pt: "Revogar", ar: "إلغاء", id: "Cabut", ru: 'Отозвать', es: 'Revocar', vi: "Thu hồi" },
    member_key: { en: 'Send this key to {0}. They paste it under “I have a license key”.', pt: "Envie esta chave para {0}. Eles colam na categoria \"Eu tenho uma chave de licença\".", ar: "أرسل هذا المفتاح إلى {0}. يضعونها تحت \"لدي مفتاح ترخيص\".", id: "Kirim kunci ini ke {0}. Mereka menempelkannya di bawah \"Saya punya kunci lisensi\".", ru: 'Отправь этот ключ: {0}. Сотрудник вставит его в «У меня есть ключ».', es: 'Envía esta clave a {0}. La pegará en «Tengo una clave».', vi: "Gửi khóa này cho {0}. Họ dán vào “Tôi đã có khóa”." },
    full: { en: 'All seats are in use. Add seats in “Manage subscription” or revoke a key.', pt: "Todos os assentos estão em uso. Adicione assentos em \"Gerenciar assinatura\" ou revoge uma chave.", ar: "جميع المقاعد مستخدمة. أضف مقاعد في \"إدارة الاشتراك\" أو سحب مفتاح.", id: "Semua kursi digunakan. Tambahkan kursi di \"Kelola langganan\" atau cabut kunci.", ru: 'Все места заняты. Добавь места в «Управлять подпиской» или отзови ключ.', es: 'Todas las plazas están en uso. Añade plazas o revoca una clave.', vi: "Mọi chỗ đều đang dùng. Thêm chỗ trong “Quản lý đăng ký” hoặc thu hồi một khóa." },
    ctx_mock_exam: { en: 'Rehearse the real exam', pt: "Ensaie o exame real", ar: "تدرب على الامتحان الحقيقي", id: "Latih ujian yang sebenarnya", ru: 'Отрепетируй настоящий экзамен', es: 'Ensaya el examen real', vi: "Luyện đề thi thật" },
    ctx_mock_exam_s: { en: 'A timed practice exam with a score by domain shows exactly what to review before exam day.', pt: "Um exame de prática cronometrado com pontuação por domínio mostra exatamente o que revisar antes do dia do exame.", ar: "اختبار تدريبي مؤقت مع درجة حسب المجال يوضح بالضبط ما يجب مراجعته قبل يوم الامتحان.", id: "Ujian latihan dengan waktu dengan skor berdasarkan domain menunjukkan dengan tepat apa yang harus ditinjau sebelum hari ujian.", ru: 'Пробный экзамен на время с оценкой по разделам покажет, что повторить до дня экзамена.', es: 'Un examen de práctica cronometrado con nota por dominio te muestra qué repasar antes del día del examen.', vi: "Đề thi thử có giờ, kèm điểm theo miền, cho thấy cần ôn gì trước ngày thi." },
    ctx_hearts: { en: 'Keep going, no waiting', pt: "Continue, sem esperar", ar: "استمر، لا انتظار", id: "Teruskan, tidak perlu menunggu", ru: 'Учись дальше без ожидания', es: 'Sigue sin esperar', vi: "Học tiếp, không phải chờ" },
    ctx_hearts_s: { en: 'With Pro, hearts never run out, so one mistake never ends a good study session.', pt: "Com Pro, corações nunca acabam, então um erro nunca termina uma boa sessão de estudo.", ar: "مع المحترفين، القلوب لا تنفد أبدا، لذا خطأ واحد لا ينهي جلسة دراسة جيدة.", id: "Dengan Pro, jantung tidak pernah habis, jadi satu kesalahan tidak akan mengakhiri sesi belajar yang baik.", ru: 'С Pro сердца не кончаются, и одна ошибка не прерывает хорошее занятие.', es: 'Con Pro los corazones no se acaban, así que un error nunca corta una buena sesión.', vi: "Với Pro, trái tim không bao giờ hết, nên một lỗi không cắt ngang buổi học." },
    ctx_lesson: { en: '{0} lessons done. Nice pace!', pt: "Lições {0} concluídas. Belo ritmo!", ar: "تم الانتهاء من دروس {0}. إيقاع جميل!", id: "Pelajaran {0} selesai. Irama yang bagus!", ru: 'Уже {0} уроков. Отличный темп!', es: '{0} lecciones hechas. ¡Buen ritmo!', vi: "Đã xong {0} bài. Nhịp tốt!" },
    ctx_lesson_s: { en: 'Ready to see where you stand? Pro adds full practice exams and every course.', pt: "Pronto para ver onde você está? O Pro adiciona exames de prática completos e todos os cursos.", ar: "هل أنت مستعد لرؤية موقفك؟ Pro يضيف اختبارات تدريبية كاملة وكل دورة.", id: "Siap melihat posisi Anda? Pro menambahkan ujian latihan lengkap dan setiap mata kuliah.", ru: 'Хочешь проверить, где ты сейчас? В Pro есть полные пробные экзамены и все курсы.', es: '¿Quieres ver dónde estás? Pro añade exámenes de práctica completos y todos los cursos.', vi: "Muốn biết mình đang ở đâu? Pro thêm đề thi thử đầy đủ và mọi khóa học." },
    ctx_exam_fail: { en: 'So close. Let’s close the gap', pt: "Tão perto. Vamos diminuir a distância", ar: "قريب جدا. لنغلق الفجوة", id: "Begitu dekat. Mari kita tutup jarak", ru: 'Почти! Давай закроем пробелы', es: 'Casi. Cerremos la brecha', vi: "Suýt rồi. Hãy lấp chỗ còn thiếu" },
    ctx_exam_fail_s: { en: 'Unlimited practice exams and review of your weak domains, until you pass with room to spare.', pt: "Exames de prática ilimitados e revisão dos seus domínios fracos, até você passar com espaço de sobra.", ar: "اختبارات تدريبية غير محدودة ومراجعة لمجالات ضعفك، حتى تنجح مع مساحة إضافية.", id: "Ujian latihan tanpa batas dan tinjauan domain lemah Anda, sampai Anda lulus dengan ruang tersisa.", ru: 'Безлимитные пробные экзамены и разбор слабых разделов, пока не сдашь с запасом.', es: 'Exámenes de práctica ilimitados y repaso de tus dominios débiles, hasta aprobar con margen.', vi: "Đề thi thử không giới hạn và ôn các miền yếu, đến khi bạn đậu dư điểm." },
    ctx_exam_pass: { en: 'You passed the practice exam!', pt: "Você passou no exame de prática!", ar: "لقد اجتزت الاختبار التدريبي!", id: "Kamu lulus ujian latihan!", ru: 'Пробный экзамен сдан!', es: '¡Aprobaste el examen de práctica!', vi: "Bạn đã đậu đề thi thử!" },
    ctx_exam_pass_s: { en: 'Keep it sharp until exam day: unlimited practice exams with the Exam Pass.', pt: "Mantenha o ritmo até o dia do exame: exames de prática ilimitados com o Exame Pass.", ar: "حافظ على تركيزك حتى يوم الامتحان: اختبارات تدريبية غير محدودة مع Exam Pass.", id: "Jaga agar tetap tajam sampai hari ujian: ujian latihan tanpa batas dengan Exam Pass.", ru: 'Держи форму до дня экзамена: безлимитные пробные экзамены с Exam Pass.', es: 'Mantén el nivel hasta el examen: exámenes de práctica ilimitados con Exam Pass.', vi: "Giữ phong độ đến ngày thi: đề thi thử không giới hạn với Exam Pass." },
    trial_badge: { en: '{0} days free', pt: "{0} dias grátis", ar: "أيام {0} مجانية", id: "{0} hari gratis", ru: '{0} дней бесплатно', es: '{0} días gratis', vi: "{0} ngày miễn phí" },
    start_trial: { en: 'Start {0}-day free trial', pt: "Inicie o teste grátis do {0} no dia", ar: "ابدأ تجربة {0} المجانية ليوم", id: "Mulai uji coba gratis {0}-hari", ru: 'Начать {0} дней бесплатно', es: 'Empezar {0} días gratis', vi: "Bắt đầu dùng thử {0} ngày" },
    trial_terms: { en: 'Free until {0}, then {1} a month. We email you before the first charge. Cancel any time in two taps.', pt: "Livre até {0}, depois {1} por mês. Nós enviamos um e-mail para você antes da primeira cobrança. Cancele a qualquer momento em dois toques.", ar: "مجاني حتى {0}، ثم {1} شهريا. سنرسل لك بريدا إلكترونيا قبل أول دفعة. إلغاء في أي وقت بنقرتين.", id: "Gratis sampai {0}, lalu {1} sebulan. Kami mengirim email kepada Anda sebelum biaya pertama. Batalkan kapan saja dengan dua ketukan.", ru: 'Бесплатно до {0}, потом {1} в месяц. Напомним письмом до первого списания. Отменить можно в два касания.', es: 'Gratis hasta el {0}, luego {1} al mes. Te avisamos por correo antes del primer cobro. Cancela cuando quieras en dos toques.', vi: "Miễn phí đến {0}, sau đó {1} mỗi tháng. Chúng tôi gửi email trước lần trừ tiền đầu. Hủy bất cứ lúc nào chỉ với hai lần chạm." },
    per_day: { en: 'about {0} a day', pt: "cerca de {0} por dia", ar: "حول {0} يوميا", id: "tentang {0} per hari", ru: 'около {0} в день', es: 'unos {0} al día', vi: "khoảng {0} mỗi ngày" },
    life_note: { en: 'Pay once, every course and update included', pt: "Pague uma vez, cada curso e atualização incluídos", ar: "ادفع مرة واحدة، كل دورة وتحديث مشمولة", id: "Bayar sekali, termasuk setiap kursus dan pembaruan", ru: 'Один платёж, все курсы и обновления', es: 'Un pago, todos los cursos y novedades', vi: "Trả một lần, gồm mọi khóa học và bản cập nhật" },
    guarantee: { en: '14-day money-back guarantee, no questions asked.', pt: "Garantia de devolução de 14 dias, sem perguntas.", ar: "ضمان استرداد الأموال لمدة 14 يوما، دون أي أسئلة.", id: "Jaminan uang kembali 14 hari, tanpa pertanyaan.", ru: 'Гарантия возврата денег 14 дней, без вопросов.', es: 'Garantía de devolución de 14 días, sin preguntas.', vi: "Hoàn tiền trong 14 ngày, không hỏi thêm." },
    trial_on: { en: 'Free trial until {0}', pt: "Teste grátis até {0}", ar: "تجربة مجانية حتى {0}", id: "Uji coba gratis hingga {0}", ru: 'Пробный период до {0}', es: 'Prueba gratis hasta el {0}', vi: "Dùng thử đến {0}" },
    trial_cancel: { en: 'Cancel before {0} and you won’t be charged.', pt: "Cancele antes do {0} e você não será cobrado.", ar: "قم بالإلغاء قبل {0} ولن يتم خصم الرسوم منك.", id: "Batalkan sebelum {0} dan Anda tidak akan dikenakan biaya.", ru: 'Отмени до {0}, и деньги не спишутся.', es: 'Cancela antes del {0} y no se te cobrará.', vi: "Hủy trước {0} và bạn sẽ không bị trừ tiền." },
    see_pro: { en: 'See Pro', pt: "Veja Pro", ar: "انظر المحترف", id: "Lihat Pro", ru: 'Посмотреть Pro', es: 'Ver Pro', vi: "Xem Pro" },
    inline_hearts: { en: 'Unlimited hearts with Pro', pt: "Corações ilimitados com Pro", ar: "قلوب غير محدودة مع برو", id: "Hati tanpa batas dengan Pro", ru: 'Безлимитные сердца с Pro', es: 'Corazones ilimitados con Pro', vi: "Trái tim không giới hạn với Pro" },
    welcome: { en: 'Welcome to Pro!', pt: "Bem-vindo ao Pro!", ar: "مرحبا بكم في برو (Pro)!", id: "Selamat datang di Pro!", ru: 'Добро пожаловать в Pro!', es: '¡Bienvenido a Pro!', vi: "Chào mừng đến với Pro!" },
    welcome_trial: { en: 'Your free trial has started. We’ll email you before it ends.', pt: "Seu teste gratuito começou. Vamos te mandar um e-mail antes que acabe.", ar: "لقد بدأت تجربتك المجانية. سنرسل لك بريدا إلكترونيا قبل الانتهاء.", id: "Uji coba gratis Anda telah dimulai. Kami akan mengirim email sebelum berakhir.", ru: 'Пробный период начался. Напомним письмом до его окончания.', es: 'Tu prueba gratis empezó. Te avisaremos por correo antes de que termine.', vi: "Thời gian dùng thử đã bắt đầu. Chúng tôi sẽ gửi email trước khi kết thúc." },
    welcome_s: { en: 'Everything is unlocked:', pt: "Tudo está desbloqueado:", ar: "كل شيء مفتوح:", id: "Semua sudah terbuka:", ru: 'Всё открыто:', es: 'Todo está desbloqueado:', vi: "Mọi thứ đã mở:" },
    go: { en: 'Let’s go', pt: "Vamos lá", ar: "هيا بنا", id: "Ayo pergi", ru: 'Поехали', es: 'Vamos', vi: "Bắt đầu" },
    teams: { en: 'Training a team? Write to us for seats and invoices:', pt: "Treinando uma equipe? Escreva para nós para solicitar vagas e faturas:", ar: "تدريب فريق؟ راسلنا للحصول على المقاعد والفواتير:", id: "Melatih tim? Tulis kepada kami untuk kursi dan faktur:", ru: 'Обучаешь команду? Напиши нам про места и оплату по счёту:', es: '¿Formas a un equipo? Escríbenos sobre licencias y factura:', vi: "Đào tạo cả nhóm? Hãy viết cho chúng tôi về chỗ và hóa đơn:" },
    team_short: { en: 'Keys for employees', pt: "Chaves para funcionários", ar: "مفاتيح للموظفين", id: "Kunci untuk karyawan", ru: 'Ключи для сотрудников', es: 'Claves para empleados', vi: "Khóa cho nhân viên" },
  };
  const CSS = `#pro-sheet{position:fixed;inset:0;z-index:50;background:rgba(0,0,0,.72);display:grid;align-items:end;justify-items:center;padding:12px;padding-bottom:calc(12px + env(safe-area-inset-bottom))}
#pro-sheet .pro-card{width:min(480px,100%);max-height:92vh;overflow:auto;background:var(--surface,#121212);border:1px solid var(--line-2,#3d3d3d);border-radius:20px;padding:20px;display:grid;gap:12px}
.pro-legal a{color:inherit;text-decoration:underline}
#pro-sheet h2{margin:0}#pro-sheet p{margin:0}.pro-lock{color:var(--gold,#ffc800);font-weight:700}
.pro-feats{margin:0;padding:0;list-style:none;display:grid;gap:6px}.pro-feats li::before{content:"✓ ";color:var(--green,#FF6A13);font-weight:800}
.pro-plans{display:grid;gap:8px}.pro-plan{display:grid;grid-template-columns:1fr auto;align-items:center;gap:2px 10px;text-align:left;background:var(--surface-2,#1b1b1b);color:inherit;border:2px solid var(--line,#2c2c2c);border-radius:14px;padding:12px 14px;font:inherit;cursor:pointer}
.pro-plan.on{border-color:var(--green,#FF6A13)}.pro-price{grid-row:1/4;grid-column:2;font-weight:800;text-align:right}.pro-price small{display:block;font-weight:500;color:var(--muted,#9a9a9a)}
.pro-seats{display:flex;align-items:center;justify-content:space-between;gap:10px;font-weight:700}.pro-seats input,.pro-row2 input{width:96px;padding:10px;border-radius:10px;border:1px solid var(--line-2,#3d3d3d);background:var(--bg,#050505);color:inherit;font:inherit}
.pro-team{display:grid;gap:8px;border-top:1px solid var(--line,#2c2c2c);padding-top:12px}.pro-team h3{margin:0}.pro-row2{display:flex;gap:8px}.pro-row2 input{flex:1;width:auto}.pro-newkey textarea{width:100%;box-sizing:border-box;border-radius:10px;background:var(--bg,#050505);color:inherit;border:1px solid var(--green,#FF6A13);font:12px ui-monospace,monospace;padding:8px}
.pro-members{list-style:none;margin:0;padding:0;display:grid;gap:6px}.pro-members li{display:flex;justify-content:space-between;align-items:center;gap:8px}
.pro-best{font-size:.75rem;color:var(--green,#FF6A13);font-weight:700}.pro-key summary{cursor:pointer;color:var(--muted,#9a9a9a)}.pro-key-in,.pro-key input{width:100%;box-sizing:border-box;margin:8px 0;padding:10px;border-radius:10px;border:1px solid var(--line-2,#3d3d3d);background:var(--bg,#050505);color:inherit;font:inherit}`;
  const MOTION = `@keyframes pro-in{from{opacity:0}to{opacity:1}}@keyframes pro-up{from{transform:translateY(28px) scale(.98);opacity:0}to{transform:none;opacity:1}}
@keyframes pro-pop{0%{transform:scale(.4);opacity:0}60%{transform:scale(1.12);opacity:1}100%{transform:scale(1)}}@keyframes pro-glow{0%,100%{box-shadow:0 0 0 0 rgba(255,106,19,.0)}50%{box-shadow:0 0 0 6px rgba(255,106,19,.18)}}
#pro-sheet{animation:pro-in .2s ease-out}#pro-sheet .pro-card{animation:pro-up .32s cubic-bezier(.2,.9,.25,1.15)}
.pro-feats li{animation:pro-up .35s ease-out both}.pro-feats li:nth-child(2){animation-delay:.05s}.pro-feats li:nth-child(3){animation-delay:.1s}.pro-feats li:nth-child(4){animation-delay:.15s}
.pro-plan{transition:border-color .15s,transform .15s,background .15s}.pro-plan:active{transform:scale(.98)}.pro-plan.on{background:var(--surface-3,#221a14)}
.pro-pill{justify-self:start;font-size:.72rem;font-weight:800;padding:2px 8px;border-radius:999px;background:var(--green,#FF6A13);color:#000}
[data-pro-buy]:not(:disabled){animation:pro-glow 2.4s ease-in-out 1s 2}
#pro-sheet .pro-legal a,#pro-sheet .small a{color:inherit;text-decoration:underline}
@media (max-height:900px){.pro-plan{padding:10px 12px}.pro-feats{gap:3px}#pro-sheet .pro-card{gap:10px}}
.pro-terms{font-size:.85rem;color:var(--muted,#9a9a9a);text-align:center}.pro-guar{font-size:.85rem;text-align:center}.pro-guar::before{content:"🛡 "}
.pro-ctx{font-size:1.35rem;margin:0}
#pro-nudge{position:fixed;left:12px;right:12px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:45;margin:0 auto;max-width:460px;display:grid;grid-template-columns:auto 1fr;gap:4px 12px;align-items:center;padding:14px 16px;border-radius:16px;background:var(--surface,#121212);border:1px solid var(--green,#FF6A13);box-shadow:0 10px 30px rgba(0,0,0,.5);animation:pro-up .35s cubic-bezier(.2,.9,.25,1.15)}
#pro-nudge .ic{grid-row:1/3;font-size:1.6rem;color:var(--green,#FF6A13);animation:pro-pop .5s .2s both}#pro-nudge b{display:block}#pro-nudge p{margin:0;font-size:.9rem;color:var(--muted,#9a9a9a)}#pro-nudge .row{grid-column:1/3;display:flex;gap:8px;justify-content:flex-end;margin-top:6px}
.pro-star{font-size:3.5rem;text-align:center;animation:pro-pop .6s cubic-bezier(.2,.9,.25,1.3) both}
@media (prefers-reduced-motion:reduce){#pro-sheet,#pro-sheet *,#pro-nudge,#pro-nudge *{animation:none!important;transition:none!important}}`;
  (function () { const s = document.createElement('style'); s.textContent = CSS + MOTION; document.head.appendChild(s); })();
  const t = k => (T[k] && (T[k][L] || T[k].en)) || k;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const load = () => { try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { return {}; } };
  const store = s => { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} };
  let st = load();
  let plans = null;
  let host = {}; // set by app.js: { toast, refresh }

  const active = () => !!(st.token && st.pro && (!st.until || st.until * 1000 > Date.now()) && Date.now() - (st.checked || 0) < GRACE);
  const has = feature => !ENFORCE || FREE.has(feature) || active();

  async function api(path, opts) {
    const r = await fetch(API + path, opts);
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw Object.assign(new Error(j.error || r.status), { code: j.error, status: r.status });
    return j;
  }
  async function check(token) {
    const j = await api(`/entitlement?feature=mock_exam&course=${encodeURIComponent(localStorage.getItem('aiio-course') || 'aiio')}`, { headers: { authorization: 'Bearer ' + token } });
    st = Object.assign({}, st.token === token ? st : {}, { token, pro: !!j.ok, plan: j.ok ? j.plan : 'free', role: j.role || null, until: j.until || null, trial: !!j.trial, checked: Date.now(), reason: j.reason || null });
    store(st);
    return st.pro;
  }
  // Whole amounts without cents ($79, $149) and others with them ($9.99), the way price lists are usually written.
  const money = (a, c) => { const d = a % 100 ? 2 : 0; try { return new Intl.NumberFormat(typeof LOCALE === 'string' ? LOCALE : 'en-US', { style: 'currency', currency: c.toUpperCase(), minimumFractionDigits: d, maximumFractionDigits: d }).format(a / 100); } catch (e) { return (a / 100).toFixed(d) + ' ' + c.toUpperCase(); } };

  function close() { const o = document.getElementById('pro-sheet'); if (o) o.remove(); }
  function sheet(html) {
    close();
    const o = document.createElement('div');
    o.id = 'pro-sheet'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', t('title'));
    o.innerHTML = `<div class="pro-card">${html}</div>`;
    o.addEventListener('click', e => { if (e.target === o || e.target.closest('[data-pro-close]')) close(); });
    document.body.appendChild(o);
    const f = o.querySelector('button, input'); if (f) f.focus();
    return o;
  }
  const note = msg => { const n = document.querySelector('#pro-sheet .pro-note'); if (n) n.textContent = msg; else if (host.toast) host.toast(msg); };

  const goal = g => { try { if (typeof AB !== 'undefined') AB.goal(g); } catch (e) {} };
  const fmt = (s, ...a) => String(s).replace(/\{(\d+)\}/g, (m, i) => a[i]);
  const day = sec => new Date(sec).toLocaleDateString(typeof LOCALE === 'string' ? LOCALE : undefined, { day: 'numeric', month: 'long' });
  const variant = (e, fallback) => { try { return typeof AB !== 'undefined' ? AB.v(e) : fallback; } catch (err) { return fallback; } };
  // Why the sheet opened: a locked feature, an empty heart bar or a learning milestone. Each gets its own honest headline.
  const CTX = new Set(['mock_exam', 'hearts', 'lesson', 'exam_fail', 'exam_pass']);

  async function open(feature, n) {
    if (!API) return;
    if (active()) return openActive();
    if (NATIVE) return openKeyOnly();
    goal('paywall');
    const ctx = CTX.has(feature) ? feature : null;
    const head = ctx ? `<h2 class="pro-ctx">${esc(fmt(t('ctx_' + ctx), n || ''))}</h2><p class="muted">${t('ctx_' + ctx + '_s')}</p>`
      : `<h2>${t('title')}</h2>${feature && !FREE.has(feature) ? `<p class="pro-lock">${t('locked')}</p>` : ''}<p class="muted">${t('sub')}</p>`;
    const o = sheet(`${head}
      <div class="pro-plans" role="radiogroup">${t('wait')}</div>
      <button class="btn" data-pro-buy disabled>${t('buy')}</button>
      <p class="pro-terms" aria-live="polite"></p>
      <p class="pro-guar">${t('guarantee')}</p>
      <ul class="pro-feats">${['f1', 'f2', 'f3', 'f4'].map(k => `<li>${t(k)}</li>`).join('')}</ul>
      <p class="pro-note muted small" aria-live="polite"></p>
      <details class="pro-key"><summary>${t('have_key')}</summary><input id="pro-key-in" autocomplete="off" spellcheck="false" placeholder="${t('key_ph')}"><button class="btn sm dark" data-pro-key>${t('apply')}</button></details>
      <p class="muted small">${t('secure')} ${t('teams')} <a href="mailto:support@asgcompute.com?subject=ASG%20Academy%20Teams">support@asgcompute.com</a></p>
      <p class="muted small pro-legal">${t('agree')} <a href="./legal/terms.html#${L}" target="_blank" rel="noopener">${t('terms')}</a>. <a href="./legal/privacy.html#${L}" target="_blank" rel="noopener">${t('privacy')}</a> · <a href="./legal/refunds.html#${L}" target="_blank" rel="noopener">${t('refunds')}</a></p>
      <button class="btn dark" data-pro-close>${t('later')}</button>`);
    try {
      if (!plans) plans = (await api('/plans')).plans;
      const monthly = plans.find(p => p.id === 'monthly');
      // A/B: which plan is preselected, the one-off Exam Pass (control) or the monthly plan with its free trial.
      // Out of hearts is an impulse moment: offer the free trial first there. Elsewhere it is the pw_default A/B test.
      const wantTrial = monthly && monthly.trial && (ctx === 'hearts' || variant('pw_default', 'pass90') === 'trial');
      let pick = wantTrial ? 'monthly' : plans.some(p => p.id === 'pass90') ? 'pass90' : plans[0] && plans[0].id;
      let seats = 5;
      const box = o.querySelector('.pro-plans'), buy = o.querySelector('[data-pro-buy]'), terms = o.querySelector('.pro-terms');
      const sub = p => p.id === 'pass90' && p.days ? fmt(t('per_day'), money(Math.round(p.amount / p.days), p.currency))
        : p.id === 'lifetime' ? t('life_note') : p.id === 'team' ? t('team_short') : '';
      const draw = () => {
        box.innerHTML = plans.map(p => `<button role="radio" aria-checked="${p.id === pick}" class="pro-plan${p.id === pick ? ' on' : ''}" data-plan="${p.id}"><b>${t(p.id)}</b>${p.trial ? `<span class="pro-pill">${esc(fmt(t('trial_badge'), p.trial))}</span>` : p.id === 'pass90' ? `<span class="pro-best">${t('best')}</span>` : ''}${sub(p) ? `<span class="muted small">${esc(sub(p))}</span>` : ''}<span class="pro-price">${money(p.amount, p.currency)} <small>${p.interval === 'year' ? t('per_seat') : p.interval ? t('per_month') : t('once')}</small></span></button>`).join('')
          + (pick === 'team' ? `<label class="pro-seats">${t('seats')} <input id="pro-seats" type="number" inputmode="numeric" min="2" max="500" value="${seats}"></label>` : '');
        const si = box.querySelector('#pro-seats'); if (si) si.addEventListener('input', () => { seats = Math.min(500, Math.max(2, Math.floor(+si.value) || 2)); });
        const p = plans.find(x => x.id === pick);
        // The button and the line under it always say exactly what happens and when money is taken.
        buy.textContent = p && p.trial ? fmt(t('start_trial'), p.trial) : t('buy');
        terms.textContent = p && p.trial ? fmt(t('trial_terms'), day(Date.now() + p.trial * 864e5), money(p.amount, p.currency)) : '';
        terms.hidden = !terms.textContent;
      };
      draw();
      box.addEventListener('click', e => { const b = e.target.closest('[data-plan]'); if (b && b.dataset.plan !== pick) { pick = b.dataset.plan; draw(); if (host.sfx) host.sfx('tap'); } });
      buy.disabled = !pick;
      buy.addEventListener('click', async () => {
        buy.disabled = true; note(t('wait'));
        try { const j = await api('/checkout', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ plan: pick, seats, lang: L, course: localStorage.getItem('aiio-course') || 'aiio', trial: true }) }); goal('checkout'); await AB_FLUSH(); location.href = j.url; }
        catch (e) { buy.disabled = false; note(t('fail')); }
      });
    } catch (e) { o.querySelector('.pro-plans').textContent = t('fail'); }
    o.querySelector('[data-pro-key]').addEventListener('click', async () => {
      const k = o.querySelector('#pro-key-in').value.trim();
      if (!k) return;
      try { if (await check(k)) { close(); done(t('thanks')); } else note(t('bad_key')); } catch (e) { note(t('fail')); }
    });
  }

  // Gentle offers at good moments, never in the middle of a question. At most one every 3 days, none on the first day,
  // a week of quiet after "Not now". Whether learners see them at all is an A/B test (pw_nudge).
  const NKEY = 'aiio-pro-nudge';
  const nload = () => { try { return JSON.parse(localStorage.getItem(NKEY)) || {}; } catch (e) { return {}; } };
  const nsave = v => { try { localStorage.setItem(NKEY, JSON.stringify(v)); } catch (e) {} };
  function moment(kind, data) {
    if (!API || NATIVE || active() || document.getElementById('pro-sheet') || document.getElementById('pro-nudge')) return false;
    const ctx = kind === 'lesson' && [5, 15, 30, 60].includes(data) ? 'lesson' : kind === 'exam' && data ? (data.pass ? 'exam_pass' : 'exam_fail') : null;
    if (!ctx) return false;
    const ns = nload(), now = Date.now();
    let first = ns.first; try { if (typeof AB !== 'undefined' && AB.state.first) first = Math.min(first || Infinity, AB.state.first); } catch (e) {}
    if (!first) { ns.first = first = now; nsave(ns); }
    if (now - first < 864e5 || now < (ns.snooze || 0) || now - (ns.last || 0) < 3 * 864e5) return false;
    if (variant('pw_nudge', 'off') !== 'on') return false;
    ns.last = now; nsave(ns);
    setTimeout(() => nudge(ctx, typeof data === 'number' ? data : ''), 1400);
    return true;
  }
  function nudge(ctx, n) {
    if (document.getElementById('pro-sheet')) return;
    goal('nudge');
    const d = document.createElement('div');
    d.id = 'pro-nudge'; d.setAttribute('role', 'status');
    d.innerHTML = `<span class="ic" aria-hidden="true">${ctx === 'exam_pass' ? '🏆' : '★'}</span><b>${esc(fmt(t('ctx_' + ctx), n))}</b><p>${t('ctx_' + ctx + '_s')}</p><div class="row"><button class="btn sm dark" data-nudge-no>${t('later')}</button><button class="btn sm" data-nudge-yes>${t('see_pro')}</button></div>`;
    const gone = () => { clearTimeout(timer); d.remove(); };
    const timer = setTimeout(gone, 15000);
    d.addEventListener('click', e => {
      if (e.target.closest('[data-nudge-yes]')) { gone(); open(ctx, n); }
      else if (e.target.closest('[data-nudge-no]')) { gone(); const ns = nload(); ns.snooze = Date.now() + 7 * 864e5; nsave(ns); }
    });
    document.body.appendChild(d);
  }
  // A quiet Pro option inside screens where it truly helps (the empty heart bar).
  const inline = kind => (API && !NATIVE && !active() && kind === 'hearts' ? `<button class="btn" data-pro-open="hearts">★ ${t('inline_hearts')}</button>` : '');

  function openKeyOnly() {
    const o = sheet(`<h2>${t('title')}</h2><p class="muted">${t('have_key')}</p>
      <input id="pro-key-in" class="pro-key-in" autocomplete="off" spellcheck="false" placeholder="${t('key_ph')}"><button class="btn" data-pro-key>${t('apply')}</button>
      <p class="pro-note muted small" aria-live="polite"></p><button class="btn dark" data-pro-close>${t('later')}</button>`);
    o.querySelector('[data-pro-key]').addEventListener('click', async () => {
      const k = o.querySelector('#pro-key-in').value.trim();
      if (!k) return;
      try { if (await check(k)) { close(); done(t('thanks')); } else note(t('bad_key')); } catch (e) { note(t('fail')); }
    });
  }

  function openActive() {
    const until = st.until ? new Date(st.until * 1000).toLocaleDateString(typeof LOCALE === 'string' ? LOCALE : undefined) : null;
    const o = sheet(`<h2>${t('active')}</h2><p class="muted">${esc(t(st.plan))} · ${st.trial && st.until ? esc(fmt(t('trial_on'), day(st.until * 1000))) : until ? t('until') + ' ' + esc(until) : t('forever')}</p>
      ${st.trial && st.until ? `<p class="small">${esc(fmt(t('trial_cancel'), day(st.until * 1000)))}</p>` : ''}
      ${st.role === 'admin' ? `<div class="pro-team"><h3>${t('team_admin')}</h3><p class="muted small pro-used"></p><div class="pro-row2"><input id="pro-name" maxlength="40" placeholder="${t('name_ph')}"><button class="btn sm" data-pro-issue>${t('issue')}</button></div><div class="pro-newkey" hidden></div><ul class="pro-members"></ul></div>` : ''}
      ${!NATIVE && (st.plan === 'monthly' || st.plan === 'team') ? `<button class="btn" data-pro-portal>${t('manage')}</button>` : ''}
      <button class="btn dark" data-pro-copy>${t('copy')}</button><p class="pro-note muted small" aria-live="polite"></p>
      <button class="btn dark" data-pro-close>${t('later')}</button>`);
    o.querySelector('[data-pro-copy]').addEventListener('click', () => { (navigator.clipboard ? navigator.clipboard.writeText(st.token) : Promise.reject()).then(() => note(t('copied')), () => note(st.token)); });
    if (st.role === 'admin') team(o);
    const p = o.querySelector('[data-pro-portal]');
    if (p) p.addEventListener('click', async () => { try { const j = await api('/portal', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ token: st.token }) }); location.href = j.url; } catch (e) { note(t('fail')); } });
  }

  // Team admin: seats in use, create a key for an employee, revoke one. Names live only on this device.
  function team(o) {
    const post = (path, body) => api(path, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(Object.assign({ token: st.token }, body)) });
    const draw = v => {
      o.querySelector('.pro-used').textContent = fmt(t('used'), v.used, v.seats);
      const off = new Set(v.revoked);
      o.querySelector('.pro-members').innerHTML = (st.members || []).filter(m => !off.has(m.seat)).map(m => `<li><span>${esc(m.label || '#' + m.seat)}</span><button class="btn sm dark" data-pro-revoke="${m.seat}">${t('revoke')}</button></li>`).join('');
    };
    post('/team').then(draw, () => note(t('fail')));
    o.addEventListener('click', async e => {
      const rv = e.target.closest('[data-pro-revoke]');
      if (rv) { try { draw(await post('/team/revoke', { seat: +rv.dataset.proRevoke })); } catch (err) { note(t('fail')); } return; }
      if (!e.target.closest('[data-pro-issue]')) return;
      const label = o.querySelector('#pro-name').value.trim();
      try {
        const j = await post('/team/seat', { label });
        st.members = (st.members || []).concat({ seat: j.seat, label: j.label }); store(st);
        const box = o.querySelector('.pro-newkey'); box.hidden = false;
        box.innerHTML = `<p class="small">${esc(fmt(t('member_key'), j.label || '#' + j.seat))}</p><textarea readonly rows="3"></textarea>`;
        box.querySelector('textarea').value = j.token; box.querySelector('textarea').select();
        o.querySelector('#pro-name').value = '';
        draw(j);
      } catch (err) { note(err.code === 'seats_full' ? t('full') : t('fail')); }
    });
  }

  function done(msg) {
    if (host.refresh) host.refresh();
    if (msg !== t('thanks')) { if (host.toast) host.toast(msg); return; }
    goal('pro');
    if (host.sfx) host.sfx('done');
    if (host.confetti) host.confetti();
    sheet(`<div class="pro-star" aria-hidden="true">★</div><h2 style="text-align:center">${t('welcome')}</h2>
      ${st.trial ? `<p class="muted" style="text-align:center">${t('welcome_trial')}</p>` : ''}<p class="muted">${t('welcome_s')}</p>
      <ul class="pro-feats">${['f1', 'f2', 'f3', 'f4'].map(k => `<li>${t(k)}</li>`).join('')}</ul>
      <button class="btn" data-pro-close>${t('go')}</button>`);
  }

  function profileCard() {
    if (!API) return '';
    const on = active();
    return `<button class="prac pro-row" data-pro-open style="margin-bottom:12px;width:100%"><span class="ic" style="background:var(--green)">★</span><span><h3>${on ? t('active') : t('title')}</h3><span class="muted small">${on ? (st.trial && st.until ? esc(fmt(t('trial_on'), day(st.until * 1000))) : esc(t(st.plan))) : t('sub')}</span></span><span></span></button>`;
  }

  // Back from Stripe Checkout (?pro_session=cs_...), or a #pro link (from the MCP server's upgradeUrl).
  async function boot() {
    document.addEventListener('click', e => { const b = e.target.closest('[data-pro-open]'); if (b) { e.preventDefault(); open(b.dataset.proOpen || undefined); } });
    if (!API) return;
    const q = new URLSearchParams(location.search);
    const sid = q.get('pro_session');
    if (sid) {
      history.replaceState(null, '', location.pathname);
      for (let i = 0; i < 5; i++) {
        try {
          const j = await api('/claim?session_id=' + encodeURIComponent(sid));
          st = { token: j.token, pro: j.pro, plan: j.plan, role: j.role, until: j.until, trial: !!j.trial, checked: Date.now() }; store(st);
          if (j.trial) goal('trial');
          return done(t('thanks'));
        } catch (e) { if (e.status !== 402) break; await new Promise(r => setTimeout(r, 1500)); }
      }
      return note(t('fail'));
    }
    if (location.hash === '#pro') { history.replaceState(null, '', location.pathname); setTimeout(() => open(), 300); }
    if (st.token && navigator.onLine !== false && Date.now() - (st.checked || 0) > RECHECK) check(st.token).catch(() => {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();

  return { native: NATIVE, attach: h => { host = h || {}; }, has, open, moment, inline, profileCard, active, get state() { return Object.assign({}, st); }, get enabled() { return !!API; } };
})();
