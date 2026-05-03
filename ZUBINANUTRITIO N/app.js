import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";

const supabaseConfig = {
  url: "https://swqkrkekhkxgwilhcgud.supabase.co",
  anonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InN3cWtya2VraGt4Z3dpbGhjZ3VkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Nzc2MzI2MjUsImV4cCI6MjA5MzIwODYyNX0.D6lcM7D7at9jGGqcFMZHdWFzyYdglOtGpVNuKkyxaNA"
};

const ARTICLE_TABLE = "articles";

const translations = {
  id: {
    languageOptions: {
      id: "Indonesia",
      en: "Inggris",
      ja: "Jepang"
    },
    metaTitleHome: "ZubinaNutrition | Portal Gizi Modern",
    metaTitleAdmin: "ZubinaNutrition Admin | Kelola Artikel",
    brand: "ZubinaNutrition",
    navHome: "Beranda",
    navArticles: "Artikel",
    navBmi: "Kalkulator BMI",
    navAdmin: "Admin",
    navPrimary: "Navigasi utama",
    heroHighlights: "Sorotan portal",
    langLabel: "Bahasa",
    themeToggle: "Ganti mode warna",
    heroKicker: "Portal gizi modern",
    heroTitle: "Gizi Cerdas untuk Hidup Lebih Baik",
    heroSubtitle: "Ruang digital untuk memilih makanan, memahami tubuh, dan membangun kebiasaan sehat dengan data yang rapi.",
    ctaExplore: "Jelajahi Artikel",
    ctaBmi: "Hitung BMI",
    heroStatArticlesValue: "Real-time",
    heroStatArticles: "Artikel kurasi",
    heroStatMinutesValue: "5-7",
    heroStatMinutes: "Menit baca",
    heroStatFocusValue: "Harian",
    heroStatFocus: "Fokus sehat",
    articleKicker: "Pustaka nutrisi",
    articleTitle: "Artikel terbaru",
    articleIntro: "Konten singkat, visual, dan mudah dipindai untuk pilihan makan yang lebih sadar.",
    searchLabel: "Pencarian",
    searchPlaceholder: "Cari berdasarkan judul",
    filterLabel: "Kategori",
    articlesStatusLoading: "Memuat artikel",
    articlesStatusLive: "Terhubung real-time",
    articlesStatusDemo: "Mode contoh aktif",
    articlesStatusError: "Data belum dapat dimuat",
    emptyArticles: "Belum ada artikel yang cocok.",
    categoryUnknown: "Kategori",
    imageFallback: "Gambar artikel",
    bmiKicker: "Kalkulator BMI",
    bmiTitle: "Cek indeks massa tubuh",
    bmiIntro: "Masukkan data tubuh untuk melihat kategori dan saran kesehatan yang relevan.",
    bmiAge: "Usia",
    bmiAgePlaceholder: "Contoh: 25",
    bmiUnitYears: "tahun",
    bmiHeight: "Tinggi badan",
    bmiWeight: "Berat badan",
    bmiHeightPlaceholder: "Contoh: 170",
    bmiWeightPlaceholder: "Contoh: 65",
    bmiCalculate: "Hitung BMI",
    bmiReset: "Reset",
    bmiResultLabel: "Hasil BMI",
    bmiEmptyValue: "--",
    bmiWaiting: "Menunggu data",
    bmiInputError: "Masukkan tinggi dan berat yang valid.",
    bmiUnitCm: "cm",
    bmiUnitKg: "kg",
    bmiScaleLow: "Kurang",
    bmiScaleNormal: "Normal",
    bmiScaleHigh: "Tinggi",
    bmiCategories: {
      underweight: "Berat kurang",
      normal: "Normal",
      overweight: "Berat berlebih",
      obese: "Obesitas"
    },
    bmiTips: {
      waiting: "Hasil dan tips akan tampil di sini.",
      underweight: "Tambah asupan padat gizi seperti telur, ikan, kacang, alpukat, dan susu sesuai kebutuhan harian.",
      normal: "Pertahankan pola makan seimbang, tidur cukup, minum air, dan bergerak rutin agar energi tetap stabil.",
      overweight: "Perbanyak sayur, protein tanpa lemak, dan serat; kurangi minuman manis serta porsi camilan tinggi kalori.",
      obese: "Prioritaskan perubahan bertahap dan konsultasikan rencana makan dengan tenaga kesehatan bila memungkinkan."
    },
    footerText: "Dibuat untuk keputusan makan yang lebih tenang dan sadar.",
    footerAdmin: "Masuk Admin",
    adminEyebrow: "Ruang editor",
    adminTitle: "Dashboard artikel gizi",
    adminSubtitle: "Kelola konten yang tampil di halaman pengguna secara real-time.",
    adminMetricTotal: "Total artikel",
    adminMetricCategories: "Kategori aktif",
    adminMetricStatus: "Status Supabase",
    adminDashboard: "Dashboard",
    adminStatusReady: "Siap",
    adminStatusDemo: "Konfigurasi diperlukan",
    adminFormTitleAdd: "Tambah artikel",
    adminFormTitleEdit: "Edit artikel",
    adminTitleLabel: "Judul",
    adminContentLabel: "Konten",
    adminImageLabel: "URL gambar",
    adminCategoryLabel: "Kategori",
    adminTitlePlaceholder: "Tulis judul artikel",
    adminContentPlaceholder: "Tulis ringkasan bernutrisi",
    adminImagePlaceholder: "https://contoh.com/gambar.jpg",
    adminSubmitAdd: "Terbitkan",
    adminSubmitUpdate: "Simpan perubahan",
    adminCancel: "Batal edit",
    adminPreviewTitle: "Pratinjau",
    adminPreviewEmptyTitle: "Judul artikel",
    adminPreviewEmptyContent: "Ringkasan artikel akan muncul di sini.",
    adminPreviewImageAlt: "Pratinjau gambar artikel",
    adminListTitle: "Daftar artikel",
    adminListSubtitle: "Perubahan tersimpan langsung ke Supabase.",
    adminEmptyList: "Belum ada artikel.",
    adminEdit: "Edit",
    adminDelete: "Hapus",
    adminDeleteConfirm: "Hapus artikel ini?",
    adminSaveSuccess: "Artikel berhasil diterbitkan.",
    adminUpdateSuccess: "Artikel berhasil diperbarui.",
    adminDeleteSuccess: "Artikel berhasil dihapus.",
    adminValidationError: "Lengkapi judul, konten, gambar, dan kategori.",
    adminConfigWarning: "Isi konfigurasi Supabase di app.js untuk mengaktifkan database.",
    adminOperationError: "Operasi belum berhasil. Periksa konfigurasi, RLS, atau policy Supabase.",
    databaseReady: "Aktif",
    databaseMissing: "Perlu konfigurasi",
    categories: {
      all: "Semua kategori",
      balanced: "Gizi Seimbang",
      protein: "Protein",
      hydration: "Hidrasi",
      kids: "Anak & Remaja",
      mealprep: "Meal Prep",
      wellness: "Wellness"
    },
    demoArticles: [
      {
        title: "Piring Seimbang untuk Hari Produktif",
        content: "Kombinasikan karbohidrat kompleks, protein, sayur berwarna, dan lemak baik agar energi lebih tahan lama.",
        category: "balanced",
        image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=900&q=85"
      },
      {
        title: "Protein Praktis Setelah Olahraga",
        content: "Telur, tempe, ikan, yogurt, dan kacang bisa membantu pemulihan otot tanpa membuat menu terasa rumit.",
        category: "protein",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85"
      },
      {
        title: "Hidrasi yang Tidak Membosankan",
        content: "Air putih tetap utama, tetapi potongan buah segar dan jadwal minum kecil bisa menjaga kebiasaan tetap konsisten.",
        category: "hydration",
        image: "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?auto=format&fit=crop&w=900&q=85"
      }
    ]
  },
  en: {
    languageOptions: {
      id: "Indonesian",
      en: "English",
      ja: "Japanese"
    },
    metaTitleHome: "ZubinaNutrition | Modern Nutrition Portal",
    metaTitleAdmin: "ZubinaNutrition Admin | Manage Articles",
    brand: "ZubinaNutrition",
    navHome: "Home",
    navArticles: "Articles",
    navBmi: "BMI Calculator",
    navAdmin: "Admin",
    navPrimary: "Primary navigation",
    heroHighlights: "Portal highlights",
    langLabel: "Language",
    themeToggle: "Switch color mode",
    heroKicker: "Modern nutrition portal",
    heroTitle: "Smart Nutrition for a Better Life",
    heroSubtitle: "A digital space for choosing food, understanding your body, and building healthy habits with clean data.",
    ctaExplore: "Explore Articles",
    ctaBmi: "Calculate BMI",
    heroStatArticlesValue: "Real-time",
    heroStatArticles: "Curated articles",
    heroStatMinutesValue: "5-7",
    heroStatMinutes: "Minute reads",
    heroStatFocusValue: "Daily",
    heroStatFocus: "Health focus",
    articleKicker: "Nutrition library",
    articleTitle: "Latest articles",
    articleIntro: "Short, visual, scan-friendly content for more mindful food choices.",
    searchLabel: "Search",
    searchPlaceholder: "Search by title",
    filterLabel: "Category",
    articlesStatusLoading: "Loading articles",
    articlesStatusLive: "Real-time connected",
    articlesStatusDemo: "Demo mode active",
    articlesStatusError: "Data cannot be loaded yet",
    emptyArticles: "No matching articles yet.",
    categoryUnknown: "Category",
    imageFallback: "Article image",
    bmiKicker: "BMI Calculator",
    bmiTitle: "Check your body mass index",
    bmiIntro: "Enter your body data to see your category and relevant health tips.",
    bmiAge: "Age",
    bmiAgePlaceholder: "Example: 25",
    bmiUnitYears: "years",
    bmiHeight: "Height",
    bmiWeight: "Weight",
    bmiHeightPlaceholder: "Example: 170",
    bmiWeightPlaceholder: "Example: 65",
    bmiCalculate: "Calculate BMI",
    bmiReset: "Reset",
    bmiResultLabel: "BMI result",
    bmiEmptyValue: "--",
    bmiWaiting: "Waiting for data",
    bmiInputError: "Enter a valid height and weight.",
    bmiUnitCm: "cm",
    bmiUnitKg: "kg",
    bmiScaleLow: "Low",
    bmiScaleNormal: "Normal",
    bmiScaleHigh: "High",
    bmiCategories: {
      underweight: "Underweight",
      normal: "Normal",
      overweight: "Overweight",
      obese: "Obese"
    },
    bmiTips: {
      waiting: "Your result and tips will appear here.",
      underweight: "Add nutrient-dense foods such as eggs, fish, nuts, avocado, and milk based on your daily needs.",
      normal: "Keep a balanced diet, sleep well, drink water, and move regularly to maintain steady energy.",
      overweight: "Add vegetables, lean protein, and fiber; reduce sweet drinks and high-calorie snack portions.",
      obese: "Prioritize gradual changes and consult a health professional for a meal plan when possible."
    },
    footerText: "Made for calmer, more mindful food decisions.",
    footerAdmin: "Admin Access",
    adminEyebrow: "Editor space",
    adminTitle: "Nutrition article dashboard",
    adminSubtitle: "Manage the content shown on the user page in real time.",
    adminMetricTotal: "Total articles",
    adminMetricCategories: "Active categories",
    adminMetricStatus: "Supabase status",
    adminDashboard: "Dashboard",
    adminStatusReady: "Ready",
    adminStatusDemo: "Configuration needed",
    adminFormTitleAdd: "Add article",
    adminFormTitleEdit: "Edit article",
    adminTitleLabel: "Title",
    adminContentLabel: "Content",
    adminImageLabel: "Image URL",
    adminCategoryLabel: "Category",
    adminTitlePlaceholder: "Write the article title",
    adminContentPlaceholder: "Write a nutritious summary",
    adminImagePlaceholder: "https://example.com/image.jpg",
    adminSubmitAdd: "Publish",
    adminSubmitUpdate: "Save changes",
    adminCancel: "Cancel edit",
    adminPreviewTitle: "Preview",
    adminPreviewEmptyTitle: "Article title",
    adminPreviewEmptyContent: "The article summary will appear here.",
    adminPreviewImageAlt: "Article image preview",
    adminListTitle: "Article list",
    adminListSubtitle: "Changes are saved directly to Supabase.",
    adminEmptyList: "No articles yet.",
    adminEdit: "Edit",
    adminDelete: "Delete",
    adminDeleteConfirm: "Delete this article?",
    adminSaveSuccess: "Article published successfully.",
    adminUpdateSuccess: "Article updated successfully.",
    adminDeleteSuccess: "Article deleted successfully.",
    adminValidationError: "Complete the title, content, image, and category.",
    adminConfigWarning: "Fill in the Supabase configuration in app.js to enable the database.",
    adminOperationError: "The operation did not succeed. Check your Supabase configuration, RLS, or policies.",
    databaseReady: "Active",
    databaseMissing: "Needs config",
    categories: {
      all: "All categories",
      balanced: "Balanced Nutrition",
      protein: "Protein",
      hydration: "Hydration",
      kids: "Kids & Teens",
      mealprep: "Meal Prep",
      wellness: "Wellness"
    },
    demoArticles: [
      {
        title: "A Balanced Plate for Productive Days",
        content: "Combine complex carbs, protein, colorful vegetables, and healthy fats for longer-lasting energy.",
        category: "balanced",
        image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=900&q=85"
      },
      {
        title: "Simple Protein After Exercise",
        content: "Eggs, tempeh, fish, yogurt, and nuts can support muscle recovery without making meals complicated.",
        category: "protein",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85"
      },
      {
        title: "Hydration That Stays Interesting",
        content: "Water is still the base, while fresh fruit slices and small drinking cues can keep the habit consistent.",
        category: "hydration",
        image: "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?auto=format&fit=crop&w=900&q=85"
      }
    ]
  },
  ja: {
    languageOptions: {
      id: "インドネシア語",
      en: "英語",
      ja: "日本語"
    },
    metaTitleHome: "ZubinaNutrition | モダン栄養ポータル",
    metaTitleAdmin: "ZubinaNutrition Admin | 記事管理",
    brand: "ZubinaNutrition",
    navHome: "ホーム",
    navArticles: "記事",
    navBmi: "BMI計算",
    navAdmin: "管理",
    navPrimary: "メインナビゲーション",
    heroHighlights: "ポータルのハイライト",
    langLabel: "言語",
    themeToggle: "カラーモードを切り替え",
    heroKicker: "モダン栄養ポータル",
    heroTitle: "より良い毎日のためのスマート栄養",
    heroSubtitle: "食事を選び、体を理解し、整ったデータで健康習慣を育てるデジタルスペースです。",
    ctaExplore: "記事を見る",
    ctaBmi: "BMIを計算",
    heroStatArticlesValue: "リアルタイム",
    heroStatArticles: "厳選記事",
    heroStatMinutesValue: "5-7",
    heroStatMinutes: "分で読める",
    heroStatFocusValue: "毎日",
    heroStatFocus: "健康フォーカス",
    articleKicker: "栄養ライブラリ",
    articleTitle: "最新記事",
    articleIntro: "食事選びをもっと意識的にする、短く見やすいビジュアル記事です。",
    searchLabel: "検索",
    searchPlaceholder: "タイトルで検索",
    filterLabel: "カテゴリ",
    articlesStatusLoading: "記事を読み込み中",
    articlesStatusLive: "リアルタイム接続中",
    articlesStatusDemo: "デモモード有効",
    articlesStatusError: "データを読み込めません",
    emptyArticles: "一致する記事はまだありません。",
    categoryUnknown: "カテゴリ",
    imageFallback: "記事画像",
    bmiKicker: "BMI計算",
    bmiTitle: "体格指数をチェック",
    bmiIntro: "体のデータを入力すると、カテゴリと関連する健康ヒントを確認できます。",
    bmiAge: "年齢",
    bmiAgePlaceholder: "例: 25",
    bmiUnitYears: "歳",
    bmiHeight: "身長",
    bmiWeight: "体重",
    bmiHeightPlaceholder: "例: 170",
    bmiWeightPlaceholder: "例: 65",
    bmiCalculate: "BMIを計算",
    bmiReset: "リセット",
    bmiResultLabel: "BMI結果",
    bmiEmptyValue: "--",
    bmiWaiting: "入力待ち",
    bmiInputError: "有効な身長と体重を入力してください。",
    bmiUnitCm: "cm",
    bmiUnitKg: "kg",
    bmiScaleLow: "低い",
    bmiScaleNormal: "標準",
    bmiScaleHigh: "高い",
    bmiCategories: {
      underweight: "低体重",
      normal: "標準",
      overweight: "過体重",
      obese: "肥満"
    },
    bmiTips: {
      waiting: "結果とヒントはここに表示されます。",
      underweight: "卵、魚、ナッツ、アボカド、牛乳など栄養密度の高い食品を必要量に合わせて増やしましょう。",
      normal: "バランスのよい食事、十分な睡眠、水分補給、定期的な運動で安定した元気を保ちましょう。",
      overweight: "野菜、低脂肪たんぱく質、食物繊維を増やし、甘い飲み物と高カロリー間食を控えましょう。",
      obese: "少しずつ変えることを優先し、可能であれば専門家に食事計画を相談しましょう。"
    },
    footerText: "落ち着いて意識的な食事判断のために作られました。",
    footerAdmin: "管理画面へ",
    adminEyebrow: "編集スペース",
    adminTitle: "栄養記事ダッシュボード",
    adminSubtitle: "ユーザーページに表示されるコンテンツをリアルタイムで管理します。",
    adminMetricTotal: "記事数",
    adminMetricCategories: "有効カテゴリ",
    adminMetricStatus: "Supabase状態",
    adminDashboard: "ダッシュボード",
    adminStatusReady: "準備完了",
    adminStatusDemo: "設定が必要",
    adminFormTitleAdd: "記事を追加",
    adminFormTitleEdit: "記事を編集",
    adminTitleLabel: "タイトル",
    adminContentLabel: "本文",
    adminImageLabel: "画像URL",
    adminCategoryLabel: "カテゴリ",
    adminTitlePlaceholder: "記事タイトルを入力",
    adminContentPlaceholder: "栄養に関する要約を入力",
    adminImagePlaceholder: "https://example.com/image.jpg",
    adminSubmitAdd: "公開",
    adminSubmitUpdate: "変更を保存",
    adminCancel: "編集を中止",
    adminPreviewTitle: "プレビュー",
    adminPreviewEmptyTitle: "記事タイトル",
    adminPreviewEmptyContent: "記事の要約がここに表示されます。",
    adminPreviewImageAlt: "記事画像プレビュー",
    adminListTitle: "記事一覧",
    adminListSubtitle: "変更はSupabaseへ直接保存されます。",
    adminEmptyList: "記事はまだありません。",
    adminEdit: "編集",
    adminDelete: "削除",
    adminDeleteConfirm: "この記事を削除しますか？",
    adminSaveSuccess: "記事を公開しました。",
    adminUpdateSuccess: "記事を更新しました。",
    adminDeleteSuccess: "記事を削除しました。",
    adminValidationError: "タイトル、本文、画像、カテゴリを入力してください。",
    adminConfigWarning: "データベースを有効にするにはapp.jsのSupabase設定を入力してください。",
    adminOperationError: "操作に失敗しました。Supabase設定、RLS、またはポリシーを確認してください。",
    databaseReady: "有効",
    databaseMissing: "設定待ち",
    categories: {
      all: "すべてのカテゴリ",
      balanced: "バランス栄養",
      protein: "たんぱく質",
      hydration: "水分補給",
      kids: "子ども・十代",
      mealprep: "作り置き",
      wellness: "ウェルネス"
    },
    demoArticles: [
      {
        title: "生産的な日のためのバランス皿",
        content: "複合炭水化物、たんぱく質、彩り野菜、良質な脂質を組み合わせると、エネルギーが長く続きます。",
        category: "balanced",
        image: "https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&w=900&q=85"
      },
      {
        title: "運動後のシンプルなたんぱく質",
        content: "卵、テンペ、魚、ヨーグルト、ナッツは、食事を複雑にせず筋肉の回復を助けます。",
        category: "protein",
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=900&q=85"
      },
      {
        title: "続けやすい水分補給",
        content: "基本は水。新鮮な果物や小さな飲む合図を足すと、習慣を保ちやすくなります。",
        category: "hydration",
        image: "https://images.unsplash.com/photo-1502741224143-90386d7f8c82?auto=format&fit=crop&w=900&q=85"
      }
    ]
  }
};

