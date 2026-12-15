import { useState, type FormEvent } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import LeftWing from './components/LeftWing'
import RightWing from './components/RightWing'
import './BookPurchase.css'

const gifts = [
  { id: 'bookmark', name: '문장 책갈피', detail: '오늘의 문장을 담은 책갈피', icon: '✦' },
  { id: 'notebook', name: '미니 노트', detail: '읽는 순간을 기록해요', icon: '▤' },
  { id: 'wrapping', name: '선물 포장', detail: '정성스러운 포장으로 전달', icon: '🎁' },
  { id: 'none', name: '사은품 없음', detail: '사은품을 선택하지 않아요', icon: '' },
]

function BookPurchase() {
  const params = new URLSearchParams(window.location.hash.split('?')[1] ?? '')
  const title = params.get('title') || '작별하지 않는다'
  const author = params.get('author') || '한강'
  const publisher = params.get('publisher') || '문학동네'
  const price = params.get('price') || '15,120원'
  const image = params.get('image') || 'photo-1519682337058-a94d519337bc'
  const [selectedGift, setSelectedGift] = useState('none')
  const [selectedPayment, setSelectedPayment] = useState('card')
  const [notice, setNotice] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice('KG이니시스 결제창은 상점 정보 설정 후 연결할 수 있습니다.')
  }

  return (
    <div className="site-shell">
      <Header />
      <main className="page-width page-layout book-purchase-layout">
        <LeftWing />
        <section className="book-purchase-main" aria-labelledby="purchase-heading">
          <nav className="purchase-breadcrumb" aria-label="현재 위치">
            <a href="/">홈</a>
            <span aria-hidden="true">/</span>
            <a href="#book-index">도서 목록</a>
            <span aria-hidden="true">/</span>
            <span>주문·결제</span>
          </nav>

          <div className="purchase-heading">
            <span className="purchase-eyebrow">BOOKMARU CHECKOUT</span>
            <h1 id="purchase-heading">주문 및 결제</h1>
          </div>

          <form className="purchase-form" onSubmit={handleSubmit}>
            <div className="purchase-top">
              <div className="purchase-payment-column">
                <section className="purchase-summary">
                  <h2>결제 정보</h2>
                  <div className="purchase-price-row">
                    <span>주문 상품 금액</span>
                    <strong>{price}</strong>
                  </div>
                  <div className="purchase-price-row purchase-total">
                    <span>총 결제 금액</span>
                    <strong>{price}</strong>
                  </div>
                  <label className="consumer-consent">
                    <input type="checkbox" name="consumerTerms" required />
                    <span>주문 상품과 결제 내용을 확인했으며, 소비자 약관에 동의합니다.</span>
                  </label>
                </section>

                <section className="inicis-panel" aria-labelledby="inicis-heading">
                  <div className="inicis-panel-heading">
                    <div className="inicis-brand" aria-hidden="true">KG</div>
                    <div>
                      <h2 id="inicis-heading">KG이니시스 결제</h2>
                      <p>결제 수단을 선택해 주세요.</p>
                    </div>
                    <span className="secure-badge">안전결제</span>
                  </div>
                  <div className="payment-methods">
                    {[
                      ['card', '신용·체크카드'],
                      ['transfer', '계좌이체'],
                      ['virtual', '가상계좌'],
                    ].map(([value, label]) => (
                      <label className="payment-method" key={value}>
                        <input
                          checked={selectedPayment === value}
                          name="paymentMethod"
                          onChange={() => setSelectedPayment(value)}
                          type="radio"
                          value={value}
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                  <p className="inicis-notice">
                    결제창은 상점 정보와 서버 설정을 완료한 뒤 연결됩니다.
                    {' '}
                    <a
                      href="https://developers.portone.io/opi/ko/integration/pg/v1/inicis?v=v1"
                      rel="noreferrer"
                      target="_blank"
                    >
                      연동 가이드
                    </a>
                  </p>
                </section>
              </div>

              <aside className="purchase-product" aria-label="주문 상품">
                <div className="purchase-product-image">
                  <img
                    src={`https://images.unsplash.com/${image}?auto=format&fit=crop&w=480&q=80`}
                    alt={`${title} 견본 이미지`}
                  />
                </div>
                <h2>{title}</h2>
                <p>{author}</p>
                <span>{publisher}</span>
              </aside>
            </div>

            <section className="gift-section" aria-labelledby="gift-heading">
              <div className="gift-heading">
                <div>
                  <h2 id="gift-heading">사은품 선택</h2>
                  <p>원하는 사은품을 하나 선택해 주세요.</p>
                </div>
                <span>선택 1개</span>
              </div>
              <div className="gift-grid">
                {gifts.map((gift) => (
                  <label
                    className={`gift-option${selectedGift === gift.id ? ' is-selected' : ''}`}
                    key={gift.id}
                  >
                    <input
                      checked={selectedGift === gift.id}
                      name="gift"
                      onChange={() => setSelectedGift(gift.id)}
                      type="radio"
                      value={gift.id}
                    />
                    <span className={`gift-icon gift-icon-${gift.id}`} aria-hidden="true">
                      {gift.icon}
                    </span>
                    <strong>{gift.name}</strong>
                    <span className="gift-description">{gift.detail}</span>
                    {selectedGift === gift.id && <span className="gift-selected-mark">선택됨</span>}
                  </label>
                ))}
              </div>
            </section>

            <div className="purchase-submit">
              <button type="submit">결제하기</button>
              <p aria-live="polite">{notice}</p>
            </div>
          </form>
        </section>
        <RightWing />
      </main>
      <Footer />
    </div>
  )
}

export default BookPurchase
