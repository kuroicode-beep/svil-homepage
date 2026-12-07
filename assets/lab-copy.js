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
  "Windows · 로컬 제작 도구",
  "Windows · Local production tool",
  "Windows · ローカル制作ツール",
  "Windows · 本地创作工具",
  "Windows · Công cụ sáng tạo cục bộ"
 ],
 "sawDesc": [
  "연구소 PC에서 글을 이미지로 만들고, 영상·내레이션·배경음악을 제작하는 도구입니다. 작업을 예약하거나 대기열에 넣고, 진행 상태와 결과물을 한곳에서 확인합니다.",
  "On the lab’s PC, this tool turns text into images and produces video, narration and background music. It lets the team schedule or queue jobs and review their progress and output in one place.",
  "研究所のPCで文章から画像を生成し、映像・ナレーション・BGMを制作します。作業の予約やキューへの追加、進捗と成果物の確認ができます。",
  "这套工具在研究所的电脑上根据文字生成图像，并制作视频、旁白和背景音乐。可以预约任务或加入队列，集中查看进度和成果。",
  "Công cụ chạy trên máy tính của phòng nghiên cứu để tạo ảnh từ văn bản, làm video, lời thuyết minh và nhạc nền. Người dùng có thể lên lịch, xếp hàng tác vụ và xem tiến độ cùng kết quả tại một nơi."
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
 ]
,
 "headline": [
  "읽고, 듣고,\n직접 만들도록.",
  "Read, listen,\nand create.",
  "読み、聴き、\n自分でつくる。",
  "阅读、聆听，\n亲手创造。",
  "Đọc, nghe\nvà sáng tạo."
 ],
 "intro": [
  "SVIL은 저시력 사용자를 위한 도구와 AI 교육 콘텐츠를 만드는 1인 독립 연구소입니다.",
  "SVIL is an independent, one-person lab building tools and AI learning resources for people with low vision.",
  "SVILはロービジョンの人のためのツールとAI教材をつくる個人研究所です。",
  "SVIL 是一家为低视力人群开发工具和 AI 学习资源的独立个人研究所。",
  "SVIL là phòng nghiên cứu độc lập một người, phát triển công cụ và học liệu AI cho người có thị lực kém."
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
  "TXT 패밀리",
  "TXT family",
  "TXTファミリー",
  "TXT 系列",
  "Bộ công cụ TXT"
 ],
 "bd": [
  "내 컴퓨터에 남긴 일기·문서·AI 대화를 모으고, 찾아보고, 서로 연결합니다.",
  "Collect diaries, documents and AI conversations on your computer, then find and connect them.",
  "日記・文書・AIとの会話を手元に集め、探し、つなぎます。",
  "在本地收集日记、文档和 AI 对话，查找并建立关联。",
  "Lưu nhật ký, tài liệu và hội thoại AI trên máy để tìm kiếm và kết nối."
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