const CATEGORY_KEYS = ["balanced", "protein", "hydration", "kids", "mealprep", "wellness"];
const LANGUAGE_KEYS = ["id", "en", "ja"];
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&w=900&q=85";
const FALLBACK_IMAGES = [
  DEFAULT_IMAGE,
  "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=900&q=85",
  "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?auto=format&fit=crop&w=900&q=85"
];

const state = {
  page: document.body.dataset.page || "home",
  language: getSavedLanguage(),
  theme: localStorage.getItem("nutrivibe-theme") || "light",
  articles: [],
  articleStatus: "loading",
  databaseReady: false,
  supabase: null,
  channel: null,
  editingId: null,
  bmi: {
    value: null,
    category: "waiting"
  }
};

bootstrap();

function bootstrap() {
  applyTheme();
  setupCommonControls();
  setupRevealAnimation();
  setupScrollTop();
  applyTranslations();
  setupSupabase();

  if (state.page === "home") {
    setupHomePage();
  }

  if (state.page === "admin") {
    setupAdminPage();
  }

  startArticleStream();
}

function setupSupabase() {
  if (!hasSupabaseConfig()) {
    state.databaseReady = false;
    return;
  }

  try {
    state.supabase = createClient(supabaseConfig.url, supabaseConfig.anonKey);
    state.databaseReady = true;
  } catch (error) {
    state.databaseReady = false;
    state.articleStatus = "error";
    console.error(error);
  }
}

