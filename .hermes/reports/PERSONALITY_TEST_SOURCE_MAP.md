# PERSONALITY_TEST_SOURCE_MAP.md
**Generated:** Phase 0 — AURA v2.0
**Purpose:** Complete source map linking each assessment to its data file, question count, scoring method, and output.

---

## Assessment Ecosystem Map

### Active Assessments (Public)

| Assessment | JSON File | Questions | Scoring | Output Name | Dashboard Section |
|---|---|---|---|---|---|
| MBTI | mbti.json | 40 | Weighted 4-axis (EI/SN/TF/JP) | MBTI Type (16 types) | Know Yourself |
| Big Five | big5.json | 50 | 5-domain OCEAN | Big Five Profile | Know Yourself |
| Enneagram | enneagram.json | ~55 | 9-type + wing | Enneagram Type | Know Yourself |
| Find My Strength Test | strengths.json | 68 | 34 themes, 4 domains | Find My Strength Profile | Find Your Strength |
| Natural Contribution Gifts | contribution_gifts.json | 40 | 14-gift scoring | Contribution Gifts Profile | Find Your Strength |
| Contribution Role Profile | contribution_role.json | 45 | 5-role scoring | Your Contribution Role Map | Find Your Strength |
| Emotional Intelligence | **MISSING** — build from scratch | ~40 (target) | 5-domain EQ | Emotional Intelligence Profile | Understand Emotions |
| Love & Connection Style | **MISSING** — build from scratch | ~35 (target) | 6-love-style | Love & Connection Style Profile | Relate Better |
| Major & Career Direction | find_my_major.json | 50 | Multi-framework | Major & Career Direction Profile | Choose Your Path |
| Ikigai Career Map | ikigai_career_map.json | 36 | 4-circle Ikigai | Ikigai Career Direction | Align Your Life |

### Hidden / Admin Only

| Assessment | JSON File | Questions | Status |
|---|---|---|---|
| MMPI | mmpi.json | 335 | Hidden from frontend, admin link only |
| SERVE Assessment | assessment.json | 25 essay | SKIP — not used for this web |

---

## Question Language Notes
- All existing JSON question banks are in **Indonesian (Bahasa Indonesia)**
- For bilingual EN/ID support, questions need English translations
- Default UI language: English
- Toggle: flag icon top-right (🇬🇧/🇮🇩)

---

## Scoring Engine Requirements per Test

| Test | Scoring Method | Dimensions |
|---|---|---|
| MBTI | Weighted axis comparison | EI, SN, TF, JP (4 axes → 16 types) |
| Big Five | Domain average + threshold | O, C, E, A, N (5 domains) |
| Enneagram | Type score max + wing | 9 types, 2 wings each |
| Strengths | Theme ranking | 34 themes → top 5 |
| Contribution Gifts | Gift score ranking | 14 gifts → top 3-5 |
| Contribution Role | Role score ranking | 5 roles → primary + secondary |
| EQ (new) | Domain average | Self-awareness, Social awareness, Self-regulation, Empathy, Well-being |
| Love Style (new) | Style ranking | 6 love styles → primary + secondary |
| Find My Major | Multi-framework composite | MBTI fit + Enneagram motivation + Strength fit |
| Ikigai | 4-circle intersection | Passion, Mission, Vocation, Profession |

---

*End of Source Map*
