import { useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import LeftWing from './components/LeftWing'
import RightWing from './components/RightWing'
import './BookIndex.css'

const books = [
  {
    title: '작별하지 않는다',
    author: '한강',
    publisher: '문학동네',
    price: '15,120원',
    image: 'photo-1519682337058-a94d519337bc',
  },
  {
    title: '불편한 편의점',
    author: '김호연',
    publisher: '나무옆의자',
    price: '12,600원',
    image: 'photo-1516979187457-637abb4f9353',
  },
  {
    title: '아주 희미한 빛으로도',
    author: '최은영',
    publisher: '문학동네',
    price: '15,120원',
    image: 'photo-1517842645767-c639042777db',
  },
  {
    title: '여행의 이유',
    author: '김영하',
    publisher: '문학동네',
    price: '12,150원',
    image: 'photo-1543002588-bfa74002ed7e',
  },
  {
    title: '달러구트 꿈 백화점',
    author: '이미예',
    publisher: '팩토리나인',
    price: '12,420원',
    image: 'photo-1541961017774-22349e4a1262',
  },
  {
    title: '세이노의 가르침',
    author: '세이노',
    publisher: '데이원',
    price: '6,480원',
    image: 'photo-1544947950-fa07a98d237f',
  },
  {
    title: '불변의 법칙',
    author: '모건 하우절',
    publisher: '서삼독',
    price: '22,500원',
    image: 'photo-1495446815901-a7297e633e8d',
  },
  {
    title: '도둑맞은 집중력',
    author: '요한 하리',
    publisher: '어크로스',
    price: '16,920원',
    image: 'photo-1512820790803-83ca734da794',
  },
  {
    title: 'The Creative Act',
    author: 'Rick Rubin',
    publisher: 'Canongate Books',
    price: '28,900원',
    image: 'photo-1532012197267-da84d127e765',
  },
  {
    title: 'The Little Prince',
    author: 'Antoine de Saint-Exupéry',
    publisher: 'Gallimard',
    price: '13,500원',
    image: 'photo-1512820790803-83ca734da794',
  },
  {
    title: 'The Comfort Book',
    author: 'Matt Haig',
    publisher: 'Canongate Books',
    price: '21,000원',
    image: 'photo-1495446815901-a7297e633e8d',
  },
  {
    title: 'A Book of Days',
    author: 'Patti Smith',
    publisher: 'Random House',
    price: '32,000원',
    image: 'photo-1543002588-bfa74002ed7e',
  },
]

function BookIndex() {
  const [currentPage, setCurrentPage] = useState(1)

  function goToPage(page: number) {
    setCurrentPage(page)
    document.getElementById('book-index-heading')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  return (
    <div className="site-shell">
      <Header />
      <main className="page-width page-layout book-index-layout">
        <LeftWing />
        <section className="book-index-main" aria-labelledby="book-index-heading">
          <div className="book-index-heading">
            <div>
              <span className="book-index-eyebrow">BOOKMARU BOOKS</span>
              <h1 id="book-index-heading">도서 전체보기</h1>
              <p>새로운 이야기와 오래 곁에 둘 책을 만나보세요.</p>
            </div>
            <span className="book-count">총 {books.length}권</span>
          </div>

          <div className="book-index-grid">
            {books.map((book) => (
              <a
                className="book-index-card"
                href={`#book-detail?${new URLSearchParams(book).toString()}`}
                key={`${book.title}-${book.author}`}
              >
                <div className="book-index-cover">
                  <img
                    src={`https://images.unsplash.com/${book.image}?auto=format&fit=crop&w=480&q=80`}
                    alt={`${book.title} 임시 표지 이미지`}
                    loading="lazy"
                  />
                </div>
                <h2>{book.title}</h2>
                <p className="book-index-author">{book.author}</p>
                <p className="book-index-publisher">{book.publisher}</p>
                <strong className="book-index-price">{book.price}</strong>
              </a>
            ))}
          </div>
          <nav className="book-pagination" aria-label="도서 목록 페이지">
            <div className="book-pagination-controls">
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
                className="pagination-text-button"
                disabled={currentPage === 6}
                onClick={() => goToPage(Math.min(currentPage + 1, 6))}
                type="button"
              >
                다음 <span aria-hidden="true">›</span>
              </button>
              <button
                className="pagination-text-button"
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
        </section>
        <RightWing />
      </main>
      <Footer />
    </div>
  )
}

export default BookIndex
