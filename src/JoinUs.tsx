import { useState } from 'react'
import Footer from './components/Footer'
import Header from './components/Header'
import LeftWing from './components/LeftWing'
import RightWing from './components/RightWing'
import './JoinUs.css'

const bookGenres = [
  ['000', '총류·정보'],
  ['100', '철학·심리'],
  ['200', '종교'],
  ['300', '사회과학'],
  ['400', '언어'],
  ['500', '자연과학'],
  ['600', '기술과학'],
  ['700', '예술·여가'],
  ['800', '문학'],
  ['900', '역사·지리'],
]

function JoinUs() {
  const [idMessage, setIdMessage] = useState('')
  const [submitMessage, setSubmitMessage] = useState('')

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setSubmitMessage('회원가입 저장 기능은 아직 연결되지 않았습니다.')
  }

  return (
    <div className="site-shell signup-page">
      <Header />
      <div className="page-width page-layout signup-page-layout">
        <LeftWing />
        <main className="signup-main">
        <div className="signup-heading">
          <span className="signup-eyebrow">WELCOME TO BOOKMARU</span>
          <h1>책마루 회원가입</h1>
          <p>책마루와 함께 새로운 책의 세계를 만나보세요.</p>
        </div>

        <form className="signup-form" onSubmit={handleSubmit}>
          <section className="signup-section" aria-labelledby="account-heading">
            <div className="signup-section-heading">
              <span className="section-number">01</span>
              <div>
                <h2 id="account-heading">계정 정보</h2>
                <p>로그인에 사용할 아이디와 비밀번호를 입력해 주세요.</p>
              </div>
            </div>
            <div className="signup-fields account-fields">
              <div className="signup-field">
                <label htmlFor="signup-id">아이디 <span>*</span></label>
                <div className="input-with-button">
                  <input id="signup-id" name="username" autoComplete="username" required />
                  <button
                    className="secondary-button"
                    type="button"
                    onClick={() => setIdMessage('아이디 중복 확인 기능은 아직 연결되지 않았습니다.')}
                  >
                    중복 검사
                  </button>
                </div>
                <span className="field-message" aria-live="polite">{idMessage}</span>
              </div>
              <div className="signup-field">
                <label htmlFor="signup-password">비밀번호 <span>*</span></label>
                <input
                  id="signup-password"
                  name="password"
                  type="password"
                  autoComplete="new-password"
                  minLength={8}
                  required
                />
                <span className="field-hint">8자 이상 입력해 주세요.</span>
              </div>
            </div>
          </section>

          <section className="signup-section" aria-labelledby="profile-heading">
            <div className="signup-section-heading">
              <span className="section-number">02</span>
              <div>
                <h2 id="profile-heading">회원 정보</h2>
                <p>정확한 정보를 입력해 주세요.</p>
              </div>
            </div>
            <div className="signup-fields profile-fields">
              <div className="signup-field">
                <label htmlFor="signup-name">이름 <span>*</span></label>
                <input id="signup-name" name="name" autoComplete="name" required />
              </div>
              <div className="signup-field">
                <label htmlFor="signup-age">나이</label>
                <input id="signup-age" name="age" type="number" min="1" max="120" inputMode="numeric" />
              </div>
              <fieldset className="signup-field gender-field">
                <legend>성별</legend>
                <div className="choice-row">
                  {['남성', '여성', '기타', '선택 안 함'].map((gender) => (
                    <label className="radio-choice" key={gender}>
                      <input type="radio" name="gender" value={gender} />
                      <span>{gender}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div className="signup-field">
                <label htmlFor="signup-email">이메일 <span>*</span></label>
                <input id="signup-email" name="email" type="email" autoComplete="email" required />
              </div>
              <div className="signup-field">
                <label htmlFor="signup-phone">전화번호 <span>*</span></label>
                <input id="signup-phone" name="phone" type="tel" autoComplete="tel" required />
              </div>
              <div className="signup-field">
                <label htmlFor="signup-postcode">우편번호</label>
                <input id="signup-postcode" name="postcode" autoComplete="postal-code" inputMode="numeric" />
              </div>
              <div className="signup-field full-width">
                <label htmlFor="signup-address">주소</label>
                <input id="signup-address" name="address" autoComplete="address-line1" />
              </div>
              <div className="signup-field full-width">
                <label htmlFor="signup-address-detail">세부주소</label>
                <input id="signup-address-detail" name="addressDetail" autoComplete="address-line2" />
              </div>
            </div>
          </section>

          <section className="signup-section genre-section" aria-labelledby="genre-heading">
            <div className="signup-section-heading">
              <span className="section-number">03</span>
              <div>
                <h2 id="genre-heading">선호하는 책 장르</h2>
                <p>듀이십진분류법(DDC) 기준으로 선택해 주세요. 여러 개 선택할 수 있어요.</p>
              </div>
            </div>
            <div className="genre-grid">
              {bookGenres.map(([code, genre]) => (
                <label className="genre-choice" key={code}>
                  <input type="checkbox" name="genres" value={code} />
                  <span className="genre-code">{code}</span>
                  <span>{genre}</span>
                </label>
              ))}
            </div>
          </section>

          <div className="signup-actions">
            <a className="back-button" href="/">뒤로</a>
            <button className="confirm-button" type="submit">확인</button>
          </div>
          <p className="signup-submit-message" aria-live="polite">{submitMessage}</p>
        </form>
        </main>
        <RightWing />
      </div>
      <Footer />
    </div>
  )
}

export default JoinUs
