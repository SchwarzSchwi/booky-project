const classifications = [
  '000 총류·정보',
  '100 철학·심리',
  '200 종교',
  '300 사회과학',
  '400 언어',
  '500 자연과학',
  '600 기술과학',
  '700 예술·여가',
  '800 문학',
  '900 역사·지리',
]

function Header() {
  return (
    <header className="site-header">
      <div className="header-top page-width">
        <a className="brand" href="#" aria-label="책마루 홈">
          <span className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 40 40" fill="none">
              <path d="M5 8.5c5.8-1.6 10.8-.5 15 3.2v21c-4.2-3.7-9.2-4.8-15-3.2v-21Z" />
              <path d="M35 8.5c-5.8-1.6-10.8-.5-15 3.2v21c4.2-3.7 9.2-4.8 15-3.2v-21Z" />
              <path d="M20 12v21" />
            </svg>
          </span>
          <span className="brand-name">책마루<span>.</span></span>
        </a>
        <div className="header-actions">
          <a href="#location">찾아오시는 길</a>
          <a href="#book-index">책 구매</a>
          <a href="#sell">책 판매</a>
          <a className="header-icon-link" href="#login">
            <span aria-hidden="true">♙</span> 로그인
          </a>
        </div>
      </div>

      <div className="header-main page-width">
        <form className="search-form" action="#books" method="get" role="search">
          <label className="sr-only" htmlFor="book-search">
            도서 검색
          </label>
          <input id="book-search" name="q" placeholder="책 제목, 작가, 출판사를 검색해 보세요" />
          <button type="submit" aria-label="검색">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <circle cx="10.8" cy="10.8" r="6.8" />
              <path d="m16 16 5 5" />
            </svg>
          </button>
        </form>
        <div className="header-note">
          <span className="note-dot" />
          오늘도 책 한 권의 기쁨
        </div>
      </div>

      <nav className="category-nav" aria-label="도서 유형별 분류">
        <div className="page-width nav-inner">
          <a className="category-label" href="#categories">
            <span aria-hidden="true">☰</span> 도서 분류
          </a>
          <div className="category-list">
            {classifications.map((classification) => (
              <a href="#categories" key={classification}>
                {classification}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  )
}

export default Header
