const partners = [
  '국립중앙도서관',
  '한국출판문화산업진흥원',
  '대한출판문화협회',
  '한국도서관협회',
  '책읽는사회문화재단',
]

function Footer() {
  return (
    <footer className="site-footer">
      <div className="partner-strip">
        <div className="page-width partner-inner">
          <span className="partner-label">함께하는 기관</span>
          <div className="partner-logos">
            {partners.map((partner, index) => (
              <span className={`partner-logo partner-${index + 1}`} key={partner}>
                {partner}
              </span>
            ))}
          </div>
        </div>
      </div>
      <div className="footer-bottom page-width" id="location">
        <a className="footer-brand" href="#">책마루<span>.</span></a>
        <div className="footer-info">
          <p>
            <strong>책마루 서점</strong>
            <span>대표 이다정</span>
            <span>사업자등록번호 123-45-67890</span>
          </p>
          <p>
            <span>서울특별시 종로구 책길 27, 책마루빌딩 1층</span>
            <span>대표전화 02-1234-5678</span>
            <span>헬프데스크 1588-0000 (평일 09:00–18:00)</span>
          </p>
          <small>© 2025 BOOKMARU. 책과 함께하는 좋은 하루.</small>
        </div>
        <a className="help-link" href="mailto:hello@bookmaru.example">
          도움이 필요하세요? <b>→</b>
        </a>
      </div>
    </footer>
  )
}

export default Footer
