import json, os

eq_test = {
    "module": "eq_test",
    "version": "1.0.0",
    "status": "final_harmonized_source",
    "description": "Source of truth untuk Emotional Intelligence Profile.",
    "test_contract": {
        "test_name": "Emotional Intelligence Profile",
        "abbreviation": "EQ",
        "family": "Emotional Intelligence",
        "language_mode": "ui_only",
        "question_language": "id",
        "question_delivery_mode": "strict_batch_verbatim",
        "total_questions": 40,
        "batch_count": 4,
        "batch_sizes": [10, 10, 10, 10],
        "answer_format": {
            "type": "numeric_likert",
            "scale_min": 1,
            "scale_max": 10,
            "labels": {"1": "Sangat Tidak Setuju", "5": "Netral", "10": "Sangat Setuju"},
            "input_mode": "space_separated_numbers_per_batch",
            "strict_count_match": True
        },
        "scoring_precondition": {
            "must_complete_all_required_questions": True,
            "minimum_completion_rate": 1.0,
            "incomplete_answer_action": "scoring_forbidden"
        }
    },
    "dashboard_section": "Understand Emotions",
    "public_name": "Emotional Intelligence Profile",
    "ux_copy": "Understand how you recognize emotions, regulate yourself, read others, and build healthier relationships.",
    "trait_framework": {
        "domains": ["Self-Awareness", "Social-Awareness", "Self-Regulation", "Empathy", "Emotional-Wellbeing"],
        "domain_descriptions": {
            "Self-Awareness": "Kemampuan mengenali emosi sendiri dan memahami pemicu emosi.",
            "Social-Awareness": "Kemampuan membaca situasi sosial dan merasakan apa yang dirasakan orang lain.",
            "Self-Regulation": "Kemampuan mengelola emosi dan tetap tenang dalam tekanan.",
            "Empathy": "Kemampuan merasakan dan memahami perspektif orang lain.",
            "Emotional-Wellbeing": "Keseimbangan emosi secara keseluruhan dan ketahanan menghadapi tantangan."
        }
    },
    "question_bank": {
        "questions": [
            {"id": 1, "text": "Saya bisa mengenali emosi yang sedang saya rasakan saat itu juga.", "domain": "Self-Awareness", "batch": 1},
            {"id": 2, "text": "Saya memahami apa yang memicu emosi negatif saya.", "domain": "Self-Awareness", "batch": 1},
            {"id": 3, "text": "Saya tahu bagaimana emosi saya mempengaruhi keputusan yang saya buat.", "domain": "Self-Awareness", "batch": 1},
            {"id": 4, "text": "Saya bisa menjelaskan mengapa saya merasa tertentu tanpa bingung.", "domain": "Self-Awareness", "batch": 1},
            {"id": 5, "text": "Saya menyadari kekuatan dan kelemahan emosional saya.", "domain": "Self-Awareness", "batch": 1},
            {"id": 6, "text": "Saya bisa membedakan antara marah, frustrasi, dan kekecewaan.", "domain": "Self-Awareness", "batch": 1},
            {"id": 7, "text": "Saya tahu kapan saya mulai stres sebelum benar-benar kewalahan.", "domain": "Self-Awareness", "batch": 1},
            {"id": 8, "text": "Saya memahami nilai-nilai yang mendorong reaksi emosional saya.", "domain": "Self-Awareness", "batch": 1},
            {"id": 9, "text": "Saya bisa mengenali pola emosi berulang dalam hidup saya.", "domain": "Self-Awareness", "batch": 1},
            {"id": 10, "text": "Saya jujur kepada diri sendiri tentang perasaan saya, meski tidak nyaman.", "domain": "Self-Awareness", "batch": 1},
            {"id": 11, "text": "Saya bisa membaca suasana hati ruangan saat masuk.", "domain": "Social-Awareness", "batch": 2},
            {"id": 12, "text": "Saya peka terhadap bahasa tubuh dan ekspresi wajah orang lain.", "domain": "Social-Awareness", "batch": 2},
            {"id": 13, "text": "Saya memahami dinamika kekuasaan dalam kelompok.", "domain": "Social-Awareness", "batch": 2},
            {"id": 14, "text": "Saya bisa merasakan ketika ada ketegangan antara orang lain.", "domain": "Social-Awareness", "batch": 2},
            {"id": 15, "text": "Saya memperhatikan ketika seseorang merasa tersinggung meski tidak mengatakannya.", "domain": "Social-Awareness", "batch": 2},
            {"id": 16, "text": "Saya memahami norma sosial dan aturan tidak tertulis dalam kelompok.", "domain": "Social-Awareness", "batch": 2},
            {"id": 17, "text": "Saya bisa menyesuaikan perilaku saya sesuai konteks sosial.", "domain": "Social-Awareness", "batch": 2},
            {"id": 18, "text": "Saya menyadari ketika seseorang membutuhkan ruang atau dukungan.", "domain": "Social-Awareness", "batch": 2},
            {"id": 19, "text": "Saya memahami perspektif budaya yang berbeda dari saya.", "domain": "Social-Awareness", "batch": 2},
            {"id": 20, "text": "Saya bisa merasakan energi emosional suatu kelompok.", "domain": "Social-Awareness", "batch": 2},
            {"id": 21, "text": "Saya bisa tetap tenang dalam situasi yang menegangkan.", "domain": "Self-Regulation", "batch": 3},
            {"id": 22, "text": "Saya tidak langsung bereaksi saat marah — saya memberi jeda dulu.", "domain": "Self-Regulation", "batch": 3},
            {"id": 23, "text": "Saya bisa mengubah pikiran negatif menjadi lebih konstruktif.", "domain": "Self-Regulation", "batch": 3},
            {"id": 24, "text": "Saya tetap produktif meski sedang tidak mood.", "domain": "Self-Regulation", "batch": 3},
            {"id": 25, "text": "Saya bisa menahan godaan untuk membalas dengan kasar.", "domain": "Self-Regulation", "batch": 3},
            {"id": 26, "text": "Saya bisa memahami perasaan orang lain meski berbeda dari saya.", "domain": "Empathy", "batch": 3},
            {"id": 27, "text": "Saya benar-benar mendengarkan ketika orang bercerita tentang masalahnya.", "domain": "Empathy", "batch": 3},
            {"id": 28, "text": "Saya bisa membayangkan diri di posisi orang lain.", "domain": "Empathy", "batch": 3},
            {"id": 29, "text": "Saya merespons kesedihan orang lain dengan tulus, bukan sekadar basa-basi.", "domain": "Empathy", "batch": 3},
            {"id": 30, "text": "Saya peka terhadap kebutuhan emosional orang yang saya sayangi.", "domain": "Empathy", "batch": 3},
            {"id": 31, "text": "Saya merasa secara umum puas dengan kehidupan saya.", "domain": "Emotional-Wellbeing", "batch": 4},
            {"id": 32, "text": "Saya bisa bangkit kembali setelah mengalami kegagalan.", "domain": "Emotional-Wellbeing", "batch": 4},
            {"id": 33, "text": "Saya memiliki cara sehat untuk melepas stres.", "domain": "Emotional-Wellbeing", "batch": 4},
            {"id": 34, "text": "Saya merasa optimis tentang masa depan.", "domain": "Emotional-Wellbeing", "batch": 4},
            {"id": 35, "text": "Saya tidak terlalu lama menyimpan dendam.", "domain": "Emotional-Wellbeing", "batch": 4},
            {"id": 36, "text": "Saya bisa meminta bantuan ketika saya membutuhkannya.", "domain": "Emotional-Wellbeing", "batch": 4},
            {"id": 37, "text": "Saya bisa mengekspresikan emosi saya dengan cara yang sehat.", "domain": "Self-Regulation", "batch": 4},
            {"id": 38, "text": "Saya peduli pada perasaan orang lain saat menyampaikan pendapat.", "domain": "Empathy", "batch": 4},
            {"id": 39, "text": "Saya bisa merayakan keberhasilan orang lain tanpa iri.", "domain": "Social-Awareness", "batch": 4},
            {"id": 40, "text": "Saya merasa nyaman dengan siapa saya secara emosional.", "domain": "Self-Awareness", "batch": 4}
        ]
    },
    "scoring": {
        "method": "domain_average",
        "scale_max": 10,
        "thresholds": {
            "very_high": {"min": 8.0, "label": "Sangat Tinggi"},
            "high": {"min": 6.5, "max": 7.9, "label": "Tinggi"},
            "moderate": {"min": 4.5, "max": 6.4, "label": "Sedang"},
            "low": {"min": 3.0, "max": 4.4, "label": "Rendah"},
            "very_low": {"max": 2.9, "label": "Sangat Rendah"}
        },
        "overall_eq_formula": "average of all 5 domain scores",
        "confidence_rules": {
            "high": "Standard deviation across domains < 1.5",
            "medium": "Standard deviation 1.5-2.5",
            "low": "Standard deviation > 2.5"
        }
    },
    "result_profiles": {
        "high_eq": {
            "code": "HIGH_EQ",
            "title": "Emotional Intelligence — High",
            "summary": "Anda memiliki kecerdasan emosional yang tinggi. Anda memahami emosi sendiri dengan baik, peka terhadap orang lain, dan mampu mengelola respons emosional secara sehat.",
            "strengths": ["Kesadaran diri kuat", "Regulasi emosi baik", "Empati tinggi", "Hubungan interpersonal sehat"],
            "growth_areas": ["Tetap waspada terhadap burnout emosional", "Jangan terlalu menyerap emosi orang lain"],
            "recommendations": ["Teruskan praktik refleksi emosi", "Gunakan EQ Anda untuk membantu orang lain berkembang"]
        },
        "moderate_eq": {
            "code": "MODERATE_EQ",
            "title": "Emotional Intelligence — Moderate",
            "summary": "Kecerdasan emosional Anda berada di tingkat sedang. Ada beberapa area yang sudah kuat dan beberapa yang bisa dikembangkan lebih lanjut.",
            "strengths": ["Memiliki dasar kesadaran emosi", "Bisa berempati dalam banyak situasi"],
            "growth_areas": ["Regulasi emosi saat stres", "Membaca dinamika sosial yang kompleks"],
            "recommendations": ["Latihan mindfulness untuk meningkatkan kesadaran diri", "Perhatikan bahasa tubuh orang lain lebih sering"]
        },
        "developing_eq": {
            "code": "DEVELOPING_EQ",
            "title": "Emotional Intelligence — Developing",
            "summary": "Kecerdasan emosional Anda masih dalam tahap perkembangan. Ini bukan kelemahan — ini adalah area yang bisa Anda latih secara aktif.",
            "strengths": ["Kesadaran bahwa EQ penting", "Potensi pertumbuhan tinggi"],
            "growth_areas": ["Mengenali emosi sendiri", "Mengelola respons emosional", "Membaca sinyal sosial"],
            "recommendations": ["Mulai dengan journaling emosi harian", "Latihan active listening", "Cari feedback dari orang terpercaya"]
        }
    },
    "output_template": {
        "show_analysis_to_user": True,
        "sections": ["overall_score", "domain_breakdown", "strengths", "growth_areas", "recommendations"],
        "disclaimer": "Tes ini bersifat reflektif dan bukan diagnosis klinis."
    },
    "integration_rules": {
        "enriches": ["relationship_insights", "leadership_style", "teamwork_recommendations", "conflict_style"],
        "must_not_be_used_for": ["career_matching", "diagnosis", "deterministic_compatibility_prediction"]
    },
    "safety_policy": {
        "forbidden_claims": ["you have low EQ", "you are emotionally broken", "this diagnoses your emotional health"],
        "required_language": ["may indicate", "suggests", "growth area", "emotional skill pattern"]
    }
}

path = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\eq_test.json"
with open(path, "w", encoding="utf-8") as f:
    json.dump(eq_test, f, ensure_ascii=False, indent=2)

size = os.path.getsize(path)
q_count = len(eq_test["question_bank"]["questions"])
print(f"OK eq_test.json: {size:,} bytes, {q_count} questions")