function hasSupabaseConfig() {
  return Object.values(supabaseConfig).every((value) => {
    return typeof value === "string" && value.trim() !== "" && !value.includes("YOUR_");
  });
}

function setupCommonControls() {
  const languageSelect = document.querySelector("#languageSelect");
  if (languageSelect) {
    languageSelect.addEventListener("change", (event) => {
      state.language = event.target.value;
      localStorage.setItem("nutrivibe-language", state.language);
      applyTranslations();
    });
  }

  const themeToggle = document.querySelector("#themeToggle");
  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      state.theme = state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("nutrivibe-theme", state.theme);
      applyTheme();
    });
  }

  // Mobile hamburger
  const menuToggle = document.querySelector("#menuToggle");
  const navLinks = document.querySelector("#navLinks");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("is-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
    // Close when a link is clicked
    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }
}

function setupHomePage() {
  const searchInput = document.querySelector("#searchInput");
  const categoryFilter = document.querySelector("#categoryFilter");
  const bmiForm = document.querySelector("#bmiForm");
  const bmiReset = document.querySelector("#bmiReset");

  if (searchInput) {
    let searchDebounce;
    searchInput.addEventListener("input", () => {
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(renderHomeArticles, 250);
    });
  }

  if (categoryFilter) {
    categoryFilter.addEventListener("change", renderHomeArticles);
  }

  if (bmiForm) {
    bmiForm.addEventListener("submit", (event) => {
      event.preventDefault();
      calculateBmi();
    });
  }

  if (bmiReset) {
    bmiReset.addEventListener("click", () => {
      const ageInput = document.querySelector("#ageInput");
      const heightInput = document.querySelector("#heightInput");
      const weightInput = document.querySelector("#weightInput");
      if (ageInput) ageInput.value = "";
      if (heightInput) heightInput.value = "";
      if (weightInput) weightInput.value = "";
      state.bmi = { value: null, category: "waiting" };
      renderBmiResult();
    });
  }

  // Article modal
  setupArticleModal();
}

