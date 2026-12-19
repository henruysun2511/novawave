"use client";

import { useEffect, useState, type FormEvent } from "react";
import { HeartFilled, HeartOutlined, PauseOutlined, PlayCircleFilled, StepBackwardOutlined, StepForwardOutlined, SendOutlined, CheckOutlined, PlusOutlined, SearchOutlined, CustomerServiceOutlined } from "@ant-design/icons";

const duration = 204;
const formatTime = (seconds: number) => {
  const safe = Math.floor(seconds);
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
};
const initialMoments = [
  { name: "Linh", mark: 38, message: "Đoạn intro này cuốn quá!", color: "#c6e7a2" },
  { name: "Minh", mark: 94, message: "Đến đây là nổi da gà.", color: "#bad9f1" },
  { name: "An", mark: 156, message: "Nghe lần nào cũng thấy hay.", color: "#dfc1f9" },
];
const bars = Array.from({ length: 96 }, (_, i) =>
  Math.round(14 + 68 * Math.abs(Math.sin(i * 0.22 + Math.sin(i * 0.63))) * (0.45 + 0.55 * Math.sin((i / 96) * Math.PI)))
);

function useDemoTransport(initial: number) {
  const [position, setPosition] = useState(initial);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setInterval(() => {
      setPosition((p) => (p >= duration ? 0 : p + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing]);
  return { position, setPosition, playing, setPlaying };
}

export function WaveDemo() {
  const { position, setPosition, playing, setPlaying } = useDemoTransport(94);
  const [liked, setLiked] = useState(false);
  const [moments, setMoments] = useState(initialMoments);
  const [message, setMessage] = useState("");
  const sorted = [...moments].sort((a, b) => a.mark - b.mark);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!message.trim()) return;
    setMoments((items) => [...items, { name: "Bạn", mark: position, message: message.trim(), color: "#25a26a" }]);
    setMessage("");
  }

  return (
    <div className="nw-demo nw-wave-demo">
      <div className="nw-demo-top"><span><span className="nw-dot" /> TRẢI NGHIỆM THỬ</span><span>Wave player · Mô phỏng</span></div>
      <div className="nw-track-head">
        <div className="nw-cover"><div className="nw-cover-disc" /><span>AFTER<br />HOURS</span></div>
        <div><span className="nw-muted">Bản nhạc minh họa</span><h3>After Hours</h3><p>NovaWave Sessions</p></div>
        <button type="button" className={"nw-icon-button " + (liked ? "nw-liked" : "")} onClick={() => setLiked(!liked)} aria-pressed={liked} aria-label={liked ? "Bỏ yêu thích" : "Thêm yêu thích"}>{liked ? <HeartFilled /> : <HeartOutlined />}</button>
      </div>
      <div className="nw-wave-stage">
        <div className="nw-wave-bars" aria-hidden="true">
          {bars.map((height, i) => <span key={i} className={i / bars.length <= position / duration ? "nw-bar-past" : ""} style={{ height: `${height}%` }} />)}
        </div>
        {sorted.map((moment, i) => (
          <button key={`${moment.mark}-${i}`} type="button" className="nw-wave-pin" style={{ left: `${moment.mark / duration * 100}%`, backgroundColor: moment.color }} onClick={() => setPosition(moment.mark)} aria-label={`Đến bình luận của ${moment.name} ở ${formatTime(moment.mark)}`} title={moment.message}>{moment.name[0]}</button>
        ))}
      </div>
      <div className="nw-timeline">
        <span>{formatTime(position)}</span>
        <input aria-label="Vị trí phát mô phỏng" type="range" min="0" max={duration} value={position} onChange={(e) => setPosition(Number(e.currentTarget.value))} />
        <span>{formatTime(duration)}</span>
      </div>
      <div className="nw-transport">
        <button type="button" className="nw-icon-button" aria-label="Lùi 10 giây" onClick={() => setPosition(Math.max(0, position - 10))}><StepBackwardOutlined /></button>
        <button type="button" className="nw-play" aria-label={playing ? "Tạm dừng mô phỏng" : "Bắt đầu mô phỏng"} onClick={() => setPlaying(!playing)}>{playing ? <PauseOutlined /> : <PlayCircleFilled />}</button>
        <button type="button" className="nw-icon-button" aria-label="Tiến 10 giây" onClick={() => setPosition(Math.min(duration, position + 10))}><StepForwardOutlined /></button>
      </div>
      <div className="nw-comments">
        <h4>Bình luận theo khoảnh khắc</h4>
        <div className="nw-comments-scroll" aria-live="polite">
          {sorted.map((moment, i) => (
            <div className="nw-comment" key={`${moment.name}-${moment.mark}-${i}`}>
              <span className="nw-avatar" style={{ backgroundColor: moment.color }}>{moment.name[0]}</span>
              <div><b>{moment.name}</b><p>{moment.message}</p></div>
              <button type="button" className="nw-time-chip" onClick={() => setPosition(moment.mark)}>{formatTime(moment.mark)}</button>
            </div>
          ))}
        </div>
        <form className="nw-form" onSubmit={submit}>
          <input aria-label="Bình luận vào bản nhạc minh họa" placeholder={`Viết cảm nhận tại ${formatTime(position)}…`} maxLength={160} value={message} onChange={(e) => setMessage(e.target.value)} />
          <button className="nw-send" type="submit" disabled={!message.trim()} aria-label="Gửi bình luận minh họa"><SendOutlined /></button>
        </form>
      </div>
      <p className="nw-demo-note">Kéo thanh tiến trình, nhấn avatar hoặc mốc thời gian để thử đồng bộ. Demo không phát âm thanh và không lưu dữ liệu.</p>
    </div>
  );
}

