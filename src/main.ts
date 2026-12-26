
import './style.css'
import { shuffleQuestions, type Question } from './questions'
import { downloadResultImage } from './share'

// アプリの表示領域
const app = document.querySelector<HTMLDivElement>('#app')

if (!app) {
  throw new Error('アプリの表示領域が見つかりません')
}

const root = app

// 診断タイプの一覧
const typeKeys: Question['type'][] = [
  'hidamari',
  'jikkuri',
  'hirameki',
  'tsumugi',
  'susumu',
]

// タイプ名
const typeNames: Record<Question['type'], string> = {
  hidamari: 'ひだまりタイプ',
  jikkuri: 'じっくりタイプ',
  hirameki: 'ひらめきタイプ',
  tsumugi: 'つむぎタイプ',
  susumu: 'すすみタイプ',
}

// 回答を保存する場所
let shuffledQuestions: Question[] = []
let answers: (number | null)[] = []
let currentIndex = 0

// 診断結果の型
type DiagnosisResult = {
  scores: Record<Question['type'], number>
  mainTypes: Question['type'][]
  subTypes: Question['type'][]
}

// 新しい診断を開始する
function startDiagnosis() {
  shuffledQuestions = shuffleQuestions()
  answers = Array(shuffledQuestions.length).fill(null)
  currentIndex = 0
  renderQuestion()
}

// TOPページを表示する
function renderTopPage() {
  root.innerHTML = `
    <main class="top-page">
      <header class="site-header">
        <a href="/" class="site-logo">I am I</a>
      </header>

      <section class="hero-section">
        <p class="eyebrow">A LITTLE JOURNEY TO YOURSELF</p>

        <h1>
          自分を知るって、<br>
          <span>ちょっと楽しい。</span>
        </h1>

        <p class="description">
          いつもの自分も、まだ知らない自分も。<br>
          20の質問から、わたしの取扱説明書を作ってみよう。
        </p>

        <div class="hero-illustration" aria-hidden="true">
          <span class="flower">✿</span>
          <span class="leaf">❧</span>
          <span class="sun">☼</span>
        </div>

        <h2 class="top-subtitle">わたしの取扱説明書</h2>

        <p class="top-introduction">
          誰かと比べるためではなく、<br>
          自分のことを少しだけ知るための診断です。
        </p>

        <button id="start-button" class="start-button">
          診断をはじめる
          <span aria-hidden="true">→</span>
        </button>

        <p class="duration">約4〜5分 ｜ 全20問 ｜ 登録不要</p>
      </section>

      <footer class="site-footer">
        <p>Be yourself, always.</p>
        <small>© I am I</small>
      </footer>
    </main>
  `

  root.querySelector<HTMLButtonElement>('#start-button')
    ?.addEventListener('click', startDiagnosis)
}

// スコア表示用HTMLを作成する
function createScoreRows(result: DiagnosisResult) {
  return typeKeys
    .map((type) => {
      const score = result.scores[type]
      const percentage = (score / 8) * 100

      return `
        <div class="result-score-row">
          <div class="result-score-heading">
            <span>${typeNames[type]}</span>
            <span>${score} / 8</span>
          </div>
          <div class="result-score-bar">
            <div class="result-score-fill" style="width: ${percentage}%"></div>
          </div>
        </div>
      `
    })
    .join('')
}