function setupAdminPage() {
  const form = document.querySelector("#articleForm");
  const cancelButton = document.querySelector("#cancelEditButton");
  const previewInputs = [
    "#articleTitleInput",
    "#articleContentInput",
    "#articleImageInput",
    "#articleCategoryInput"
  ];
  const loginOverlay = document.querySelector("#adminLoginOverlay");
  const loginForm = document.querySelector("#adminLoginForm");
  const loginError = document.querySelector("#loginError");

  if (loginForm) {
    if (sessionStorage.getItem("admin_auth") === "true") {
      loginOverlay.style.display = "none";
    } else {
      loginOverlay.style.display = "flex";
      // Focus password input for usability
      setTimeout(() => document.querySelector("#adminPasswordInput")?.focus(), 100);
      loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const pwd = document.querySelector("#adminPasswordInput").value;
        if (pwd === "zubina2025") {
          sessionStorage.setItem("admin_auth", "true");
          loginOverlay.style.display = "none";
        } else {
          if (loginError) loginError.hidden = false;
          document.querySelector("#adminPasswordInput").value = "";
          document.querySelector("#adminPasswordInput").focus();
        }
      });
    }
  }

  if (form) {
    form.addEventListener("submit", handleArticleSubmit);
  }

  if (cancelButton) {
    cancelButton.addEventListener("click", resetArticleForm);
  }

  let debounceTimer;
  previewInputs.forEach((selector) => {
    const element = document.querySelector(selector);
    if (element) {
      element.addEventListener("input", () => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(renderAdminPreview, 400);
      });
      element.addEventListener("change", renderAdminPreview);
    }
  });
}

