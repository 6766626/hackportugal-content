export default {
  editorialVoice: 'hackportugal',
  id: 'immigrant-calendar',
  categoryId: 'before_arrival',
  title: 'Календарь иммигранта — что делать по месяцам после приезда',
  tldr: 'Чек-лист по месяцам для первых 24 месяцев в Португалии. Месяц 1 (NIF, банковский счёт, контракт аренды); Месяц 2 (NISS, регистрация в junta de freguesia, утенте SNS); Месяцы 2–4 (подача в AIMA на ВНЖ, оплата таксы AIMA, проверка статуса через ВНЖ-онлайн); Месяцы 4–9 (выдача título de residência); Год 1 (декларация IRS до 30 июня, проверка адреса, страховки); Год 2 (продление ВНЖ за 60 дней до истечения, обновление адреса в Finanças)\.\n\nПосле пяти лет с временным ВНЖ можно проверить условия получения постоянного ВНЖ. Для гражданства действуют отдельные сроки.\n\nКаждый шаг ссылается на детальный гайд в приложении.',
  tags: ['календарь', 'чек-лист', 'переезд', 'onboarding'],
  estimatedReadMinutes: 9,
  steps: [
    {
      id: 'month-1',
      title: 'Месяц 1 — критические базовые шаги',
      content: [
        { kind: 'paragraph', text: 'Первые 30 дней — приоритет: получить NIF и открыть банковский счёт. БЕЗ NIF вы не подпишете аренду, не купите проездной, не зарегистрируете SIM-карту. Параллельно — заселяйтесь, подписывайте контракт аренды (обязательно с регистрацией в Finanças — это базовое условие для последующих шагов).' },
        { kind: 'checklist', items: [
          '🆔 День 1–7: Получить NIF (Número de Identificação Fiscal). Для CPLP — бесплатно в Finanças с паспортом + жилым адресом. Для третьих стран — нужен налоговый представитель (~80–150 €) или CPLP-CV friend. См. гайд «NIF для граждан третьих стран».',
          '🏠 День 1–14: Подписать долгосрочный контракт аренды (mínimo 1 год). ОБЯЗАТЕЛЬНО хозяин должен зарегистрировать его в Finanças (recibo eletrónico) — иначе у вас нет «morada fiscal». См. «Rental contract».',
          '🏦 День 1–14: Открыть банковский счёт (ActivoBank/Best/Millennium). Нужно: паспорт + NIF + морада (счёт за коммуналку или контракт аренды). Придётся идти в отделение лично. См. «Banks compared».',
          '📱 День 7–14: Купить местную SIM (MEO, NOS, Vodafone) — для активаций (Chave Móvel, MB Way, банковские push). Регистрируется на ваш паспорт + NIF.',
          '🗺️ День 14–30: Зарегистрировать «atestado de residência» в junta de freguesia (бесплатно, занимает 10 минут). Понадобится для многих последующих шагов.'
        ]},
        { kind: 'warning', text: 'НЕ оставляйте всё на «последний день шенгенских 90 дней». Подача на ВНЖ требует уже наличия NIF, NISS, банка и адреса. Если вы по визе D — у вас есть только 4 месяца на регистрацию в AIMA с момента въезда.' }
      ]
    },
    {
      id: 'month-2',
      title: 'Месяц 2 — социальная безопасность и здоровье',
      content: [
        { kind: 'checklist', items: [
          '👤 NISS (Número de Identificação de Segurança Social): получить в Segurança Social Direta онлайн (если есть Chave Móvel) или лично. Бесплатно. Без NISS — нельзя работать, нельзя получить SNS (бесплатное здравоохранение). См. «NISS».',
          '🏥 Утенте SNS: с NISS — записаться в центр здоровья (centro de saúde) по адресу проживания. Получите «número de utente» — ключ к бесплатному врачу, рецептам, госпиталям. См. «SNS utente».',
          '🔑 Chave Móvel Digital: настройте через SNS24-app или лично в Loja do Cidadão. Это «португальский Госуслуги» — единый цифровой ключ для AIMA, Finanças, ePortugal. Сэкономит вам десятки часов.',
          '📧 e-Balcão Finanças: активировать кабинет на portaldasfinancas.gov.pt. С Chave Móvel это занимает 5 минут. Через него — декларация IRS, certidões, всё.',
          '📨 Подписаться на CTT электронное уведомление: чтобы AIMA/Finanças/банк могли вас уведомлять не бумажными письмами'
        ]}
      ]
    },
    {
      id: 'month-2-4',
      title: 'Месяцы 2–4 — подача в AIMA на ВНЖ',
      content: [
        { kind: 'paragraph', text: 'С 2024-2025 года AIMA полностью перешла на онлайн-подачу через aima.gov.pt и Portal SAPA для большинства типов ВНЖ. Очной встречи на подачу — нет (только финальная биометрия после одобрения).' },
        { kind: 'checklist', items: [
          '📝 Подготовить досье: паспорт, виза D (если применимо), NIF, NISS, контракт аренды + регистрация в Finanças, банковская выписка (3 мес), справка о несудимости из страны гражданства (apostille + перевод), доказательство дохода/учёбы (зависит от типа ВНЖ)',
          '💶 Оплатить таксу AIMA: с 1 марта 2026 для большинства типов ВНЖ (D1-D9) это 133 € за приём и рассмотрение + 307,20 € за выдачу (итого ~440 €), Multibanco-reference. Тарифы ежегодно индексируются — проверяйте актуальную таблицу на aima.gov.pt',
          '📤 Подать онлайн на aima.gov.pt с Chave Móvel. См. гайд «AIMA online 2026»',
          '⏱️ Ожидание решения: 30–90 дней (по закону — 90 дней, на практике 60–180 дней в 2026)',
          '📅 Запись на биометрию (после одобрения): автоматическое предложение даты в личном кабинете',
          '⚠️ Если AIMA молчит >90 дней: подача reclamação в Provedoria de Justiça (бесплатно), затем — действие в Tribunal Administrativo'
        ]},
        { kind: 'warning', text: 'Если у вас виза D (тип D7, D8, D2 и т. п.), вы ДОЛЖНЫ зарегистрироваться в AIMA в течение 4 месяцев с дня въезда. Иначе виза «гаснет» и нужна новая.' }
      ]
    },
    {
      id: 'month-4-9',
      title: 'Месяцы 4–9 — выдача título de residência',
      content: [
        { kind: 'checklist', items: [
          '✅ Получить положительное решение AIMA (письмо + кабинет)',
          '📸 Сдать биометрию в AIMA-отделении (15 минут — отпечатки и фото)',
          '📬 Через ~30–60 дней — получение título de residência (физическая карточка) по почте CTT (registo) или в AIMA лично',
          '💳 Регистрация ВНЖ-карточки в банке (заменить «временный» статус на «резидент»)',
          '🚗 Если есть автомобиль из-за границы — начать процесс import + matrícula portuguesa (см. гайд «Car import from EU»)',
          '📋 Обновить адрес в Finanças, Segurança Social (если поменялось жильё)'
        ]}
      ]
    },
    {
      id: 'year-1',
      title: 'Год 1 — налоги и страховки',
      content: [
        { kind: 'checklist', items: [
          '📅 Апрель–июнь следующего года: подача IRS (Modelo 3) за предыдущий календарный год. Срок: 1 апреля – 30 июня. Большинство — через portaldasfinancas.gov.pt, авто-заполнено. См. «IRS filing».',
          '💰 Если работаете по recibos verdes: подача IRS обязательна с первого года, даже если ничего не заработали — иначе штраф',
          '🚨 Декларация anexo J (заграничные счета и доходы): если есть счета за рубежом — обязательно',
          '🏠 Перерегистрировать страховку аренды (seguro multirisco) — обязательна по закону, ~50–150 €/год',
          '🏥 Если есть машина — продлить seguro automóvel (минимум — responsabilidade civil)',
          '📋 Проверить срок действия ВНЖ — большинство D-виз дают карту на 2 года, потом продление на 3 года',
          '🎓 Если учитесь — продлить D4 student-ВНЖ перед окончанием учебного года'
        ]},
        { kind: 'warning', text: 'IRS, IUC (налог на машину) и IMI (налог на имущество) — три главных налога. Все три имеют автоматические уведомления через portaldasfinancas + e-Balcão. Подключите push-уведомления в приложении банка к Multibanco-сетке — увидите все начисления.' }
      ]
    },
    {
      id: 'year-2',
      title: 'Год 2 — продление ВНЖ',
      content: [
        { kind: 'checklist', items: [
          '📅 За 60 дней до истечения ВНЖ: подача на продление через aima.gov.pt',
          '📋 Документы: те же, что для первой подачи + comprovativo доходов (IRS за прошедшие 2 года)',
          '💶 Такса: продление стоит столько же, что и первичная выдача (с 1 марта 2026 — 133 € приём + 307,20 € продление)',
          '⏱️ Если ВНЖ истёк, а решения по продлению ещё нет: право на проживание не прекращается в течение 6 месяцев после окончания срока действия карты (ст. 63 Decreto Regulamentar n.º 84/2007) — но только если вы УЖЕ подали запрос на продление. Носите с собой истёкший ВНЖ + квитанцию о поданном запросе на продление',
          '🇵🇹 Год 2+ — отличное время начать активно учить португальский (для гражданства потом нужен A2, для постоянного ВНЖ полезно)',
          '🎓 Записаться на бесплатные курсы PLA (Português Língua de Acolhimento) в школе или онлайн — см. «Learn Portuguese»'
        ]}
      ]
    },
    {
      id: 'years-3-4',
      title: 'Годы 3–4 — стабилизация',
      content: [
        { kind: 'checklist', items: [
          '🏠 Если планируете покупку жилья — это год для финансового планирования (Mortgage foreigners, IMT, Stamp duty)',
          '💼 Если работаете официально — проверьте, что Segurança Social отчисления идут (через ssdireta.seg-social.pt)',
          '👨‍👩‍👧 Если семья — рассмотрите воссоединение (D6 family reunification) для родителей/детей оставшихся за рубежом',
          '🌐 Сертификат A2 португальского — сдайте CIPLE заранее (нужен для гражданства). См. «CIPLE A2 exam»',
          '📊 Налоговый режим для новых резидентов: NHR закрыт для новых заявлений с 2024 года, его заменил IFICI (Incentivo Fiscal à Investigação Científica e Inovação) с более узким перечнем подходящих профессий. Проверьте право на IFICI в Finanças/ATA в первые годы резидентства'
        ]}
      ]
    },
    {
      id: 'year-5',
      title: 'После пяти лет с временным ВНЖ',
      content: [
        { kind: 'paragraph', text: 'Если у вас не менее пяти лет временного ВНЖ, проверьте условия постоянного ВНЖ по статье 80, включая подтверждение базового португальского. При обычной натурализации с 19 мая 2026 года требуется семь лет легального проживания для граждан стран с португальским официальным языком и стран ЕС, десять лет для граждан остальных стран. Для дел, уже находившихся на рассмотрении к вступлению закона в силу, действует прежняя редакция.' },
        { kind: 'checklist', items: [
          'Если для дела о гражданстве нужна справка AIMA о сроке проживания (certidão de contagem do tempo de residência), закажите её на специальном портале. Условия и документы для вашей процедуры проверьте в IRN.',
          'Если ребёнок родился в Португалии, проверьте отдельные условия в гайде о гражданстве по происхождению.'
        ]},
        { kind: 'link', text: 'Запросить справку о сроке проживания в AIMA', url: 'https://certidao.aima.gov.pt/' }
      ]
    },
    {
      id: 'continuous',
      title: 'Что делать постоянно',
      content: [
        { kind: 'checklist', items: [
          '📋 Раз в год: проверить срок действия ВНЖ, паспорта, водительских прав',
          '🏥 Раз в год: посетить семейного врача (medicina geral familiar) для check-up — бесплатно через SNS',
          '💉 Гриппозная прививка осенью (octobre-ноябрь) — бесплатно в центре здоровья',
          '📊 Раз в 5 лет: рентген груди + общий medical check',
          '🚗 Каждые 2 года для машин <8 лет, ежегодно для машин >8 лет: техосмотр (inspeção IPO) — см. «IPO inspection»',
          '🎂 Раз в 5 лет (для CC после 25 лет): продление Cartão de Cidadão (для португальских граждан после натурализации)'
        ]}
      ]
    }
  ],
  sources: [
    { title: 'AIMA — serviço online para pedidos de certidão de contagem do tempo de residência', url: 'https://aima.gov.pt/pt/noticias/aima-disponibiliza-novo-servico-exclusivamente-online-para-pedidos-de-certidao-de-contagem-do-tempo-de-residencia', kind: 'official', language: 'pt', lastRetrieved: '2026-12-22' },
    { title: 'AIMA — Autorização de Residência Permanente (artigo 80.º)', url: 'https://aima.gov.pt/pt/viver/autorizacao-de-residencia-permanente-art-80-o', kind: 'official', language: 'pt', lastRetrieved: '2026-12-22' },
    { title: 'Diário da República — Lei Orgânica n.º 1/2026, de 18 de maio', url: 'https://diariodarepublica.pt/dr/detalhe/lei-organica/1-2026-1123539996', kind: 'official', language: 'pt', lastRetrieved: '2026-12-22' },
    { title: 'AIMA — обзор процедур и сроков (официальный сайт)', url: 'https://aima.gov.pt/', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' },
    { title: 'Portal das Finanças — обязательства налогоплательщика', url: 'https://www.portaldasfinancas.gov.pt/', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' },
    { title: 'Segurança Social — Como obter NISS', url: 'https://www.seg-social.pt/', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' },
    { title: 'SNS — Como obter número de utente (SNS24)', url: 'https://www.sns24.gov.pt/', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' },
    { title: 'ePortugal / AMA — Chave Móvel Digital', url: 'https://www.gov.pt/cidadaos/-/chave-movel-digital', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' },
    { title: 'IRN — Pedidos de nacionalidade', url: 'https://justica.gov.pt/Servicos/Submeter-pedido-de-nacionalidade', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' }
  ],
  lastVerified: '2026-05-31',
  verifyIntervalDays: 180,
  recentlyChangedAt: '2026-12-22',
  changeSummary: 'Уточнены сроки для ПМЖ и гражданства и добавлена ссылка на справку AIMA для дел о гражданстве.'
}
