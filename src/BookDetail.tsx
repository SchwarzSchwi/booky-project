import Footer from './components/Footer'
import Header from './components/Header'
import LeftWing from './components/LeftWing'
import RightWing from './components/RightWing'
import './BookDetail.css'

function BookDetail() {
  const params = new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  const title = params.get('title') || '작별하지 않는다'
  const author = params.get('author') || '한강'
  const publisher = params.get('publisher') || '문학동네'
  const price = params.get('price') || '15,120원'
  const image = params.get('image') || 'photo-1519682337058-a94d519337bc'

  return (
    <div className="site-shell">
      <Header />
      <main className="page-width page-layout book-detail-layout">
        <LeftWing />
        <article className="book-detail-main">
          <nav className="detail-breadcrumb" aria-label="현재 위치">
            <a href="/">홈</a>
            <span aria-hidden="true">/</span>
            <a href="#book-index">도서 목록</a>
            <span aria-hidden="true">/</span>
            <span>{title}</span>
          </nav>

          <div className="detail-overview">
            <section className="detail-copy" aria-labelledby="detail-title">
              <span className="detail-eyebrow">BOOK INFORMATION</span>
              <h1 id="detail-title">{title}</h1>
              <div className="detail-meta">
                <span>{author}</span>
                <span className="detail-meta-divider" />
                <span>{publisher}</span>
              </div>
              <div className="detail-info-box">
                <h2>책 정보</h2>
                <p>작가의 시선으로 펼쳐지는 특별한 이야기입니다.</p>
                <p>책에 관한 상세 소개와 판형 정보가 이곳에 표시됩니다.</p>
              </div>
              <dl className="detail-isbn">
                <dt>ISBN</dt>
                <dd>978-89-000-0000-9 <span>(예시)</span></dd>
              </dl>
            </section>

            <aside className="detail-product" aria-label="도서 상품 정보">
              <div className="detail-cover">
                <img
                  src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=720&q=85`}
                  alt={`${title} 견본 이미지`}
                />
              </div>
              <div className="detail-product-info">
                <span className="detail-product-label">판매가</span>
                <strong className="detail-price">{price}</strong>
                <span className="detail-product-label">출판사</span>
                <strong className="detail-publisher">{publisher}</strong>
              </div>
            </aside>
          </div>

          <div className="detail-status" aria-label="상품 상태">
            <p className="used-status">
              <span className="status-dot" />
              중고 도서 <strong>등록된 상품 없음</strong>
            </p>
            <p className="stock-status">
              <span className="status-dot" />
              재고 상태 <strong>재고 있음</strong>
            </p>
          </div>

          <div className="detail-actions">
            <button
              className="purchase-button"
              onClick={() => {
                const purchaseParams = new URLSearchParams({
                  title,
                  author,
                  publisher,
                  price,
                  image,
                })
                window.location.hash = `#book-purchase?${purchaseParams.toString()}`
              }}
              type="button"
            >
              바로 구매
            </button>
            <button
              className="cart-button"
              onClick={() => {
                window.location.hash = '#book-basket'
              }}
              type="button"
            >
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M3 4h2l2.2 11.1a2 2 0 0 0 2 1.6h8.5a2 2 0 0 0 1.9-1.4L21 8H6" />
                <circle cx="10" cy="20" r="1" />
                <circle cx="18" cy="20" r="1" />
              </svg>
              장바구니 담기
            </button>
          </div>
        </article>
        <RightWing />
      </main>
      <Footer />
    </div>
  )
}

export default BookDetail
