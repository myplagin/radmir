// Karacikov Tools v11.1 — Полные дефолтные пресеты наказаний, каптов, шаблонов и 140+ AHK
window.KT_DEFAULTS = {
  "punishments": {
    "top": [
      {
        "category": 1,
        "group": "Топ частых",
        "label": "DM (120м)",
        "cmd_template": "/jail {id} {t} DM (4.1)",
        "default_time": 120,
        "rule_code": "4.1",
        "desc": "Вилка 60–180м -> среднее 120м"
      },
      {
        "category": 1,
        "group": "Топ частых",
        "label": "GunBan DM (540м)",
        "cmd_template": "/gunban {id} {t} DM (4.1)",
        "default_time": 540,
        "rule_code": "4.1",
        "desc": "Вилка 360–720м -> среднее 540м"
      },
      {
        "category": 1,
        "group": "Топ частых",
        "label": "DB (90м)",
        "cmd_template": "/jail {id} {t} DB (4.8)",
        "default_time": 90,
        "rule_code": "4.8",
        "desc": "Вилка 60–120м -> среднее 90м"
      },
      {
        "category": 1,
        "group": "Топ частых",
        "label": "NRD (60м)",
        "cmd_template": "/jail {id} {t} NRD (4.2)",
        "default_time": 60,
        "rule_code": "4.2",
        "desc": "Вилка 30–120м -> среднее 60м"
      },
      {
        "category": 1,
        "group": "Топ частых",
        "label": "Встречка (60м)",
        "cmd_template": "/jail {id} {t} Встречка (4.2)",
        "default_time": 60,
        "rule_code": "4.2",
        "desc": "Вилка 30–120м -> среднее 60м"
      },
      {
        "category": 1,
        "group": "Топ частых",
        "label": "ЕПП (60м)",
        "cmd_template": "/jail {id} {t} ЕПП (4.2)",
        "default_time": 60,
        "rule_code": "4.2",
        "desc": "Фиксированно 60м (до 3 лвл — предупреждение)"
      },
      {
        "category": 1,
        "group": "Топ частых",
        "label": "NonRP (60м)",
        "cmd_template": "/jail {id} {t} NonRP (4.3)",
        "default_time": 60,
        "rule_code": "4.3",
        "desc": "Вилка 30–120м -> среднее 60м"
      },
      {
        "category": 1,
        "group": "Топ частых",
        "label": "Таран (Warn)",
        "cmd_template": "/warn {id} Намеренный таран (4.2)",
        "default_time": 0,
        "rule_code": "4.2",
        "desc": "Намеренный таран ТС — Warn"
      },
      {
        "category": 1,
        "group": "Топ частых",
        "label": "Уход от RP (Warn)",
        "cmd_template": "/warn {id} Уход от RP (4.10)",
        "default_time": 0,
        "rule_code": "4.10",
        "desc": "От Warn до бана 3 дня"
      },
      {
        "category": 2,
        "group": "Топ частых",
        "label": "Багоюз / +С (120м)",
        "cmd_template": "/jail {id} {t} Багоюз / сбив (2.17)",
        "default_time": 120,
        "rule_code": "2.17",
        "desc": "От 120м до бана навсегда"
      },
      {
        "category": 0,
        "group": "Топ частых",
        "label": "Оффтоп реп (60м)",
        "cmd_template": "/rmute {id} {t} Оффтоп/мат в репорт (3.2)",
        "default_time": 60,
        "rule_code": "3.2",
        "desc": "Вилка 30–120м -> среднее 60м"
      },
      {
        "category": 0,
        "group": "Топ частых",
        "label": "MG / OOC (60м)",
        "cmd_template": "/mute {id} {t} MG / OOC в IC (3.7)",
        "default_time": 60,
        "rule_code": "3.7",
        "desc": "60м (для 20+ лвл — 120м)"
      }
    ],
    "capt": [
      {
        "category": 2,
        "group": "Капт",
        "label": "2.17 +С / Сбив / Багоюз (120м)",
        "cmd_template": "/jail {id} {t} +С / сбив на захвате (2.17)",
        "default_time": 120,
        "rule_code": "2.17",
        "desc": "От 120м до бана навсегда"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "2.2 Маска/аним >5м (Warn)",
        "cmd_template": "/warn {id} Маска/анимация на захвате (2.2 Крим)",
        "default_time": 0,
        "rule_code": "2.2 Крим",
        "desc": "После 5-й минуты (особняк — всё время)"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "3.2 ТС после 05:30 (Warn)",
        "cmd_template": "/warn {id} ТС после 05:30 на захвате (3.2 Крим)",
        "default_time": 0,
        "rule_code": "3.2 Крим",
        "desc": "Взаимодействие с ТС после 05:30"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "2.5 Труднодост. >6м (Warn)",
        "cmd_template": "/warn {id} Труднодоступная зона >6м (2.5 Крим)",
        "default_time": 0,
        "rule_code": "2.5 Крим",
        "desc": "После 6-й минуты захвата"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "2.6/2.7 Возвыш/низм (Warn)",
        "cmd_template": "/warn {id} Возвыш./низменность захват (2.6-2.7)",
        "default_time": 0,
        "rule_code": "2.6-2.7",
        "desc": "Любые возвышенности/низменности прыжком"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "2.1 Запрещ. оружие (Warn)",
        "cmd_template": "/warn {id} Запрещённое оружие захват (2.1 Крим)",
        "default_time": 0,
        "rule_code": "2.1 Крим",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "4.2 Инта в бою особн. (Warn)",
        "cmd_template": "/warn {id} Уход в инту на особняке (4.2 Крим)",
        "default_time": 0,
        "rule_code": "4.2 Крим",
        "desc": "Особняк: уход в интерьер во время боя"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "4.3 ТС на особняке (Warn)",
        "cmd_template": "/warn {id} ТС на территории особняка (4.3 Крим)",
        "default_time": 0,
        "rule_code": "4.3 Крим",
        "desc": "Взаимодействие с ТС на особняке"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "3.1 Грузовик/автодом (Warn)",
        "cmd_template": "/warn {id} Грузовик/автодом на захвате (3.1)",
        "default_time": 0,
        "rule_code": "3.1 Крим",
        "desc": "Запрещённый тип ТС на районе"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "2.3 BH при стрельбе (30м)",
        "cmd_template": "/jail {id} {t} BH во время стрельбы (2.3 Крим)",
        "default_time": 30,
        "rule_code": "2.3 Крим",
        "desc": "Деморган 30м"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "2.4 AFK на захвате (Kick)",
        "cmd_template": "/kick {id} AFK на захвате (2.4 Крим)",
        "default_time": 0,
        "rule_code": "2.4 Крим",
        "desc": "Kick"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "2.10 Пинг 200+ (Kick)",
        "cmd_template": "/kick {id} Пинг 200+ на захвате (2.10 Крим)",
        "default_time": 0,
        "rule_code": "2.10 Крим",
        "desc": "Kick"
      },
      {
        "category": 4,
        "group": "Капт",
        "label": "2.9 Запрещ. скин (Warn)",
        "cmd_template": "/warn {id} Запрещённый скин захват (2.9 Крим)",
        "default_time": 0,
        "rule_code": "2.9 Крим",
        "desc": "От Warn до бана 15д"
      },
      {
        "category": 2,
        "group": "Капт",
        "label": "2.24 Срыв захвата (Warn)",
        "cmd_template": "/warn {id} Срыв захвата (2.24)",
        "default_time": 0,
        "rule_code": "2.24",
        "desc": "Целенаправленный срыв захвата"
      },
      {
        "category": 2,
        "group": "Капт",
        "label": "2.19 Читы на капте (/sban 30д)",
        "cmd_template": "/sban {id} 30 Читы на захвате (2.19)",
        "default_time": 0,
        "rule_code": "2.19",
        "desc": "Читы = +2 нарушения банде (п. 3.3/4.1)"
      }
    ],
    "all": [
      {
        "category": 0,
        "group": "Репорт и рация",
        "label": "3.2 Оффтоп/мат в реп (60м)",
        "cmd_template": "/rmute {id} {t} Оффтоп/мат в репорт (3.2)",
        "default_time": 60,
        "rule_code": "3.2",
        "desc": "Вилка 30–120м -> среднее 60м"
      },
      {
        "category": 0,
        "group": "Репорт и рация",
        "label": "3.2 Флуд/капс в реп (75м)",
        "cmd_template": "/rmute {id} {t} Флуд/капс в репорт (3.2)",
        "default_time": 75,
        "rule_code": "3.2",
        "desc": "Вилка 30–120м -> среднее 75м"
      },
      {
        "category": 0,
        "group": "Репорт и рация",
        "label": "3.1 Оск в репорт (240м)",
        "cmd_template": "/rmute {id} {t} Оскорбление в репорт (3.1)",
        "default_time": 240,
        "rule_code": "3.1",
        "desc": "Вилка 120–360м -> среднее 240м"
      },
      {
        "category": 0,
        "group": "Репорт и рация",
        "label": "3.3 Оффтоп /d /dd (60м)",
        "cmd_template": "/mute {id} {t} Оффтоп в /d (/dd) (3.3)",
        "default_time": 60,
        "rule_code": "3.3",
        "desc": "Фиксированно 60м"
      },
      {
        "category": 0,
        "group": "Обычный чат и ГЧ",
        "label": "3.4 Некорр. /me/do/try (30м)",
        "cmd_template": "/mute {id} {t} Некорректные /me /do /try (3.4)",
        "default_time": 30,
        "rule_code": "3.4",
        "desc": "Фиксированно 30м"
      },
      {
        "category": 0,
        "group": "Обычный чат и ГЧ",
        "label": "3.6 Флуд / спам (30м)",
        "cmd_template": "/mute {id} {t} Флуд/спам (3.6)",
        "default_time": 30,
        "rule_code": "3.6",
        "desc": "Фиксированно 30м"
      },
      {
        "category": 0,
        "group": "Обычный чат и ГЧ",
        "label": "3.5 Оск/капс OOC (90м)",
        "cmd_template": "/mute {id} {t} Оск/капс в OOC (3.5)",
        "default_time": 90,
        "rule_code": "3.5",
        "desc": "Вилка 60–120м -> среднее 90м"
      },
      {
        "category": 0,
        "group": "Обычный чат и ГЧ",
        "label": "3.7 MG / OOC в IC (60м)",
        "cmd_template": "/mute {id} {t} MG / OOC в IC (3.7)",
        "default_time": 60,
        "rule_code": "3.7",
        "desc": "60м (для 20+ лвл — 120м)"
      },
      {
        "category": 0,
        "group": "Обычный чат и ГЧ",
        "label": "3.7 MG / OOC 20+ лвл (120м)",
        "cmd_template": "/mute {id} {t} MG / OOC в IC (3.7)",
        "default_time": 120,
        "rule_code": "3.7",
        "desc": "120м для игроков 20+ уровня"
      },
      {
        "category": 0,
        "group": "Обычный чат и ГЧ",
        "label": "3.8 Шумы / изм. голоса ГЧ (60м)",
        "cmd_template": "/v_mute {id} {t} Шумы/посторонние звуки в ГЧ (3.8)",
        "default_time": 60,
        "rule_code": "3.8",
        "desc": "От 30м -> среднее 60м"
      },
      {
        "category": 0,
        "group": "Обычный чат и ГЧ",
        "label": "3.10 Реклама в эфир ТРК (120м)",
        "cmd_template": "/mute {id} {t} Реклама в эфире ТРК (3.10)",
        "default_time": 120,
        "rule_code": "3.10",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 0,
        "group": "Обычный чат и ГЧ",
        "label": "3.15 Орёл/решка /try (90м)",
        "cmd_template": "/mute {id} {t} Орёл и решка в /try (3.15)",
        "default_time": 90,
        "rule_code": "3.15",
        "desc": "От 60м до бана навсегда -> среднее 90м"
      },
      {
        "category": 0,
        "group": "Обычный чат и ГЧ",
        "label": "3.18 OOC инфа в RP (45м)",
        "cmd_template": "/mute {id} {t} Перенос OOC инфы в RP (3.18)",
        "default_time": 45,
        "rule_code": "3.18",
        "desc": "Вилка 30–60м -> среднее 45м"
      },
      {
        "category": 0,
        "group": "Тяжкие нарушения чата",
        "label": "3.9 Оск адм (180м)",
        "cmd_template": "/mute {id} {t} Оскорбление администрации (3.9)",
        "default_time": 180,
        "rule_code": "3.9",
        "desc": "От 120м -> среднее 180м"
      },
      {
        "category": 0,
        "group": "Тяжкие нарушения чата",
        "label": "3.12 Оск верующих (240м)",
        "cmd_template": "/mute {id} {t} Оскорбление чувств верующих (3.12)",
        "default_time": 240,
        "rule_code": "3.12",
        "desc": "Вилка 120–360м -> среднее 240м"
      },
      {
        "category": 0,
        "group": "Тяжкие нарушения чата",
        "label": "3.11 Упом родных (360м/6ч)",
        "cmd_template": "/mute {id} {t} Упом/оск родных или проекта (3.11)",
        "default_time": 360,
        "rule_code": "3.11",
        "desc": "От 6 до 96ч (360–5760м) -> базовое 360м"
      },
      {
        "category": 0,
        "group": "Тяжкие нарушения чата",
        "label": "3.11 Оск родных (720м/12ч)",
        "cmd_template": "/mute {id} {t} Оск родных или проекта (3.11)",
        "default_time": 720,
        "rule_code": "3.11",
        "desc": "Тяжкое оск родных/проекта -> 720м (12ч)"
      },
      {
        "category": 0,
        "group": "Тяжкие нарушения чата",
        "label": "3.14 Запретки Twitch (360м)",
        "cmd_template": "/mute {id} {t} Запрещённые слова Twitch (3.14)",
        "default_time": 360,
        "rule_code": "3.14",
        "desc": "От мута 360м до бана 5 дней"
      },
      {
        "category": 0,
        "group": "Тяжкие нарушения чата",
        "label": "3.16 Полит. розжиг (бан 7д)",
        "cmd_template": "/ban {id} 7 Политический розжиг (3.16)",
        "default_time": 0,
        "rule_code": "3.16",
        "desc": "От 5 дней -> среднее 7д"
      },
      {
        "category": 0,
        "group": "Тяжкие нарушения чата",
        "label": "3.13 Оск нации/расы (бан 10д)",
        "cmd_template": "/ban {id} 10 Оск национальности/расы (3.13)",
        "default_time": 0,
        "rule_code": "3.13",
        "desc": "До 15 дней -> среднее 10д"
      },
      {
        "category": 0,
        "group": "Тяжкие нарушения чата",
        "label": "3.17 Реклама ресурсов (бан 30д)",
        "cmd_template": "/ban {id} 30 Реклама сторонних ресурсов (3.17)",
        "default_time": 0,
        "rule_code": "3.17",
        "desc": "От 30 дней до навсегда"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.1 DM (120м)",
        "cmd_template": "/jail {id} {t} DM (4.1)",
        "default_time": 120,
        "rule_code": "4.1",
        "desc": "Вилка 60–180м -> среднее 120м"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.1 DM лёгкий (60м)",
        "cmd_template": "/jail {id} {t} DM (4.1)",
        "default_time": 60,
        "rule_code": "4.1",
        "desc": "Минималка вилки 60–180м"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.1 GunBan DM (540м)",
        "cmd_template": "/gunban {id} {t} DM (4.1)",
        "default_time": 540,
        "rule_code": "4.1",
        "desc": "Вилка 360–720м -> среднее 540м"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.1 GunBan работяг (1080м)",
        "cmd_template": "/gunban {id} {t} DM на работах (4.1)",
        "default_time": 1080,
        "rule_code": "4.1",
        "desc": "Вилка 720–1440м -> среднее 1080м"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.1 DM работяг (240м)",
        "cmd_template": "/jail {id} {t} DM на работах (4.1)",
        "default_time": 240,
        "rule_code": "4.1",
        "desc": "Фиксированно 240м"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.1 DM на ивенте (360м)",
        "cmd_template": "/jail {id} {t} DM на ивенте (4.1)",
        "default_time": 360,
        "rule_code": "4.1",
        "desc": "От 360м до бана 5д (+900м ганбан)"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.1 Масс DM 4+ (Warn)",
        "cmd_template": "/warn {id} Массовый DM (4.1)",
        "default_time": 0,
        "rule_code": "4.1",
        "desc": "От Warn до бана 7д (+720м ганбан)"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.1 DM слёт/конты (бан 7д)",
        "cmd_template": "/ban {id} 7 DM на слёте/контах/свалке (4.1)",
        "default_time": 0,
        "rule_code": "4.1",
        "desc": "От 7 дней (+720м ганбан) до навсегда"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.1 Провокация DM (10м)",
        "cmd_template": "/jail {id} {t} Провокация на DM (4.1)",
        "default_time": 10,
        "rule_code": "4.1",
        "desc": "Фиксированно 10м"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.4 TK (120м)",
        "cmd_template": "/jail {id} {t} TK (4.4)",
        "default_time": 120,
        "rule_code": "4.4",
        "desc": "От 120м до Warn"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.5–4.7 RK (120м)",
        "cmd_template": "/jail {id} {t} RK (4.5-4.7)",
        "default_time": 120,
        "rule_code": "4.5-4.7",
        "desc": "Revenge/Return (КД 20м, МО 10м)/RepeatKill — 120м"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.8 DB (90м)",
        "cmd_template": "/jail {id} {t} DB (4.8)",
        "default_time": 90,
        "rule_code": "4.8",
        "desc": "Вилка 60–120м -> среднее 90м"
      },
      {
        "category": 1,
        "group": "DM и насилие (4.1, 4.4–4.8)",
        "label": "4.8 DB в ЗЗ (Warn)",
        "cmd_template": "/warn {id} DB в ЗЗ (4.8)",
        "default_time": 0,
        "rule_code": "4.8",
        "desc": "DB в безопасной зоне — Warn"
      },
      {
        "category": 1,
        "group": "Вождение (4.2)",
        "label": "4.2 NRD (60м)",
        "cmd_template": "/jail {id} {t} NRD (4.2)",
        "default_time": 60,
        "rule_code": "4.2",
        "desc": "Вилка 30–120м -> среднее 60м"
      },
      {
        "category": 1,
        "group": "Вождение (4.2)",
        "label": "4.2 Встречка >10с (60м)",
        "cmd_template": "/jail {id} {t} Встречка (4.2)",
        "default_time": 60,
        "rule_code": "4.2",
        "desc": "Вилка 30–120м -> среднее 60м"
      },
      {
        "category": 1,
        "group": "Вождение (4.2)",
        "label": "4.2 ЕПП (60м)",
        "cmd_template": "/jail {id} {t} ЕПП (4.2)",
        "default_time": 60,
        "rule_code": "4.2",
        "desc": "Фиксированно 60м (до 3 лвл — предупреждение)"
      },
      {
        "category": 1,
        "group": "Вождение (4.2)",
        "label": "4.2 Намеренный таран (Warn)",
        "cmd_template": "/warn {id} Намеренный таран (4.2)",
        "default_time": 0,
        "rule_code": "4.2",
        "desc": "Намеренный таран ТС — Warn"
      },
      {
        "category": 1,
        "group": "NRP, PG и Уход (4.3, 4.9–4.14)",
        "label": "4.3 NonRP (60м)",
        "cmd_template": "/jail {id} {t} NonRP (4.3)",
        "default_time": 60,
        "rule_code": "4.3",
        "desc": "Вилка 30–120м -> среднее 60м"
      },
      {
        "category": 1,
        "group": "NRP, PG и Уход (4.3, 4.9–4.14)",
        "label": "4.3 Вытеснение (30м)",
        "cmd_template": "/jail {id} {t} Вытеснение водителя (4.3)",
        "default_time": 30,
        "rule_code": "4.3",
        "desc": "Фиксированно 30м"
      },
      {
        "category": 1,
        "group": "NRP, PG и Уход (4.3, 4.9–4.14)",
        "label": "4.3 Стол казино (45м)",
        "cmd_template": "/jail {id} {t} Стол в казино (4.3)",
        "default_time": 45,
        "rule_code": "4.3",
        "desc": "Вилка 30–60м -> среднее 45м"
      },
      {
        "category": 1,
        "group": "NRP, PG и Уход (4.3, 4.9–4.14)",
        "label": "4.3 Проволока ВЧ (90м)",
        "cmd_template": "/jail {id} {t} Перелаз через проволоку ВЧ (4.3)",
        "default_time": 90,
        "rule_code": "4.3",
        "desc": "Вилка 60–120м -> среднее 90м"
      },
      {
        "category": 1,
        "group": "NRP, PG и Уход (4.3, 4.9–4.14)",
        "label": "4.9 PG (120м)",
        "cmd_template": "/jail {id} {t} PG (4.9)",
        "default_time": 120,
        "rule_code": "4.9",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 1,
        "group": "NRP, PG и Уход (4.3, 4.9–4.14)",
        "label": "4.10 Уход от RP (Warn)",
        "cmd_template": "/warn {id} Уход от RP (4.10)",
        "default_time": 0,
        "rule_code": "4.10",
        "desc": "От Warn до бана 3 дня"
      },
      {
        "category": 1,
        "group": "NRP, PG и Уход (4.3, 4.9–4.14)",
        "label": "4.11 Инта от смерти (240м)",
        "cmd_template": "/jail {id} {t} Уход в интерьер от смерти (4.11)",
        "default_time": 240,
        "rule_code": "4.11",
        "desc": "Фиксированно 240м"
      },
      {
        "category": 1,
        "group": "NRP, PG и Уход (4.3, 4.9–4.14)",
        "label": "4.12 RP в свою пользу (120м)",
        "cmd_template": "/jail {id} {t} Отыгровка в свою пользу (4.12)",
        "default_time": 120,
        "rule_code": "4.12",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 1,
        "group": "NRP, PG и Уход (4.3, 4.9–4.14)",
        "label": "4.13 Не в текст (ГЧ 120м)",
        "cmd_template": "/v_mute {id} {t} RP не в текст при выкл. ГЧ (4.13)",
        "default_time": 120,
        "rule_code": "4.13",
        "desc": "Мут ГЧ 120м"
      },
      {
        "category": 1,
        "group": "NRP, PG и Уход (4.3, 4.9–4.14)",
        "label": "4.14 Напад. силовики (180м)",
        "cmd_template": "/jail {id} {t} Нападение на силовиков при конвоировании (4.14)",
        "default_time": 180,
        "rule_code": "4.14",
        "desc": "Вилка 120–240м -> среднее 180м"
      },
      {
        "category": 2,
        "group": "Общие нарушения (2.9–2.24)",
        "label": "2.17 Багоюз / +С / сбив (120м)",
        "cmd_template": "/jail {id} {t} Багоюз / сбив (2.17)",
        "default_time": 120,
        "rule_code": "2.17",
        "desc": "От 120м до бана навсегда"
      },
      {
        "category": 2,
        "group": "Общие нарушения (2.9–2.24)",
        "label": "2.15 Ложная ЖБ на МВД (120м)",
        "cmd_template": "/jail {id} {t} Ложная жалоба на МВД/ФСБ (2.15)",
        "default_time": 120,
        "rule_code": "2.15",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 2,
        "group": "Общие нарушения (2.9–2.24)",
        "label": "2.16 Сговор на ивенте (120м)",
        "cmd_template": "/jail {id} {t} Сговор на ивенте (2.16)",
        "default_time": 120,
        "rule_code": "2.16",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 2,
        "group": "Общие нарушения (2.9–2.24)",
        "label": "2.9 Выдача за админа (360м)",
        "cmd_template": "/mute {id} {t} Выдача себя за администратора (2.9)",
        "default_time": 360,
        "rule_code": "2.9",
        "desc": "От 360м до бана навсегда"
      },
      {
        "category": 2,
        "group": "Общие нарушения (2.9–2.24)",
        "label": "2.10 Слив личных данных (360м)",
        "cmd_template": "/mute {id} {t} Распространение личных данных (2.10)",
        "default_time": 360,
        "rule_code": "2.10",
        "desc": "От 360м до бана навсегда"
      },
      {
        "category": 2,
        "group": "Общие нарушения (2.9–2.24)",
        "label": "2.13 Замена моделей (Warn)",
        "cmd_template": "/warn {id} Запрещённые замены моделей/скинов (2.13)",
        "default_time": 0,
        "rule_code": "2.13",
        "desc": "От Warn до бана 30д"
      },
      {
        "category": 2,
        "group": "Общие нарушения (2.9–2.24)",
        "label": "2.24 Срыв захвата (Warn)",
        "cmd_template": "/warn {id} Срыв захвата (2.24)",
        "default_time": 0,
        "rule_code": "2.24",
        "desc": "Целенаправленный срыв захвата"
      },
      {
        "category": 2,
        "group": "Общие нарушения (2.9–2.24)",
        "label": "2.11 Помеха стриму (бан 10д)",
        "cmd_template": "/ban {id} 10 Помеха медиа/стриму (2.11)",
        "default_time": 0,
        "rule_code": "2.11",
        "desc": "Бан от 10 дней"
      },
      {
        "category": 2,
        "group": "Аккаунт и ПО (1.1–1.10, 2.18–2.22)",
        "label": "1.5 Запрещённый ник (Kick)",
        "cmd_template": "/kick {id} Запрещённый никнейм (1.5)",
        "default_time": 0,
        "rule_code": "1.5",
        "desc": "От кика до бана навсегда"
      },
      {
        "category": 2,
        "group": "Аккаунт и ПО (1.1–1.10, 2.18–2.22)",
        "label": "1.6 Песок / 2 акка (бан 30д)",
        "cmd_template": "/ban {id} 30 Одновременная игра с 2 акков (1.6)",
        "default_time": 0,
        "rule_code": "1.6",
        "desc": "Бан от 30 дней"
      },
      {
        "category": 2,
        "group": "Аккаунт и ПО (1.1–1.10, 2.18–2.22)",
        "label": "2.18 Обман игроков (бан 30д)",
        "cmd_template": "/ban {id} 30 Обман на имущество/валюту (2.18)",
        "default_time": 0,
        "rule_code": "2.18",
        "desc": "Бан от 30 дней до навсегда"
      },
      {
        "category": 2,
        "group": "Аккаунт и ПО (1.1–1.10, 2.18–2.22)",
        "label": "2.19 Читы / AHK (sban 30д)",
        "cmd_template": "/sban {id} 30 Читы / запрещённое ПО (2.19)",
        "default_time": 0,
        "rule_code": "2.19",
        "desc": "Блокировка всех аккаунтов"
      },
      {
        "category": 2,
        "group": "Аккаунт и ПО (1.1–1.10, 2.18–2.22)",
        "label": "1.8/1.9 Продажа/покупка вирт",
        "cmd_template": "/ban {id} 30 Покупка/продажа вирт (1.8-1.9)",
        "default_time": 0,
        "rule_code": "1.8-1.9",
        "desc": "От 30д до вечного бана"
      },
      {
        "category": 2,
        "group": "Аккаунт и ПО (1.1–1.10, 2.18–2.22)",
        "label": "1.10 Обмен между серверами",
        "cmd_template": "/ban {id} 30 Обмен между серверами (1.10)",
        "default_time": 0,
        "rule_code": "1.10",
        "desc": "От 30д до навсегда"
      },
      {
        "category": 3,
        "group": "Общие гос. и Правительство",
        "label": "1.1 Нет опры МВД/ФСБ (240м)",
        "cmd_template": "/jail {id} {t} Нет опры / 1.1 Гос",
        "default_time": 240,
        "rule_code": "1.1 Гос",
        "desc": "От 240м до Warn (срок опры 48ч)"
      },
      {
        "category": 3,
        "group": "Общие гос. и Правительство",
        "label": "1.2 AFK без паузы в форме (120м)",
        "cmd_template": "/jail {id} {t} AFK без паузы в форме (1.2 Гос)",
        "default_time": 120,
        "rule_code": "1.2 Гос",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 3,
        "group": "Общие гос. и Правительство",
        "label": "1.3 Функционал без формы (Warn)",
        "cmd_template": "/warn {id} Функционал фракции без формы (1.3 Гос)",
        "default_time": 0,
        "rule_code": "1.3 Гос",
        "desc": "Warn"
      },
      {
        "category": 3,
        "group": "Общие гос. и Правительство",
        "label": "1.4 Продажа снаряжения (Warn)",
        "cmd_template": "/warn {id} Нелегальная продажа снаряжения (1.4 Гос)",
        "default_time": 0,
        "rule_code": "1.4 Гос",
        "desc": "Warn (9+ ранг — бан 5–30д)"
      },
      {
        "category": 3,
        "group": "Общие гос. и Правительство",
        "label": "2.1 Губернатор без охраны (120м)",
        "cmd_template": "/jail {id} {t} Езда без охраны (2.1 Гос)",
        "default_time": 120,
        "rule_code": "2.1 Гос",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 3,
        "group": "Общие гос. и Правительство",
        "label": "2.2 Доплата адвокату (Warn)",
        "cmd_template": "/warn {id} Доплата за услуги адвоката (2.2 Гос)",
        "default_time": 0,
        "rule_code": "2.2 Гос",
        "desc": "Warn"
      },
      {
        "category": 3,
        "group": "Правоохранительные органы (3.1–3.8)",
        "label": "3.1 Стрельба без пред. (120м)",
        "cmd_template": "/jail {id} {t} Стрельба без предупреждения (3.1 Гос)",
        "default_time": 120,
        "rule_code": "3.1 Гос",
        "desc": "От 120м до Warn"
      },
      {
        "category": 3,
        "group": "Правоохранительные органы (3.1–3.8)",
        "label": "3.2 Задерж. без доков (120м)",
        "cmd_template": "/jail {id} {t} Задержание без документов (3.2 Гос)",
        "default_time": 120,
        "rule_code": "3.2 Гос",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 3,
        "group": "Правоохранительные органы (3.1–3.8)",
        "label": "3.3 Задерж. > копов (120м)",
        "cmd_template": "/jail {id} {t} Задержание большего числа лиц (3.3 Гос)",
        "default_time": 120,
        "rule_code": "3.3 Гос",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 3,
        "group": "Правоохранительные органы (3.1–3.8)",
        "label": "3.4 Розыск/штраф б/п (120м)",
        "cmd_template": "/jail {id} {t} Розыск/штраф без причины (3.4 Гос)",
        "default_time": 120,
        "rule_code": "3.4 Гос",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 3,
        "group": "Правоохранительные органы (3.1–3.8)",
        "label": "3.5 Убийство без угрозы (Warn)",
        "cmd_template": "/warn {id} Стрельба по не угрожающему (3.5 Гос)",
        "default_time": 0,
        "rule_code": "3.5 Гос",
        "desc": "Warn"
      },
      {
        "category": 3,
        "group": "Правоохранительные органы (3.1–3.8)",
        "label": "3.6 Задерж. AFK/вокзал (120м)",
        "cmd_template": "/jail {id} {t} Задержание AFK/вокзал/больница (3.6 Гос)",
        "default_time": 120,
        "rule_code": "3.6 Гос",
        "desc": "От 120м до Warn"
      },
      {
        "category": 3,
        "group": "Правоохранительные органы (3.1–3.8)",
        "label": "3.7 Инфа за 5м до смерти (120м)",
        "cmd_template": "/jail {id} {t} Действия по инфе до смерти (3.7 Гос)",
        "default_time": 120,
        "rule_code": "3.7 Гос",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 3,
        "group": "Правоохранительные органы (3.1–3.8)",
        "label": "3.8 Точка побега/сдачи (120м)",
        "cmd_template": "/jail {id} {t} Задержание на точке побега/сдачи (3.8 Гос)",
        "default_time": 120,
        "rule_code": "3.8 Гос",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 3,
        "group": "МО, ТРК «Ритм» и МЧС",
        "label": "4.1/6.1 Полив водой (120м)",
        "cmd_template": "/jail {id} {t} Полив игроков водой (4.1/6.1 Гос)",
        "default_time": 120,
        "rule_code": "4.1/6.1",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 3,
        "group": "МО, ТРК «Ритм» и МЧС",
        "label": "4.2 Бег/прыжки с БП (60м)",
        "cmd_template": "/jail {id} {t} Бег/прыжки с ящиком БП (4.2 Гос)",
        "default_time": 60,
        "rule_code": "4.2 Гос",
        "desc": "Фиксированно 60м"
      },
      {
        "category": 3,
        "group": "МО, ТРК «Ритм» и МЧС",
        "label": "5.1 Неотред. объявл. ТРК (30м)",
        "cmd_template": "/mute {id} {t} Неотредактированное объявление (5.1 Гос)",
        "default_time": 30,
        "rule_code": "5.1 Гос",
        "desc": "Фиксированно 30м"
      },
      {
        "category": 3,
        "group": "МО, ТРК «Ритм» и МЧС",
        "label": "5.2/5.3 Наруш. эфира ТРК (120м)",
        "cmd_template": "/jail {id} {t} Нарушение правил эфира ТРК (5.2/5.3 Гос)",
        "default_time": 120,
        "rule_code": "5.2/5.3",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 3,
        "group": "МО, ТРК «Ритм» и МЧС",
        "label": "5.4 Сбор средств ТРК (бан 30д)",
        "cmd_template": "/ban {id} 30 Сбор средств в эфире ТРК (5.4 Гос)",
        "default_time": 0,
        "rule_code": "5.4 Гос",
        "desc": "Бан от 30 дней"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "1.3 Мешок/верёвка без RP (Warn)",
        "cmd_template": "/warn {id} Связывание/мешок не для похищения (1.3 Крим)",
        "default_time": 0,
        "rule_code": "1.3 Крим",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "1.6 DM от банды (120м)",
        "cmd_template": "/jail {id} {t} DM от банды (1.6 Крим)",
        "default_time": 120,
        "rule_code": "1.6 Крим",
        "desc": "От 120м до Warn или ганбан 360–720м"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "1.6 GunBan банда (540м)",
        "cmd_template": "/gunban {id} {t} DM от банды (1.6 Крим)",
        "default_time": 540,
        "rule_code": "1.6 Крим",
        "desc": "Вилка 360–720м -> среднее 540м"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "1.7 Конвой без маски (Warn)",
        "cmd_template": "/warn {id} Нападение на конвой без маски (1.7 Крим)",
        "default_time": 0,
        "rule_code": "1.7 Крим",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "2.1 Запрещ. оружие захват (Warn)",
        "cmd_template": "/warn {id} Запрещённое оружие на захвате (2.1 Крим)",
        "default_time": 0,
        "rule_code": "2.1 Крим",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "2.2 Маска/аним после 5м (Warn)",
        "cmd_template": "/warn {id} Маска/анимация на захвате (2.2 Крим)",
        "default_time": 0,
        "rule_code": "2.2 Крим",
        "desc": "Warn (на особняке — всё время)"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "2.3 BH при стрельбе (30м)",
        "cmd_template": "/jail {id} {t} BH во время стрельбы (2.3 Крим)",
        "default_time": 30,
        "rule_code": "2.3 Крим",
        "desc": "Фиксированно 30м"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "2.4 AFK на захвате (Kick)",
        "cmd_template": "/kick {id} AFK на захвате (2.4 Крим)",
        "default_time": 0,
        "rule_code": "2.4 Крим",
        "desc": "Kick"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "2.5–2.7 Возвыш/низм/зона (Warn)",
        "cmd_template": "/warn {id} Труднодоступная/возвыш/низм на захвате (2.5-2.7)",
        "default_time": 0,
        "rule_code": "2.5-2.7",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "2.9 Запрещ. скин захват (Warn)",
        "cmd_template": "/warn {id} Запрещённый скин на захвате (2.9 Крим)",
        "default_time": 0,
        "rule_code": "2.9 Крим",
        "desc": "От Warn до бана 15д"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "2.10 Пинг 200+ захват (Kick)",
        "cmd_template": "/kick {id} Пинг 200+ на захвате (2.10 Крим)",
        "default_time": 0,
        "rule_code": "2.10 Крим",
        "desc": "Kick"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "3.1/3.2 Грузовик / ТС >05:30",
        "cmd_template": "/warn {id} Нарушение правил ТС на захвате (3.1-3.2 Крим)",
        "default_time": 0,
        "rule_code": "3.1-3.2",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Общий криминал и захваты",
        "label": "4.2/4.3 Инта/ТС особняк (Warn)",
        "cmd_template": "/warn {id} Инта в бою / ТС на особняке (4.2-4.3 Крим)",
        "default_time": 0,
        "rule_code": "4.2-4.3",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Инкассация, ФСИН, Поставки, ВЧ",
        "label": "5.1/5.2 Инкассация (Warn)",
        "cmd_template": "/warn {id} Нарушение ограбления инкассации (5.1-5.2 Крим)",
        "default_time": 0,
        "rule_code": "5.1-5.2",
        "desc": "Без маски или в людном месте — Warn"
      },
      {
        "category": 4,
        "group": "Инкассация, ФСИН, Поставки, ВЧ",
        "label": "6.1 ФСИН <4 чел (120м)",
        "cmd_template": "/jail {id} {t} Нападение на ФСИН <4 чел (6.1 Крим)",
        "default_time": 120,
        "rule_code": "6.1 Крим",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 4,
        "group": "Инкассация, ФСИН, Поставки, ВЧ",
        "label": "6.2 ФСИН без маски (Warn)",
        "cmd_template": "/warn {id} Нападение на ФСИН без маски (6.2 Крим)",
        "default_time": 0,
        "rule_code": "6.2 Крим",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Инкассация, ФСИН, Поставки, ВЧ",
        "label": "7.1/7.2 Поставки <4/маска (Warn)",
        "cmd_template": "/warn {id} Нарушение перехвата поставок (7.1-7.2 Крим)",
        "default_time": 0,
        "rule_code": "7.1-7.2",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Инкассация, ФСИН, Поставки, ВЧ",
        "label": "8.1 ВЧ без маски (Warn)",
        "cmd_template": "/warn {id} Нападение на ВЧ без маски (8.1 Крим)",
        "default_time": 0,
        "rule_code": "8.1 Крим",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Инкассация, ФСИН, Поставки, ВЧ",
        "label": "7.3/8.2 Бег/прыжки ящик (60м)",
        "cmd_template": "/jail {id} {t} Бег/прыжки с ящиком (7.3/8.2 Крим)",
        "default_time": 60,
        "rule_code": "7.3/8.2",
        "desc": "Фиксированно 60м"
      },
      {
        "category": 4,
        "group": "Ограбления и похищения (9.1–9.12)",
        "label": "9.1 Похищение в ЗЗ (Warn)",
        "cmd_template": "/warn {id} Похищение в ЗЗ (9.1 Крим)",
        "default_time": 0,
        "rule_code": "9.1 Крим",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Ограбления и похищения (9.1–9.12)",
        "label": "9.2–9.4 Похищ. б/банды/ор (120м)",
        "cmd_template": "/jail {id} {t} Нарушение правил похищения (9.2-9.4 Крим)",
        "default_time": 120,
        "rule_code": "9.2-9.4",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 4,
        "group": "Ограбления и похищения (9.1–9.12)",
        "label": "9.5 Похищение без маски (Warn)",
        "cmd_template": "/warn {id} Похищение/ограбление без маски (9.5 Крим)",
        "default_time": 0,
        "rule_code": "9.5 Крим",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Ограбления и похищения (9.1–9.12)",
        "label": "9.6 Не обезвреж. свидетели (Warn)",
        "cmd_template": "/warn {id} Нарушение правил со свидетелями (9.6 Крим)",
        "default_time": 0,
        "rule_code": "9.6 Крим",
        "desc": "Warn"
      },
      {
        "category": 4,
        "group": "Ограбления и похищения (9.1–9.12)",
        "label": "9.7 Не отпуст. заложника (60м)",
        "cmd_template": "/jail {id} {t} Не отпустили заложника после выкупа (9.7)",
        "default_time": 60,
        "rule_code": "9.7 Крим",
        "desc": "Фиксированно 60м"
      },
      {
        "category": 4,
        "group": "Ограбления и похищения (9.1–9.12)",
        "label": "9.8 Наруш. побега заложн (120м)",
        "cmd_template": "/jail {id} {t} Нарушение п. 9.8 похищения (9.8 Крим)",
        "default_time": 120,
        "rule_code": "9.8 Крим",
        "desc": "Фиксированно 120м"
      },
      {
        "category": 4,
        "group": "Ограбления и похищения (9.1–9.12)",
        "label": "9.9 Телефон при похищ. (60м)",
        "cmd_template": "/jail {id} {t} Телефон во время похищения (9.9 Крим)",
        "default_time": 60,
        "rule_code": "9.9 Крим",
        "desc": "Фиксированно 60м"
      },
      {
        "category": 4,
        "group": "Ограбления и похищения (9.1–9.12)",
        "label": "9.11 Унизит. требования (240м)",
        "cmd_template": "/mute {id} {t} Унизительные требования (9.11 Крим)",
        "default_time": 240,
        "rule_code": "9.11 Крим",
        "desc": "Вилка 120–360м -> среднее 240м"
      },
      {
        "category": 4,
        "group": "Ограбления и похищения (9.1–9.12)",
        "label": "9.12 Убийство после огр (270м)",
        "cmd_template": "/jail {id} {t} Убийство жертвы после ограбления (9.12 Крим)",
        "default_time": 270,
        "rule_code": "9.12 Крим",
        "desc": "Вилка 180–360м -> среднее 270м"
      },
      {
        "category": 5,
        "group": "КПЗ (/kjail — 2 LVL)",
        "label": "КПЗ 15 мин (/kjail)",
        "cmd_template": "/kjail {id} {t} Нарушение (КПЗ)",
        "default_time": 15,
        "rule_code": "КПЗ",
        "desc": "Посадить в КПЗ на 15 мин"
      },
      {
        "category": 5,
        "group": "КПЗ (/kjail — 2 LVL)",
        "label": "КПЗ 30 мин (/kjail)",
        "cmd_template": "/kjail {id} {t} Нарушение (КПЗ)",
        "default_time": 30,
        "rule_code": "КПЗ",
        "desc": "Посадить в КПЗ на 30 мин"
      },
      {
        "category": 5,
        "group": "КПЗ (/kjail — 2 LVL)",
        "label": "КПЗ 60 мин (/kjail)",
        "cmd_template": "/kjail {id} {t} Нарушение (КПЗ)",
        "default_time": 60,
        "rule_code": "КПЗ",
        "desc": "Посадить в КПЗ на 60 мин"
      },
      {
        "category": 5,
        "group": "КПЗ (/kjail — 2 LVL)",
        "label": "КПЗ Уход от ареста (60м)",
        "cmd_template": "/kjail {id} {t} Уход от ареста / RP (4.10)",
        "default_time": 60,
        "rule_code": "4.10",
        "desc": "Посадить в КПЗ за уход от ареста"
      },
      {
        "category": 5,
        "group": "Снятие наказаний (2 LVL)",
        "label": "Выпустить из деморгана (/unjail)",
        "cmd_template": "/unjail {id}",
        "default_time": 0,
        "rule_code": "Снятие",
        "desc": "Выпустить из тюрьмы / деморгана"
      },
      {
        "category": 5,
        "group": "Снятие наказаний (2 LVL)",
        "label": "Снять мут чата (/unmute)",
        "cmd_template": "/unmute {id}",
        "default_time": 0,
        "rule_code": "Снятие",
        "desc": "Снять затычку обычного чата"
      },
      {
        "category": 5,
        "group": "Снятие наказаний (2 LVL)",
        "label": "Снять мут репорта (/unrmute)",
        "cmd_template": "/unrmute {id}",
        "default_time": 0,
        "rule_code": "Снятие",
        "desc": "Снять блокировку репорта"
      },
      {
        "category": 5,
        "group": "Снятие наказаний (2 LVL)",
        "label": "Снять мут ГЧ (/v_unmute)",
        "cmd_template": "/v_unmute {id}",
        "default_time": 0,
        "rule_code": "Снятие",
        "desc": "Снять блокировку голосового чата"
      },
      {
        "category": 5,
        "group": "Снятие наказаний (2 LVL)",
        "label": "Снять ганбан (/ungunban)",
        "cmd_template": "/ungunban {id}",
        "default_time": 0,
        "rule_code": "Снятие",
        "desc": "Снять блокировку оружия"
      }
    ],
    "quick_templates": [
      {
        "label": "Слежу",
        "text": "Слежу"
      },
      {
        "label": "Поддержка",
        "text": "Обратитесь в техническую поддержку ВК: https://vk.ru/radmirsup"
      },
      {
        "label": "На форум",
        "text": "Подайте жалобу на форум с доказательствами: forum.r-rp.ru"
      },
      {
        "label": "Не чиним",
        "text": "Администрация не чинит авто — вызовите механика (/c 090) или купите ремкомплект."
      },
      {
        "label": "Из воды",
        "text": "К сожалению, администрация не вытаскивает транспорт из воды."
      },
      {
        "label": "Домкрат",
        "text": "Администрация не переворачивает ТС — используйте домкрат (I)."
      },
      {
        "label": "RP-процесс",
        "text": "Администрация не вмешивается в RP-процесс."
      },
      {
        "label": "Нет наруш.",
        "text": "Проследил — нарушений со стороны игрока не обнаружено."
      },
      {
        "label": "Оффтоп",
        "text": "Просьба не оффтопить в /report, при повторе последует наказание (п. 3.2)."
      },
      {
        "label": "Свалка/Конты",
        "text": "Свалка: 07:00, 11:00, 14:00, 19:00, 23:00 | Конты: 08:00, 12:00, 16:00, 20:00, 00:00 МСК."
      }
    ]
  },
  "ahk": {
    "enabled": true,
    "hotstrings_enabled": true,
    "hotkeys_enabled": true,
    "pack_version": 11,
    "hotstrings": [
      {
        "trigger": "пд1",
        "replacement": "Обратитесь в техническую поддержку ВК: https://vk.ru/radmirsup",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "пд2",
        "replacement": "Обратитесь в технический раздел на форуме: forum.r-rp.ru",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "пд3",
        "replacement": "Поддержка HASSLE Online: https://vk.ru/radmirsup или тех. раздел forum.r-rp.ru",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "фор",
        "replacement": "Подайте жалобу на форум с доказательствами: forum.r-rp.ru (раздел вашего сервера).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "жб1",
        "replacement": "Если не согласны с наказанием — подайте жалобу на администратора на форуме: forum.r-rp.ru",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "жб2",
        "replacement": "Подайте жалобу на игрока на форуме (forum.r-rp.ru) с видео/скриншотами нарушения.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "жбл",
        "replacement": "Подайте жалобу на лидера/заместителя в соответствующем разделе форума: forum.r-rp.ru",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "док1",
        "replacement": "Для рассмотрения жалобы нужны доказательства (скриншоты/видео с /c 60) — forum.r-rp.ru.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "суп",
        "replacement": "Обратитесь в тех. поддержку ВК: https://vk.ru/radmirsup или тех. раздел forum.r-rp.ru.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "баг",
        "replacement": "Опишите баг с доказательствами в тех. раздел форума (forum.r-rp.ru) или https://vk.ru/radmirsup.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "баг2",
        "replacement": "Попробуйте перезайти в игру. Если проблема сохранится — обратитесь в https://vk.ru/radmirsup.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "выл",
        "replacement": "Попробуйте перезагрузить лаунчер и проверить целостность файлов игры (или https://vk.ru/radmirsup).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "лаги",
        "replacement": "Снизьте дальность прорисовки и настройки графики в ESC > Настройки > Дисплей.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "фпс",
        "replacement": "Для повышения FPS уменьшите дальность прорисовки и отключите сглаживание в настройках игры.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "дон",
        "replacement": "Пополнение и услуги доступны в /donate или на официальном сайте r-rp.ru / hassle.online.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "дон2",
        "replacement": "По проблемам с зачислением доната обратитесь в тех. поддержку ВК: https://vk.ru/radmirsup.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "пв1",
        "replacement": "По восстановлению доступа к аккаунту обратитесь в тех. поддержку: https://vk.ru/radmirsup.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "обж",
        "replacement": "Обжаловать наказание или подать на амнистию можно на форуме: forum.r-rp.ru.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "оскр",
        "replacement": "За упоминание/оскорбление родных предусмотрено наказание (п. 3.11) — при наличии док-в на forum.r-rp.ru.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "обм",
        "replacement": "Администрация не следит за обменами. Составляйте РП-договор и ведите запись экрана (при обмане — forum.r-rp.ru).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "кид",
        "replacement": "Если вас обманули — подайте жалобу в раздел «Жалобы на обманы» на forum.r-rp.ru с доказательствами.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "слж",
        "replacement": "Слежу",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "иду",
        "replacement": "Начинаю слежку за ситуацией, ожидайте.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "нетн",
        "replacement": "Проследил — нарушений со стороны игрока не обнаружено.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "нак",
        "replacement": "Игрок был наказан за нарушение правил проекта.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "уточ",
        "replacement": "Уточните, пожалуйста, вашу проблему или вопрос более подробно.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "ид1",
        "replacement": "Укажите, пожалуйста, ID нарушителя и суть нарушения.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "офт",
        "replacement": "Просьба не оффтопить в /report, при повторе последует наказание (п. 3.2).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "офт2",
        "replacement": "Не флудите одинаковыми репортами — при повторе будет выдана блокировка репорта (п. 3.2).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "аг1",
        "replacement": "Соблюдайте уважительное общение в репорт (п. 3.1/3.2).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "пер1",
        "replacement": "Передал вашу информацию старшей администрации.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "здр",
        "replacement": "Здравствуйте! Чем могу вам помочь?",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "уже",
        "replacement": "Ответ был дан выше. Приятной игры!",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "пом",
        "replacement": "Помог вам. Приятной игры!",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "вод",
        "replacement": "К сожалению, администрация не вытаскивает транспорт из воды.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "чин",
        "replacement": "Администрация не чинит авто — вызовите механика (/c 090) или купите ремкомплект в автозапчастях.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "домк",
        "replacement": "Администрация не переворачивает ТС — используйте домкрат из инвентаря (I).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "газ",
        "replacement": "Администрация не заправляет авто — вызовите механика (/c 090) или используйте канистру из инвентаря.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "тп1",
        "replacement": "К сожалению, администрация не телепортирует игроков и транспорт.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "тп2",
        "replacement": "Администрация не телепортирует транспорт к игрокам — найдите его через /car или заспавните на парковке.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "рп1",
        "replacement": "Администрация не вмешивается в RP-процесс.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "выд",
        "replacement": "Администрация не выдаёт деньги, транспорт, оружие, скины и лицензии.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "тс0",
        "replacement": "Воспользуйтесь такси (/c 050) или арендой транспорта — администрация не выдаёт авто.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "лиц0",
        "replacement": "Администрация не выдаёт лицензии — купите у лицензёров (/liclist), в Автошколе/Правительстве или в /donate.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "вып",
        "replacement": "Администрация не выпускает из тюрьмы/КПЗ/деморгана без веских оснований (обжалование: forum.r-rp.ru).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "нар",
        "replacement": "Наручники спадут автоматически через 15–20 минут (администрация не вмешивается в RP-процесс).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "роз",
        "replacement": "Администрация не снимает розыск — звёзды спадают со временем (PayDay) либо после отсидки.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "дм1",
        "replacement": "DM (убийство/урон без IC причины) запрещён (п. 4.1). Карту 5 разрешённых DM-зон смотрите на форуме.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "епп",
        "replacement": "ЕПП (езда по полям) запрещена правилами (п. 4.2), кроме леса на внедорожниках и разрешённого списка ТС.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "вст",
        "replacement": "Движение по встречной полосе более 10 секунд запрещено правилами проекта (п. 4.2).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "бг1",
        "replacement": "Использование багов (+С, отводы, сбив анимаций, слайды) запрещено правилами (п. 2.17).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "ух1",
        "replacement": "Выход из игры / уход в воду или интерьер от RP/ареста/смерти запрещён (п. 4.10/4.11).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "пг1",
        "replacement": "PG (PowerGaming) — нападение без оружия на вооружённого или 1 против 3+ (п. 4.9).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "мг1",
        "replacement": "MG (MetaGaming) — передача OOC-информации в IC/голосовой чат запрещена (п. 3.7).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "рк1",
        "replacement": "RK — возвращение на место смерти (КД 20 мин, для МО — 10 мин) запрещено (п. 4.6).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "тк1",
        "replacement": "TK (TeamKill) — нанесение урона/убийство члена своей фракции/семьи/банды запрещено (п. 4.4).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "дб1",
        "replacement": "DB (DriveBy) — умышленный наезд авто на игрока / стрельба с водительского места запрещены (п. 4.8).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "опра",
        "replacement": "Сотрудники МВД/ФСИН/ФСБ обязаны хранить опру 120 часов и подать в течение 48 часов (п. 1.1 Гос).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "опк",
        "replacement": "Участник захвата обязан записывать опру и предоставить её в течение 24 часов по запросу (п. 1.1 Крим).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "кап1",
        "replacement": "На захвате запрещены маски и анимации после 5-й минуты (на особняке — всё время, п. 2.2 Крим).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "кап2",
        "replacement": "На захвате района запрещено взаимодействие с ТС после 05:30 (п. 3.2) и труднодоступные зоны после 6:00 (п. 2.5).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "кап3",
        "replacement": "Лимит нарушений на захвате: 5 для района (п. 3.3), 15 для особняка (п. 4.1). Читы = 2 нарушения.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "ник",
        "replacement": "Сменить нонРП-ник можно бесплатно через заявку в /mn > Изменить имя (РП-ник меняется за /donate).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "пер",
        "replacement": "Перенос аккаунта с 16-го сервера закрыт системой.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "св1",
        "replacement": "Свалка: 07:00, 11:00, 14:00, 19:00, 23:00 по МСК (/c 60).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "кт",
        "replacement": "Контейнеры: 08:00, 12:00, 16:00, 20:00, 00:00 по МСК (/c 60).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "сл",
        "replacement": "Слёт имущества происходит каждый PayDay с 08:00 до 23:00 по МСК (/c 60).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "вс1",
        "replacement": "Свалка: 07, 11, 14, 19, 23 | Конты: 08, 12, 16, 20, 00 | Слёты: 08:00–23:00 МСК (/c 60).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "пей1",
        "replacement": "PayDay приходит каждый час в XX:00 по МСК (/c 60): +1 опыт и +1 законопослушность.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "вр1",
        "replacement": "Точное серверное время по МСК: /c 60 | остаток срока в тюрьме/деморгане: /time.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "мп1",
        "replacement": "Ожидайте уведомления о мероприятии в общем чате.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "х2",
        "replacement": "Акции X2 объявляются в официальных группах проекта ВК/Telegram и в новостях лаунчера.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "онл",
        "replacement": "Онлайн можно посмотреть в окне Tab (или /find для вашей организации).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "мн1",
        "replacement": "Главное меню персонажа, статистика и настройки: /mn (или /mm).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "инв",
        "replacement": "Инвентарь открывается клавишей I (Ш) или командой /inv | Радиальное меню — зажать R (К).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "гпс",
        "replacement": "Откройте навигатор /gps — там указаны все работы, магазины, фракции и общественные места.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "тел",
        "replacement": "Открыть телефон: клавиша P (З) или команда /phone (купить можно в 24/7).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "док",
        "replacement": "Показать документы: /pass [ID] (паспорт), /lic [ID] (лицензии), /showmc [ID] (медкарта), /showvb [ID] (военник).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "служ",
        "replacement": "Вызов служб: /c 01 (МЧС) | /c 02 (Полиция) | /c 03 (Скорая) | /c 050 (Такси) | /c 090 (Механик).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "мчс",
        "replacement": "Вызвать сотрудников МЧС: /c 01.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "мвд",
        "replacement": "Вызвать полицию (МВД): /c 02.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "скор",
        "replacement": "Вызвать скорую медицинскую помощь: /c 03.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "такс",
        "replacement": "Вызвать такси: /c 050 (или через приложение в телефоне на P).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "мех",
        "replacement": "Вызвать автомеханика: /c 090.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "скр",
        "replacement": "Скриншот (F8) сохраняется в: Документы > RADMIR CRMP User Files > SAMP > screens.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "чат",
        "replacement": "Скрыть/показать чат — нажмите F7 дважды | консоль открывается на клавишу Ё (~).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "про",
        "replacement": "Ввести промокод: /pcode (или /mn > Промокод) | награда за рефералов: /referals.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "цвет",
        "replacement": "Подарить цветы игроку: /present [ID].",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "спв",
        "replacement": "Изменить точку спавна при входе: /setspawn.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "снг",
        "replacement": "Включить или выключить снег: /snow.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "рпр",
        "replacement": "Посмотреть свой RP-рейтинг: /info.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "врн",
        "replacement": "Проверить активные варны и срок окончания: /warns (спадает сам через 9 дней или в /donate).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "огр",
        "replacement": "Установить ограничитель скорости на авто: /limit [скорость].",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "пол",
        "replacement": "Сменить пол можно в больнице у врача командой /changesex.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "мед",
        "replacement": "Снять наркозависимость можно в больнице у врача командой /medhelpdrug.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "бой",
        "replacement": "Сменить стиль боя: /set_style | выйти на ринг в спортзале: /fight [ID].",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "рпк",
        "replacement": "RP-команды: /me (действие от 1-го лица) | /do (описание ситуации) | /try (попытка) | /b (нонРП чат).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "тс1",
        "replacement": "Управление авто: /car | припарковать: /park | открыть/закрыть: /lock (L) | завести: /en (Ctrl).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "тс2",
        "replacement": "Найти своё авто на карте: /car > Найти транспорт | включить фары: Alt | ремень: /rem.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "кл1",
        "replacement": "Передать ключи от автомобиля другому игроку: /allow [ID].",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "тест",
        "replacement": "Дать тест-драйв автомобиля на б/у рынке: /cm_test_drive [ID].",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "выс",
        "replacement": "Высадить пассажира из автомобиля: /eject [ID].",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "зар",
        "replacement": "Зарядить электромобиль можно командой /ic на АЗС (или вызовите механика /c 090).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "кан",
        "replacement": "Заправить авто из канистры: подойдите к машине, откройте инвентарь (I) и используйте канистру.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "рем",
        "replacement": "Ремкомплект и домкрат продаются в магазине автозапчастей (/gps > Магазины > Автозапчасти).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "прод",
        "replacement": "Продать авто: /sellmycar [ID] [цена] | обмен: /changecar [ID] | продать в гос: /sellcar.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "кв1",
        "replacement": "Свободные квартиры/дома: зелёные домики на карте или Риэлторское агентство (/gps).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "дом1",
        "replacement": "Меню дома: /home | продать игроку: /sellmyhome [ID] [цена] | в гос: /sellhome | оплата в Банке (/gps).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "подс",
        "replacement": "Подселить игрока в дом/квартиру: /home > Жильцы > Подселить (или /live [ID]).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "огр1",
        "replacement": "Управление огородом: /garden | продать огород игроку: /sellgarden [ID] [цена].",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "биз",
        "replacement": "Управление бизнесом: /business | продать игроку: /sellmybiz [ID] [цена] | гараж: /sellmygarage.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "верн",
        "replacement": "Забрать деньги/вещи после слёта недвижимости: /returnmoney (деньги) | /returnitems (предметы).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "тр1",
        "replacement": "Обмен предметами: /trade [ID] или через радиальное меню (R) | деньги: /pay [ID] [сумма].",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "ном",
        "replacement": "Номера на авто получаются в здании МВД (/gps > Гос. организации > МВД), установка через инвентарь.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "тюн",
        "replacement": "Тюнинг и починка авто: /gps > Автосервисы > Тюнинг-ателье / СТО.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "бу1",
        "replacement": "Б/У авторынок: /gps > Автосалоны и рынки > Б/У рынок.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "кио",
        "replacement": "ТЦ Киоски (рынок предметов и аксессуаров): /gps > Бизнесы > ТЦ Киоски.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "бнк",
        "replacement": "Оплатить дом/квартиру/бизнес/штрафы можно в отделении Банка (/gps > Общественные места > Банк).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "багж",
        "replacement": "Открыть багажник авто или шкаф дома: подойдите и нажмите Alt (либо через /car > Багажник).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "лиц",
        "replacement": "Права/лицензии: Автошкола (/gps), лицензёры (/liclist), Правительство или /donate.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "вб1",
        "replacement": "Военный билет можно получить, отслужив в армии (МО), либо приобрести в /donate.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "мк1",
        "replacement": "Медкарту можно оформить в любой Больнице (/gps > Больница) у сотрудника МЗ.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "ув1",
        "replacement": "Уволиться из организации можно командой /leave либо через лидера/заместителя (с работы — /quitjob).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "зп1",
        "replacement": "Онлайн фракции: /find | лидеры: /leaders | адвокаты: /advokats | лицензёры: /liclist.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "рац",
        "replacement": "Рация организации: /r (IC) и /rn (OOC) | волна департамента: /d (IC) и /dd (OOC).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "фм1",
        "replacement": "Семья: /family — меню | /f — чат семьи | /family_invite [ID] | /family_leave — выйти.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "бнд",
        "replacement": "Банда: /gang — меню | /fm и /nfm — чаты | /fm_mute — мут | /gang_spawn — спавн | /gang_leave — выйти.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "нак1",
        "replacement": "Наколки для банды набиваются в Тату-салоне (/gps > Бизнесы > Тату-салон). Полный доступ — «Пахан».",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "фк1",
        "replacement": "Футбольный клуб: /invite [ID] — принять | /fb_msg — чат ФК | сертификат — обучение на стадионе.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "черв",
        "replacement": "Червей можно накопать в охотничьем (Густом) лесу возле Батырево лопатой на Alt.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "рыб",
        "replacement": "Возьмите удочку в руки и нажмите Alt у воды (тяните сразу, когда клюёт). Сдача: /gps > Сдача улова.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "уд1",
        "replacement": "Удочку и наживку можно купить в рыболовном магазине: /gps > Ближайший рыболовный магазин.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "крб",
        "replacement": "Для работы краболовом требуется лицензия на рыбалку.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "охот",
        "replacement": "Охота: /gps > Охотничьи угодья (нужны лицензия на охоту и ружьё).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "бмб",
        "replacement": "Бомба для ВЧ: /gps > Стройка Южный (внутри здания под лестницей).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "угн",
        "replacement": "Закрытые ворота/забор на угонке взламываются отмычками (требуется навык взлома).",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "бреш",
        "replacement": "Команду на починку бреши в стене ВЧ должен выдать сотрудник 5+ ранга.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "сиг",
        "replacement": "Сигареты можно сдать/обменять у NPC на территории тюрьмы.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "бил",
        "replacement": "Арендовать билборд: подойдите к свободному билборду и нажмите Alt.",
        "enabled": true,
        "add_signature": false
      },
      {
        "trigger": "трн",
        "replacement": "В тренажёре в спортзале для бега используйте клавишу Shift.",
        "enabled": true,
        "add_signature": false
      }
    ],
    "hotkeys": [
      {
        "name": "Быстрый спек (/sp)",
        "vk": 49,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/sp ",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Выход из спека (/spoff)",
        "vk": 50,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/spoff",
        "press_enter": true,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Ответить Слежу (/pm)",
        "vk": 51,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/pm {id} Слежу",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Подкинуть игрока (/slap)",
        "vk": 52,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/slap {id}",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Заспавнить игрока (/spawn)",
        "vk": 53,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/spawn {id}",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Статистика игрока (/stats)",
        "vk": 54,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/stats {id}",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Деморган (/jail)",
        "vk": 55,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/jail {id} ",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Мут чата (/mute)",
        "vk": 56,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/mute {id} ",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Мут репорта (/rmute)",
        "vk": 57,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/rmute {id} ",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Телепорт авто (/getcar)",
        "vk": 69,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/getcar ",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Перевернуть ТС (/flip)",
        "vk": 70,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/flip",
        "press_enter": true,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Починить ТС (/fixcar)",
        "vk": 82,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/fixcar",
        "press_enter": true,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Телепорт к игроку (/goto)",
        "vk": 71,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/goto ",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Вернуться назад (/back)",
        "vk": 66,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/back",
        "press_enter": true,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Режим полёта (/fly)",
        "vk": 86,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/fly",
        "press_enter": true,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Установить GPS (/set_gps)",
        "vk": 67,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "/set_gps {id} ",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Админ-зона (/az -> /tplist)",
        "vk": 90,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": false,
        "teleport_az": true,
        "enabled": true
      },
      {
        "name": "Вкл/Выкл Авто-спек",
        "vk": 81,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "",
        "press_enter": false,
        "toggle_autospec": true,
        "unlock_autospec": false,
        "teleport_az": false,
        "enabled": true
      },
      {
        "name": "Авто-спек: Свободен (след.)",
        "vk": 88,
        "mod_alt": true,
        "mod_ctrl": false,
        "mod_shift": false,
        "command": "",
        "press_enter": false,
        "toggle_autospec": false,
        "unlock_autospec": true,
        "teleport_az": false,
        "enabled": true
      }
    ]
  }
};