const listeners = [
  { name: "Bạn", role: "Chủ phòng", color: "#25a26a" },
  { name: "Minh", role: "Thành viên", color: "#b6b2f8" },
  { name: "Linh", role: "Thành viên", color: "#ffc8a2" },
];

export function RoomDemo() {
  const { position, setPosition, playing, setPlaying } = useDemoTransport(42);
  const [tab, setTab] = useState<"chat" | "queue">("chat");
  const [chat, setChat] = useState([{ name: "Minh", message: "Let's gooo 🎧" }, { name: "Linh", message: "Chủ phòng cho xin bài tiếp theo!" }]);
  const [draft, setDraft] = useState("");
  const [requested, setRequested] = useState(false);
  const [approved, setApproved] = useState(false);
  function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft.trim()) return;
    setChat((prev) => [...prev, { name: "Bạn", message: draft.trim() }]);
    setDraft("");
  }

  return (
    <div className="nw-demo nw-room-demo">
      <div className="nw-demo-top"><span><span className="nw-dot" /> PHÒNG DEMO</span><span>3 thành viên (mẫu)</span></div>
      <div className="nw-room-title"><span className="nw-room-icon"><CustomerServiceOutlined /></span><div><h3>Midnight Radio</h3><p>Không gian nghe nhạc cùng nhau</p></div></div>
      <div className="nw-room-grid">
        <div className="nw-room-player">
          <div className={"nw-record " + (playing ? "nw-record-spinning" : "")}><span>NW</span></div>
          <h4>After Hours</h4><span className="nw-muted">Đang mô phỏng đồng bộ</span>
          <div className="nw-timeline"><span>{formatTime(position)}</span><input aria-label="Tua vị trí phát chung" type="range" min="0" max={duration} value={position} onChange={(e) => setPosition(Number(e.target.value))} /><span>{formatTime(duration)}</span></div>
          <button type="button" className="nw-small-button" aria-label={playing ? "Tạm dừng phòng" : "Phát cùng nhau"} onClick={() => setPlaying(!playing)}>{playing ? <PauseOutlined /> : <PlayCircleFilled />} {playing ? "Tạm dừng" : "Phát cùng nhau"}</button>
        </div>
        <div className="nw-room-members">
          <h4>Thành viên</h4>
          {listeners.map((member) => <div key={member.name} className="nw-member"><span className="nw-avatar" style={{ backgroundColor: member.color }}>{member.name[0]}</span><div><b>{member.name}</b><span>{member.role}</span></div><span className="nw-member-time">{formatTime(position)}</span></div>)}
          <span className="nw-sync"><CheckOutlined /> {playing ? "Đang phát đồng bộ" : "Cùng vị trí · Tạm dừng"}</span>
        </div>
      </div>
      <div className="nw-switch" aria-label="Nội dung phòng minh họa">
        <button type="button" aria-pressed={tab === "chat"} onClick={() => setTab("chat")}>Trò chuyện</button>
        <button type="button" aria-pressed={tab === "queue"} onClick={() => setTab("queue")}>Yêu cầu bài hát {requested && !approved ? "•" : ""}</button>
      </div>
      {tab === "chat" ? <>
        <div className="nw-chat-list" aria-live="polite">{chat.map((item, i) => <div key={i}><b>{item.name}</b><span>{item.message}</span></div>)}</div>
        <form className="nw-form" onSubmit={send}><input aria-label="Tin nhắn phòng minh họa" placeholder="Nhắn gì đó cho cả phòng…" value={draft} onChange={(e) => setDraft(e.target.value)} maxLength={160} /><button type="submit" className="nw-send" disabled={!draft.trim()} aria-label="Gửi tin nhắn"><SendOutlined /></button></form>
      </> : <div className="nw-queue">
        <div><b>City Lights</b><span>{approved ? "Đã thêm vào hàng đợi" : requested ? "Đang chờ chủ phòng duyệt" : "Bài hát minh họa"}</span></div>
        <button type="button" className="nw-small-button" aria-label={approved ? "Đã duyệt" : requested ? "Duyệt" : "Yêu cầu"} onClick={() => requested ? setApproved(true) : setRequested(true)} disabled={approved}>{approved ? <CheckOutlined /> : requested ? <CheckOutlined /> : <PlusOutlined />} {approved ? "Đã duyệt" : requested ? "Duyệt" : "Yêu cầu"}</button>
      </div>}
      <p className="nw-demo-note">Mô phỏng tại chỗ: thử tua/phát, trò chuyện và gửi yêu cầu rồi duyệt bài hát. Không kết nối phòng thật.</p>
    </div>
  );
}

