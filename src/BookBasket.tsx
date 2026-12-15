import { useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import LeftWing from './components/LeftWing'
import RightWing from './components/RightWing'
import './BookBasket.css'

const sampleBook = {
  title: '작별하지 않는다',
  author: '한강',
  publisher: '문학동네',
  price: 15120,
  image: 'photo-1519682337058-a94d519337bc',
}

function BookBasket() {
  const [quantity, setQuantity] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)
  const total = sampleBook.price * quantity

  function goToPage(page: number) {
    setCurrentPage(page)
    document.getElementById('basket-heading')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="site-shell">
      <Header />
      <main className="page-width page-layout book-basket-layout">
        <LeftWing />
        <section className="book-basket-main" aria-labelledby="basket-heading">
          <div className="basket-heading">
            <div>
              <span className="basket-eyebrow">BOOKMARU BASKET</span>
              <h1 id="basket-heading">장바구니</h1>
              <p>선택한 책을 확인해 주세요.</p>
            </div>
            <span className="basket-count">샘플 상품 1권</span>
          </div>

          <div className="basket-grid" aria-label="장바구니 도서">
            {Array.from({ length: 10 }, (_, index) => (
              index === 0 ? (
                <article className="basket-book" key="sample-book">
                  <div className="basket-book-cover">
                    <img
                      src={`https://images.unsplash.com/${sampleBook.image}?auto=format&fit=crop&w=480&q=80`}
                      alt={`${sampleBook.title} 견본 이미지`}
                    />
                  </div>
                  <h2>{sampleBook.title}</h2>
                  <p className="basket-book-author">{sampleBook.author} · {sampleBook.publisher}</p>
                  <strong className="basket-book-price">
                    {new Intl.NumberFormat('ko-KR').format(sampleBook.price)}원
                  </strong>
                  <div className="basket-quantity" aria-label={`${sampleBook.title} 수량`}>
                    <button
                      aria-label="수량 줄이기"
                      disabled={quantity <= 1}
                      onClick={() => setQuantity((value) => Math.max(1, value - 1))}
                      type="button"
                    >
                      −
                    </button>
                    <span aria-live="polite">{quantity}</span>
                    <button
                      aria-label="수량 늘리기"
                      onClick={() => setQuantity((value) => value + 1)}
                      type="button"
                    >
                      +
                    </button>
                  </div>
                </article>
              ) : (
                <div className="basket-book basket-book-empty" aria-hidden="true" key={`empty-${index}`}>
                  <div className="basket-book-cover" />
                  <h2 />
                  <p className="basket-book-author" />
                  <strong className="basket-book-price" />
                  <div className="basket-quantity">
                    <button type="button" tabIndex={-1}>−</button>
                    <span>1</span>
                    <button type="button" tabIndex={-1}>+</button>
                  </div>
                </div>
              )
            ))}
          </div>

          <nav className="basket-pagination" aria-label="장바구니 페이지">
            <div className="basket-pagination-controls">
              {[1, 2, 3, 4, 5, 6].map((page) => (
                <button
                  aria-current={currentPage === page ? 'page' : undefined}
                  className={currentPage === page ? 'is-current' : ''}
                  key={page}
                  onClick={() => goToPage(page)}
                  type="button"
                >
                  {page}
                </button>
              ))}
              <button
                className="basket-pagination-text"
                disabled={currentPage === 6}
                onClick={() => goToPage(Math.min(currentPage + 1, 6))}
                type="button"
              >
                다음 <span aria-hidden="true">›</span>
              </button>
              <button
                className="basket-pagination-text"
                disabled={currentPage === 6}
                onClick={() => goToPage(6)}
                type="button"
              >
                끝 <span aria-hidden="true">»</span>
              </button>
            </div>
            <span className="sr-only" aria-live="polite">
              {currentPage} 페이지 선택됨
            </span>
          </nav>

          <div className="basket-total">
            <span>총계</span>
            <strong>{new Intl.NumberFormat('ko-KR').format(total)}원</strong>
          </div>
        </section>
        <RightWing />
      </main>
      <Footer />
    </div>
  )
}

export default BookBasket
