import Image from "next/image";
import Link from "next/link";
import {
  ArrowRightOutlined, AudioOutlined, BarChartOutlined, CheckCircleOutlined,
  CustomerServiceOutlined, HeartOutlined, MessageOutlined, PlayCircleOutlined,
  SearchOutlined, TeamOutlined, CrownOutlined, BellOutlined, SafetyOutlined,
  ShoppingCartOutlined, ReadOutlined, CloudUploadOutlined, UnorderedListOutlined,
} from "@ant-design/icons";
import { RoomDemo, SearchDemo, WaveDemo } from "./demos";
import { ScrollReveal } from "./scroll-reveal";
import "./landing.css";

const sections = [
  { href: "#waveform", title: "Sóng nhạc", icon: <AudioOutlined /> },
  { href: "#moments", title: "Bình luận", icon: <MessageOutlined /> },
  { href: "#rooms", title: "Nghe cùng nhau", icon: <TeamOutlined /> },
  { href: "#discovery", title: "Khám phá", icon: <SearchOutlined /> },
  { href: "#library", title: "Thư viện", icon: <HeartOutlined /> },
  { href: "#artists", title: "Nghệ sĩ", icon: <CustomerServiceOutlined /> },
  { href: "#premium", title: "Premium", icon: <CrownOutlined /> },
];

function Brand() {
  return <Link className="nw-brand" href="/" aria-label="NovaWave — Giới thiệu"><Image src="/images/logo.png" alt="NovaWave" width={673} height={234} priority /></Link>;
}
function Action({ href, children, secondary = false }: { href: string; children: React.ReactNode; secondary?: boolean }) {
  return <Link prefetch={false} href={href} className={secondary ? "nw-button nw-button-outline" : "nw-button"}>{children}<ArrowRightOutlined /></Link>;
}
function Shot({ file, alt, caption, wide = false }: { file: string; alt: string; caption: string; wide?: boolean }) {
  return <figure className={`nw-shot ${wide ? "nw-shot-wide" : ""}`}>
    <div className="nw-shot-browser"><span /><span /><span /><div>NovaWave</div></div>
    <div className="nw-shot-media"><Image src={`/images/${file}`} alt={alt} fill sizes="(max-width: 800px) 100vw, 760px" style={{ objectFit: "contain" }} /></div>
    <figcaption>{caption}</figcaption>
  </figure>;
}
function Points({ items }: { items: string[] }) {
  return <ul className="nw-points">{items.map((item) => <li key={item}><CheckCircleOutlined /> <span>{item}</span></li>)}</ul>;
}