const catalog = [
  { kind: "Bài hát", title: "After Hours", subtitle: "NovaWave Sessions", theme: "fern" },
  { kind: "Nghệ sĩ", title: "NovaWave Sessions", subtitle: "Nghệ sĩ minh họa", theme: "lavender" },
  { kind: "Album", title: "After Hours Collection", subtitle: "NovaWave Sessions · Album", theme: "gold" },
  { kind: "Playlist", title: "Midnight Mix", subtitle: "After Hours · City Lights", theme: "blue" },
  { kind: "Thể loại", title: "Indie", subtitle: "After Hours · Thể loại", theme: "gold" },
  { kind: "Bài hát", title: "City Lights", subtitle: "NovaWave Sessions", theme: "blue" },
];
const categories = ["Tất cả", "Bài hát", "Nghệ sĩ", "Album", "Playlist", "Thể loại"];
export function SearchDemo() {
  const [keyword, setKeyword] = useState("After Hours");
  const [category, setCategory] = useState("Tất cả");
  const normalized = keyword.trim().toLocaleLowerCase("vi");
  const results = catalog.filter((item) => (category === "Tất cả" || item.kind === category) && (item.title + " " + item.subtitle).toLocaleLowerCase("vi").includes(normalized));
  return <div className="nw-demo nw-search-demo">
    <div className="nw-demo-top"><span><span className="nw-dot" /> TÌM KIẾM THỬ</span><span>Dữ liệu mẫu</span></div>
    <label className="nw-search-field"><SearchOutlined /><input aria-label="Tìm trong thư viện mẫu" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Tìm kiếm…" /></label>
    <div className="nw-filters" aria-label="Loại kết quả">{categories.map((c) => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</div>
    <div className="nw-results" aria-live="polite">
      {results.length === 0 ? <p className="nw-muted">Chưa có kết quả. Thử “After Hours” hoặc “City Lights”.</p> : results.map((item) => <div className="nw-search-result" key={item.title}><span className={`nw-mini-cover nw-${item.theme}`}>{item.title.slice(0,1)}</span><div><b>{item.title}</b><span>{item.subtitle}</span></div><small>{item.kind}</small></div>)}
    </div>
    <p className="nw-demo-note">Gõ từ khóa hoặc đổi bộ lọc để khám phá danh mục mẫu.</p>
  </div>;
}