// 質問画面を表示する
function renderQuestion() {
  const question = shuffledQuestions[currentIndex]
  const currentAnswer = answers[currentIndex]

  root.innerHTML = `
    <main class="quiz-page">
      <header class="quiz-header">
        <button class="logo-button" id="home-button">I am I</button>
      </header>

      <section class="quiz-section">
        <p class="progress">
          QUESTION ${currentIndex + 1} / ${shuffledQuestions.length}
        </p>

        <div class="progress-bar">
          <div
            class="progress-fill"
            style="width: ${(currentIndex + 1) / shuffledQuestions.length * 100}%"
          ></div>
        </div>

        <p class="question-label">あなたについて教えてね。</p>

        <h1 class="question-text">${question.text}</h1>

        <div class="answer-buttons">
          <button data-score="2"
            class="${currentAnswer === 2 ? 'selected' : ''}">
            そう思う
          </button>

          <button data-score="1"
            class="${currentAnswer === 1 ? 'selected' : ''}">
            わからない
          </button>

          <button data-score="0"
            class="${currentAnswer === 0 ? 'selected' : ''}">
            そう思わない
          </button>
        </div>

        <div class="navigation">
          <button id="back-button" ${currentIndex === 0 ? 'disabled' : ''}>
            ← もどる
          </button>

          <button id="next-button" ${currentAnswer === null ? 'disabled' : ''}>
            ${currentIndex === shuffledQuestions.length - 1 ? '診断結果へ' : 'つぎへ →'}
          </button>
        </div>
      </section>
    </main>
  `

  // ロゴからTOPページへ
  root.querySelector<HTMLButtonElement>('#home-button')
    ?.addEventListener('click', renderTopPage)

  // 回答ボタン
  root.querySelectorAll<HTMLButtonElement>('[data-score]').forEach((button) => {
    button.addEventListener('click', () => {
      answers[currentIndex] = Number(button.dataset.score)
      renderQuestion()
    })
  })

  // 戻るボタン
  root.querySelector<HTMLButtonElement>('#back-button')
    ?.addEventListener('click', () => {
      if (currentIndex > 0) {
        currentIndex--
        renderQuestion()
      }
    })

  // 次へボタン
  root.querySelector<HTMLButtonElement>('#next-button')
    ?.addEventListener('click', () => {
      if (answers[currentIndex] === null) return

      if (currentIndex < shuffledQuestions.length - 1) {
        currentIndex++
        renderQuestion()
      } else {
        const result = calculateResult()

        if (typeKeys.every((type) => result.scores[type] === 0)) {
          renderSecretPage()
          return
        }

        if (result.mainTypes.length >= 3) {
          renderSpecialResult(result)
          return
        }

        renderResult(result)
      }
    })
}

// 5タイプの得点を集計して判定する
function calculateResult(): DiagnosisResult {
  const scores: Record<Question['type'], number> = {
    hidamari: 0,
    jikkuri: 0,
    hirameki: 0,
    tsumugi: 0,
    susumu: 0,
  }

  shuffledQuestions.forEach((question, index) => {
    const answer = answers[index]

    if (answer !== null) {
      scores[question.type] += answer
    }
  })

  const ranking = typeKeys
    .map((type) => ({
      type,
      score: scores[type],
    }))
    .sort((a, b) => b.score - a.score)

  const highestScore = ranking[0].score

  const mainTypes = ranking
    .filter((item) => item.score === highestScore)
    .map((item) => item.type)

  if (mainTypes.length > 1) {
    return {
      scores,
      mainTypes,
      subTypes: [],
    }
  }

  const secondScore = ranking[1].score
  const scoreDifference = highestScore - secondScore

  const subTypes =
    scoreDifference <= 5
      ? ranking
          .filter((item) => item.score === secondScore)
          .map((item) => item.type)
      : []

  return {
    scores,
    mainTypes,
    subTypes,
  }
}

