// 홈페이지와 안내 페이지의 공통 문구 및 표시 설정
const labLanguages=["ko","en","ja","zh","vi"];
const labCopy={
 "labProjects": [
  "연구소 프로젝트",
  "Lab projects",
  "研究所のプロジェクト",
  "研究所项目",
  "Dự án của phòng nghiên cứu"
 ],
 "sawLabel": [
  "AI 콘텐츠 제작 · Windows",
  "AI production · Windows",
  "AIコンテンツ制作 · Windows",
  "AI 内容创作 · Windows",
  "Sáng tạo bằng AI · Windows"
 ],
 "sawDesc": [
  "이미지·영상·음성·음악 제작과 작업 예약을 한곳에서 다룹니다. 로컬 AI와 외부 API를 연결하고, 진행 상태부터 결과물까지 확인하는 제작 워크스테이션입니다.",
  "A production workspace for images, video, speech, music and scheduled jobs. Connect local AI and external APIs, then follow progress and review results in one place.",
  "画像・映像・音声・音楽の制作と予約をまとめるワークステーション。ローカルAIと外部APIをつなぎ、進捗と成果物を確認できます。",
  "集中管理图像、视频、语音、音乐制作和任务预约，连接本地 AI 与外部 API，查看进度和成果。",
  "Không gian làm việc cho ảnh, video, giọng nói, âm nhạc và lịch tác vụ. Kết nối AI cục bộ và API bên ngoài, theo dõi tiến độ và kết quả."
 ],
 "eduName": [
  "AI 교육 센터",
  "AI Education Center",
  "AI教育センター",
  "AI 教育中心",
  "Trung tâm giáo dục AI"
 ],
 "eduLabel": [
  "빛의 동행 자원봉사",
  "Bit-ui Donghaeng volunteer project",
  "빛의 동행 ボランティア",
  "빛의 동행 志愿服务",
  "Dự án tình nguyện 빛의 동행"
 ],
 "eduDesc": [
  "시각장애인을 위한 AI 학습 프로젝트입니다. 웹에서 AI 이해, 질문 만들기, 답변 확인을 다룬 예시 수업 3개를 글로 읽거나 기기 음성으로 들을 수 있습니다. 수업 내용을 다시 듣고 연습하는 안드로이드 앱은 준비 중입니다.",
  "An AI learning project for blind and low-vision learners. Three web lessons cover understanding AI, asking questions and checking answers. Read the scripts or listen using your device’s voice. An Android app for replaying lessons and practising is being planned.",
  "視覚障害のある人のためのAI学習プロジェクトです。AIの基本、質問の作り方、回答の確かめ方を扱う3つの体験教材を、ウェブで読んだり端末の音声で聴いたりできます。復習と練習のためのAndroidアプリは準備中です。",
  "这是面向视障学习者的 AI 学习项目。网站提供三节体验课，介绍如何理解 AI、提出问题和核对回答，可阅读文字或用设备语音收听。用于重听和练习的安卓应用正在筹备中。",
  "Dự án học AI dành cho người khiếm thị. Ba bài học mẫu trên web hướng dẫn tìm hiểu AI, đặt câu hỏi và kiểm tra câu trả lời. Có thể đọc văn bản hoặc nghe bằng giọng đọc của thiết bị. Ứng dụng Android để nghe lại và luyện tập đang được lên kế hoạch."
 ],
 "eduVisit": [
  "교육센터 체험 수업 보기",
  "Explore the center’s sample lessons",
  "体験レッスンを見る",
  "查看体验课程",
  "Xem các bài học mẫu"
 ],
 "headline": [
  "읽고, 듣고,\n직접 만들도록.",
  "Read, listen,\nand create.",
  "読み、聴き、\n自分でつくる。",
  "阅读、聆听，\n亲手创造。",
  "Đọc, nghe\nvà sáng tạo."
 ],
 "intro": [
  "SVIL은 접근성 도구와 AI 제작 환경, 개인의 기록과 새로운 모험을 연구하는 1인 독립 연구소입니다.",
  "SVIL is an independent, one-person lab exploring accessible tools, AI production, personal knowledge and new adventures.",
  "SVILはアクセシビリティ、AI制作、個人の記録、新たな冒険を研究する個人研究所です。",
  "SVIL 是探索无障碍工具、AI 创作、个人记录与新冒险的独立个人研究所。",
  "SVIL là phòng nghiên cứu độc lập một người về công cụ dễ tiếp cận, sáng tạo AI, tri thức cá nhân và những cuộc phiêu lưu mới."
 ],
 "guide": [
  "프로젝트 안내",
  "Project guides",
  "プロジェクト案内",
  "项目指南",
  "Hướng dẫn dự án"
 ],
 "a": [
  "저시력 접근성 도구",
  "Low-vision tools",
  "ロービジョン支援ツール",
  "低视力辅助工具",
  "Công cụ hỗ trợ thị lực kém"
 ],
 "ad": [
  "소리 장치와 창을 키보드로 바꾸고, 가사와 게임 화면을 편하게 읽습니다.",
  "Switch audio devices and windows by keyboard, or explore lyrics and games with clearer displays.",
  "キーボードで音声機器やウィンドウを切り替え、歌詞やゲームを見やすくします。",
  "用键盘切换音频设备和窗口，更轻松地阅读歌词和游戏画面。",
  "Đổi thiết bị âm thanh và cửa sổ bằng bàn phím, đọc lời bài hát và chơi game dễ hơn."
 ],
 "b": [
  "TXTOne · 기록과 발견",
  "TXTOne · Records & discovery",
  "TXTOne · 記録と発見",
  "TXTOne · 记录与发现",
  "TXTOne · Ghi chép & khám phá"
 ],
 "bd": [
  "TXT 패밀리의 일기·문서·AI 기억을 하나로 모아, 기록에서 다음 생각을 찾습니다.",
  "Bring TXT family diaries, documents and AI memories together to find your next idea.",
  "TXTファミリーの日記・文書・AI記憶をまとめ、次の考えを見つけます。",
  "汇集 TXT 系列的日记、文档和 AI 记忆，从记录中发现新的想法。",
  "Hợp nhất nhật ký, tài liệu và ký ức AI của TXT để tìm ý tưởng tiếp theo."
 ],
 "c": [
  "연구와 교육 콘텐츠",
  "Research & learning",
  "研究と学習コンテンツ",
  "研究与学习资源",
  "Nghiên cứu và học tập"
 ],
 "cd": [
  "AI 기초 강의부터 접근성 연구와 창작 기록까지, 글과 영상으로 살펴봅니다.",
  "Explore AI lessons, accessibility research and creative work through articles and videos.",
  "AI入門からアクセシビリティ研究・創作記録まで、記事と動画で学べます。",
  "通过文章和视频了解 AI 入门、无障碍研究与创作记录。",
  "Khám phá bài học AI, nghiên cứu khả năng tiếp cận và sáng tác qua bài viết, video."
 ],
 "browse": [
  "안내 보기",
  "Explore guide",
  "案内を見る",
  "查看指南",
  "Xem hướng dẫn"
 ],
 "back": [
  "홈의 프로젝트로",
  "Back to projects",
  "ホームのプロジェクトへ",
  "返回主页项目区",
  "Về mục dự án"
 ],
 "other": [
  "함께 살펴보기",
  "Explore more",
  "関連ガイド",
  "更多指南",
  "Khám phá thêm"
 ],
 "read": [
  "글로 읽기",
  "Read articles",
  "記事を読む",
  "阅读文章",
  "Đọc bài viết"
 ],
 "watch": [
  "영상으로 보기",
  "Watch videos",
  "動画を見る",
  "观看视频",
  "Xem video"
 ],
 "videoDesc": [
  "연구소 채널의 전체 재생목록에서 보고 싶은 강의를 찾아보세요.",
  "Browse the channel’s playlists to find a lesson.",
  "チャンネルの再生リストから講座を選べます。",
  "从研究所频道的播放列表中查找课程。",
  "Tìm bài học trong danh sách phát của kênh."
 ],
 "learn": [
  "AI 기초 및 활용",
  "AI fundamentals",
  "AIの基礎と活用",
  "AI 基础与应用",
  "Kiến thức AI cơ bản"
 ],
 "research": [
  "과학·연구노트",
  "Science & research notes",
  "科学・研究ノート",
  "科学与研究笔记",
  "Khoa học và ghi chép nghiên cứu"
 ],
 "studio": [
  "SVIL 스튜디오",
  "SVIL Studio",
  "SVILスタジオ",
  "SVIL 工作室",
  "SVIL Studio"
 ],
 "txt1": [
  "기억을 담기",
  "Capture memories",
  "記録を残す",
  "保存记忆",
  "Ghi lại ký ức"
 ],
 "txt2": [
  "관계를 보고 잇기",
  "See and connect ideas",
  "関係を見てつなぐ",
  "查看与连接",
  "Xem và kết nối"
 ],
 "txt3": [
  "자료 수집과 실행",
  "Collect and launch",
  "収集と起動",
  "收集与启动",
  "Thu thập và khởi chạy"
 ],
 "tx1": [
  "TXTDiary에는 일기, TXTBrain에는 문서, TXTAIMemory에는 AI 대화의 맥락을 담습니다.",
  "TXTDiary keeps diaries, TXTBrain indexes documents, and TXTAIMemory preserves AI conversation context.",
  "TXTDiaryは日記、TXTBrainは文書、TXTAIMemoryはAIとの対話の文脈を扱います。",
  "TXTDiary 保存日记，TXTBrain 索引文档，TXTAIMemory 记录 AI 对话上下文。",
  "TXTDiary lưu nhật ký, TXTBrain lập chỉ mục tài liệu và TXTAIMemory lưu ngữ cảnh hội thoại AI."
 ],
 "tx2": [
  "TXTSpace는 기록 간 관계를 지도로 보여주고, TXTMyWorld는 관련된 맥락을 찾아 새 작업으로 연결합니다.",
  "TXTSpace maps relationships between records. TXTMyWorld finds related material for new work.",
  "TXTSpaceは記録の関係を地図で示し、TXTMyWorldは関連する文脈を次の作業につなぎます。",
  "TXTSpace 将记录关系绘制成图，TXTMyWorld 查找相关内容用于新工作。",
  "TXTSpace lập bản đồ quan hệ giữa các bản ghi. TXTMyWorld tìm ngữ cảnh liên quan cho công việc mới."
 ],
 "tx3": [
  "TXTDrop은 단축키로 클립보드 내용을 저장하고, TXTTray는 관련 도구를 한곳에서 실행하도록 돕습니다.",
  "TXTDrop saves clipboard items with a shortcut. TXTTray provides one place to launch related tools.",
  "TXTDropはショートカットでクリップボードを保存し、TXTTrayは関連ツールをまとめて起動します。",
  "TXTDrop 用快捷键保存剪贴板内容，TXTTray 集中启动相关工具。",
  "TXTDrop lưu nội dung bộ nhớ tạm bằng phím tắt. TXTTray giúp mở các công cụ từ một nơi."
 ],
 "resources": [
  "관련 자료",
  "Resources",
  "関連資料",
  "相关资料",
  "Tài liệu liên quan"
 ],
 "accessNotes": [
  "저시력 접근성 이야기",
  "Low-vision perspectives",
  "ロービジョンの体験と工夫",
  "低视力无障碍实践",
  "Góc nhìn về thị lực kém"
 ],
 "prior": [
  "2026년 8월 연구 기획",
  "August 2026 research plans",
  "2026年8月の研究計画",
  "2026 年 8 月研究计划",
  "Kế hoạch nghiên cứu tháng 8/2026"
 ],
 "note": [
  "기획 기록",
  "Planning note",
  "企画記録",
  "规划记录",
  "Ghi chép kế hoạch"
 ],
 "sizes": [
  "글자 크기",
  "Text size",
  "文字サイズ",
  "字号",
  "Cỡ chữ"
 ],
 "home": [
  "홈",
  "Home",
  "ホーム",
  "主页",
  "Trang chủ"
 ],
 "blog": [
  "연구소 블로그",
  "Lab blog",
  "研究所ブログ",
  "研究所博客",
  "Blog nghiên cứu"
 ],
 "p_ah_desc": [
  "오디오 입·출력 장치와 볼륨 스냅샷을 단축키 한 번으로 전환하는 Windows 트레이 앱.",
  "A Windows tray app that switches audio devices and volume snapshots with a single hotkey.",
  "オーディオ入出力デバイスと音量スナップショットをホットキー一発で切り替えるWindowsトレイアプリ。",
  "一键切换音频输入输出设备与音量快照的 Windows 托盘应用。",
  "Ứng dụng khay hệ thống Windows chuyển thiết bị âm thanh và snapshot âm lượng bằng một phím tắt."
 ],
 "p_sat_desc": [
  "Windows Alt+Tab을 대체하는 저시력 친화 창 전환기. 큰 글씨·고대비로 열린 창을 보여줍니다.",
  "A low vision-friendly replacement for Windows Alt+Tab — large text, high contrast window switching.",
  "Windows Alt+Tabを置き換えるロービジョン向けウィンドウ切替。大きな文字・高コントラスト表示。",
  "替代 Windows Alt+Tab 的低视力友好窗口切换器，大字号高对比显示。",
  "Trình chuyển cửa sổ thay thế Alt+Tab của Windows, thân thiện với thị lực kém — chữ lớn, tương phản cao."
 ],
 "p_sp_desc": [
  "MR과 함께 가사를 크게 보여주는 저시력 가사 프롬프터 + 보컬 트레이닝 데스크톱 앱.",
  "A low-vision lyric prompter with backing tracks plus vocal training, as a desktop app.",
  "伴奏と一緒に歌詞を大きく表示するロービジョン向け歌詞プロンプター＋ボーカルトレーニングアプリ。",
  "配合伴奏大字显示歌词的低视力歌词提词器 + 声乐训练桌面应用。",
  "Máy nhắc lời bài hát chữ lớn kèm nhạc nền + luyện thanh, ứng dụng desktop cho người thị lực kém."
 ],
 "p_baduk_desc": [
  "저시력 고대비 바둑. 배우기·혼자 두기(AI)·P2P 멀티 대국을 지원합니다.",
  "High-contrast Baduk (Go) for low vision. Learn, play solo against AI, or P2P multiplayer.",
  "高コントラストの囲碁。学ぶ・AIと打つ・P2P対局に対応します。",
  "高对比围棋。支持学习、与 AI 对弈和 P2P 联机对局。",
  "Cờ vây tương phản cao cho người thị lực kém. Học, chơi với AI, hoặc đấu P2P."
 ],
 "p_tarot_desc": [
  "저시력 친화 타로 학습·실전·AI 리딩 웹앱. 설치 없이 브라우저에서 바로 사용합니다.",
  "An accessible tarot learning, practice, and AI reading web app. Runs in the browser, no install.",
  "ロービジョン向けタロット学習・実践・AIリーディングWebアプリ。インストール不要。",
  "低视力友好的塔罗学习、实战与 AI 解读网页应用，无需安装。",
  "Ứng dụng web học, thực hành và đọc bài Tarot bằng AI, thân thiện thị lực kém. Chạy trên trình duyệt."
 ],
 "skip_link": [
  "본문 바로가기",
  "Skip to content",
  "本文へスキップ",
  "跳到正文",
  "Bỏ qua đến nội dung"
 ],
 "lbl_landing": [
  "배포페이지",
  "Landing page",
  "配布ページ",
  "发布页",
  "Trang phát hành"
 ],
 "nav_projects": [
  "프로젝트",
  "Projects",
  "プロジェクト",
  "项目",
  "Dự án"
 ],
 "nav_content": [
  "콘텐츠",
  "Content",
  "コンテンツ",
  "内容",
  "Nội dung"
 ],
 "foot_privacy": [
  "개인정보처리방침",
  "Privacy Policy",
  "プライバシーポリシー",
  "隐私政策",
  "Chính sách bảo mật"
 ],
 "foot_terms": [
  "이용약관",
  "Terms of Service",
  "利用規約",
  "服务条款",
  "Điều khoản dịch vụ"
 ],
 "r4_desc": [
  "시력 저하 이후의 뇌가소성과 인지 변화, AI 활용과 인지 확장의 관계를 자기 관찰 기반으로 탐구합니다.",
  "Exploring neuroplasticity and cognitive change after vision loss, and how AI extends cognition — through self-observation.",
  "視力低下後の脳可塑性と認知の変化、AI活用と認知拡張の関係を自己観察に基づいて探究します。",
  "基于自我观察，探究视力下降后的脑可塑性与认知变化，以及 AI 使用与认知扩展的关系。",
  "Khám phá tính dẻo của não và thay đổi nhận thức sau khi giảm thị lực, cùng mối liên hệ giữa AI và mở rộng nhận thức."
 ],
 "r5_desc": [
  "저시력자를 위한 AI 활용 교육 커리큘럼을 만들어 블로그와 유튜브로 연재합니다.",
  "Publishing AI education curricula for low-vision users through the blog and YouTube.",
  "ロービジョンの方のためのAI活用教育カリキュラムを、ブログとYouTubeで連載しています。",
  "为低视力人群制作 AI 应用教育课程，在博客和 YouTube 连载。",
  "Xây dựng chương trình giáo dục ứng dụng AI cho người thị lực kém, đăng trên blog và YouTube."
 ],
 "r3_desc": [
  "저시력 관점의 영상·글·창작 콘텐츠를 만들고, 기술과 저시력 경험을 잇는 문화 작업을 지속합니다.",
  "Creating video, writing, and creative content from a low-vision perspective, connecting technology with lived experience.",
  "ロービジョンの視点から映像・文章・創作コンテンツを作り、技術と経験をつなぐ文化活動を続けます。",
  "从低视力视角创作视频、文字与创意内容，持续连接技术与低视力经验的文化工作。",
  "Tạo video, bài viết và nội dung sáng tạo từ góc nhìn thị lực kém, kết nối công nghệ với trải nghiệm thực tế."
 ],
 "aboutApp": [
  "앱 소개",
  "About the app",
  "アプリ紹介",
  "应用介绍",
  "Giới thiệu ứng dụng"
 ],
 "pl": [
  "채널 재생목록",
  "Channel playlists",
  "再生リスト",
  "频道播放列表",
  "Danh sách phát"
 ],
 "scale": [
  "기본",
  "Default",
  "標準",
  "标准",
  "Mặc định"
 ],
 "latestProjects": [
  "최신 프로젝트",
  "Current projects",
  "現在のプロジェクト",
  "当前项目",
  "Dự án hiện tại"
 ],
 "projectsIntro": [
  "만들고, 노래하고, 기록하고, 새로운 세계를 탐험합니다. 일상에서 시작한 질문을 네 가지 프로젝트로 이어갑니다.",
  "Create, sing, keep ideas and explore new worlds. Four projects grow from questions in everyday life.",
  "つくり、歌い、記録し、新しい世界を探る。日常の問いから生まれた4つのプロジェクトです。",
  "创作、歌唱、记录与探索新世界。四个项目都源于日常生活中的问题。",
  "Sáng tạo, ca hát, lưu giữ ý tưởng và khám phá thế giới mới. Bốn dự án bắt đầu từ những câu hỏi hằng ngày."
 ],
 "projectDetails": [
  "프로젝트 자세히 보기",
  "Explore the project",
  "プロジェクトの詳細",
  "了解项目",
  "Tìm hiểu dự án"
 ],
 "sawDetail": [
  "텍스트와 이미지에서 제작을 시작하고, 작업 대기열·라이브러리·예약을 함께 관리합니다. AI 에이전트와의 연결로 반복 작업을 이어가며, 작업별 실행 기록과 산출물을 남깁니다.",
  "Start from text or images and manage queues, libraries and schedules together. Agent connections support repeatable workflows with per-job records and output.",
  "文章や画像から制作を始め、キュー・ライブラリ・予約をまとめて管理します。エージェントと連携し、作業ごとの記録と成果物を残します。",
  "从文本或图像开始创作，统一管理队列、资料库与预约，并通过智能体连接保留每项任务的记录和成果。",
  "Bắt đầu từ văn bản hoặc hình ảnh, quản lý hàng đợi, thư viện và lịch trình. Kết nối trợ lý AI và lưu hồ sơ cùng kết quả của từng tác vụ."
 ],
 "sawState": [
  "연구소 운영 도구",
  "Used in the lab",
  "研究所で運用中",
  "研究所内部使用",
  "Đang dùng tại phòng nghiên cứu"
 ],
 "singName": [
  "싱프롬프터",
  "SingPromfter",
  "SingPromfter",
  "SingPromfter",
  "SingPromfter"
 ],
 "singLabel": [
  "노래와 연습 · Windows",
  "Singing & practice · Windows",
  "歌と練習 · Windows",
  "歌唱与练习 · Windows",
  "Ca hát & luyện tập · Windows"
 ],
 "singDesc": [
  "가사를 크게 읽으며 반주에 맞춰 노래하는 프롬프터입니다. 곡별 가사 싱크, 여러 반주, 구간 연습과 녹음을 한 흐름으로 연결합니다.",
  "A lyric prompter for singing along to backing tracks. Large lyrics, per-song timing, multiple tracks, section practice and recording work together.",
  "大きな歌詞を読みながら伴奏に合わせて歌うプロンプター。歌詞同期、複数の伴奏、区間練習と録音をつなぎます。",
  "配合伴奏显示大字歌词，串联逐曲歌词同步、多种伴奏、分段练习与录音。",
  "Máy nhắc lời chữ lớn khi hát cùng nhạc đệm, kết hợp đồng bộ lời, nhiều bản đệm, luyện từng đoạn và thu âm."
 ],
 "singDetail": [
  "현재 Windows 앱을 사용하고 있습니다. PC 화면 개선, 새 안드로이드 앱, Suno 곡 가져오기, 기타 코드 연습과 REAPER 편집 연동은 통합 업데이트로 기획하고 있습니다.",
  "The Windows app is in use. A refreshed PC interface, new Android app, Suno imports, guitar chord practice and REAPER integration are planned as a combined update.",
  "Windows版を利用中です。PC画面改善、新Android版、Suno曲の取り込み、ギターコード練習とREAPER連携は統合更新として企画中です。",
  "目前使用 Windows 版。PC 界面更新、新安卓应用、Suno 歌曲导入、吉他和弦练习与 REAPER 联动正处于整合规划阶段。",
  "Ứng dụng Windows đang được sử dụng. Giao diện PC mới, ứng dụng Android mới, nhập nhạc Suno, luyện hợp âm và kết nối REAPER đang được lên kế hoạch."
 ],
 "singState": [
  "Windows 실사용 · 통합 업데이트 기획 중",
  "Windows in use · Integrated update planned",
  "Windows運用中 · 統合更新を企画中",
  "Windows 使用中 · 整合更新规划中",
  "Đang dùng Windows · Lên kế hoạch cập nhật"
 ],
 "txtLabel": [
  "기록과 발견 · Windows",
  "Records & discovery · Windows",
  "記録と発見 · Windows",
  "记录与发现 · Windows",
  "Ghi chép & khám phá · Windows"
 ],
 "txtDesc": [
  "흩어진 문서·일기·AI 대화를 모아, 기억나는 단어 하나로 생각을 다시 찾습니다. 이전 TXT 패밀리 7개 앱의 기능을 하나로 모은 개인용 기록·발견 앱입니다.",
  "Find a thought again with a single remembered word across documents, diaries and AI conversations. TXTOne brings the functions of seven TXT family apps into one personal records and discovery app.",
  "文書・日記・AI対話を集め、覚えている言葉から考えを再発見。TXTファミリー7アプリの機能を一つにした個人用アプリです。",
  "汇集文档、日记与 AI 对话，用记得的一个词重新找到想法，将原 TXT 系列七款应用的功能整合为一个个人记录与发现工具。",
  "Tìm lại ý tưởng bằng một từ còn nhớ trong tài liệu, nhật ký và hội thoại AI. TXTOne hợp nhất chức năng của bảy ứng dụng TXT thành một công cụ cá nhân."
 ],
 "txtDetail": [
  "오늘 화면에서 검색·노트·문서 가져오기를 시작하고, 원문과 연결된 근거를 오가며 생각을 이어 씁니다. 개인 보관함의 잠금·백업과 선택문 캡처·낭독을 지원하며, 현재 실사용을 통해 다듬고 있습니다.",
  "Start searches, notes and document imports from Today, then move between original sources and linked evidence. Vault locking, backups, selection capture and read-aloud support everyday use and refinement.",
  "今日の画面から検索・ノート・文書取り込みを開始。原文と根拠を行き来できます。保管庫のロック、バックアップ、選択文保存・読み上げに対応し、実使用で改善中です。",
  "从今日页面开始搜索、笔记与文档导入，在原文和关联依据间继续思考。支持保管库锁定、备份、选文收集和朗读，正在实际使用中改进。",
  "Từ màn hình Hôm nay có thể tìm kiếm, ghi chú và nhập tài liệu, chuyển giữa nguồn gốc và bằng chứng liên quan. Hỗ trợ khóa kho, sao lưu, lưu văn bản chọn và đọc thành tiếng."
 ],
 "txtState": [
  "개인 실사용 · 공개 배포 준비 전",
  "Personal use · Not publicly released",
  "個人利用中 · 一般配布前",
  "个人使用中 · 尚未公开发布",
  "Đang dùng cá nhân · Chưa phát hành công khai"
 ],
 "limitlessName": [
  "무한 無限",
  "무한 · Limitless",
  "무한 · 無限",
  "무한 · 无限",
  "무한 · Vô hạn"
 ],
 "limitlessLabel": [
  "대화형 RPG · 웹",
  "Conversational RPG · Web",
  "対話型RPG · ウェブ",
  "对话式 RPG · 网页",
  "RPG hội thoại · Web"
 ],
 "limitlessDesc": [
  "대화와 선택으로 자신만의 모험을 이어가는 AI RPG입니다. 서로 연결되는 세계와 인물, 그 안에 남는 선택의 결과를 탐구합니다.",
  "An AI RPG where conversation and choices shape your adventure. Explore connected worlds, their inhabitants and the consequences of your actions.",
  "対話と選択で冒険を紡ぐAI RPG。つながる世界や人々、その中に残る選択の結果を探ります。",
  "通过对话和选择展开自己的冒险，探索相互连接的世界、人物以及选择留下的结果。",
  "RPG bằng AI nơi hội thoại và lựa chọn tạo nên cuộc phiêu lưu, khám phá các thế giới kết nối và hệ quả của hành động."
 ],
 "limitlessDetail": [
  "텍스트와 음성으로 참여하는 한국어 모험을 개발하고 있습니다. 자유로운 이야기와 일관된 세계 상태, 저장과 재개, 화면 읽기 접근성을 함께 다듬는 개인판입니다. 이용에는 로그인과 접근 승인이 필요합니다.",
  "A Korean-language adventure in text and voice. This personal edition is being refined for open-ended stories, consistent world state, save/resume and screen-reader access. Sign-in and access approval are required.",
  "文字と音声で遊ぶ韓国語の冒険を開発中です。自由な物語、世界の一貫性、保存・再開、画面読み上げ対応を改善する個人版です。ログインと利用承認が必要です。",
  "正在开发可用文字与语音参与的韩语冒险。个人版持续完善自由叙事、世界状态一致性、存档继续和屏幕阅读器支持，需要登录与访问批准。",
  "Đang phát triển cuộc phiêu lưu tiếng Hàn bằng chữ và giọng nói, cải thiện câu chuyện tự do, trạng thái thế giới, lưu/tiếp tục và trình đọc màn hình. Cần đăng nhập và phê duyệt truy cập."
 ],
 "limitlessState": [
  "개인판 · 개발과 검증 중",
  "Personal edition · In development",
  "個人版 · 開発・検証中",
  "个人版 · 开发验证中",
  "Bản cá nhân · Đang phát triển"
 ],
 "moreProjects": [
  "함께 살펴보기",
  "Explore more",
  "関連プロジェクト",
  "更多项目",
  "Khám phá thêm"
 ],
 "channelsTitle": [
  "네 개의 채널, 네 가지 시선",
  "Four channels, four perspectives",
  "4つのチャンネル、4つの視点",
  "四个频道，四种视角",
  "Bốn kênh, bốn góc nhìn"
 ],
 "channelsIntro": [
  "AI 소식부터 접근성 실습, 스마트 글라스와 음악까지. 관심 있는 주제로 바로 만날 수 있습니다.",
  "Explore AI news, accessibility practice, smart glasses and music by topic.",
  "AIニュース、アクセシビリティ実践、スマートグラス、音楽をテーマ別に届けます。",
  "按主题了解 AI 新闻、无障碍实践、智能眼镜与音乐。",
  "Khám phá tin AI, thực hành tiếp cận, kính thông minh và âm nhạc theo chủ đề."
 ],
 "newsChannelDesc": [
  "AI 뉴스와 심층 분석, 기초부터 활용까지 이어지는 강좌를 전합니다.",
  "AI news, in-depth analysis and lessons from fundamentals to practical use.",
  "AIニュース、深掘り分析、基礎から活用までの講座。",
  "AI 新闻、深度分析与从基础到实践的课程。",
  "Tin AI, phân tích chuyên sâu và bài học từ cơ bản đến ứng dụng."
 ],
 "visionChannelDesc": [
  "화면 확대·고대비·낭독과 생활 앱을 저시력 사용자의 관점에서 살펴봅니다.",
  "Magnification, high contrast, read-aloud and everyday apps from a low-vision perspective.",
  "拡大・高コントラスト・読み上げ・生活アプリをロービジョンの視点から紹介。",
  "从低视力用户视角探索屏幕放大、高对比、朗读和日常应用。",
  "Phóng đại, tương phản cao, đọc thành tiếng và ứng dụng hằng ngày từ góc nhìn thị lực kém."
 ],
 "glassesChannelDesc": [
  "스마트 글라스의 기기 비교와 국내 지원, 자막·카메라·앱 활용을 다룹니다.",
  "Smart glasses comparisons, Korean availability, captions, cameras and app use.",
  "スマートグラスの機器比較、韓国での対応、字幕・カメラ・アプリ活用。",
  "智能眼镜设备比较、韩国支持情况及字幕、相机和应用使用。",
  "So sánh kính thông minh, hỗ trợ tại Hàn Quốc, phụ đề, camera và ứng dụng."
 ],
 "musicChannelDesc": [
  "일상의 한 장면을 노래로 기록합니다. 전곡과 짧은 하이라이트를 만날 수 있습니다.",
  "Songs drawn from everyday life, with full tracks and short highlights.",
  "日常のひと場面を歌に。フル楽曲と短いハイライトを届けます。",
  "将日常片段写成歌曲，分享完整作品与短片段。",
  "Ghi lại khoảnh khắc đời thường bằng ca khúc, với bản đầy đủ và đoạn nổi bật."
 ],
 "channelVisit": [
  "채널 보기",
  "Visit channel",
  "チャンネルを見る",
  "查看频道",
  "Xem kênh"
 ],
 "bookNav": [
  "책",
  "Book",
  "本",
  "图书",
  "Sách"
 ],
 "bookLabel": [
  "인블루의 자서전",
  "A memoir by InBlue",
  "InBlueの自伝",
  "InBlue 自传",
  "Hồi ký của InBlue"
 ],
 "bookSubtitle": [
  "캄캄한 터널 끝에서 다시 화면을 켜다",
  "Turning the screen back on at the end of a dark tunnel",
  "暗いトンネルの先で、もう一度画面をつける",
  "在漆黑隧道尽头，再次点亮屏幕",
  "Bật lại màn hình ở cuối đường hầm tối"
 ],
 "bookIntro": [
  "컴퓨터 앞에서 자란 시간, 개발자로 살아온 길, 그리고 다시 화면을 켜기까지. 이두연의 삶과 새로운 시작을 담은 자서전입니다.",
  "Growing up with computers, working as a developer and turning the screen back on. A memoir of Lee Du-yeon’s life and new beginnings.",
  "コンピューターと育った時間、開発者としての歩み、再び画面をつけるまで。イ・ドゥヨンの人生と再出発を記した自伝です。",
  "从伴随电脑成长，到成为开发者，再到重新点亮屏幕。这是李斗渊记录人生与重新出发的自传。",
  "Lớn lên cùng máy tính, sống với nghề phát triển phần mềm và bật lại màn hình. Hồi ký về cuộc đời và khởi đầu mới của Lee Du-yeon."
 ],
 "bookConnection": [
  "지금의 SVIL이 만드는 도구와 연구가 어떤 삶에서 시작됐는지 돌아보는 기록이기도 합니다. 지나온 시간을 적으며, 앞으로 만들 삶을 함께 생각합니다.",
  "It also traces the life behind the tools and research now taking shape at SVIL: looking back while considering what to build next.",
  "今のSVILの道具や研究が、どんな人生から生まれたのかを振り返る記録でもあります。過去を書き留め、これからを考えます。",
  "它也回望了 SVIL 的工具和研究源于怎样的人生经历，在记录过去的同时思考未来。",
  "Cuốn sách cũng nhìn lại cuộc sống phía sau các công cụ và nghiên cứu của SVIL, ghi lại quá khứ và suy nghĩ về tương lai."
 ],
 "bookEdition": [
  "이두연 지음 · 비매품",
  "Lee Du-yeon · Not for sale",
  "イ・ドゥヨン 著 · 非売品",
  "李斗渊 著 · 非卖品",
  "Lee Du-yeon · Không bán"
 ],
 "bookCoverCaption": [
  "실물 사진을 바탕으로 보정한 표지",
  "Cover restored from a photograph",
  "実物写真をもとに補正した表紙",
  "基于实物照片修整的封面",
  "Bìa chỉnh từ ảnh chụp sách"
 ],
 "bookOutline": [
  "책의 흐름",
  "Inside the memoir",
  "本の構成",
  "书中脉络",
  "Nội dung hồi ký"
 ],
 "bookChapters": [
  "컴퓨터 앞에서 자란 시간 · 개발자로 살아간 시간 · 터널 안에서 · 터널 밖으로",
  "Growing up with computers · Life as a developer · Inside the tunnel · Beyond the tunnel",
  "コンピューターと育った時間 · 開発者としての人生 · トンネルの中で · トンネルの外へ",
  "在电脑前成长 · 开发者的岁月 · 隧道之中 · 走出隧道",
  "Lớn lên cùng máy tính · Cuộc đời lập trình viên · Trong đường hầm · Ra ngoài đường hầm"
 ],
 "txtOriginTitle": [
  "TXT 패밀리에서 TXTOne으로",
  "From TXT family to TXTOne",
  "TXTファミリーからTXTOneへ",
  "从 TXT 系列到 TXTOne",
  "Từ TXT đến TXTOne"
 ],
 "txtOriginDesc": [
  "TXTDrop·TXTBrain·TXTDiary·TXTAIMemory·TXTSpace·TXTMyWorld·TXTTray의 기능을 하나의 앱으로 통합했습니다. 이전 제품은 연구·개발의 발자취로 남기고, 현재 소개는 TXTOne을 기준으로 안내합니다.",
  "TXTDrop, TXTBrain, TXTDiary, TXTAIMemory, TXTSpace, TXTMyWorld and TXTTray are integrated into one app. Earlier products remain part of the project’s history; current information focuses on TXTOne.",
  "TXTDrop・TXTBrain・TXTDiary・TXTAIMemory・TXTSpace・TXTMyWorld・TXTTrayを統合。旧製品は開発の歩みとして残し、現在はTXTOneを案内します。",
  "将 TXTDrop、TXTBrain、TXTDiary、TXTAIMemory、TXTSpace、TXTMyWorld、TXTTray 整合为一个应用。旧产品保留为研发历史，当前介绍以 TXTOne 为准。",
  "Hợp nhất TXTDrop, TXTBrain, TXTDiary, TXTAIMemory, TXTSpace, TXTMyWorld và TXTTray. Các sản phẩm cũ là lịch sử phát triển; thông tin hiện tại tập trung vào TXTOne."
 ],
 "projectStatus": [
  "현재 상태",
  "Current status",
  "現在の状況",
  "当前状态",
  "Tình trạng hiện tại"
 ],
 "personalEdition": [
  "무한 개인판 열기",
  "Open personal edition",
  "個人版を開く",
  "打开个人版",
  "Mở bản cá nhân"
 ],
 "foot_contact": [
  "협업 문의",
  "Contact",
  "お問い合わせ",
  "合作咨询",
  "Liên hệ"
 ]
};
window.labText=(key,lang)=>labCopy[key]?.[Math.max(0,labLanguages.indexOf(lang))]||'';
window.applyLabCopy=lang=>document.querySelectorAll('[data-copy]').forEach(el=>el.textContent=window.labText(el.dataset.copy,lang));
if(document.body?.classList.contains('guide-page')){
  const language=document.querySelector('#guide-lang'), size=document.querySelector('#guide-size');
  function apply(){
    document.documentElement.lang=language.value;
    document.documentElement.style.fontSize=size.value+'px';
    window.applyLabCopy(language.value);
    document.title=window.labText(document.body.dataset.guide,language.value)+' · SVIL';
  }
  try{const l=localStorage.getItem('site-lang'),s=localStorage.getItem('svil-fs');if(labLanguages.includes(l))language.value=l;if(['16','18','20'].includes(s))size.value=s;}catch{}
  for(const el of [language,size])el.addEventListener('change',()=>{apply();try{localStorage.setItem('site-lang',language.value);localStorage.setItem('svil-fs',size.value)}catch{}});
  apply();
}

// 공통 안내 페이지의 저작권 연도를 현재 값으로 맞춘다.
document.querySelectorAll('[data-year]').forEach(el=>el.textContent=new Date().getFullYear());
