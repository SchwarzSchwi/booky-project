import { useEffect, useState } from 'react'
import './App.css'
import BookBasket from './BookBasket'
import BookDetail from './BookDetail'
import BookIndex from './BookIndex'
import BookPurchase from './BookPurchase'
import Footer from './components/Footer'
import Header from './components/Header'
import JoinUs from './JoinUs'
import LeftWing from './components/LeftWing'
import RightWing from './components/RightWing'

type Book = {
  title: string
  author: string
  image: string
  badge?: string
}

const foreignBooks: Book[] = [
  {
    title: 'The Creative Act',
    author: 'Rick Rubin',
    image: 'photo-1544947950-fa07a98d237f',
    badge: '해외 화제작',
  },
  {
    title: 'A Book of Days',
    author: 'Patti Smith',
    image: 'photo-1512820790803-83ca734da794',
  },
  {
    title: 'The Little Prince',
    author: 'Antoine de Saint-Exupéry',
    image: 'photo-1543002588-bfa74002ed7e',
  },
  {
    title: 'On Earth We’re Briefly Gorgeous',
    author: 'Ocean Vuong',
    image: 'photo-1532012197267-da84d127e765',
  },
  {
    title: 'The Comfort Book',
    author: 'Matt Haig',
    image: 'photo-1495446815901-a7297e633e8d',
  },
]

const koreanBooks: Book[] = [
  {
    title: '작별하지 않는다',
    author: '한강',
    image: 'photo-1519682337058-a94d519337bc',
    badge: '문학',
  },
  {
    title: '불편한 편의점',
    author: '김호연',
    image: 'photo-1516979187457-637abb4f9353',
  },
  {
    title: '아주 희미한 빛으로도',
    author: '최은영',
    image: 'photo-1517842645767-c639042777db',
  },
  {
    title: '여행의 이유',
    author: '김영하',
    image: 'photo-1519682337058-a94d519337bc',
  },
  {
    title: '달러구트 꿈 백화점',
    author: '이미예',
    image: 'photo-1541961017774-22349e4a1262',
  },
]

const popularBooks: Book[] = [
  {
    title: '세이노의 가르침',
    author: '세이노',
    image: 'photo-1544947950-fa07a98d237f',
    badge: '베스트',
  },
  {
    title: '불변의 법칙',
    author: '모건 하우절',
    image: 'photo-1495446815901-a7297e633e8d',
  },
  {
    title: '메리골드 마음 세탁소',
    author: '윤정은',
    image: 'photo-1532012197267-da84d127e765',
  },
  {
    title: '도둑맞은 집중력',
    author: '요한 하리',
    image: 'photo-1512820790803-83ca734da794',
  },
  {
    title: '나는 나로 살기로 했다',
    author: '김수현',
    image: 'photo-1543002588-bfa74002ed7e',
  },
]

function BookRow({ title, books }: { title: string; books: Book[] }) {
  return (
    <section className="book-section" aria-label={title}>
      <div className="section-heading">
        <div>
          <p className="eyebrow">BOOKY PICK</p>
          <h2>{title}</h2>
        </div>
        <a className="more-link" href="#books">
          더보기 <span aria-hidden="true">↗</span>
        </a>
      </div>
      <div className="book-grid">
        {books.map((book, index) => (
          <a className="book-card" href="#books" key={`${book.title}-${index}`}>
            <div className="book-cover">
              <img
                src={`https://images.unsplash.com/${book.image}?auto=format&fit=crop&w=480&q=80`}
                alt={`${book.title} 책 표지`}
                loading="lazy"
              />
              {book.badge && <span className="book-badge">{book.badge}</span>}
              <span className="cover-title">{book.title}</span>
            </div>
            <strong>{book.title}</strong>
            <span className="book-author">{book.author}</span>
          </a>
        ))}
      </div>
    </section>
  )
}

function App() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    const handleHashChange = () => setHash(window.location.hash)
    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  if (hash === '#join') {
    return <JoinUs />
  }

  if (hash === '#book-index') {
    return <BookIndex />
  }

  if (hash === '#book-basket') {
    return <BookBasket />
  }

  if (hash.startsWith('#book-purchase')) {
    return <BookPurchase />
  }

  if (hash.startsWith('#book-detail')) {
    return <BookDetail />
  }

  return (
    <div className="site-shell">
      <Header />

      <main className="page-width page-layout" id="books">
        <LeftWing />

        <div className="main-column">
          <section className="hero-panel" aria-label="책마루 소개 및 로그인">
            <div className="hero-copy">
              <span className="hero-tag">책과 사람을 잇는 곳</span>
              <h1>당신의 다음 페이지를<br /><em>책마루</em>에서 만나세요.</h1>
              <p>오래 곁에 둘 책, 오늘 여기서 발견해요.</p>
              <a className="hero-button" href="#foreign-books">
                책 둘러보기 <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="hero-art" aria-hidden="true">
              <div className="sun-shape" />
              <div className="hero-book book-one"><span>읽고<br />걷고</span></div>
              <div className="hero-book book-two"><span>마음의<br />문장들</span></div>
              <div className="hero-book book-three"><span>오늘의<br />발견</span></div>
              <div className="hero-plant"><i /><i /><i /><b /></div>
              <span className="hero-sparkle sparkle-one">✳</span>
              <span className="hero-sparkle sparkle-two">✳</span>
            </div>
            <form className="login-card" id="login" onSubmit={(event) => event.preventDefault()}>
              <div className="login-heading">
                <strong>책마루에 오신 걸 환영해요</strong>
                <span>로그인하고 나만의 책장을 만나보세요.</span>
              </div>
              <label className="sr-only" htmlFor="user-id">아이디</label>
              <input id="user-id" name="username" placeholder="아이디" autoComplete="username" />
              <label className="sr-only" htmlFor="user-password">비밀번호</label>
              <input id="user-password" name="password" type="password" placeholder="비밀번호" autoComplete="current-password" />
              <button type="submit" className="login-button">로그인</button>
              <div className="login-links">
                <a href="#join">회원가입</a>
                <span />
                <a href="#find-account">아이디 찾기</a>
                <span />
                <a href="#find-password">비밀번호 찾기</a>
              </div>
            </form>
          </section>

          <div className="book-sections">
            <div id="foreign-books">
              <BookRow title="바다 건너 도착한 책" books={foreignBooks} />
            </div>
            <BookRow title="우리 작가의 이야기" books={koreanBooks} />
            <BookRow title="지금 가장 많이 읽는 책" books={popularBooks} />
          </div>
        </div>

        <RightWing />
      </main>

      <Footer />
    </div>
  )
}

export default App