async function startArticleStream() {
  if (!state.databaseReady || !state.supabase) {
    state.articleStatus = state.page === "home" ? "demo" : "error";
    state.articles = state.page === "home" ? getDemoArticles() : [];
    renderAllDynamicViews();
    return;
  }

  // Show skeleton while loading
  if (state.page === "home") renderSkeletonCards();

  state.articleStatus = "loading";
  renderAllDynamicViews();

  await loadArticles();

  state.channel = state.supabase
    .channel("articles-realtime")
    .on(
      "postgres_changes",
      {
        event: "*",
        schema: "public",
        table: ARTICLE_TABLE
      },
      () => loadArticles()
    )
    .subscribe((status) => {
      if (status === "SUBSCRIBED") {
        state.articleStatus = "live";
        updateArticleStatus();
      }

      if (status === "CHANNEL_ERROR" || status === "TIMED_OUT" || status === "CLOSED") {
        state.articleStatus = "error";
        updateArticleStatus();
      }
    });
}

async function loadArticles() {
  try {
    const { data, error } = await state.supabase
      .from(ARTICLE_TABLE)
      .select("id,title,content,image,category,created_at")
      .order("created_at", { ascending: false });

    if (error) {
      throw error;
    }

    state.articles = data || [];
    state.articleStatus = "live";
    renderAllDynamicViews();
  } catch (error) {
    console.error(error);
    state.articleStatus = "error";
    state.articles = [];
    renderAllDynamicViews();
  }
}

function applyTranslations() {
  document.documentElement.lang = state.language;
  document.title = t(state.page === "admin" ? "metaTitleAdmin" : "metaTitleHome");

  document.querySelectorAll("[data-i18n]").forEach((element) => {
    element.textContent = t(element.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
    element.placeholder = t(element.dataset.i18nPlaceholder);
  });

  document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
    element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
  });

  renderLanguageSelect();
  renderCategoryControls();
  renderAllDynamicViews();
}

function renderLanguageSelect() {
  const select = document.querySelector("#languageSelect");
  if (!select) {
    return;
  }

  const languageNames = t("languageOptions");
  select.innerHTML = "";

  LANGUAGE_KEYS.forEach((languageKey) => {
    const option = document.createElement("option");
    option.value = languageKey;
    option.textContent = languageNames[languageKey];
    select.append(option);
  });

  select.value = state.language;
}

function renderCategoryControls() {
  const filterSelect = document.querySelector("#categoryFilter");
  if (filterSelect) {
    renderCategoryOptions(filterSelect, true);
  }

  const adminSelect = document.querySelector("#articleCategoryInput");
  if (adminSelect) {
    renderCategoryOptions(adminSelect, false);
  }
}