// 通常の診断結果を表示する
function renderResult(result: DiagnosisResult) {
  const scoreRows = createScoreRows(result)

  const mainTypeNames = result.mainTypes
    .map((type) => typeNames[type])
    .join('・')

  const subTypeNames = result.subTypes
    .map((type) => typeNames[type])
    .join('・')

  let typeResult = ''

  if (result.mainTypes.length === 2) {
    typeResult = `
      <p class="result-label">あなたのメインタイプ</p>
      <h1 class="result-main-type">
        ${result.mainTypes.map((type) => typeNames[type]).join('<br>')}
      </h1>
      <p class="result-description">
        今回は2つのタイプが同じ得点になったよ。
        どちらもあなたの持つ傾向のひとつかもしれないね。
      </p>
    `
  } else {
    typeResult = `
      <p class="result-label">あなたのメインタイプ</p>
      <h1 class="result-main-type">${mainTypeNames}</h1>
      ${
        result.subTypes.length > 0
          ? `
            <div class="result-subtype">
              <p class="result-label">サブタイプ</p>
              <h2>${subTypeNames}</h2>
            </div>
          `
          : `
            <p class="result-description">
              今回はひとつのタイプが特に高い得点になったよ。
            </p>
          `
      }
    `
  }

  root.innerHTML = `
    <main class="result-page">
      <header class="quiz-header">
        <button class="logo-button" id="home-button">I am I</button>
      </header>

      <section class="result-section">
        <p class="eyebrow">YOUR PERSONAL MANUAL</p>
        <h1 class="result-heading">診断結果</h1>

        <div class="result-type-card">
          ${typeResult}
        </div>

        <div class="result-scores">
          <h2>タイプ別スコア</h2>
          ${scoreRows}
        </div>

        <button id="download-button" class="start-button">
          結果を画像で保存する
        </button>

        <button id="retry-button" class="sub-button">
          もう一度診断する →
        </button>
      </section>

      <footer class="site-footer">
        <p>Be yourself, always.</p>
        <small>© I am I</small>
      </footer>
    </main>
  `

  // 結果を画像として保存
  root.querySelector<HTMLButtonElement>('#download-button')
    ?.addEventListener('click', () => {
      downloadResultImage(result)
    })

  addHomeButton()
  addRetryButton()
}

// 3タイプ以上が同率1位の特別結果
function renderSpecialResult(result: DiagnosisResult) {
  const scoreRows = createScoreRows(result)

  root.innerHTML = `
    <main class="result-page special-result-page">
      <header class="quiz-header">
        <button class="logo-button" id="home-button">I am I</button>
      </header>

      <section class="result-section">
        <p class="eyebrow">A LITTLE BIT OF EVERYTHING</p>
        <h1 class="result-heading">あなたの中には、いろんな私。</h1>

        <div class="result-type-card">
          <p class="result-label">今回の診断結果</p>
          <h2 class="special-result-title">個性、集合中。</h2>
          <p class="result-description">
            いくつものタイプが同じくらいの得点になったよ。<br>
            ひとつの言葉だけでは表せない、<br>
            いろんな一面を持っているのかも。
          </p>
        </div>

        <div class="result-scores">
          <h2>タイプ別スコア</h2>
          ${scoreRows}
        </div>

        <button id="retry-button" class="start-button">
          もう一度診断する
          <span aria-hidden="true">→</span>
        </button>
      </section>

      <footer class="site-footer">
        <p>Be yourself, always.</p>
        <small>© I am I</small>
      </footer>
    </main>
  `

  addHomeButton()
  addRetryButton()
}

// 全タイプ0点の隠しページ
function renderSecretPage() {
  root.innerHTML = `
    <main class="result-page secret-page">
      <header class="quiz-header">
        <button class="logo-button" id="home-button">I am I</button>
      </header>

      <section class="result-section secret-section">
        <p class="eyebrow">SYSTEM ERROR...?</p>

        <div class="secret-character" aria-hidden="true">
          <span>◉</span>
          <span>◉</span>
          <span class="secret-mouth">ᴗ</span>
        </div>

        <p class="secret-status">STATUS：自分探し中</p>

        <h1 class="result-heading">ぽん。</h1>

        <div class="result-type-card">
          <h2 class="special-result-title">診断システムが迷子です。</h2>
          <p class="result-description">
            あなたの情報を読み込めませんでした。<br>
            <br>
            ……いや、読み込めたけど、<br>
            何もありませんでした。
          </p>
        </div>

        <p class="secret-note">
          こんな結果も、たまにはあるよね。
        </p>

        <button id="retry-button" class="start-button">
          もう一度診断する
          <span aria-hidden="true">→</span>
        </button>
      </section>

      <footer class="site-footer">
        <p>Be yourself, always.</p>
        <small>© I am I</small>
      </footer>
    </main>
  `

  addHomeButton()
  addRetryButton()
}

// TOPページへ戻るボタン
function addHomeButton() {
  root.querySelector<HTMLButtonElement>('#home-button')
    ?.addEventListener('click', renderTopPage)
}

// もう一度診断するボタン
function addRetryButton() {
  root.querySelector<HTMLButtonElement>('#retry-button')
    ?.addEventListener('click', startDiagnosis)
}

// 最初はTOPページを表示
renderTopPage()