
type TypeKey =
  | 'hidamari'
  | 'jikkuri'
  | 'hirameki'
  | 'tsumugi'
  | 'susumu'

type ShareResult = {
  mainTypes: TypeKey[]
  subTypes: TypeKey[]
  scores: Record<TypeKey, number>
}

const typeNames: Record<TypeKey, string> = {
  hidamari: 'ひだまりタイプ',
  jikkuri: 'じっくりタイプ',
  hirameki: 'ひらめきタイプ',
  tsumugi: 'つむぎタイプ',
  susumu: 'すすみタイプ',
}

const typeColors: Record<TypeKey, string> = {
  hidamari: '#d9ad70',
  jikkuri: '#91a69a',
  hirameki: '#c69aaf',
  tsumugi: '#d49c91',
  susumu: '#91a6bd',
}

function roundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.beginPath()
  ctx.roundRect(x, y, width, height, radius)
  ctx.fill()
}

export function downloadResultImage(result: ShareResult) {
  const canvas = document.createElement('canvas')
  canvas.width = 1080
  canvas.height = 1350

  const ctx = canvas.getContext('2d')
  if (!ctx) return

  // 背景
  const gradient = ctx.createLinearGradient(0, 0, 1080, 1350)
  gradient.addColorStop(0, '#f7f4ed')
  gradient.addColorStop(1, '#edf1e9')
  ctx.fillStyle = gradient
  ctx.fillRect(0, 0, 1080, 1350)

  // 装飾
  ctx.fillStyle = '#e8dcd2'
  ctx.beginPath()
  ctx.arc(930, 160, 130, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#dce6dc'
  ctx.beginPath()
  ctx.arc(120, 1190, 170, 0, Math.PI * 2)
  ctx.fill()

  // メインカード
  ctx.fillStyle = '#fffdf8'
  roundedRect(ctx, 75, 75, 930, 1200, 36)

  // ロゴ
  ctx.fillStyle = '#718775'
  ctx.font = '44px Georgia, serif'
  ctx.textAlign = 'center'
  ctx.fillText('I am I', 540, 170)

  ctx.fillStyle = '#99998d'
  ctx.font = '22px sans-serif'
  ctx.fillText('わたしの取扱説明書', 540, 220)

  // 見出し
  ctx.fillStyle = '#718775'
  ctx.font = '28px sans-serif'
  ctx.fillText('YOUR PERSONALITY TYPE', 540, 330)

  // メインタイプ
  const mainLabels = result.mainTypes
    .map((key) => typeNames[key])
    .join(' ＆ ')

  ctx.fillStyle = '#4e5b50'
  ctx.font = 'bold 54px sans-serif'
  if (result.mainTypes.length === 2) {
  ctx.font = 'bold 48px sans-serif'
  result.mainTypes.forEach((key, index) => {
    ctx.fillText(typeNames[key], 540, 420 + index * 65, 820)
  })
} else {
  ctx.font = 'bold 54px sans-serif'
  ctx.fillText(mainLabels, 540, 440, 820)
}

  // サブタイプ
  if (result.subTypes.length > 0) {
    ctx.fillStyle = '#bd8e91'
    ctx.font = '26px sans-serif'
    ctx.fillText('SUB TYPE', 540, 525)

    ctx.fillStyle = '#777b70'
    ctx.font = '32px sans-serif'
    ctx.fillText(
      result.subTypes.map((key) => typeNames[key]).join(' ・ '),
      540,
      580,
      820,
    )
  }

  // スコア
  ctx.textAlign = 'left'
  ctx.fillStyle = '#718775'
  ctx.font = '28px sans-serif'
  ctx.fillText('TYPE BALANCE', 150, 700)

  const keys: TypeKey[] = [
    'hidamari',
    'jikkuri',
    'hirameki',
    'tsumugi',
    'susumu',
  ]

  const startY = 770

  keys.forEach((key, index) => {
    const y = startY + index * 85
    const score = result.scores[key]
    const color = typeColors[key]

    ctx.fillStyle = '#5d665e'
    ctx.font = '24px sans-serif'
    ctx.fillText(typeNames[key], 150, y)

    ctx.fillStyle = '#e9e8df'
    roundedRect(ctx, 440, y - 24, 400, 18, 9)

    ctx.fillStyle = color
    roundedRect(ctx, 440, y - 24, 400 * (score / 8), 18, 9)

    ctx.textAlign = 'right'
    ctx.fillStyle = '#718775'
    ctx.font = '22px sans-serif'
    ctx.fillText(`${score} / 8`, 920, y)

    ctx.textAlign = 'left'
  })

  // フッター
  ctx.textAlign = 'center'
  ctx.fillStyle = '#99998d'
  ctx.font = '22px sans-serif'
  ctx.fillText('自分を知るって、ちょっと楽しい。', 540, 1190)

  ctx.fillStyle = '#718775'
  ctx.font = '26px Georgia, serif'
  ctx.fillText('Be yourself, always.', 540, 1235)

  // PNGとして保存
  const link = document.createElement('a')
  link.download = 'I-am-I-result.png'
  link.href = canvas.toDataURL('image/png')
  link.click()
}