function renderCategoryOptions(select, includeAll) {
  const previousValue = select.value;
  const keys = includeAll ? ["all", ...CATEGORY_KEYS] : CATEGORY_KEYS;
  select.innerHTML = "";

  keys.forEach((key) => {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = getCategoryLabel(key);
    select.append(option);
  });

  if (previousValue && keys.includes(previousValue)) {
    select.value = previousValue;
  } else {
    select.value = includeAll ? "all" : CATEGORY_KEYS[0];
  }
}

function renderAllDynamicViews() {
  renderHomeArticles();
  renderBmiResult();
  renderAdminDashboard();
  renderAdminPreview();
  renderAdminArticles();
  updateArticleStatus();
  updateAdminFormState();
}

function renderHomeArticles() {
  const grid = document.querySelector("#articlesGrid");
  const empty = document.querySelector("#articlesEmpty");
  if (!grid || !empty) {
    return;
  }

  const searchTerm = normalize(document.querySelector("#searchInput")?.value || "");
  const selectedCategory = document.querySelector("#categoryFilter")?.value || "all";
  const filteredArticles = state.articles.filter((article) => {
    const matchesTitle = normalize(article.title || "").includes(searchTerm);
    const matchesCategory = selectedCategory === "all" || article.category === selectedCategory;
    return matchesTitle && matchesCategory;
  });

  grid.innerHTML = "";
  filteredArticles.forEach((article, index) => {
    const card = createArticleCard(article, index);
    grid.append(card);
    observeReveal(card);
  });

  empty.hidden = filteredArticles.length !== 0;
}

function createArticleCard(article, index) {
  const card = document.createElement("article");
  card.className = "article-card reveal";
  card.style.transitionDelay = `${Math.min(index * 55, 220)}ms`;

  const media = document.createElement("div");
  media.className = "article-media";

  const image = document.createElement("img");
  image.loading = "lazy";
  image.src = getSafeImage(article.image, index);
  image.alt = article.title || t("imageFallback");
  image.addEventListener("error", () => {
    image.src = getFallbackImage(index);
  }, { once: true });

  const body = document.createElement("div");
  body.className = "article-body";

  const badge = document.createElement("span");
  badge.className = "category-badge";
  badge.textContent = getCategoryLabel(article.category);

  const title = document.createElement("h3");
  title.textContent = article.title || t("adminPreviewEmptyTitle");

  const content = document.createElement("p");
  content.textContent = article.content || "";

  const readBtn = document.createElement("button");
  readBtn.className = "article-read-btn";
  readBtn.type = "button";
  readBtn.textContent = t("readMore") || "Baca selengkapnya →";
  readBtn.addEventListener("click", () => openArticleModal(article, index));

  media.append(image);
  body.append(badge, title, content, readBtn);
  card.append(media, body);

  // Also open modal on card media click
  media.style.cursor = "pointer";
  media.addEventListener("click", () => openArticleModal(article, index));

  return card;
}

function openArticleModal(article, index) {
  const modal = document.querySelector("#articleModal");
  if (!modal) return;
  document.querySelector("#modalImage").src = getSafeImage(article.image, index);
  document.querySelector("#modalImage").alt = article.title || "";
  document.querySelector("#modalCategory").textContent = getCategoryLabel(article.category);
  document.querySelector("#modalTitle").textContent = article.title || "";
  document.querySelector("#modalContent").textContent = article.content || "";
  modal.hidden = false;
  document.body.style.overflow = "hidden";
  document.querySelector("#modalClose")?.focus();
}

function closeArticleModal() {
  const modal = document.querySelector("#articleModal");
  if (!modal) return;
  modal.hidden = true;
  document.body.style.overflow = "";
}

function setupArticleModal() {
  const modalClose = document.querySelector("#modalClose");
  const modalBackdrop = document.querySelector("#modalBackdrop");
  if (modalClose) modalClose.addEventListener("click", closeArticleModal);
  if (modalBackdrop) modalBackdrop.addEventListener("click", closeArticleModal);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeArticleModal();
  });
}

function calculateBmi() {
  const age = Number.parseFloat(document.querySelector("#ageInput")?.value || "");
  const height = Number.parseFloat(document.querySelector("#heightInput")?.value || "");
  const weight = Number.parseFloat(document.querySelector("#weightInput")?.value || "");

  if (!age || !height || !weight || age <= 0 || height <= 0 || weight <= 0) {
    state.bmi = { value: null, category: "error" };
    renderBmiResult();
    return;
  }

  const heightMeters = height / 100;
  const bmi = weight / (heightMeters * heightMeters);
  state.bmi = {
    value: Number(bmi.toFixed(1)),
    category: getBmiCategory(bmi)
  };
  renderBmiResult();
}

function getBmiCategory(value) {
  if (value < 18.5) {
    return "underweight";
  }

  if (value < 25) {
    return "normal";
  }

  if (value < 30) {
    return "overweight";
  }

  return "obese";
}

function renderBmiResult() {
  const valueElement = document.querySelector("#bmiValue");
  const categoryElement = document.querySelector("#bmiCategory");
  const tipElement = document.querySelector("#bmiTip");
  const panel = document.querySelector("#bmiResultPanel");
  const meterFill = document.querySelector("#bmiMeterFill");

  if (!valueElement || !categoryElement || !tipElement || !panel || !meterFill) {
    return;
  }

  panel.classList.remove("is-underweight", "is-normal", "is-overweight", "is-obese");

  if (state.bmi.category === "error") {
    valueElement.textContent = t("bmiEmptyValue");
    categoryElement.textContent = t("bmiInputError");
    tipElement.textContent = t("bmiTips.waiting");
    meterFill.style.width = "0%";
    return;
  }

  if (!state.bmi.value) {
    valueElement.textContent = t("bmiEmptyValue");
    categoryElement.textContent = t("bmiWaiting");
    tipElement.textContent = t("bmiTips.waiting");
    meterFill.style.width = "0%";
    return;
  }

  panel.classList.add(`is-${state.bmi.category}`);
  valueElement.textContent = state.bmi.value.toFixed(1);
  categoryElement.textContent = t(`bmiCategories.${state.bmi.category}`);
  tipElement.textContent = t(`bmiTips.${state.bmi.category}`);
  meterFill.style.width = `${getBmiMeterPosition(state.bmi.value)}%`;
}

