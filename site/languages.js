const messages = new Map([
  ["3D model information",["Thông tin mô hình 3D","3Dモデルの情報"]],
  ["Drag to rotate 360°",["Kéo để xoay 360°","ドラッグで360°回転"]],
  ["Watch on YouTube ↗",["Xem trên YouTube ↗","YouTube で見る ↗"]],
  ["Đào Đức Độ — Software Engineer & AI Researcher",["Đào Đức Độ — Kỹ sư phần mềm & nghiên cứu AI","Đào Đức Độ — ソフトウェアエンジニア・AI研究者"]],
  ["Skip to projects",["Đến dự án","プロジェクトへ移動"]],
  ["Home",["Trang chủ","ホーム"]],
  ["Projects",["Dự án","制作実績"]],
  ["Research",["Nghiên cứu","研究"]],
  ["About",["Giới thiệu","自己紹介"]],
  ["Skills",["Kỹ năng","スキル"]],
  ["Experience",["Kinh nghiệm","職歴"]],
  ["Let's talk",["Liên hệ","お問い合わせ"]],
  ["Hello, I'm",["Xin chào, mình là","こんにちは"]],
  ["Software Engineer",["Kỹ sư phần mềm","ソフトウェアエンジニア"]],
  ["AI Researcher",["Nhà nghiên cứu AI","AI研究者"]],
  ["Explore projects",["Xem dự án","実績を見る"]],
  ["ViPA-Fi / Research",["ViPA-Fi / Nghiên cứu","ViPA-Fi / 研究"]],
  ["Motion in",["Chuyển động","電波に映る"]],
  ["the signal",["trong sóng Wi-Fi","人の動き"]],
  ["Can Wi-Fi tell where your hands are? We used changes in radio signals to estimate the position of 17 joints without a camera.",["Wi-Fi có thể xác định vị trí bàn tay không? Nhóm mình dùng biến thiên tín hiệu vô tuyến để ước lượng vị trí 17 khớp mà không cần camera.","Wi-Fiで手の位置がわかるでしょうか。私たちはカメラを使わず、電波の変化から17か所の関節の位置を推定しました。"]],
  ["Explore the research ↗",["Xem nghiên cứu ↗","研究の詳細 ↗"]],
  ["TSA & HSA / Engineering",["TSA & HSA / Phát triển phần mềm","TSA & HSA / 開発"]],
  ["Beyond the",["Đằng sau","点数の"]],
  ["exam score",["điểm thi","その先へ"]],
  ["I built and run an exam platform with 5,500+ registered users. Learners can work through a test, revisit mistakes and ask for an explanation.",["Mình xây dựng và vận hành nền tảng luyện thi với hơn 5.500 tài khoản. Người học có thể làm đề, xem lại lỗi sai và yêu cầu giải thích.","私が開発・運営する試験対策サービスには5,500人以上が登録しています。問題を解き、間違いを見直し、解説を求めることができます。"]],
  ["Explore the platform ↗",["Xem nền tảng ↗","サービスの詳細 ↗"]],
  ["Sound off",["Âm thanh tắt","音声オフ"]],
  ["Scroll to explore",["Cuộn để khám phá","スクロールして見る"]],
  ["01 / Projects",["01 / Dự án","01 / プロジェクト"]],
  ["Selected work",["Dự án tiêu biểu","主な制作実績"]],
  ["Show all projects ↓",["Xem mọi dự án ↓","すべて表示 ↓"]],
  ["02 / Medical AI",["02 / AI y tế","02 / 医療AI"]],
  ["When models disagree",["Khi các mô hình bất đồng","予測が食い違うとき"]],
  ["Two radiologists can draw different boundaries around the same nodule. Three views of the same scan can make a model too confident. My research explores what a prediction can tell us about that uncertainty.",["Hai bác sĩ có thể vẽ ranh giới khác nhau cho cùng một nốt phổi. Ba cách hiển thị cùng một ảnh CT lại có thể khiến mô hình quá tự tin. Mình nghiên cứu cách nhận biết độ bất định ấy từ chính kết quả dự đoán.","同じ肺結節でも、医師によって輪郭の引き方は異なります。一方、同じCTを3通りに表示すると、モデルは過度に確信することがあります。私は予測からこうした不確実性を読み取る方法を研究しています。"]],
  ["01 / Lung CT · LIDC-IDRI",["01 / CT phổi · LIDC-IDRI","01 / 肺CT · LIDC-IDRI"]],
  ["I redesigned a segmentation network to see each lung nodule at two scales. Three CT windows expose different tissue details, but they share a source. Treating them as independent evidence inflated confidence.",["Mình thiết kế lại mạng phân đoạn để quan sát nốt phổi ở hai tỷ lệ. Ba cửa sổ CT làm nổi bật các mô khác nhau nhưng cùng xuất phát từ một ảnh. Nếu coi chúng là bằng chứng độc lập, mô hình sẽ đánh giá quá cao độ tin cậy.","肺結節を2つの縮尺で捉えるようにネットワークを再設計しました。3つのCTウィンドウは異なる組織を強調しますが、元の画像は同じです。独立した証拠とみなすと信頼度が過大になります。"]],
  ["I switched to Jøsang averaging and checked the result against multiple readers. The model’s conflict map could predict where radiologists disagreed, with an AUROC of 0.8125.",["Mình chuyển sang phép lấy trung bình Jøsang và đối chiếu với đánh giá của nhiều bác sĩ. Bản đồ xung đột dự đoán vùng bác sĩ bất đồng với AUROC 0,8125.","Jøsangの平均化を採用し、複数の医師の評価と照合しました。意見の分かれる領域を不一致マップから予測した際のAUROCは0.8125でした。"]],
  ["Dice score across 5 patient-level folds",["Điểm Dice qua 5 lần chia dữ liệu theo bệnh nhân","患者単位の5分割交差検証でのDice係数"]],
  ["See the experiments ↗",["Xem thí nghiệm ↗","実験の詳細 ↗"]],
  ["02 / Retinal imaging · FGADDR",["02 / Ảnh võng mạc · FGADDR","02 / 眼底画像 · FGADDR"]],
  ["A severity grade alone doesn’t show which parts of a retinal image informed the decision. I built a model that grades diabetic retinopathy on a five-level scale and locates four types of lesions.",["Chỉ biết mức độ bệnh thì chưa rõ mô hình dựa vào vùng ảnh nào. Mình xây dựng mô hình vừa phân loại bệnh võng mạc đái tháo đường theo 5 mức, vừa định vị 4 loại tổn thương.","重症度だけでは、判断の根拠となった画像領域がわかりません。糖尿病網膜症を5段階で評価し、4種類の病変の位置も示すモデルを開発しました。"]],
  ["I combined fine image detail with a graph of related clinical concepts. I then ran nine configurations across ten folds to isolate what each component contributed.",["Mình kết hợp chi tiết ảnh với đồ thị các khái niệm lâm sàng, rồi chạy 9 cấu hình trên 10 phần dữ liệu để đo đóng góp của từng thành phần.","画像の細部と臨床概念のグラフを組み合わせ、9通りの構成を10分割交差検証で比較して各要素の寄与を調べました。"]],
  ["Disease AUC on 3,237 FGADDR images",["AUC phát hiện bệnh trên 3.237 ảnh FGADDR","FGADDRの3,237枚での疾患検出AUC"]],
  ["See the evaluation ↗",["Xem đánh giá ↗","評価の詳細 ↗"]],
  ["Results from my research experiments. These are separate tasks and datasets. The scores don’t establish clinical performance.",["Đây là kết quả thí nghiệm trên hai bài toán và bộ dữ liệu riêng biệt. Các chỉ số này chưa chứng minh hiệu quả trong thực hành lâm sàng.","異なる課題とデータセットで得た研究結果です。臨床での有効性を示すものではありません。"]],
  ["03 / System design",["03 / Thiết kế hệ thống","03 / システム設計"]],
  ["Behind the storefront",["Bên trong BoxTStore","ストアの舞台裏"]],
  ["I built the BoxTStore ecosystem solo, from the brand site and storefront to the admin backend. A simple question shaped the architecture. What needs to finish before the shopper can move on?",["Mình tự xây dựng BoxTStore từ trang thương hiệu, cửa hàng đến hệ thống quản trị. Khi thiết kế kiến trúc, mình bắt đầu bằng một câu hỏi. Người mua thực sự cần chờ những tác vụ nào hoàn tất để đi tiếp?","ブランドサイトからストア、管理バックエンドまでBoxTStoreを一人で開発しました。設計の出発点は、お客様が次の操作に進むためにどの処理の完了を待つ必要があるか、という問いでした。"]],
  ["04 / About",["04 / Giới thiệu","04 / プロフィール"]],
  ["About me",["Về mình","自己紹介"]],
  ["Download CV ↓",["Tải CV tiếng Anh ↓","履歴書（英語）↓"]],
  ["I’m Đào Đức Độ, also known as MEENS. I’m a software engineer and a final-year IT student in Hanoi.",["Mình là Đào Đức Độ (MEENS), kỹ sư phần mềm và sinh viên năm cuối ngành Công nghệ thông tin tại Hà Nội.","ハノイでソフトウェアエンジニアとして活動しているĐào Đức Độ（MEENS）です。大学では情報技術を専攻し、現在は最終学年です。"]],
  ["I want to become an engineer who understands how a system works from end to end. I’m especially interested in building applications that stay responsive and reliable even when many people use them at once.",["Mình muốn trở thành một kỹ sư phần mềm hiểu sâu cách hệ thống vận hành, từ lúc người dùng chạm vào màn hình đến khi máy chủ xử lý yêu cầu và trả về kết quả. Mục tiêu của mình là thiết kế những ứng dụng vẫn phản hồi nhanh và hoạt động ổn định ngay cả khi có rất nhiều người truy cập cùng lúc.","ユーザーが画面に触れてから、サーバーがリクエストを処理し、結果を返すまで、システム全体の仕組みを深く理解するエンジニアを目指しています。アクセスが集中しても快適で安定して動くアプリケーションを設計したいと考えています。"]],
  ["When an app feels slow, I want to know where the time went. Is the browser busy rendering, is a request waiting in a queue, or is the database reading more data than it needs?",["Khi một ứng dụng phản hồi chậm, mình muốn biết thời gian đã mất ở đâu. Trình duyệt mất quá lâu để hiển thị giao diện, yêu cầu phải chờ trong hàng đợi, hay cơ sở dữ liệu đang đọc quá nhiều bản ghi?","アプリの反応が遅いとき、どこで時間がかかっているのかが気になります。画面の描画に時間がかかるのか、リクエストがキューで待っているのか、それともデータベースが必要以上のデータを読み込んでいるのか。"]],

  ["Where I’m headed",["Hướng phát triển","これから深めたいこと"]],
  ["I’m developing my skills in backend architecture, databases and distributed systems. I want to use load tests and production metrics to find bottlenecks, weigh the cost of scaling and check whether a change makes the app feel faster.",["Mình đang tập trung học sâu hơn về kiến trúc backend, cơ sở dữ liệu và hệ thống phân tán. Mình muốn dùng kiểm thử tải và số liệu vận hành để tìm điểm nghẽn, cân nhắc chi phí mở rộng và kiểm chứng xem mỗi thay đổi có thực sự giúp ứng dụng chạy mượt hơn với người dùng hay không.","今はバックエンド設計、データベース、分散システムを重点的に学んでいます。負荷試験と運用データからボトルネックを見つけ、拡張コストを考慮しながら、改善がユーザーの体感速度にどう影響するかを検証したいです。"]],
  ["Education",["Học vấn","学歴"]],
  ["International School - Vietnam National University, Hanoi",["Trường Quốc tế - Đại học Quốc gia Hà Nội","ベトナム国家大学ハノイ校 国際スクール"]],
  ["B.S. in Information Technology · GPA 3.4 / 4.0",["Cử nhân Công nghệ thông tin · GPA 3,4/4,0","情報技術学士課程 · GPA 3.4/4.0"]],
  ["Expected graduation · August 2027",["Dự kiến tốt nghiệp tháng 8/2027","2027年8月卒業予定"]],
  ["Languages",["Ngôn ngữ","言語"]],
  ["Vietnamese · Native",["Tiếng Việt · Bản ngữ","ベトナム語 · 母語"]],
  ["English · B2, technical reading",["Tiếng Anh · B2, đọc tài liệu kỹ thuật","英語 · B2、技術文書の読解"]],
  ["05 / Interactive skills",["05 / Kỹ năng tương tác","05 / スキルマップ"]],
  ["Skills in orbit",["Quỹ đạo kỹ năng","スキルの惑星系"]],
  ["Choose a planet to see the tools I use, how I work and a project where I put them into practice.",["Chọn một hành tinh để xem công cụ mình dùng, cách mình làm việc và dự án áp dụng kỹ năng đó.","惑星を選ぶと、使っている技術や取り組み方、関連するプロジェクトが表示されます。"]],
  ["06 / Career",["06 / Sự nghiệp","06 / キャリア"]],
  ["Eleven months in two engineering roles taught me how to take a feature from an initial request to production, and how to change an existing system without losing what already works.",["Trong 11 tháng ở hai vị trí kỹ sư, mình học cách đưa yêu cầu ban đầu thành tính năng chạy thật và nâng cấp hệ thống mà vẫn giữ các chức năng đang hoạt động.","2社で計11か月の開発を経験し、要件から本番公開までの進め方と、既存機能を保ちながらシステムを改善する方法を学びました。"]],
  ["8 months · Outsourcing Team",["8 tháng · Dự án đối tác","8か月 · 受託開発"]],
  ["I worked directly from partner requirements to build products from scratch. I took responsibility for implementation, production deployment and maintenance after release.",["Mình tiếp nhận yêu cầu từ đối tác, xây sản phẩm từ đầu, triển khai lên môi trường thật và bảo trì sau khi ra mắt.","パートナー企業の要件をもとに製品を一から開発し、本番環境へのデプロイと公開後の保守まで担当しました。"]],
  ["My work also included a retrieval-augmented generation pipeline, a classification workflow with YOLO pre-detection and on-device inference for mobile software.",["Mình còn phát triển quy trình sinh câu trả lời có truy xuất tài liệu (RAG), phân loại ảnh với bước phát hiện bằng YOLO và suy luận ngay trên thiết bị di động.","検索拡張生成（RAG）の仕組み、YOLOによる事前検出を使った画像分類、モバイル端末上での推論も担当しました。"]],
  ["3 months · Product team",["3 tháng · Đội sản phẩm","3か月 · 自社製品開発"]],
  ["Fresher Software Engineer",["Kỹ sư phần mềm mới vào nghề","ジュニアソフトウェアエンジニア"]],
  ["I worked in an existing product codebase, traced bugs in legacy features, built new functionality and deployed changes to production.",["Mình tìm nguyên nhân và sửa lỗi trong mã nguồn cũ, phát triển tính năng mới và đưa các thay đổi lên môi trường thật.","既存のコードを調査して不具合を修正し、新機能を実装して本番に反映しました。"]],
  ["07 / Game development",["07 / Phát triển game","07 / ゲーム開発"]],
  ["First year at university",["Năm nhất đại học","大学1年生"]],
  ["I started building all four of these games in 2023, during my first year at university.",["Mình bắt đầu làm cả bốn game này từ năm 2023, khi còn là sinh viên năm nhất đại học.","この4作品はいずれも、大学1年生だった2023年に制作を始めました。"]],
  ["Play & experiments",["Game & thử nghiệm","ゲームと実験"]],
  ["Project details ↗",["Chi tiết dự án ↗","プロジェクト詳細 ↗"]],
  ["08 / Contact",["08 / Liên hệ","08 / 連絡先"]],
  ["Let’s talk",["Cùng trò chuyện","お問い合わせ"]],
  ["For software engineering roles, research collaborations or a conversation about AI tools, reach me in Hanoi or by email.",["Nếu bạn muốn trao đổi về cơ hội việc làm, hợp tác nghiên cứu hoặc công cụ AI, hãy gặp mình tại Hà Nội hoặc gửi email nhé.","採用、共同研究、AIツールについてのご相談は、ハノイで直接、またはメールでお気軽にどうぞ。"]],
  ["Back to top ↑",["Về đầu trang ↑","トップへ ↑"]],
  ["Đào Đức Độ home",["Trang chủ Đào Đức Độ","Đào Đức Độ ホーム"]],
  ["Language",["Ngôn ngữ","言語"]],
  ["Toggle navigation",["Mở hoặc đóng menu","メニューの開閉"]],
  ["Previous scene",["Cảnh trước","前のシーン"]],
  ["Next scene",["Cảnh sau","次のシーン"]],
  ["Filter projects",["Lọc dự án","実績を絞り込む"]],
  ["Explore BoxTStore architecture",["Khám phá kiến trúc BoxTStore","BoxTStoreの構成を見る"]],
  ["Nine skill planets",["Chín hành tinh kỹ năng","9つのスキルの星"]],
  ["Previous skill",["Kỹ năng trước","前のスキル"]],
  ["Next skill",["Kỹ năng tiếp theo","次のスキル"]],
  ["Skill topics",["Nhóm kỹ năng","スキル一覧"]],
  ["Select a game",["Chọn trò chơi","ゲームを選択"]],
  ["Close details",["Đóng chi tiết","詳細を閉じる"]],
  ["Can a Wi-Fi signal reveal how a person moves? ViPA-Fi estimates body keypoints from channel state information. It accounts for uncertainty in individual joints and refines limb positions in stages.",["ViPA-Fi ước lượng vị trí các khớp từ thông tin trạng thái kênh Wi-Fi. Mô hình đánh giá độ bất định của từng khớp rồi tinh chỉnh vị trí tay chân theo từng bước.","ViPA-FiはWi-Fiのチャネル状態情報から関節の位置を推定します。各関節の不確実性を考慮し、手足の位置を段階的に補正します。"]],
  ["A bilingual storefront with side-by-side product comparisons. I built the specification matrix and automated Vietnamese and English translation with background jobs using BullMQ and Redis.",["Cửa hàng song ngữ với bảng so sánh sản phẩm. Mình xây bảng thông số và tự động hóa dịch thuật Việt–Anh bằng tác vụ nền với BullMQ và Redis.","商品を並べて比較できる二言語対応ストアです。仕様比較表を開発し、BullMQとRedisでベトナム語と英語の翻訳を自動化しました。"]],
  ["I designed, built and operate an exam platform with over 5,500 registrations. It combines adaptive scoring with mathematical notation, live chat and an assistant that explains the answers.",["Mình thiết kế, xây dựng và vận hành nền tảng luyện thi với hơn 5.500 tài khoản, tích hợp chấm điểm thích ứng, công thức toán, trò chuyện trực tiếp và trợ lý giải đáp.","5,500人以上が登録する試験対策サービスを設計・開発し、運営しています。適応型採点、数式表示、チャット、解説アシスタントを組み合わせました。"]],
  ["A survival RPG played from above. Players balance combat with gathering and managing the resources they need to survive.",["Game nhập vai sinh tồn nhìn từ trên xuống. Người chơi vừa chiến đấu vừa thu thập và quản lý tài nguyên.","見下ろし型のサバイバルRPGです。戦闘と資源の収集・管理のバランスを取ります。"]],
  ["An offline payment QR generator for browsers and microcontrollers. The browser and firmware use the same EMVCo data format and CRC16 checksum, so they can build a payment code without an external API.",["Trình tạo mã QR thanh toán ngoại tuyến cho trình duyệt và vi điều khiển. Cả hai dùng cùng định dạng EMVCo và mã kiểm tra CRC16 nên không cần gọi API bên ngoài.","ブラウザとマイコンで動くオフライン決済QR生成ツールです。共通のEMVCo形式とCRC16を使い、外部APIなしでコードを作成します。"]],
  ["A mobile shopping and delivery app. A Flutter client connects the storefront and ordering flow to a Go backend with PostgreSQL for persistent storage.",["Ứng dụng mua sắm và giao hàng. Flutter kết nối cửa hàng và quy trình đặt hàng với máy chủ Go và cơ sở dữ liệu PostgreSQL.","Flutterのストアと注文画面をGoのサーバーとPostgreSQLにつないだ買い物・配送アプリです。"]],
  ["A research project on interpretable diabetic retinopathy grading. The goal is to relate predictions to localized lesion concepts so that a reader can examine what informed a grade.",["Nghiên cứu phân loại mức độ bệnh võng mạc đái tháo đường có khả năng giải thích. Mục tiêu là liên hệ dự đoán với vị trí tổn thương để kiểm tra căn cứ phân loại.","糖尿病網膜症の重症度を説明可能な形で評価する研究です。予測と病変の位置を結び付けて判定根拠を確認できるようにします。"]],
  ["A reading app with bookmarks and offline access. Readers can save their place and continue reading without an internet connection.",["Ứng dụng đọc truyện hỗ trợ đánh dấu trang và đọc ngoại tuyến. Người đọc có thể tiếp tục từ vị trí đã lưu ngay cả khi mất mạng.","しおりとオフライン閲覧に対応したマンガアプリです。通信がなくても保存した位置から読み続けられます。"]],
  ["An educational adventure that ties progression to solving questions. Each correct response helps the player move forward in the game.",["Game phiêu lưu kết hợp học tập. Mỗi câu trả lời đúng giúp người chơi tiến xa hơn trong hành trình.","問題を解きながら進む学習アドベンチャーです。正解するたびに先へ進めます。"]],
  ["How much confidence should a segmentation model place in different views of the same CT scan? I studied this question using lung nodules in the LIDC-IDRI dataset.",["Mô hình phân đoạn nên tin tưởng đến đâu vào các cách hiển thị khác nhau của cùng một ảnh CT? Mình tìm câu trả lời qua dữ liệu nốt phổi LIDC-IDRI.","同じCTの異なる表示をモデルはどこまで信頼すべきか。LIDC-IDRIの肺結節データを使って調べました。"]],
  ["I connected Python gesture input to a Unity racing game. A player can steer with hand movements while the game handles the car’s response.",["Mình kết nối bộ nhận diện cử chỉ bằng Python với game đua xe Unity. Người chơi lái xe bằng chuyển động bàn tay.","Pythonのジェスチャー入力をUnityのレースゲームにつなぎ、手の動きで車を操作できるようにしました。"]],
  ["An endless runner where a player has to decide when to avoid an obstacle and when to fight a monster while moving forward.",["Trong game chạy bất tận này, người chơi phải quyết định khi nào né chướng ngại vật, khi nào chiến đấu với quái vật.","走り続けながら障害物を避けるか、モンスターと戦うかを判断するゲームです。"]],
  ["A film discovery website with a searchable catalog and individual title pages.",["Website khám phá phim với danh mục có thể tìm kiếm và trang chi tiết từng phim.","作品の検索と個別の詳細ページを備えた映画紹介サイトです。"]],
  ["A web photo album with smooth transitions between photos.",["Website album ảnh với hiệu ứng chuyển cảnh mượt mà giữa các bức ảnh.","写真を滑らかに切り替えられるウェブアルバムです。"]],
  ["A mobile shopping interface for browsing categories and inspecting product photos.",["Giao diện mua sắm trên điện thoại để duyệt danh mục và xem ảnh sản phẩm.","カテゴリから商品を探し、写真を確認できるモバイル向けショッピング画面です。"]],
  ["A public introduction to the math club, bringing information about its classes and learning activities together in one place.",["Trang giới thiệu câu lạc bộ toán, tập hợp thông tin lớp học và hoạt động học tập.","授業や学習活動をまとめた数学クラブの紹介サイトです。"]],
  ["I build responsive screens and interactions. On BoxTStore, I arranged specifications in rows so shoppers can compare devices without switching tabs.",["Mình xây giao diện thích ứng nhiều kích thước màn hình. Với BoxTStore, mình xếp từng thông số thành một hàng để khách so sánh thiết bị mà không phải chuyển tab.","画面幅に合わせて使えるUIを作ります。BoxTStoreでは仕様を項目ごとに並べ、タブを切り替えずに製品を比較できるようにしました。"]],
  ["I design APIs around the people using them. A buyer, a shop and a driver each need a different view of the same delivery.",["Mình thiết kế API theo từng nhóm người dùng. Với cùng một đơn hàng, người mua, cửa hàng và tài xế cần những thông tin khác nhau.","同じ注文でも購入者、店舗、配達員が必要とする情報は異なります。それぞれの立場からAPIを設計します。"]],
  ["I work with relational joins, document relationships and queries. For a learning platform, an attempt needs to stay connected to its questions, answers and score.",["Mình xử lý truy vấn, phép nối bảng và quan hệ giữa tài liệu. Với nền tảng học tập, mỗi lượt làm bài phải gắn đúng với câu hỏi, đáp án và điểm số.","テーブル結合や文書間の関連付け、クエリを扱います。学習サービスでは受験ごとに問題、解答、得点を正しく関連付けます。"]],
  ["I build controllers, gameplay loops and UI. Gesture Racing connects a Python input system to vehicle physics in Unity.",["Mình xây bộ điều khiển, cơ chế chơi và giao diện. Gesture Racing kết nối nhận diện cử chỉ bằng Python với mô phỏng vật lý xe trong Unity.","操作系やゲームの進行、UIを実装します。Gesture RacingではPythonのジェスチャー入力とUnityの車両物理をつなぎました。"]],
  ["I work on segmentation, vision transformers and uncertainty estimation. The first question I ask about a result is how the evaluation data was split.",["Mình nghiên cứu phân đoạn ảnh, Vision Transformer và ước lượng độ bất định. Khi đọc kết quả, điều đầu tiên mình xem là cách chia dữ liệu đánh giá.","画像分割、Vision Transformer、不確実性の推定を研究しています。結果を見るときは、まず評価データの分割方法を確認します。"]],
  ["I deploy services, isolate background workers and separate caching for application data from caching for static assets.",["Mình triển khai dịch vụ, tách các tiến trình nền và dùng chính sách lưu đệm riêng cho dữ liệu ứng dụng và tài nguyên tĩnh.","サービスのデプロイやバックグラウンド処理の分離を行い、アプリのデータと静的ファイルでキャッシュ方針を分けます。"]],
  ["I work across mobile interfaces and native code. My projects include offline reading, shopping flows and a native inference engine for Flutter.",["Mình làm cả giao diện di động lẫn mã native, từ đọc truyện ngoại tuyến, mua sắm đến tích hợp bộ suy luận vào Flutter.","モバイルUIからネイティブコードまで扱います。オフライン閲覧、買い物アプリ、Flutter向け推論エンジンを開発しました。"]],
  ["I’m interested in the boundary between devices and software. In VietQR, browser code and microcontroller firmware must agree on the exact same payment format.",["Mình quan tâm đến giao tiếp giữa phần mềm và thiết bị. Trong VietQR, trình duyệt và vi điều khiển phải tạo đúng cùng một định dạng thanh toán.","端末とソフトウェアの連携に関心があります。VietQRではブラウザとマイコンで同じ決済データ形式を使います。"]],
  ["I like to isolate a bug, reproduce it and make the fix easy to verify. In research, that means recording configurations, checking intermediate outputs and documenting where an approach fails.",["Mình tách riêng lỗi, tái hiện và giúp người khác kiểm chứng cách sửa. Khi nghiên cứu, mình lưu cấu hình, kiểm tra kết quả trung gian và ghi lại các trường hợp thất bại.","不具合を切り分け、再現し、修正を検証しやすくします。研究では設定を記録し、中間出力を確認して失敗例を残します。"]],
  ["A customer loads product information through Next.js. React Query retains client data, Redis holds frequently requested records, and Nginx and Cloudflare serve immutable assets. Each layer has its own refresh policy.",["Khách xem sản phẩm qua Next.js. React Query lưu dữ liệu phía trình duyệt, Redis lưu các bản ghi hay truy cập, còn Nginx và Cloudflare phục vụ tệp tĩnh. Mỗi lớp có chính sách cập nhật riêng.","Next.jsで商品情報を表示します。React Queryはクライアントのデータ、Redisはよく参照されるレコードを保持し、NginxとCloudflareは静的ファイルを配信します。更新方針は層ごとに異なります。"]],
  ["An admin edit invalidates the Redis entry. A backend webhook asks Next.js to revalidate the affected content. Redis entries also expire, so a missed invalidation has a bounded lifetime.",["Khi quản trị viên chỉnh sửa, hệ thống vô hiệu hóa mục trong Redis. Webhook yêu cầu Next.js cập nhật nội dung liên quan. Thời hạn của bộ nhớ đệm giới hạn thời gian dữ liệu cũ còn tồn tại nếu bỏ sót cập nhật.","管理者が編集するとRedisの該当項目を無効化し、WebhookでNext.jsに再検証を依頼します。更新漏れに備えてRedisにも有効期限を設けています。"]],
  ["I separated email and OTP delivery, flash-sale scheduling and stock synchronization, and notifications into three BullMQ queues. Background work runs independently of the checkout request.",["Mình tách thành ba hàng đợi BullMQ cho email và OTP, lịch khuyến mãi kèm đồng bộ tồn kho, và thông báo. Các tác vụ này chạy độc lập với yêu cầu thanh toán.","メールとOTP、セールの予約と在庫同期、通知を3つのBullMQキューに分けました。決済リクエストとは独立して処理します。"]],
  ["I deployed the workers as separate Docker services. Bull Board shows queue state, so I can check the relevant worker when a message or scheduled update is delayed.",["Mình triển khai từng tiến trình xử lý bằng dịch vụ Docker riêng. Bull Board hiển thị trạng thái hàng đợi để mình kiểm tra khi tin nhắn hoặc cập nhật theo lịch bị chậm.","ワーカーを別々のDockerサービスとして配置しました。通知や予約更新が遅れたときは、Bull Boardでキューと担当ワーカーを確認します。"]],
  ["A smaller model",["Thu gọn mô hình","モデルの軽量化"]],
  ["I used a four-stage probabilistic attention U-Net with atrous spatial pyramid pooling, dual-field 2.5D inputs and learnable CT window offsets. Parameter count fell from 95.33 million to 16.68 million. Single-pass inference ran at 32.2 FPS on a T4 GPU with 223.8 MB of peak VRAM.",["Mình dùng U-Net chú ý xác suất 4 tầng, ASPP, đầu vào 2.5D với hai trường nhìn và độ lệch cửa sổ CT có thể học. Số tham số giảm từ 95,33 xuống 16,68 triệu. Suy luận một lượt đạt 32,2 FPS trên GPU T4, dùng tối đa 223,8 MB VRAM.","4段階の確率的Attention U-Net、ASPP、2視野の2.5D入力と学習可能なCTウィンドウを採用。パラメータ数は9,533万から1,668万に減り、T4での1回推論は32.2 FPS、最大VRAMは223.8 MBでした。"]],
  ["When evidence repeats",["Khi bằng chứng lặp lại","同じ証拠の重複"]],
  ["Combining correlated windows with Dempster–Shafer fusion amplified evidence by 74.7–79.4 times. Switching to Jøsang averaging reduced that multiplier to 2.0. The measured rate of epistemic collapse fell from 69.9% to zero in this experiment.",["Phép kết hợp Dempster–Shafer trên các cửa sổ có tương quan khuếch đại bằng chứng 74,7–79,4 lần. Trung bình Jøsang giảm mức này còn 2 lần. Tỷ lệ sụp đổ độ bất định nhận thức trong thí nghiệm giảm từ 69,9% về 0%.","相関のあるウィンドウをDempster–Shafer法で統合すると証拠が74.7〜79.4倍に膨らみました。Jøsang平均で2倍に抑え、認識的不確実性の崩壊率は69.9%から0%になりました。"]],
  ["Keeping patients separate",["Chia dữ liệu theo bệnh nhân","患者単位のデータ分割"]],
  ["I grouped 9,727 slices from 530 nodules into five folds by patient. The model reached 88.12% Dice, 78.78% IoU and a 95th-percentile Hausdorff distance of 2.71 pixels. I used multiple readers for supervision.",["Mình chia 9.727 lát cắt của 530 nốt phổi thành 5 phần theo bệnh nhân và dùng nhãn từ nhiều bác sĩ. Mô hình đạt Dice 88,12%, IoU 78,78% và khoảng cách Hausdorff ở phân vị 95 là 2,71 pixel.","530結節の9,727枚を患者ごとに5分割し、複数医師のラベルで学習しました。Diceは88.12%、IoUは78.78%、HD95は2.71ピクセルでした。"]],
  ["Reproducibility",["Khả năng tái lập","再現性"]],
  ["I configured experiments in YAML, tested the implementation with 20 passing pytest checks, and used Grad-CAM and uncertainty maps to examine predictions.",["Mình cấu hình thí nghiệm bằng YAML, chạy thành công 20 kiểm thử pytest và dùng Grad-CAM cùng bản đồ độ bất định để xem xét dự đoán.","YAMLで実験を設定し、pytestの20件をすべて通過しました。Grad-CAMと不確実性マップで予測を検証しました。"]],
  ["From input to motion",["Từ tín hiệu đến chuyển động","入力から動きへ"]],
  ["The Python side interprets the gesture. The C# side controls how the vehicle moves in Unity. My car-controller work also included custom physics, boost behavior and NavMesh navigation.",["Python nhận diện cử chỉ, C# điều khiển xe trong Unity. Mình còn xây mô phỏng vật lý, tăng tốc và điều hướng NavMesh.","Pythonで動作を認識し、Unity上のC#で車を制御します。独自の物理挙動、ブースト、NavMeshによる経路制御も実装しました。"]],
  ["Timing the encounter",["Chọn thời điểm hành động","行動のタイミング"]],
  ["A jump and an attack compete for a player’s attention. The design challenge was making an incoming threat readable while the level keeps moving.",["Người chơi phải chọn nhảy hay tấn công. Thử thách là giúp họ nhận ra mối đe dọa khi màn chơi vẫn liên tục di chuyển.","ジャンプと攻撃のどちらを選ぶか、走りながら迫る危険を判断できる見せ方を工夫しました。"]],
  ["Finding a title",["Tìm phim","映画を探す"]],
  ["A visitor can start with a search, narrow the list and open a film’s details before choosing what to watch.",["Người xem có thể tìm kiếm, thu hẹp danh sách rồi xem thông tin từng phim trước khi chọn.","検索で候補を絞り、作品の詳細を確認してから見る映画を選べます。"]],
  ["Keeping your place",["Giữ mạch xem ảnh","閲覧位置を保つ"]],
  ["The slider gives each photograph its own space. A continuous transition helps the viewer follow which image is leaving and which one is arriving.",["Mỗi ảnh có không gian riêng. Chuyển cảnh liên tục giúp người xem theo dõi ảnh cũ rời đi và ảnh mới xuất hiện.","一枚ずつ表示し、連続した動きで前後の写真の関係がわかるようにしました。"]],
  ["From category to product",["Từ danh mục đến sản phẩm","カテゴリから商品へ"]],
  ["The home screen pairs category shortcuts with a gallery. The same browsing flow works for accessories, computer parts and household products.",["Màn hình chính đặt lối tắt danh mục bên cạnh bộ ảnh. Cùng một cách duyệt dùng được cho phụ kiện, linh kiện máy tính và đồ gia dụng.","ホーム画面にカテゴリと商品一覧を組み合わせ、アクセサリー、PC部品、日用品を同じ操作で探せます。"]],
  ["Why hands are difficult",["Vì sao khó định vị bàn tay?","手の位置が難しい理由"]],
  ["A torso reflects a stronger Wi-Fi signal than a wrist. Hands move quickly and their reflections can disappear among signals bouncing off the room. A good estimate for the torso can still leave the hand far from its true position.",["Thân người phản xạ Wi-Fi mạnh hơn cổ tay. Bàn tay di chuyển nhanh và tín hiệu dễ lẫn với phản xạ trong phòng. Vì vậy dự đoán đúng thân người vẫn có thể sai xa ở tay.","胴体は手首より電波を強く反射します。素早く動く手の反射は室内の反射波に埋もれやすく、胴体が正確でも手の位置はずれることがあります。"]],
  ["From torso to fingertips",["Từ thân người đến đầu ngón tay","胴体から指先まで"]],
  ["We extended GraphPose-Fi with a prediction of uncertainty for each joint. A second stage estimates visibility and uses it to control how far to adjust the elbow, then the hand. The idea was to leave stable torso predictions alone.",["Nhóm mình mở rộng GraphPose-Fi để dự đoán độ bất định từng khớp. Bước tiếp theo ước lượng mức độ quan sát được để điều chỉnh khuỷu tay rồi bàn tay, giữ nguyên các dự đoán ổn định ở thân người.","GraphPose-Fiに関節ごとの不確実性推定を追加しました。次に可視性を推定し、安定した胴体の位置を保ちながら肘、手の順に補正します。"]],
  ["What changed on MM-Fi",["Kết quả trên MM-Fi","MM-Fiでの結果"]],
  ["On Protocol 1, Setting 1, average joint position error fell from 160.6 mm to 159.4 mm. The largest improvement was at the left hand, where error fell by 8.9 mm.",["Ở Protocol 1, Setting 1, sai số vị trí khớp trung bình giảm từ 160,6 xuống 159,4 mm. Bàn tay trái cải thiện nhiều nhất, giảm 8,9 mm.","Protocol 1のSetting 1では関節の平均誤差が160.6 mmから159.4 mmに減少し、左手で最大8.9 mm改善しました。"]],
  ["Where the evidence is weaker",["Giới hạn của kết quả","結果の限界"]],
  ["When tested on different people in Setting 2, the error was 243.43 mm. Replacing the predicted reliability with a fixed value gave 243.44 mm. That tiny difference leaves open how much the reliability estimate contributes on unseen people.",["Với người mới ở Setting 2, sai số là 243,43 mm. Khi thay độ tin cậy dự đoán bằng hằng số, kết quả là 243,44 mm. Chênh lệch này quá nhỏ để kết luận về đóng góp của cơ chế đó trên người mới.","未知の被験者を使うSetting 2では誤差が243.43 mm、信頼度を固定すると243.44 mmでした。差が小さく、未知の人に対する信頼度推定の効果はまだ明確ではありません。"]],
  ["What does a score mean?",["Điểm số nói lên điều gì?","点数の意味"]],
  ["Two students can answer the same number of questions correctly while solving very different problems. The platform uses Item Response Theory to account for question characteristics when estimating ability.",["Hai người có thể làm đúng cùng số câu nhưng độ khó khác nhau. Nền tảng dùng lý thuyết ứng đáp câu hỏi (IRT) để tính đến đặc điểm từng câu khi ước lượng năng lực.","正解数が同じでも問題の難しさは異なります。項目反応理論（IRT）で各設問の特性を考慮して能力を推定します。"]],
  ["The review experience",["Xem lại bài làm","解答の振り返り"]],
  ["A learner can revisit a mathematical expression rendered with LaTeX, request an AI explanation and discuss the question in live chat. I led the full-stack and AI work across React, Express and MongoDB.",["Người học có thể xem lại công thức LaTeX, yêu cầu AI giải thích và thảo luận trực tiếp. Mình phụ trách toàn bộ phần web và AI với React, Express và MongoDB.","LaTeXの数式を確認し、AIに解説を求め、チャットで議論できます。React、Express、MongoDBを使い、WebとAIの開発を担当しました。"]],
  ["Operating the service",["Vận hành dịch vụ","サービス運用"]],
  ["More than 5,500 people registered. Around 100 are regular monthly users. I used Docker and GitHub Actions for releases and Sentry to track production errors.",["Hơn 5.500 người đăng ký, khoảng 100 người dùng thường xuyên mỗi tháng. Mình dùng Docker và GitHub Actions để phát hành, Sentry để theo dõi lỗi.","登録者は5,500人以上、月間の継続利用者は約100人です。DockerとGitHub Actionsでリリースし、Sentryで障害を追跡します。"]],
  ["The release path",["Triển khai hệ thống","デプロイ構成"]],
  ["I deployed the brand site, storefront and admin services on a VPS with Docker, Nginx and Cloudflare. I monitored the three background queues with Bull Board.",["Mình triển khai trang thương hiệu, cửa hàng và dịch vụ quản trị trên VPS bằng Docker, Nginx và Cloudflare, đồng thời giám sát ba hàng đợi qua Bull Board.","ブランドサイト、店舗、管理サービスをDocker、Nginx、CloudflareでVPSに展開し、Bull Boardで3つのキューを監視しました。"]],
  ["Comparing products",["So sánh sản phẩm","商品の比較"]],
  ["A shopper choosing between similar devices needs to see which specifications differ. I put comparable fields on the same row so shoppers can scan across products without switching tabs.",["Mình đặt các thông số tương đương trên cùng một hàng để khách nhận ra điểm khác biệt giữa các thiết bị mà không phải đổi tab.","同じ仕様項目を横一列に並べ、タブを切り替えずに機器の違いを確認できるようにしました。"]],
  ["Keeping translation off the request path",["Dịch nội dung dưới nền","翻訳の非同期化"]],
  ["The store serves English and Vietnamese readers. BullMQ workers process translation jobs through Redis, letting the storefront serve the catalog independently of that work.",["Cửa hàng phục vụ tiếng Anh và tiếng Việt. BullMQ và Redis xử lý dịch thuật dưới nền để việc hiển thị danh mục không phụ thuộc dịch vụ dịch.","英語とベトナム語に対応。BullMQとRedisで翻訳を非同期処理し、翻訳サービスを待たずに商品一覧を表示します。"]],
  ["Shipping changes",["Phát hành phiên bản","リリース"]],
  ["The Next.js storefront and Express services ran on a Linux VPS with a Docker deployment pipeline. The project recorded a Google PageSpeed score above 90.",["Cửa hàng Next.js và dịch vụ Express chạy trên VPS Linux, triển khai qua Docker. Dự án từng đạt trên 90 điểm Google PageSpeed.","Next.jsとExpressをLinux VPS上で運用し、Dockerでデプロイしました。Google PageSpeedは90点を超えました。"]],
  ["One order, three views",["Một đơn hàng, ba góc nhìn","注文を巡る3つの視点"]],
  ["A buyer builds a cart and selects an address. The seller manages the order from a shop dashboard. Nearby drivers can find available deliveries using a radius filter based on their location.",["Người mua chọn hàng và địa chỉ. Người bán quản lý đơn trên bảng điều khiển. Tài xế tìm đơn trong bán kính gần mình.","購入者は商品と住所を選択し、店舗は管理画面で注文を処理します。配達員は現在地の周辺で注文を探します。"]],
  ["How the pieces connect",["Kết nối các thành phần","各機能の連携"]],
  ["Flutter groups the screens by feature and lets people switch roles. A Go REST API connects them to PostgreSQL. The app uses Firebase notifications for updates and offers retrieval-based replies when a shop is offline.",["Flutter chia màn hình theo tính năng và cho phép đổi vai trò. API Go kết nối PostgreSQL. Firebase gửi thông báo và trợ lý tra cứu thông tin để trả lời khi cửa hàng ngoại tuyến.","Flutterで役割を切り替え、GoのREST APIからPostgreSQLに接続します。Firebaseで通知し、店舗の不在時は検索結果をもとに応答します。"]],
  ["Making the output inspectable",["Kiểm tra dữ liệu đầu ra","出力の確認"]],
  ["The browser displays the raw payment data alongside the QR code. Each field contains a tag, its length and its value. A CRC16 checksum completes the payload before the renderer turns it into a matrix.",["Trình duyệt hiển thị dữ liệu gốc cạnh mã QR. Mỗi trường gồm mã định danh, độ dài và giá trị. Hệ thống thêm mã kiểm tra CRC16 trước khi vẽ ma trận.","QRコードの隣に元データを表示します。各項目はタグ、長さ、値で構成し、CRC16を付加してから行列を描画します。"]],
  ["Where offline operation ends",["Giới hạn ngoại tuyến","オフライン機能の範囲"]],
  ["Generating the code is local. A banking app still handles the transfer. Keeping those steps separate lets a microcontroller display a request for payment without contacting a QR generation service.",["Mã được tạo trên thiết bị. Việc chuyển tiền vẫn do ứng dụng ngân hàng xử lý. Nhờ vậy vi điều khiển hiển thị được yêu cầu thanh toán mà không cần dịch vụ tạo QR.","コードの生成は端末内で行い、送金は銀行アプリが処理します。マイコンから外部のQR生成サービスを呼ばずに支払い要求を表示できます。"]],
  ["Model design",["Thiết kế mô hình","モデル設計"]],
  ["I combined a CaiT/MIL-VT backbone with high-frequency detail features, an orthogonality constraint on the OLAP head and a graph network aligned with FLAIR embeddings.",["Mình kết hợp CaiT/MIL-VT với chi tiết tần số cao, ràng buộc trực giao ở đầu OLAP và mạng đồ thị căn chỉnh với biểu diễn FLAIR.","CaiT/MIL-VTを基盤に、高周波の特徴、OLAPヘッドの直交制約、FLAIR埋め込みと整合させたグラフネットワークを組み合わせました。"]],
  ["Ten-fold evaluation",["Đánh giá chéo 10 phần","10分割交差検証"]],
  ["On FGADDR, the model improved on the CLAT-pretrain baseline across seven metrics. Disease AUC reached 94.96%, quadratic weighted kappa reached 92.22% and concept F1 reached 87.67%.",["Trên FGADDR, mô hình vượt CLAT-pretrain ở cả 7 chỉ số. AUC đạt 94,96%, kappa trọng số bậc hai đạt 92,22% và F1 khái niệm đạt 87,67%.","FGADDRでCLAT-pretrainを7指標すべてで上回りました。疾患AUCは94.96%、二次重み付きκは92.22%、概念F1は87.67%でした。"]],
  ["Experiments that can resume",["Tiếp tục thí nghiệm khi bị gián đoạn","実験の再開"]],
  ["I used YAML configurations and automatic checkpoint recovery for nine ablation settings across ten folds. I also examined failure cases and tested eight image orientations at inference time.",["Mình dùng YAML và cơ chế tự khôi phục checkpoint cho 9 cấu hình trên 10 phần dữ liệu. Mình cũng phân tích lỗi và thử 8 hướng ảnh khi suy luận.","9構成の10分割実験でYAMLとチェックポイントの自動復元を使いました。失敗例を分析し、推論時には画像の向きを8通り試しました。"]],
  ["A question about evidence",["Căn cứ của dự đoán","判断の根拠"]],
  ["A single severity label says little about which parts of the retina influenced the model. The research explores whether lesion-specific attention can link individual concepts to image regions.",["Một nhãn mức độ bệnh cho biết rất ít về vùng võng mạc ảnh hưởng đến dự đoán. Nghiên cứu dùng cơ chế chú ý theo tổn thương để liên kết khái niệm với từng vùng ảnh.","重症度ラベルだけでは判定に影響した領域がわかりません。病変別の注意機構で各概念を画像領域に結び付けます。"]],
  ["How I frame evaluation",["Cách đánh giá","評価の考え方"]],
  ["Grading accuracy and localization answer different questions. A useful evaluation needs to ask both whether a grade is correct and whether the highlighted region actually contains the feature the model names.",["Cần kiểm tra riêng hai việc. Mức độ bệnh có đúng không và vùng ảnh được đánh dấu có thực sự chứa đặc điểm mà mô hình nêu ra không?","重症度が正しいか、強調された領域に該当する特徴が本当にあるかを分けて評価します。"]],
  ["The player’s decision",["Lựa chọn của người chơi","プレイヤーの選択"]],
  ["A fight costs resources that might be needed later. The overhead view lets players see threats and decide whether to engage, collect supplies or take another route.",["Chiến đấu tiêu tốn tài nguyên có thể cần về sau. Góc nhìn từ trên giúp người chơi quyết định giao chiến, tìm vật phẩm hay đi đường khác.","戦闘には後で必要になる資源を使います。見下ろし視点で敵を確認し、戦うか、物資を集めるか、迂回するかを決めます。"]],
  ["The learning loop",["Học qua trò chơi","ゲームを通じた学習"]],
  ["A question acts as a gate in the adventure. Answering it changes what the player can reach next, giving the exercise a consequence inside the game.",["Mỗi câu hỏi là một cột mốc. Trả lời đúng mở lối đi mới, để kết quả học tập tác động trực tiếp đến hành trình.","問題が冒険の関門になります。正解すると次の場所へ進めるため、学習の結果がゲームに反映されます。"]],
  ["Two kinds of continuity",["Đọc tiếp không gián đoạn","読書を続ける仕組み"]],
  ["Bookmarks preserve the reader’s place across sessions. Offline storage solves a separate problem by keeping the chapter accessible when the connection drops.",["Dấu trang lưu vị trí đọc giữa các phiên. Bộ nhớ ngoại tuyến giúp người đọc tiếp tục xem chương truyện khi mất mạng.","しおりで読書位置を保存し、オフライン保存で通信が切れてもその章を読み続けられます。"]],
  ["Designing for a first visit",["Thiết kế cho lần truy cập đầu","初めての訪問者へ"]],
  ["The club introduction, teaching team and class information address different questions a family may have before getting in touch. The page brings these entry points together in one navigation bar.",["Giới thiệu câu lạc bộ, đội ngũ giáo viên và lớp học giúp phụ huynh tìm hiểu trước khi liên hệ. Các mục này nằm chung trong một thanh điều hướng.","クラブ紹介、講師、授業情報を同じメニューにまとめ、家族が問い合わせ前に必要な情報を確認できるようにしました。"]],
  ["Sound on",["Âm thanh bật","音声オン"]],
  ["All",["Tất cả","すべて"]],
  ["Embedded",["Nhúng","組み込み"]],
  ["Games",["Game","ゲーム"]],
  ["Mobile",["Di động","モバイル"]],
  ["Show fewer ↑",["Thu gọn ↑","閉じる ↑"]],
  ["A companion website for the bilingual book Trái Tim Biết Ơn. Readers can read online, download the book or explore gratitude exercises.",["Website đồng hành cùng cuốn sách song ngữ Trái Tim Biết Ơn. Bạn có thể đọc trực tuyến, tải sách hoặc thực hành các bài tập về lòng biết ơn.","バイリンガル書籍『Trái Tim Biết Ơn』の関連サイトです。オンラインでの閲覧やダウンロードに加え、感謝の気持ちを育むワークに取り組めます。"]],
  ["From reading to practice",["Từ đọc sách đến thực hành","読書から実践へ"]],
  ["The practice section offers separate questionnaires for teenagers and adults. After submitting their answers, readers can review their results on a dedicated page.",["Phần thực hành có bảng câu hỏi riêng cho thanh thiếu niên và người lớn. Sau khi gửi câu trả lời, người đọc có thể xem kết quả của mình trên một trang riêng.","実践コーナーでは、10代向けと大人向けの質問票を用意しました。回答を送信すると、専用ページで結果を確認できます。"]],
  ["View all 6 projects ↓",["Xem cả 6 dự án ↓","全6件を見る ↓"]],
  ["View all 17 projects ↓",["Xem cả 17 dự án ↓","全17件を見る ↓"]],
  ["View source ↗",["Xem mã nguồn ↗","ソースを見る ↗"]],
  ["Visit website ↗",["Mở website ↗","サイトを見る ↗"]],
  ["Wi-Fi CSI · Pose estimation",["Wi-Fi CSI · Ước lượng tư thế","Wi-Fi CSI · 姿勢推定"]],
  ["Game design · RPG",["Thiết kế game · RPG","ゲーム設計 · RPG"]],
  ["Computer vision · Transformers",["Thị giác máy tính · Transformer","画像認識 · Transformer"]],
  ["Mobile development · Offline storage",["Ứng dụng di động · Lưu trữ ngoại tuyến","モバイル開発 · オフライン保存"]],
  ["Game design · Education",["Thiết kế game · Giáo dục","ゲーム設計 · 教育"]],
  ["PyTorch · CT segmentation",["PyTorch · Phân đoạn ảnh CT","PyTorch · CT画像分割"]],
  ["Web · Search",["Web · Tìm kiếm","Web · 検索"]],
  ["Web · Interaction design",["Web · Thiết kế tương tác","ウェブ · インタラクション設計"]],
  ["Mobile · E-commerce",["Di động · Thương mại điện tử","モバイル · EC"]],
  ["Frontend · Education",["Giao diện · Giáo dục","フロントエンド · 教育"]],
  ["Mercury",["Sao Thủy","水星"]],
  ["Venus",["Sao Kim","金星"]],
  ["Earth",["Trái Đất","地球"]],
  ["Mars",["Sao Hỏa","火星"]],
  ["Jupiter",["Sao Mộc","木星"]],
  ["Saturn",["Sao Thổ","土星"]],
  ["Uranus",["Sao Thiên Vương","天王星"]],
  ["Neptune",["Sao Hải Vương","海王星"]],
  ["Pluto",["Diêm Vương tinh","冥王星"]],
  ["Frontend",["Giao diện","フロントエンド"]],
  ["Backend",["Máy chủ","バックエンド"]],
  ["Data",["Dữ liệu","データ"]],
  ["Machine learning",["Học máy","機械学習"]],
  ["Infrastructure",["Hạ tầng","インフラ"]],
  ["Systems",["Hệ thống","システム"]],
  ["Testing & teamwork",["Kiểm thử và cộng tác","テストとチーム開発"]],
  ["Explore",["Xem","詳細"]],
  ["Browse",["Xem hàng","商品を見る"]],
  ["Edit a product",["Sửa sản phẩm","商品を編集"]],
  ["Check out",["Thanh toán","決済"]],
  ["Operate",["Vận hành","運用"]],
  ["Four places to cache a page",["Bốn lớp lưu đệm","4層のキャッシュ"]],
  ["What happens when a price changes?",["Khi giá sản phẩm thay đổi","価格変更時の処理"]],
  ["Work that can wait",["Tác vụ có thể xử lý sau","後回しにできる処理"]],
  ["Inspecting a delayed job",["Kiểm tra tác vụ bị chậm","処理遅延の調査"]],
  ["React Query → Next.js → Redis → Database",["React Query → Next.js → Redis → Cơ sở dữ liệu","React Query → Next.js → Redis → データベース"]],
  ["Admin → Backend → Redis + Next.js",["Quản trị → Máy chủ → Redis + Next.js","管理画面 → バックエンド → Redis + Next.js"]],
  ["Node.js → BullMQ → Redis → Workers",["Node.js → BullMQ → Redis → Tiến trình nền","Node.js → BullMQ → Redis → ワーカー"]],
  ["Docker workers → Bull Board",["Tiến trình Docker → Bull Board","Dockerワーカー → Bull Board"]],
  ["Flutter · Dart · Kotlin · On-device inference",["Flutter · Dart · Kotlin · Suy luận trên thiết bị","Flutter · Dart · Kotlin · 端末上の推論"]],
  ["pytest · Postman · Git · YAML · AI coding assistants",["pytest · Postman · Git · YAML · Trợ lý lập trình AI","pytest · Postman · Git · YAML · AI開発支援"]],
  ["Selected work by Đào Đức Độ, a software engineer in Hanoi working across applied AI, mobile apps, web platforms and games.",["Dự án tiêu biểu của Đào Đức Độ (MEENS), kỹ sư phần mềm tại Hà Nội làm việc về AI, ứng dụng di động, nền tảng web và game.","ハノイのソフトウェアエンジニア、Đào Đức Độ（MEENS）のAI、モバイル、Web、ゲーム開発の実績。"]],
]);