export function LandingPage() {
  return (
    <div className="nw-landing" id="top" lang="vi">
      <noscript><style>{".nw-landing [data-nw-reveal]{opacity:1!important;transform:none!important}"}</style></noscript>
      <a className="nw-skip" href="#main">Đến nội dung chính</a>
      <header className="nw-header">
        <div className="nw-wrap nw-header-inner">
          <Brand />
          <nav aria-label="Điều hướng giới thiệu"><a href="#features">Tính năng</a><a href="#rooms">Phòng nghe nhạc</a><a href="#artists">Nghệ sĩ</a></nav>
          <div className="nw-header-actions"><Link prefetch={false} href="/auth/login" className="nw-login">Đăng nhập</Link><Link prefetch={false} href="/home" className="nw-header-cta">Vào NovaWave <ArrowRightOutlined /></Link></div>
        </div>
      </header>
      <main id="main">
        <section className="nw-hero">
          <div className="nw-hero-photo" aria-hidden="true" />
          <div className="nw-wrap nw-hero-inner">
            <ScrollReveal className="nw-hero-copy" variant="fadeLeft" immediate>
              <p className="nw-kicker"><span className="nw-dot" /> Âm nhạc không chỉ để nghe.</p>
              <h1>Nghe theo cách<br /> <em>của bạn.</em></h1>
              <p className="nw-hero-subtitle">Khám phá những giai điệu mới, chạm vào từng khoảnh khắc của bản nhạc và kết nối với những người cùng chung nhịp.</p>
              <div className="nw-actions"><Action href="/home">Bắt đầu khám phá</Action><a href="#features" className="nw-button nw-button-outline">Xem tính năng ↓</a></div>
            </ScrollReveal>
            <ScrollReveal className="nw-hero-art" variant="fadeRight" delay={0.12} immediate>
              <div className="nw-hero-disc" aria-hidden="true"><div>NW<span>33⅓</span></div></div>
              <div className="nw-hero-window">
                <div className="nw-shot-browser"><span /><span /><span /><div>NovaWave · Giao diện thực tế</div></div>
                <div className="nw-hero-screen"><Image src="/images/homepage.png" alt="Ảnh chụp trang khám phá âm nhạc của NovaWave" fill priority sizes="(max-width: 800px) 100vw, 760px" style={{ objectFit: "contain" }} /></div>
              </div>
              <div className="nw-hero-mini"><span className="nw-mini-play"><PlayCircleOutlined /></span><div><b>Music that connects.</b><span>Sóng nhạc · Phòng nghe chung</span></div><span className="nw-mini-bars" aria-hidden="true"><i /><i /><i /><i /><i /></span></div>
            </ScrollReveal>
          </div>
          <div className="nw-wrap nw-hero-foot"><span>Nghe riêng. Nghe chung. Cùng sáng tạo.</span><a href="#features">Cuộn để khám phá <span aria-hidden="true">↓</span></a></div>
        </section>
        <section className="nw-wrap nw-feature-index" id="features">
          <ScrollReveal className="nw-section-intro"><div><span className="nw-kicker">KHÁM PHÁ NOVAWAVE</span><h2>Mỗi nhịp, một trải nghiệm.</h2></div><p>Chọn tính năng bạn quan tâm, hoặc thử các demo ngay trong trang giới thiệu.</p></ScrollReveal>
          <ScrollReveal as="nav" aria-label="Danh sách tính năng" className="nw-index-grid" delay={0.08}>
            {sections.map((s) => <a href={s.href} key={s.href}><span>{s.icon}</span><strong>{s.title}</strong><ArrowRightOutlined /></a>)}
          </ScrollReveal>
        </section>

        <section id="waveform" className="nw-section nw-wrap nw-split">
          <ScrollReveal className="nw-copy" variant="fadeLeft">
            <span className="nw-kicker">TRÌNH PHÁT NHẠC</span>
            <h2>Nhìn thấy cả<br /> <em>giai điệu.</em></h2>
            <p>Sóng âm không chỉ để tùy biến giao diện. Nó đồng bộ hai chiều với thanh tiến trình, giúp bạn chuyển ngay đến đoạn nhạc mình muốn nghe.</p>
            <Points items={["Tua nhạc trực tiếp trên waveform hoặc thanh tiến trình.", "Phát bài hát đơn, album, playlist và hàng đợi.", "Theo dõi thông tin bài hát và nghệ sĩ khi đang nghe."]} />
            <Action href="/home">Khám phá thư viện nhạc</Action>
            <div className="nw-inline-shot"><Shot file="songwave.png" alt="Trình phát bài hát thực tế với sóng âm và thanh tiến trình" caption="Trình phát thật trong NovaWave" /></div>
          </ScrollReveal>
          <ScrollReveal variant="fadeRight" delay={0.1} once><WaveDemo /></ScrollReveal>
        </section>

        <section id="moments" className="nw-section nw-wrap nw-moments-band">
          <ScrollReveal className="nw-moments-copy" variant="fadeLeft"><span className="nw-kicker">BÌNH LUẬN THEO MỐC THỜI GIAN</span><h2>Để lại cảm xúc đúng <em>khoảnh khắc.</em></h2><p>NovaWave lưu mốc thời gian đang phát khi bạn gửi bình luận. Avatar xuất hiện trên sóng âm, và một lần nhấn vào bình luận sẽ đưa bạn về đúng đoạn nhạc ấy.</p><a href="#waveform" className="nw-text-link">Thử bình luận trên demo <ArrowRightOutlined /></a></ScrollReveal>
          <ScrollReveal as="figure" className="nw-comment-shot" variant="scaleUp" delay={0.08}>
            <Image src="/images/comment2.png" width={1280} height={231} alt="Avatar người bình luận được gắn trên sóng âm ở vị trí của bài hát" sizes="(max-width: 800px) 100vw, 640px" />
            <figcaption><span className="nw-dot" /> Ảnh thực tế: bình luận hiển thị trên waveform</figcaption>
          </ScrollReveal>
        </section>

        <section className="nw-room-section" id="rooms">
          <div className="nw-wrap nw-section">
            <ScrollReveal className="nw-section-intro nw-room-intro">
              <div><span className="nw-kicker">PHÒNG NGHE NHẠC CHUNG</span><h2>Dù ở đâu, vẫn<br /> <em>cùng một nhịp.</em></h2></div>
              <p>Biến một playlist thành buổi nghe nhạc cùng bạn bè. Chủ phòng điều khiển nhạc, mọi thành viên cùng theo dõi trạng thái phát và trò chuyện theo thời gian thực.</p>
            </ScrollReveal>
            <div className="nw-room-showcase"><ScrollReveal variant="fadeLeft" once><RoomDemo /></ScrollReveal><div className="nw-room-evidence">
              <ScrollReveal variant="fadeRight" delay={0.08}><Shot file="room3.png" wide alt="Ảnh chụp giao diện chi tiết phòng nghe nhạc chung" caption="Giao diện phòng nghe nhạc thực tế" /></ScrollReveal>
              <div className="nw-room-benefits">
                <ScrollReveal as="article" delay={0.00}><TeamOutlined /><h3>Thành viên realtime</h3><p>Theo dõi người tham gia và rời phòng.</p></ScrollReveal>
                <ScrollReveal as="article" delay={0.07}><MessageOutlined /><h3>Trò chuyện trực tiếp</h3><p>Chia sẻ cảm nhận ngay trong phòng.</p></ScrollReveal>
                <ScrollReveal as="article" delay={0.14}><UnorderedListOutlined /><h3>Yêu cầu bài hát</h3><p>Thành viên đề xuất, chủ phòng duyệt vào queue.</p></ScrollReveal>
                <ScrollReveal as="article" delay={0.21}><SafetyOutlined /><h3>Quản lý phòng</h3><p>Chủ phòng quản lý phiên nghe và thành viên.</p></ScrollReveal>
              </div>
            </div></div>
            <div className="nw-room-bottom"><ScrollReveal variant="fadeLeft"><h3>Tạo phòng theo cách của bạn.</h3><p>Chọn bài hát, album hoặc playlist làm nguồn phát và đặt lịch bắt đầu.</p><Action href="/room/createRoom">Tạo phòng nghe nhạc</Action><Link prefetch={false} className="nw-text-link" href="/room">Xem danh sách phòng <ArrowRightOutlined /></Link></ScrollReveal><ScrollReveal variant="fadeRight" delay={0.1}><Shot file="room2.png" alt="Form tạo phòng và phần xem trước phòng thật" caption="Thiết lập phòng và xem trước giao diện" /></ScrollReveal></div>
          </div>
        </section>

        <section id="discovery" className="nw-section nw-wrap nw-split nw-discovery">
          <ScrollReveal variant="fadeLeft" delay={0.1} once><SearchDemo /></ScrollReveal>
          <ScrollReveal className="nw-copy" variant="fadeRight">
            <span className="nw-kicker">TÌM KIẾM & KHÁM PHÁ</span>
            <h2>Một từ khóa.<br /><em>Thêm nhiều giai điệu.</em></h2>
            <p>Không dừng lại ở tên bài hát. Tìm kiếm trên NovaWave kết nối kết quả với nghệ sĩ, album, playlist và thể loại liên quan.</p>
            <Points items={["Tìm theo bài hát, nghệ sĩ, album, playlist, thể loại.", "Khám phá bảng xếp hạng và nhạc theo thể loại.", "Mở rộng thư viện từ những nội dung bạn yêu thích."]} />
            <Action href="/genre">Khám phá thể loại</Action>
          </ScrollReveal>
        </section>

        <section id="library" className="nw-section nw-wrap">
          <ScrollReveal className="nw-section-intro"><div><span className="nw-kicker">THƯ VIỆN CÁ NHÂN</span><h2>Giữ lại những gì <em>bạn yêu.</em></h2></div><p>Tập hợp mọi giai điệu yêu thích trong một không gian riêng.</p></ScrollReveal>
          <div className="nw-library-grid">
            <ScrollReveal as="article" className="nw-library-card nw-playlist-card" delay={0.0}>
              <div className="nw-art-stack" aria-hidden="true"><span>01<br />SUNDAY</span><span>02<br />LATE<br />NIGHT</span><span>03<br />ROAD<br />TRIP</span></div>
              <UnorderedListOutlined /><h3>Playlist của bạn</h3><p>Tạo, chỉnh sửa, thêm bài hát và nghe theo thứ tự danh sách.</p><Link prefetch={false} className="nw-text-link" href="/playlist">Khám phá playlist <ArrowRightOutlined /></Link>
            </ScrollReveal>
            <ScrollReveal as="article" className="nw-library-card nw-like-card" delay={0.1}>
              <div className="nw-heart-art" aria-hidden="true">♥</div><HeartOutlined /><h3>Một chạm để lưu lại</h3><p>Thả tim bài hát, quản lý mục yêu thích và theo dõi nghệ sĩ bạn quan tâm.</p><Link prefetch={false} className="nw-text-link" href="/profile">Hồ sơ của tôi <ArrowRightOutlined /></Link>
            </ScrollReveal>
            <ScrollReveal as="article" className="nw-library-card nw-news-card" delay={0.2}>
              <div className="nw-news-art" aria-hidden="true"><span>NOW</span><strong>ON<br />AIR.</strong><span>Music news</span></div><ReadOutlined /><h3>Nhịp đập âm nhạc</h3><p>Theo dõi tin tức và những nội dung mới trên nền tảng.</p><Link prefetch={false} className="nw-text-link" href="/news">Đọc tin tức <ArrowRightOutlined /></Link>
            </ScrollReveal>
          </div>
        </section>

        <section className="nw-artist-section" id="artists">
          <div className="nw-wrap nw-section">
            <div className="nw-artist-layout">
              <ScrollReveal className="nw-artist-photo" role="img" aria-label="Nghệ sĩ biểu diễn trước khán giả" variant="fadeLeft" />
              <ScrollReveal className="nw-copy" variant="fadeRight" delay={0.1}><span className="nw-kicker">NOVAWAVE FOR ARTISTS</span><h2>Mang âm nhạc<br /> <em>của bạn lên sóng.</em></h2><p>NovaWave không chỉ dành cho người nghe. Sau khi đăng ký và được xác minh tài khoản nghệ sĩ, bạn có thể phát hành bài hát, quản lý album và xây dựng hồ sơ của riêng mình.</p><Action href="/artist/createArtist">Đăng ký nghệ sĩ</Action></ScrollReveal>
            </div>
            <div className="nw-artist-steps">
              <ScrollReveal as="article" delay={0.00}><SafetyOutlined /><h3>Đăng ký & xác minh</h3><p>Gửi hồ sơ để quản trị viên xem xét và phê duyệt.</p></ScrollReveal>
              <ScrollReveal as="article" delay={0.09}><CloudUploadOutlined /><h3>Upload bản nhạc</h3><p>Đăng tệp âm thanh và cập nhật thông tin bài hát.</p></ScrollReveal>
              <ScrollReveal as="article" delay={0.18}><AudioOutlined /><h3>Quản lý nội dung</h3><p>Sắp xếp album, bài hát và hồ sơ nghệ sĩ.</p></ScrollReveal>
            </div>
          </div>
        </section>

        <section id="premium" className="nw-section nw-wrap">
          <ScrollReveal className="nw-section-intro"><div><span className="nw-kicker">GÓI DỊCH VỤ</span><h2>Giai điệu. <em>Không gián đoạn.</em></h2></div><p>Chọn cách nghe phù hợp với bạn. Xem thông tin gói và giá hiện tại ngay trong ứng dụng.</p></ScrollReveal>
          <div className="nw-plans">
            <ScrollReveal as="article" variant="fadeLeft"><span className="nw-plan-icon"><CustomerServiceOutlined /></span><h3>NovaWave Free</h3><p>Khám phá âm nhạc và nghe với quảng cáo.</p><Points items={["Duyệt kho nhạc và playlist", "Tạo tài khoản và thư viện cá nhân", "Trải nghiệm nghe có quảng cáo"]} /><Action href="/home" secondary>Khám phá miễn phí</Action></ScrollReveal>
            <ScrollReveal as="article" className="nw-premium" variant="fadeRight" delay={0.1}><span className="nw-plan-icon"><CrownOutlined /></span><h3>NovaWave Premium</h3><p>Tập trung vào điều bạn yêu: âm nhạc.</p><Points items={["Trải nghiệm nghe không quảng cáo", "Đăng ký gói qua hệ thống thanh toán"]} /><Action href="/plan">Xem gói Premium</Action></ScrollReveal>
          </div>
          <div className="nw-ecosystem"><ScrollReveal as="article" delay={0.00}><ShoppingCartOutlined /><div><h3>Mua bán & thanh toán</h3><p>Khám phá sản phẩm, giỏ hàng và lịch sử giao dịch.</p><Link prefetch={false} href="/product">Xem sản phẩm <ArrowRightOutlined /></Link></div></ScrollReveal><ScrollReveal as="article" delay={0.09}><BellOutlined /><div><h3>Thông báo realtime</h3><p>Nhận thông báo về các hoạt động liên quan đến tài khoản.</p></div></ScrollReveal><ScrollReveal as="article" delay={0.18}><BarChartOutlined /><div><h3>Hệ thống quản trị</h3><p>Quản lý bài hát, nghệ sĩ, báo cáo, người dùng và nội dung.</p></div></ScrollReveal></div>
        </section>
        <section className="nw-final"><ScrollReveal className="nw-wrap" variant="scaleUp"><span className="nw-kicker">Sẵn sàng bắt nhịp?</span><h2>Âm nhạc bắt đầu<br /> <em>từ bạn.</em></h2><div className="nw-actions"><Action href="/home">Vào NovaWave</Action><Action href="/auth/register" secondary>Tạo tài khoản</Action></div></ScrollReveal></section>
      </main>
      <footer className="nw-footer"><div className="nw-wrap"><Brand /><span>© {new Date().getFullYear()} NovaWave · Created by Nhat Huy</span><a href="#top">Về đầu trang ↑</a></div></footer>
    </div>
  );
}