function getBmiMeterPosition(value) {
  const min = 14;
  const max = 40;
  return Math.max(0, Math.min(100, ((value - min) / (max - min)) * 100));
}

async function handleArticleSubmit(event) {
  event.preventDefault();

  if (!state.databaseReady || !state.supabase) {
    showToast(t("adminConfigWarning"), "error");
    return;
  }

  const formData = getArticleFormData();
  if (!formData) {
    showToast(t("adminValidationError"), "error");
    return;
  }

  try {
    if (state.editingId) {
      const { error } = await state.supabase
        .from(ARTICLE_TABLE)
        .update(formData)
        .eq("id", state.editingId);

      if (error) {
        throw error;
      }

      showToast(t("adminUpdateSuccess"), "success");
    } else {
      const { error } = await state.supabase.from(ARTICLE_TABLE).insert({
        ...formData,
        created_at: new Date().toISOString()
      });

      if (error) {
        throw error;
      }

      showToast(t("adminSaveSuccess"), "success");
    }
    resetArticleForm();
  } catch (error) {
    console.error(error);
    showToast(t("adminOperationError"), "error");
  }
}

function getArticleFormData() {
  const title = document.querySelector("#articleTitleInput")?.value.trim();
  const content = document.querySelector("#articleContentInput")?.value.trim();
  const image = document.querySelector("#articleImageInput")?.value.trim();
  const category = document.querySelector("#articleCategoryInput")?.value;

  if (!title || !content || !image || !category) {
    return null;
  }

  return { title, content, image, category };
}

function renderAdminDashboard() {
  const total = document.querySelector("#adminTotalArticles");
  const categoryCount = document.querySelector("#adminCategoryCount");
  const databaseState = document.querySelector("#adminDatabaseState");

  if (!total || !categoryCount || !databaseState) {
    return;
  }

  total.textContent = String(state.articles.length);
  categoryCount.textContent = String(new Set(state.articles.map((article) => article.category)).size);
  databaseState.textContent = state.databaseReady ? t("databaseReady") : t("databaseMissing");
}

function renderAdminPreview() {
  const previewImage = document.querySelector("#previewImage");
  const previewCategory = document.querySelector("#previewCategory");
  const previewTitle = document.querySelector("#previewTitle");
  const previewContent = document.querySelector("#previewContent");

  if (!previewImage || !previewCategory || !previewTitle || !previewContent) {
    return;
  }

  const title = document.querySelector("#articleTitleInput")?.value.trim();
  const content = document.querySelector("#articleContentInput")?.value.trim();
  const image = document.querySelector("#articleImageInput")?.value.trim();
  const category = document.querySelector("#articleCategoryInput")?.value || CATEGORY_KEYS[0];

  previewImage.src = getSafeImage(image, 0);
  previewImage.onerror = () => {
    previewImage.src = DEFAULT_IMAGE;
  };
  previewImage.alt = t("adminPreviewImageAlt");
  previewCategory.textContent = getCategoryLabel(category);
  previewTitle.textContent = title || t("adminPreviewEmptyTitle");
  previewContent.textContent = content || t("adminPreviewEmptyContent");
}

function renderAdminArticles() {
  const list = document.querySelector("#adminArticlesList");
  const empty = document.querySelector("#adminEmptyList");
  if (!list || !empty) {
    return;
  }

  list.innerHTML = "";

  state.articles.forEach((article, index) => {
    const item = document.createElement("article");
    item.className = "admin-article-item";

    const image = document.createElement("img");
    image.src = getSafeImage(article.image, index);
    image.alt = article.title || t("imageFallback");
    image.addEventListener("error", () => {
      image.src = getFallbackImage(index);
    }, { once: true });

    const copy = document.createElement("div");
    copy.className = "admin-article-copy";

    const badge = document.createElement("span");
    badge.className = "category-badge";
    badge.textContent = getCategoryLabel(article.category);

    const title = document.createElement("h3");
    title.textContent = article.title || t("adminPreviewEmptyTitle");

    const content = document.createElement("p");
    content.textContent = article.content || "";

    const actions = document.createElement("div");
    actions.className = "admin-item-actions";

    const editButton = document.createElement("button");
    editButton.className = "small-button";
    editButton.type = "button";
    editButton.textContent = t("adminEdit");
    editButton.addEventListener("click", () => startEditingArticle(article.id));

    const deleteButton = document.createElement("button");
    deleteButton.className = "small-button danger";
    deleteButton.type = "button";
    deleteButton.textContent = t("adminDelete");
    deleteButton.addEventListener("click", () => removeArticle(article.id));

    copy.append(badge, title, content);
    actions.append(editButton, deleteButton);
    item.append(image, copy, actions);
    list.append(item);
  });

  empty.hidden = state.articles.length !== 0;
}

