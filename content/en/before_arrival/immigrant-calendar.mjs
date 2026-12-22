export default {
  editorialVoice: 'hackportugal',
  id: 'immigrant-calendar',
  categoryId: 'before_arrival',
  title: 'Immigrant calendar — what to do month by month after arrival',
  tldr: 'A month-by-month checklist for your first 24 months in Portugal. Month 1 (NIF, bank account, rental contract); Month 2 (NISS, registration at the Junta de Freguesia, SNS user number); Months 2–4 (apply to AIMA for a residence permit, pay the AIMA fee, check status via residence-permit online); Months 4–9 (issue of título de residência); Year 1 (IRS return by 30 June, address check, insurance); Year 2 (renew residence permit 60 days before expiry, resubmit address in Finanças).\n\nAfter five years with a temporary residence permit, check the conditions for permanent residence. Citizenship has separate residence requirements.\n\nEach step links to a detailed guide in the app.',
  tags: ['calendar', 'checklist', 'relocation', 'onboarding'],
  estimatedReadMinutes: 9,
  steps: [
    {
      id: 'month-1',
      title: 'Month 1 — critical basic steps',
      content: [
        { kind: 'paragraph', text: 'The first 30 days — priority: obtain a NIF and open a bank account. WITHOUT a NIF you will not sign a rental contract, buy a travel pass, or register a SIM card. In parallel — move in, sign the rental contract (it must be registered with Finanças — this is a basic requirement for the following steps).' },
        { kind: 'checklist', items: [
          '🆔 Day 1–7: Obtain a NIF (Número de Identificação Fiscal). For CPLP — free at Finanças with passport + residential address. For third-country nationals — a tax representative is needed (~€80–150) or a CPLP-CV friend. See the guide “NIF for third-country nationals”.',
          '🏠 Day 1–14: Sign a long-term rental contract (minimum 1 year). The landlord MUST register it with Finanças (recibo eletrónico) — otherwise you have no “morada fiscal”. See “Rental contract”.',
          '🏦 Day 1–14: Open a bank account (ActivoBank/Best/Millennium). You need: passport + NIF + address (utility bill or rental contract). You will have to go to a branch in person. See “Banks compared”.',
          '📱 Day 7–14: Buy a local SIM (MEO, NOS, Vodafone) — for activations (Chave Móvel Digital, MB WAY, bank push notifications). It will be registered to your passport + NIF.',
          '🗺️ Day 14–30: Register an “atestado de residência” at the Junta de Freguesia (free, takes 10 minutes). You will need it for many subsequent steps.'
        ]},
        { kind: 'warning', text: 'Do NOT leave everything until “the last day of the Schengen 90 days”. Applying for a residence permit requires that you already have a NIF, NISS, bank account and address. If you are on a D visa — you have only 4 months to register with AIMA from the date of entry.' }
      ]
    },
    {
      id: 'month-2',
      title: 'Month 2 — social security and health',
      content: [
        { kind: 'checklist', items: [
          '👤 NISS (Número de Identificação de Segurança Social): obtain it via Segurança Social Direta online (if you have Chave Móvel Digital) or in person. Free. Without a NISS — you cannot work, and you cannot obtain SNS (free healthcare). See “NISS”.',
          '🏥 SNS user number: with NISS — register at the health centre (centro de saúde) for your residential address. You will receive a “número de utente” — the key to a free doctor, prescriptions, and hospitals. See “SNS utente”.',
          '🔑 Chave Móvel Digital: set it up via the SNS24 app or in person at Loja do Cidadão. This is the “Portuguese government services login” — a single digital key for AIMA, Finanças, ePortugal. It will save you dozens of hours.',
          '📧 e-Balcão Finanças: activate your account at portaldasfinancas.gov.pt. With Chave Móvel Digital this takes 5 minutes. Through it — IRS return, certidões, everything.',
          '📨 Sign up for CTT electronic notification: so that AIMA/Finanças/the bank can notify you without paper letters'
        ]}
      ]
    },
    {
      id: 'month-2-4',
      title: 'Months 2–4 — applying to AIMA for a residence permit',
      content: [
        { kind: 'paragraph', text: 'Since 2024-2025, AIMA has fully moved to online submission via aima.gov.pt and Portal SAPA for most residence permit types. There is no in-person appointment for submission (only final biometrics after approval).' },
        { kind: 'checklist', items: [
          '📝 Prepare the dossier: passport, D visa (if applicable), NIF, NISS, rental contract + registration with Finanças, bank statement (3 months), criminal record certificate from the country of citizenship (apostille + translation), proof of income/study (depends on residence permit type)',
          '💶 Pay the AIMA fee: since 1 March 2026, for most residence permit types (D1-D9) this is €133 for reception and analysis + €307.20 for the grant (about €440 in total), via Multibanco reference. Fees are indexed annually — check the current table at aima.gov.pt',
          '📤 Submit online at aima.gov.pt with Chave Móvel Digital. See the guide “AIMA online 2026”',
          '⏱️ Waiting for a decision: 30–90 days (by law — 90 days, in practice 60–180 days in 2026)',
          '📅 Biometrics appointment (after approval): automatic date offer in your personal account',
          '⚠️ If AIMA is silent for >90 days: submit a reclamação to the Provedoria de Justiça (free), then — action in the Tribunal Administrativo'
        ]},
        { kind: 'warning', text: 'If you have a D visa (type D7, D8, D2 etc.), you MUST register with AIMA within 4 months of the day of entry. Otherwise the visa “expires” and a new one is needed.' }
      ]
    },
    {
      id: 'month-4-9',
      title: 'Months 4–9 — issue of the título de residência',
      content: [
        { kind: 'checklist', items: [
          '✅ Receive a positive AIMA decision (letter + account)',
          '📸 Provide biometrics at an AIMA office (15 minutes — fingerprints and photo)',
          '📬 After ~30–60 days — receive the título de residência (physical card) by CTT post (registo) or in person at AIMA',
          '💳 Register the residence permit card with the bank (replace “temporary” status with “resident”)',
          '🚗 If you have a car from abroad — start the import + matrícula portuguesa process (see the guide “Car import from EU”)',
          '📋 Update your address in Finanças, Segurança Social (if your housing has changed)'
        ]}
      ]
    },
    {
      id: 'year-1',
      title: 'Year 1 — taxes and insurance',
      content: [
        { kind: 'checklist', items: [
          '📅 April–June of the following year: submit IRS (Modelo 3) for the previous calendar year. Deadline: 1 April – 30 June. Most people — via portaldasfinancas.gov.pt, auto-filled. See “IRS filing”.',
          '💰 If you work with recibos verdes: submitting IRS is mandatory from the first year, even if you earned nothing — otherwise a fine',
          '🚨 Anexo J declaration (foreign accounts and income): if you have accounts abroad — mandatory',
          '🏠 Renew rental insurance (seguro multirisco) — required by law, ~€50–150/year',
          '🏥 If you have a car — renew seguro automóvel (minimum — responsabilidade civil)',
          '📋 Check the expiry date of the residence permit — most D visas give 2 years, then renewal for 3 years',
          '🎓 If you are studying — renew your D4 student residence permit before the end of the academic year'
        ]},
        { kind: 'warning', text: 'IRS, IUC (car tax) and IMI (property tax) — the three main taxes. All three have automatic notifications via portaldasfinancas + e-Balcão. Enable push notifications in your bank app for the Multibanco network — you will see all charges.' }
      ]
    },
    {
      id: 'year-2',
      title: 'Year 2 — residence permit renewal',
      content: [
        { kind: 'checklist', items: [
          '📅 60 days before the residence permit expires: apply for renewal via aima.gov.pt',
          '📋 Documents: the same as for the first application + proof of income (IRS for the past 2 years)',
          '💶 Fee: the same as the first issue (since 1 March 2026 — €133 reception + €307.20 renewal)',
          '⏱️ If your residence permit has expired and there is no decision yet: the right of residence does not lapse for 6 months after the card expiry date (Article 63 of Decreto Regulamentar n.º 84/2007) — but only if you have ALREADY submitted the renewal request. Carry your expired residence permit + the receipt proving the renewal request with you',
          '🇵🇹 Year 2+ — a great time to start actively learning Portuguese (A2 is later needed for citizenship, and useful for permanent residence permit)',
          '🎓 Enrol in free PLA (Português Língua de Acolhimento) courses at a school or online — see “Learn Portuguese”'
        ]}
      ]
    },
    {
      id: 'years-3-4',
      title: 'Years 3–4 — stabilisation',
      content: [
        { kind: 'checklist', items: [
          '🏠 If you plan to buy a home — this is the year for financial planning (Mortgage foreigners, IMT, Stamp duty)',
          '💼 If you are officially employed — check that Segurança Social contributions are being paid (via ssdireta.seg-social.pt)',
          '👨‍👩‍👧 If you have family — consider Reagrupamento Familiar (D6 family reunification) for parents/children remaining abroad',
          '🌐 Portuguese A2 certificate — take CIPLE in advance (needed for citizenship). See “CIPLE A2 exam”',
          '📊 Tax regime for new residents: NHR has been closed to new applications since 2024; it has been replaced by IFICI (Incentivo Fiscal à Investigação Científica e Inovação) with a narrower list of eligible professions. Check eligibility for IFICI with Finanças/ATA in the first years of residency'
        ]}
      ]
    },
    {
      id: 'year-5',
      title: 'After five years with a temporary residence permit',
      content: [
        { kind: 'paragraph', text: 'If you have held a temporary residence permit for at least five years, check the conditions for permanent residence under Article 80, including proof of basic Portuguese. Since 19 May 2026, ordinary naturalisation requires seven years of legal residence for nationals of countries where Portuguese is an official language and for EU citizens, and ten years for other nationals. Applications already pending when the law took effect follow the previous rules.' },
        { kind: 'checklist', items: [
          'If you need an AIMA certificate of residence time (certidão de contagem do tempo de residência) for a citizenship application, request it through the dedicated portal. Check with IRN which conditions and documents apply to your application.',
          'If your child was born in Portugal, see the guide to citizenship by origin for the conditions that apply.'
        ]},
        { kind: 'link', text: 'Request a residence-time certificate from AIMA', url: 'https://certidao.aima.gov.pt/' }
      ]
    },
    {
      id: 'continuous',
      title: 'What to do continuously',
      content: [
        { kind: 'checklist', items: [
          '📋 Once a year: check the validity of your residence permit, passport, driving licence',
          '🏥 Once a year: visit your family doctor (medicina geral familiar) for a check-up — free via SNS',
          '💉 Flu vaccination in autumn (October-November) — free at the health centre',
          '📊 Every 5 years: chest X-ray + general medical check',
          '🚗 Every 2 years for cars <8 years old, annually for cars >8 years old: roadworthiness inspection (inspeção IPO) — see “IPO inspection”',
          '🎂 Every 5 years (for CC after age 25): renew Cartão de Cidadão (for Portuguese citizens after naturalisation)'
        ]}
      ]
    }
  ],
  sources: [
    { title: 'AIMA — serviço online para pedidos de certidão de contagem do tempo de residência', url: 'https://aima.gov.pt/pt/noticias/aima-disponibiliza-novo-servico-exclusivamente-online-para-pedidos-de-certidao-de-contagem-do-tempo-de-residencia', kind: 'official', language: 'pt', lastRetrieved: '2026-12-22' },
    { title: 'AIMA — Autorização de Residência Permanente (artigo 80.º)', url: 'https://aima.gov.pt/pt/viver/autorizacao-de-residencia-permanente-art-80-o', kind: 'official', language: 'pt', lastRetrieved: '2026-12-22' },
    { title: 'Diário da República — Lei Orgânica n.º 1/2026, de 18 de maio', url: 'https://diariodarepublica.pt/dr/detalhe/lei-organica/1-2026-1123539996', kind: 'official', language: 'pt', lastRetrieved: '2026-12-22' },
    { title: 'AIMA — overview of procedures and timeframes (official website)', url: 'https://aima.gov.pt/', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' },
    { title: 'Portal das Finanças — taxpayer obligations', url: 'https://www.portaldasfinancas.gov.pt/', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' },
    { title: 'Segurança Social — How to obtain NISS', url: 'https://www.seg-social.pt/', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' },
    { title: 'SNS — How to obtain a número de utente (SNS24)', url: 'https://www.sns24.gov.pt/', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' },
    { title: 'ePortugal / AMA — Chave Móvel Digital', url: 'https://www.gov.pt/cidadaos/-/chave-movel-digital', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' },
    { title: 'IRN — Nationality applications', url: 'https://justica.gov.pt/Servicos/Submeter-pedido-de-nacionalidade', kind: 'official', language: 'pt', lastRetrieved: '2026-05-17' }
  ],
  lastVerified: '2026-05-31',
  verifyIntervalDays: 180,
  recentlyChangedAt: '2026-12-22',
  changeSummary: 'Clarified the residence periods for permanent residence and citizenship and linked to the AIMA certificate service for citizenship applications.'
}
