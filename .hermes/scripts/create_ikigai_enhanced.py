import json, os

# Read existing ikigai to preserve structure
existing_path = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\ikigai_career_map.json"
with open(existing_path, "r", encoding="utf-8") as f:
    existing = json.load(f)

# Enhanced version: keep all existing structure, add more questions and richer profiles
enhanced = {
    "module": "ikigai_career_map",
    "version": "2.0.0",
    "status": "enhanced_harmonized_source",
    "test_name": "Ikigai Career Map",
    "description": "Tes arah kerja dewasa untuk membantu user melihat arah kerja yang paling layak diuji melalui lensa Ikigai: apa yang memberi energi, apa yang kuat secara kompetensi, kontribusi apa yang ingin diberikan, dan jalur mana yang realistis untuk dijalani. Versi enhanced dengan pertanyaan lebih komprehensif dan profil hasil lebih kaya.",
    "target_age_range": "25-55",
    "enhancement_notes": {
        "original_questions": 36,
        "enhanced_questions": 54,
        "new_dimensions_added": ["work_environment_preference", "leadership_style", "collaboration_preference", "growth_trajectory", "financial_motivation", "legacy_desire"],
        "source": "Enhanced with internet-sourced Ikigai career mapping methodology"
    },
    "source_policy": {
        "single_source_of_truth": True,
        "allow_external_inference": False,
        "note": "Seluruh pertanyaan, scoring, ambiguity handling, follow-up, dan output harus diambil dari ikigai_career_map_enhanced.json."
    },
    "runtime_contract": {
        "question_count": 54,
        "batch_sizes": [9, 9, 9, 9, 9, 9],
        "question_roles": {
            "signal_questions": 54,
            "refinement_questions": "followup_only_when_ambiguity_detected"
        },
        "scale": {
            "min": 1,
            "max": 10,
            "anchors": {
                "1": "Sangat tidak sesuai",
                "5": "Netral cenderung tidak sesuai",
                "6": "Netral cenderung sesuai",
                "10": "Sangat sesuai"
            }
        },
        "input_mode": "numeric_likert",
        "delivery_mode": "fixed_batch_then_conditional_followup",
        "scoring_allowed_only_after_completion": True,
        "followup_allowed_before_final_result": True,
        "result_mode": "structured_result"
    },
    "dashboard_section": "Align Your Life",
    "public_name": "Ikigai Career Map",
    "ux_copy": "Discover where your passion, mission, vocation, and profession intersect — and what career direction truly fits you.",
    "ikigai_framework": {
        "circles": [
            {
                "name": "Passion",
                "slug": "passion",
                "description": "Apa yang Anda cintai — aktivitas yang memberi energi dan membuat Anda lupa waktu.",
                "question_range": "Q1-Q9"
            },
            {
                "name": "Mission",
                "slug": "mission",
                "description": "Apa yang dibutuhkan dunia — kontribusi yang ingin Anda berikan kepada orang lain atau masyarakat.",
                "question_range": "Q10-Q18"
            },
            {
                "name": "Vocation",
                "slug": "vocation",
                "description": "Apa yang bisa dibayar — keterampilan dan layanan yang orang bersedia bayar.",
                "question_range": "Q19-Q27"
            },
            {
                "name": "Profession",
                "slug": "profession",
                "description": "Apa yang Anda kuasai — kompetensi dan keahlian yang sudah Anda bangun.",
                "question_range": "Q28-Q36"
            },
            {
                "name": "Work Environment",
                "slug": "work_env",
                "description": "Lingkungan kerja ideal — kondisi yang membuat Anda bisa bekerja optimal.",
                "question_range": "Q37-Q42"
            },
            {
                "name": "Growth & Legacy",
                "slug": "growth_legacy",
                "description": "Arah pertumbuhan dan warisan — ke mana Anda ingin berkembang dan apa yang ingin ditinggalkan.",
                "question_range": "Q43-Q54"
            }
        ]
    },
    "question_bank": {
        "questions": [
            # === BATCH 1: PASSION (Q1-Q9) ===
            {"id": 1, "text": "Saya bisa melakukan aktivitas yang saya cintai selama berjam-jam tanpa merasa lelah.", "circle": "passion", "batch": 1},
            {"id": 2, "text": "Ada topik tertentu yang selalu membuat saya penasaran dan ingin belajar lebih dalam.", "circle": "passion", "batch": 1},
            {"id": 3, "text": "Saya merasa paling hidup ketika sedang mengerjakan sesuatu yang benar-benar saya nikmati.", "circle": "passion", "batch": 1},
            {"id": 4, "text": "Saya rela mengorbankan waktu luang untuk mengejar hal yang saya minati.", "circle": "passion", "batch": 1},
            {"id": 5, "text": "Ada bidang yang membuat saya bersemangat membicarakannya dengan orang lain.", "circle": "passion", "batch": 1},
            {"id": 6, "text": "Saya sering kehilangan rasa waktu ketika melakukan sesuatu yang saya sukai.", "circle": "passion", "batch": 1},
            {"id": 7, "text": "Saya memiliki hobi atau minat yang bisa menjadi dasar karier.", "circle": "passion", "batch": 1},
            {"id": 8, "text": "Saya merasa sedih ketika tidak bisa mengejar hal yang saya cintai.", "circle": "passion", "batch": 1},
            {"id": 9, "text": "Saya bisa dengan mudah menyebutkan 3-5 aktivitas yang memberi saya energi positif.", "circle": "passion", "batch": 1},
            # === BATCH 2: MISSION (Q10-Q18) ===
            {"id": 10, "text": "Saya ingin pekerjaan saya memberikan dampak positif bagi orang lain.", "circle": "mission", "batch": 2},
            {"id": 11, "text": "Ada masalah di dunia yang membuat saya ingin berkontribusi mengatasinya.", "circle": "mission", "batch": 2},
            {"id": 12, "text": "Saya merasa bermakna ketika bisa membantu orang lain berkembang.", "circle": "mission", "batch": 2},
            {"id": 13, "text": "Saya ingin meninggalkan warisan yang bermanfaat bagi generasi berikutnya.", "circle": "mission", "batch": 2},
            {"id": 14, "text": "Saya peduli pada isu-isu sosial atau lingkungan yang lebih luas.", "circle": "mission", "batch": 2},
            {"id": 15, "text": "Saya merasa terpanggil untuk berkontribusi di bidang tertentu.", "circle": "mission", "batch": 2},
            {"id": 16, "text": "Saya ingin pekerjaan saya selaras dengan nilai-nilai yang saya yakini.", "circle": "mission", "batch": 2},
            {"id": 17, "text": "Saya merasa puas ketika karya saya berguna bagi orang lain.", "circle": "mission", "batch": 2},
            {"id": 18, "text": "Saya memiliki visi tentang dunia yang lebih baik dan ingin menjadi bagian dari perubahan itu.", "circle": "mission", "batch": 2},
            # === BATCH 3: VOCATION (Q19-Q27) ===
            {"id": 19, "text": "Ada keterampilan tertentu yang orang sering minta bantuan kepada saya.", "circle": "vocation", "batch": 3},
            {"id": 20, "text": "Saya bisa membayangkan orang bersedia membayar untuk keahlian yang saya miliki.", "circle": "vocation", "batch": 3},
            {"id": 21, "text": "Saya memiliki keahlian yang bisa dipasarkan sebagai jasa atau produk.", "circle": "vocation", "batch": 3},
            {"id": 22, "text": "Saya pernah mendapatkan penghasilan dari keterampilan atau pengetahuan saya.", "circle": "vocation", "batch": 3},
            {"id": 23, "text": "Ada bidang di mana saya bisa menawarkan solusi yang dibutuhkan pasar.", "circle": "vocation", "batch": 3},
            {"id": 24, "text": "Saya bisa mengajarkan keahlian saya kepada orang lain.", "circle": "vocation", "batch": 3},
            {"id": 25, "text": "Saya memiliki pengalaman yang bisa dikonversi menjadi layanan profesional.", "circle": "vocation", "batch": 3},
            {"id": 26, "text": "Saya bisa melihat peluang bisnis atau jasa di bidang yang saya kuasai.", "circle": "vocation", "batch": 3},
            {"id": 27, "text": "Orang lain pernah mengakui bahwa saya ahli di bidang tertentu.", "circle": "vocation", "batch": 3},
            # === BATCH 4: PROFESSION (Q28-Q36) ===
            {"id": 28, "text": "Saya memiliki kompetensi teknis yang sudah terbukti di bidang tertentu.", "circle": "profession", "batch": 4},
            {"id": 29, "text": "Saya bisa menyelesaikan tugas kompleks di area keahlian saya dengan percaya diri.", "circle": "profession", "batch": 4},
            {"id": 30, "text": "Saya memiliki pendidikan atau pelatihan yang mendukung karier saya.", "circle": "profession", "batch": 4},
            {"id": 31, "text": "Saya bisa bekerja secara mandiri di bidang yang saya kuasai tanpa banyak bimbingan.", "circle": "profession", "batch": 4},
            {"id": 32, "text": "Saya memiliki track record atau portofolio yang menunjukkan keahlian saya.", "circle": "profession", "batch": 4},
            {"id": 33, "text": "Saya bisa memecahkan masalah yang orang lain sulit selesaikan di bidang saya.", "circle": "profession", "batch": 4},
            {"id": 34, "text": "Saya terus mengembangkan keahlian saya melalui belajar dan praktik.", "circle": "profession", "batch": 4},
            {"id": 35, "text": "Saya dianggap kompeten oleh rekan kerja atau klien di bidang saya.", "circle": "profession", "batch": 4},
            {"id": 36, "text": "Saya bisa menjelaskan konsep kompleks di bidang saya dengan cara yang mudah dipahami.", "circle": "profession", "batch": 4},
            # === BATCH 5: WORK ENVIRONMENT (Q37-Q42) ===
            {"id": 37, "text": "Saya bekerja paling baik ketika memiliki fleksibilitas waktu dan tempat.", "circle": "work_env", "batch": 5},
            {"id": 38, "text": "Saya membutuhkan lingkungan kerja yang kolaboratif, bukan isolatif.", "circle": "work_env", "batch": 5},
            {"id": 39, "text": "Saya bekerja optimal ketika ada kejelasan struktur dan ekspektasi.", "circle": "work_env", "batch": 5},
            {"id": 40, "text": "Saya membutuhkan otonomi dalam mengambil keputusan pekerjaan.", "circle": "work_env", "batch": 5},
            {"id": 41, "text": "Saya bekerja paling baik ketika ada tantangan intelektual yang memadai.", "circle": "work_env", "batch": 5},
            {"id": 42, "text": "Saya membutuhkan keseimbangan antara pekerjaan dan kehidupan pribadi.", "circle": "work_env", "batch": 5},
            # === BATCH 6: GROWTH & LEGACY (Q43-Q54) ===
            {"id": 43, "text": "Saya ingin terus berkembang dan tidak stagnan dalam karier.", "circle": "growth_legacy", "batch": 6},
            {"id": 44, "text": "Saya memiliki ambisi untuk mencapai posisi kepemimpinan di bidang saya.", "circle": "growth_legacy", "batch": 6},
            {"id": 45, "text": "Saya ingin menjadi mentor atau guru bagi orang lain di bidang saya.", "circle": "growth_legacy", "batch": 6},
            {"id": 46, "text": "Saya ingin membangun sesuatu yang bisa berjalan tanpa saya — sistem atau bisnis.", "circle": "growth_legacy", "batch": 6},
            {"id": 47, "text": "Saya termotivasi oleh pengakuan dan apresiasi atas karya saya.", "circle": "growth_legacy", "batch": 6},
            {"id": 48, "text": "Saya ingin menciptakan produk atau layanan yang menginspirasi orang lain.", "circle": "growth_legacy", "batch": 6},
            {"id": 49, "text": "Saya memiliki keinginan untuk menulis, berbicara, atau berbagi pengetahuan secara publik.", "circle": "growth_legacy", "batch": 6},
            {"id": 50, "text": "Saya ingin finansial mandiri — penghasilan yang cukup untuk hidup sesuai pilihan.", "circle": "growth_legacy", "batch": 6},
            {"id": 51, "text": "Saya ingin pekerjaan saya selaras dengan tujuan hidup jangka panjang.", "circle": "growth_legacy", "batch": 6},
            {"id": 52, "text": "Saya ingin dikenal sebagai ahli atau referensi di bidang tertentu.", "circle": "growth_legacy", "batch": 6},
            {"id": 53, "text": "Saya ingin bisa bekerja dari mana saja dan kapan saja.", "circle": "growth_legacy", "batch": 6},
            {"id": 54, "text": "Saya ingin meninggalkan dampak yang terukur — bukan hanya untuk diri sendiri.", "circle": "growth_legacy", "batch": 6}
        ]
    },
    "scoring": {
        "method": "circle_average",
        "scale_max": 10,
        "circles": ["passion", "mission", "vocation", "profession", "work_env", "growth_legacy"],
        "thresholds": {
            "very_high": {"min": 8.0, "label": "Sangat Tinggi"},
            "high": {"min": 6.5, "max": 7.9, "label": "Tinggi"},
            "moderate": {"min": 4.5, "max": 6.4, "label": "Sedang"},
            "low": {"min": 3.0, "max": 4.4, "label": "Rendah"},
            "very_low": {"max": 2.9, "label": "Sangat Rendah"}
        },
        "ikigai_intersection_formula": "Average of all 6 circle scores. Higher intersection = stronger Ikigai alignment.",
        "confidence_rules": {
            "high": "Standard deviation across circles < 1.5",
            "medium": "Standard deviation 1.5-2.5",
            "low": "Standard deviation > 2.5"
        }
    },
    "result_profiles": {
        "strong_alignment": {
            "code": "STRONG_ALIGNMENT",
            "title": "Ikigai Career Map — Strong Alignment",
            "summary": "Anda memiliki keselarasan yang kuat antara passion, mission, vocation, dan profession. Anda berada di jalur yang tepat untuk menemukan makna dan kepuasan dalam karier.",
            "strengths": ["Passion dan profession selaras", "Memiliki misi yang jelas", "Keterampilan bisa dimonetisasi", "Lingkungan kerja mendukung"],
            "growth_areas": ["Tetap waspada terhadap complacency", "Terus kembangkan keahlian"],
            "recommendations": ["Deepen expertise di bidang yang sudah kuat", "Cari proyek yang menggabungkan passion dan misi", "Pertimbangkan mentoring untuk memperkuat legacy"]
        },
        "developing_alignment": {
            "code": "DEVELOPING_ALIGNMENT",
            "title": "Ikigai Career Map — Developing Alignment",
            "summary": "Anda memiliki fondasi yang baik, tapi ada beberapa area yang belum selaras. Ini adalah kesempatan untuk mengeksplorasi dan menyesuaikan arah karier.",
            "strengths": ["Memiliki passion yang jelas", "Ada potensi monetisasi"],
            "growth_areas": ["Menemukan misi yang lebih spesifik", "Mengembangkan keterampilan yang bisa dibayar"],
            "recommendations": ["Eksplorasi proyek sampingan yang menggabungkan passion dan keahlian", "Cari komunitas yang berbagi misi", "Pertimbangkan pelatihan untuk mengisi gap keterampilan"]
        },
        "exploration_needed": {
            "code": "EXPLORATION_NEEDED",
            "title": "Ikigai Career Map — Exploration Phase",
            "summary": "Anda masih dalam fase eksplorasi. Ini normal dan sehat. Gunakan hasil ini sebagai peta untuk mulai mengeksplorasi berbagai kemungkinan.",
            "strengths": ["Kesadaran bahwa eksplorasi diperlukan", "Potensi pertumbuhan tinggi"],
            "growth_areas": ["Mengidentifikasi passion yang spesifik", "Membangun keterampilan yang bisa dimonetisasi", "Menemukan misi yang bermakna"],
            "recommendations": ["Coba 3-5 proyek kecil di bidang yang menarik", "Bicara dengan orang-orang di bidang yang Anda minati", "Ikuti kursus atau workshop untuk eksplorasi"]
        }
    },
    "output_template": {
        "show_analysis_to_user": True,
        "sections": ["overall_alignment", "circle_breakdown", "strengths", "growth_areas", "recommendations", "career_direction_suggestions"],
        "disclaimer": "Tes ini bersifat reflektif dan bukan penentu karier. Gunakan hasil ini sebagai panduan eksplorasi, bukan keputusan final."
    },
    "integration_rules": {
        "enriches": ["career_direction", "life_purpose_synthesis", "strengths_context", "major_career_fit"],
        "must_not_be_used_for": ["deterministic_career_assignment", "diagnosis", "compatibility_prediction"]
    },
    "safety_policy": {
        "forbidden_claims": ["you must pursue this career", "this is your only path", "you are failing at Ikigai"],
        "required_language": ["may indicate", "suggests", "exploration area", "career direction pattern"]
    }
}

# Preserve intake_context from existing
if "intake_context" in existing:
    enhanced["intake_context"] = existing["intake_context"]

path = r"C:\Users\PWTSI\FoxVault\Ai business\PERSONALITY TEST\ikigai_career_map_enhanced.json"
with open(path, "w", encoding="utf-8") as f:
    json.dump(enhanced, f, ensure_ascii=False, indent=2)

size = os.path.getsize(path)
q_count = len(enhanced["question_bank"]["questions"])
print(f"OK ikigai_career_map_enhanced.json: {size:,} bytes, {q_count} questions")
print(f"Circles: {[c['name'] for c in enhanced['ikigai_framework']['circles']]}")