// English is the original copy. Capture it once, before dynamic views mount.
const locale = (()=>{
  const picker=document.querySelector('#language');
  const panel=document.querySelector('#languages');
  const options=[...panel.children];
  const root=picker.parentElement;
  function toggle(open){
    panel.hidden=!open;
    picker.setAttribute('aria-expanded',open);
    if(open){
      if(document.querySelector('header.open')) document.querySelector('#menu').click();
      options.find(option=>option.lang===lang).focus({preventScroll:true});
    }
  }
  picker.onclick=()=>toggle(panel.hidden);
  root.addEventListener('keydown',event=>{
    if(event.key==='Escape' && !panel.hidden){
      toggle(false);
      picker.focus();
      return;
    }
    if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key)) return;
    event.preventDefault();
    event.stopPropagation();
    if(panel.hidden) return toggle(true);
    const next=options.indexOf(document.activeElement)+(event.key==='ArrowDown'?1:-1);
    options[event.key==='Home'?0:event.key==='End'?options.length-1:(next+options.length)%options.length].focus();
  });
  document.addEventListener('pointerdown',e=>{if(!panel.hidden && !root.contains(e.target)) toggle(false);});
  root.addEventListener('focusout',e=>{if(!root.contains(e.relatedTarget)) toggle(false);});
  let lang='en';
  try { lang=localStorage.getItem('portfolio-language') || 'en'; } catch {}
  if(!['en','vi','ja'].includes(lang)) lang='en';
  const normalize=text=>text.trim().replace(/\s+/g,' ');
  const tr=key=>lang==='en'?key:messages.get(normalize(key))?.[lang==='vi'?0:1]??key;
  const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);
  const strings=[];
  while(walker.nextNode()){
    const node=walker.currentNode;
    const raw=node.data.trim();
    const key=normalize(raw);
    if(messages.has(key) && !node.parentElement.closest('#language,#sound,#more')){
      const original=node.data;
      const translated=()=>original.replace(raw,()=>tr(key));
      const emphasis=node.parentElement.matches('#about p, #systems .lead');
      if(emphasis && /Đào Đức Độ|BoxTStore/.test(key)){
        const slot=document.createElement('span');
        node.replaceWith(slot);
        walker.currentNode=slot;
        strings.push(()=>{
          const fragments=translated().split(/(Đào Đức Độ|MEENS|BoxTStore)/g);
          slot.replaceChildren(...fragments.map((text,i)=>{
            if(i%2===0) return text;
            const name=document.createElement('strong');
            name.textContent=text;
            return name;
          }));
        });
      }else strings.push(()=>node.data=translated());
    }
  }
  for(const node of document.querySelectorAll('[aria-label]')){
    const key=node.getAttribute('aria-label');
    strings.push(()=>node.setAttribute('aria-label',tr(key)));
  }
  const title=document.title;
  const description=document.querySelector('meta[name=description]');
  const summary=description.content;
  function apply(){
    document.documentElement.lang=lang;
    document.title=tr(title);
    description.content=tr(summary);
    for(const option of options) option.setAttribute('aria-pressed',option.lang===lang);
    document.querySelector('#langCode').textContent=lang.toUpperCase();
    strings.forEach(refresh=>refresh());
  }
  apply();
  for(const option of options) option.onclick=()=>{
    toggle(false);
    picker.focus({preventScroll:true});
    if(lang===option.lang) return;
    const pages=[...document.querySelectorAll('main>section')];
    const page=pages.filter(el=>el.offsetTop<=scrollY+innerHeight*.3).pop()||pages[0];
    const offset=(scrollY-page.offsetTop)/page.offsetHeight;
    lang=option.lang;
    try {localStorage.setItem('portfolio-language',lang);} catch {}
    apply();
    window.dispatchEvent(new Event('portfolio-language'));
    window.scrollTo({top:page.offsetTop+offset*page.offsetHeight,behavior:'instant'});
  };
  return tr;
})();