function startEditingArticle(articleId) {
  const article = state.articles.find((entry) => entry.id === articleId);
  if (!article) {
    return;
  }

  state.editingId = articleId;
  document.querySelector("#articleId").value = articleId;
  document.querySelector("#articleTitleInput").value = article.title || "";
  document.querySelector("#articleContentInput").value = article.content || "";
  document.querySelector("#articleImageInput").value = article.image || "";
  document.querySelector("#articleCategoryInput").value = CATEGORY_KEYS.includes(article.category) ? article.category : CATEGORY_KEYS[0];
  updateAdminFormState();
  renderAdminPreview();
  document.querySelector("#articleForm")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

async function removeArticle(articleId) {
  if (!state.databaseReady || !state.supabase) {
    showToast(t("adminConfigWarning"), "error");
    return;
  }

  if (!window.confirm(t("adminDeleteConfirm"))) {
    return;
  }

  try {
    const { error } = await state.supabase
      .from(ARTICLE_TABLE)
      .delete()
      .eq("id", articleId);

    if (error) {
      throw error;
    }

    if (state.editingId === articleId) {
      resetArticleForm();
    }
    showToast(t("adminDeleteSuccess"), "success");
  } catch (error) {
    console.error(error);
    showToast(t("adminOperationError"), "error");
  }
}

function resetArticleForm() {
  const form = document.querySelector("#articleForm");
  if (!form) {
    return;
  }

  state.editingId = null;
  form.reset();
  document.querySelector("#articleId").value = "";
  renderCategoryControls();
  updateAdminFormState();
  renderAdminPreview();
}

function updateAdminFormState() {
  const title = document.querySelector("#articleFormTitle");
  const submitButton = document.querySelector("#articleSubmitButton");
  const cancelButton = document.querySelector("#cancelEditButton");

  if (!title || !submitButton || !cancelButton) {
    return;
  }

  title.textContent = state.editingId ? t("adminFormTitleEdit") : t("adminFormTitleAdd");
  submitButton.textContent = state.editingId ? t("adminSubmitUpdate") : t("adminSubmitAdd");
  cancelButton.hidden = !state.editingId;
}

function updateArticleStatus() {
  const articleStatus = document.querySelector("#articleStatus");
  if (articleStatus) {
    if (state.articleStatus === "live") {
      articleStatus.textContent = t("articlesStatusLive");
      articleStatus.dataset.state = "live";
    } else if (state.articleStatus === "demo") {
      articleStatus.textContent = t("articlesStatusDemo");
      articleStatus.dataset.state = "demo";
    } else if (state.articleStatus === "error") {
      articleStatus.textContent = t("articlesStatusError");
      articleStatus.dataset.state = "error";
    } else {
      articleStatus.textContent = t("articlesStatusLoading");
      articleStatus.dataset.state = "loading";
    }
  }

  const adminListStatus = document.querySelector("#adminListStatus");
  if (adminListStatus) {
    if (state.articleStatus === "live") {
      adminListStatus.textContent = t("articlesStatusLive");
      adminListStatus.dataset.state = "live";
    } else {
      adminListStatus.textContent = t("databaseMissing");
      adminListStatus.dataset.state = "error";
    }
  }
}

function applyTheme() {
  document.body.classList.toggle("theme-dark", state.theme === "dark");
}

function getSavedLanguage() {
  const savedLanguage = localStorage.getItem("nutrivibe-language");
  return LANGUAGE_KEYS.includes(savedLanguage) ? savedLanguage : "id";
}

function t(path) {
  const translated = getNestedValue(translations[state.language], path);
  if (translated !== undefined) {
    return translated;
  }

  return getNestedValue(translations.id, path) ?? path;
}

function getNestedValue(source, path) {
  return path.split(".").reduce((value, key) => {
    if (value && Object.prototype.hasOwnProperty.call(value, key)) {
      return value[key];
    }
    return undefined;
  }, source);
}

function getCategoryLabel(categoryKey) {
  const categories = t("categories");
  return categories[categoryKey] || t("categoryUnknown");
}

function getDemoArticles() {
  return t("demoArticles").map((article, index) => ({
    id: `demo-${index}`,
    ...article
  }));
}

function normalize(value) {
  return value.toString().trim().toLowerCase();
}

function getSafeImage(url, index) {
  if (!url) {
    return getFallbackImage(index);
  }

  try {
    const parsed = new URL(url, window.location.href);
    if (parsed.protocol === "http:" || parsed.protocol === "https:") {
      return parsed.href;
    }
  } catch (error) {
    return getFallbackImage(index);
  }

  return getFallbackImage(index);
}

function getFallbackImage(index) {
  return FALLBACK_IMAGES[index % FALLBACK_IMAGES.length];
}

function setupRevealAnimation() {
  if (!("IntersectionObserver" in window)) {
    document.querySelectorAll(".reveal").forEach((element) => element.classList.add("is-visible"));
    return;
  }

  window.revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        window.revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach(observeReveal);
}

function setupScrollTop() {
  const btn = document.querySelector("#scrollTopBtn");
  if (!btn) return;
  window.addEventListener("scroll", () => {
    btn.hidden = window.scrollY < 400;
  }, { passive: true });
  btn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

function renderSkeletonCards() {
  const grid = document.querySelector("#articlesGrid");
  if (!grid) return;
  grid.innerHTML = "";
  for (let i = 0; i < 6; i++) {
    const card = document.createElement("div");
    card.className = "skeleton-card";
    card.innerHTML = `<div class="skeleton-media"></div><div class="skeleton-body"><div class="skeleton-line short"></div><div class="skeleton-line long"></div><div class="skeleton-line long"></div></div>`;
    grid.append(card);
  }
}

function observeReveal(element) {
  if (window.revealObserver) {
    window.revealObserver.observe(element);
  } else {
    element.classList.add("is-visible");
  }
}

function showToast(message, type) {
  const toast = document.querySelector("#toast");
  if (!toast) {
    return;
  }

  toast.textContent = message;
  toast.className = `toast is-visible is-${type}`;
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => {
    toast.className = "toast";
  }, 2800);
}
