function LeftWing() {
  return (
    <aside className="left-wing" aria-label="광고">
      <a className="ad-card" href="#ad">
        <span className="ad-label">BOOKY AD</span>
        <span className="ad-kicker">오늘의 문장</span>
        <strong>책장을 넘기면<br />새로운 세계가<br />시작됩니다.</strong>
        <span className="ad-illustration" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="ad-link">이야기 만나기 <b>↗</b></span>
      </a>
    </aside>
  )
}

export default LeftWing
