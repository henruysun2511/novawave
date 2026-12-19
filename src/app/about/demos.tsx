"use client";

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from "react";
import { HeartFilled, HeartOutlined, PauseOutlined, PlayCircleFilled, StepBackwardOutlined, StepForwardOutlined, SendOutlined, CheckOutlined, PlusOutlined, SearchOutlined, CustomerServiceOutlined } from "@ant-design/icons";
import Image from "next/image";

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
  const audioRef = useRef<HTMLAudioElement>(null);
  const [position, setPosition] = useState(0);
  const [duration, setDuration] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [audioError, setAudioError] = useState(false);
  const [liked, setLiked] = useState(false);
  const [moments, setMoments] = useState(initialMoments);
  const [message, setMessage] = useState("");
  const sorted = [...moments].sort((a, b) => a.mark - b.mark);
  const progress = duration > 0 ? position / duration : 0;

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const syncAudioState = () => {
      if (Number.isFinite(audio.duration)) setDuration(audio.duration);
      setPosition(audio.currentTime);
      setPlaying(!audio.paused);
    };

    syncAudioState();
    audio.addEventListener("loadedmetadata", syncAudioState);
    audio.addEventListener("durationchange", syncAudioState);
    audio.addEventListener("timeupdate", syncAudioState);
    audio.addEventListener("play", syncAudioState);
    audio.addEventListener("pause", syncAudioState);
    audio.addEventListener("ended", syncAudioState);

    return () => {
      audio.removeEventListener("loadedmetadata", syncAudioState);
      audio.removeEventListener("durationchange", syncAudioState);
      audio.removeEventListener("timeupdate", syncAudioState);
      audio.removeEventListener("play", syncAudioState);
      audio.removeEventListener("pause", syncAudioState);
      audio.removeEventListener("ended", syncAudioState);
    };
  }, []);

  async function seek(time: number, resumePlayback = false) {
    const audio = audioRef.current;
    if (!audio || !Number.isFinite(audio.duration)) return;
    const nextTime = Math.max(0, Math.min(audio.duration, time));
    audio.currentTime = nextTime;
    setPosition(nextTime);
    if (resumePlayback) {
      try {
        setAudioError(false);
        await audio.play();
      } catch {
        setAudioError(true);
      }
    }
  }

  function seekWaveform(event: MouseEvent<HTMLDivElement>) {
    const bounds = event.currentTarget.getBoundingClientRect();
    seek(((event.clientX - bounds.left) / bounds.width) * duration);
  }

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    try {
      setAudioError(false);
      await audio.play();
    } catch {
      setAudioError(true);
    }
  }

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!message.trim()) return;
    setMoments((items) => [...items, { name: "Bạn", mark: Math.floor(audioRef.current?.currentTime ?? position), message: message.trim(), color: "#25a26a" }]);
    setMessage("");
  }

  return (
    <div className="nw-demo nw-wave-demo">
      <audio
        ref={audioRef}
        src="/audios/After%20Hours%20-%20The%20Weeknd.mp3"
        preload="metadata"
        onLoadedMetadata={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
        onDurationChange={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
        onTimeUpdate={(event) => setPosition(event.currentTarget.currentTime)}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={() => setAudioError(true)}
      />
      <div className="nw-demo-top"><span><span className="nw-dot" /> TRẢI NGHIỆM THỬ</span><span>Wave player · Nghe thử</span></div>
      <div className="nw-track-head">
        <div className="nw-cover"><div className="nw-cover-disc" /><span>AFTER<br />HOURS</span></div>
        <div><span className="nw-muted">Bản nhạc minh họa</span><h3>After Hours</h3><p>The Weeknd</p></div>
        <button type="button" className={"nw-icon-button " + (liked ? "nw-liked" : "")} onClick={() => setLiked(!liked)} aria-pressed={liked} aria-label={liked ? "Bỏ yêu thích" : "Thêm yêu thích"}>{liked ? <HeartFilled /> : <HeartOutlined />}</button>
      </div>
      <div className="nw-wave-stage">
        <div className="nw-wave-bars" aria-hidden="true" onClick={seekWaveform}>
          {bars.map((height, i) => <span key={i} className={i / bars.length <= progress ? "nw-bar-past" : ""} style={{ height: `${height}%` }} />)}
        </div>
        {sorted.filter((moment) => duration > 0 && moment.mark <= duration).map((moment, i) => (
          <button key={`${moment.mark}-${i}`} type="button" className="nw-wave-pin" style={{ left: `${moment.mark / duration * 100}%`, backgroundColor: moment.color }} onClick={() => seek(moment.mark, true)} aria-label={`Phát từ bình luận của ${moment.name} ở ${formatTime(moment.mark)}`} title={moment.message}>{moment.name[0]}</button>
        ))}
      </div>
      <div className="nw-timeline">
        <span>{formatTime(position)}</span>
        <input aria-label="Vị trí phát bài hát" type="range" min="0" max={duration || 0} step="0.1" value={Math.min(position, duration)} disabled={!duration} onChange={(e) => seek(Number(e.currentTarget.value))} />
        <span>{formatTime(duration)}</span>
      </div>
      <div className="nw-transport">
        <button type="button" className="nw-icon-button" aria-label="Lùi 10 giây" onClick={() => seek(position - 10)}><StepBackwardOutlined /></button>
        <button type="button" className="nw-play" aria-label={playing ? "Tạm dừng bài hát" : "Phát bài hát"} onClick={togglePlayback}>{playing ? <PauseOutlined /> : <PlayCircleFilled />}</button>
        <button type="button" className="nw-icon-button" aria-label="Tiến 10 giây" onClick={() => seek(position + 10)}><StepForwardOutlined /></button>
      </div>
      <div className="nw-comments">
        <h4>Bình luận theo khoảnh khắc</h4>
        <div className="nw-comments-scroll" aria-live="polite">
          {sorted.map((moment, i) => (
            <div className="nw-comment" key={`${moment.name}-${moment.mark}-${i}`}>
              <span className="nw-avatar" style={{ backgroundColor: moment.color }}>{moment.name[0]}</span>
              <div><b>{moment.name}</b><p>{moment.message}</p></div>
              <button type="button" className="nw-time-chip" onClick={() => seek(moment.mark, true)} aria-label={`Phát từ ${formatTime(moment.mark)}`}>{formatTime(moment.mark)}</button>
            </div>
          ))}
        </div>
        <form className="nw-form" onSubmit={submit}>
          <input aria-label="Bình luận vào bản nhạc minh họa" placeholder={`Viết cảm nhận tại ${formatTime(position)}…`} maxLength={160} value={message} onChange={(e) => setMessage(e.target.value)} />
          <button className="nw-send" type="submit" disabled={!message.trim()} aria-label="Gửi bình luận minh họa"><SendOutlined /></button>
        </form>
      </div>
      {audioError && <p className="nw-demo-note" role="alert">Không thể phát âm thanh. Vui lòng thử lại.</p>}
      <p className="nw-demo-note">Nhấn vào sóng nhạc, kéo thanh tiến trình hoặc chọn bình luận để đến đúng khoảnh khắc. Bình luận chỉ được lưu trong phiên này.</p>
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

const catalog: { kind: string; title: string; subtitle: string; theme: string; image?: string }[] = [
  { kind: "Bài hát", title: "The Hills", subtitle: "The Weeknd · Beauty Behind the Madness", theme: "gold", image: "/images/song-covers/the-hills.png" },
  { kind: "Bài hát", title: "Starboy", subtitle: "The Weeknd · Starboy", theme: "gold", image: "/images/song-covers/starboy.png" },
  { kind: "Bài hát", title: "Blinding Lights", subtitle: "The Weeknd · After Hours", theme: "fern", image: "/images/song-covers/blinding-lights.png" },
  { kind: "Bài hát", title: "Can't Feel My Face", subtitle: "The Weeknd · Beauty Behind the Madness", theme: "blue", image: "/images/song-covers/cant-feel-my-face.png" },
  { kind: "Bài hát", title: "Save Your Tears", subtitle: "The Weeknd · After Hours", theme: "lavender", image: "/images/song-covers/save-your-tears.png" },
];
const categories = ["Tất cả", "Bài hát"];
export function SearchDemo() {
  const [keyword, setKeyword] = useState("The Weeknd");
  const [category, setCategory] = useState("Tất cả");
  const normalized = keyword.trim().toLocaleLowerCase("vi");
  const results = catalog.filter((item) => (category === "Tất cả" || item.kind === category) && (item.title + " " + item.subtitle).toLocaleLowerCase("vi").includes(normalized));
  return <div className="nw-demo nw-search-demo">
    <div className="nw-demo-top"><span><span className="nw-dot" /> TÌM KIẾM THỬ</span><span>Dữ liệu mẫu</span></div>
    <label className="nw-search-field"><SearchOutlined /><input aria-label="Tìm trong thư viện mẫu" value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="Tìm kiếm…" /></label>
    <div className="nw-filters" aria-label="Loại kết quả">{categories.map((c) => <button key={c} type="button" aria-pressed={category === c} onClick={() => setCategory(c)}>{c}</button>)}</div>
    <div className="nw-results" aria-live="polite">
      {results.length === 0 ? <p className="nw-muted">Chưa có kết quả. Thử “The Weeknd” hoặc tên album.</p> : results.map((item) => <div className="nw-search-result" key={item.title}>{item.image ? <Image className="nw-mini-cover" src={item.image} alt={`Ảnh bìa bài hát ${item.title}`} width={45} height={45} /> : <span className={`nw-mini-cover nw-${item.theme}`} aria-hidden="true">{item.title.slice(0,1)}</span>}<div><b>{item.title}</b><span>{item.subtitle}</span></div><small>{item.kind}</small></div>)}
    </div>
    <p className="nw-demo-note">Gõ từ khóa hoặc đổi bộ lọc để khám phá danh mục mẫu.</p>
  </div>;
}
