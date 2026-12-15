function RightWing() {
  return (
    <aside className="right-wing" aria-label="책마루 안내">
      <div className="wing-note">
        <span className="wing-icon" aria-hidden="true">✦</span>
        <span className="eyebrow">A LITTLE NOTE</span>
        <p>책은 마음이<br />머무는 작은 집</p>
        <span className="wing-divider" />
        <a href="#about">책마루 이야기 <span aria-hidden="true">↗</span></a>
      </div>
      <div className="wing-number">
        <span>이번 주</span>
        <strong>2,481</strong>
        <span>권의 책이 새 가족을 만났어요</span>
      </div>
    </aside>
  )
}

export default RightWing
