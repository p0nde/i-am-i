
export type Question = {
  id: number
  type: 'hidamari' | 'jikkuri' | 'hirameki' | 'tsumugi' | 'susumu'
  text: string
}

export const questions: Question[] = [
  // ひだまりタイプ
  { id: 1, type: 'hidamari', text: '予定のない時間こそ至高。' },
  { id: 2, type: 'hidamari', text: '慣れ親しんだ場所や人と過ごすと安心する。' },
  { id: 3, type: 'hidamari', text: '忙しいときほど、自分時間がほしくなる。' },
  { id: 4, type: 'hidamari', text: '波乱万丈な日常よりも、穏やかで安定した日々に魅力を感じる。' },

  // じっくりタイプ
  { id: 5, type: 'jikkuri', text: '何かを購入する前に、十分に考える時間がほしい。' },
  { id: 6, type: 'jikkuri', text: '物事の背景や理由がわかると、納得して進められる。' },
  { id: 7, type: 'jikkuri', text: '一度気になったことは、納得できるまでとことん調べたくなる。' },
  { id: 8, type: 'jikkuri', text: '感覚だけで決めるより、情報を整理して判断したい。' },

  // ひらめきタイプ
  { id: 9, type: 'hirameki', text: '初めて見るものにわくわくする。' },
  { id: 10, type: 'hirameki', text: 'ひとつの物事から、次々と別のアイデアが浮かぶことがある。' },
  { id: 11, type: 'hirameki', text: '誰かが作ったものを真似するより、自分で0から作るほうが好き。' },
  { id: 12, type: 'hirameki', text: '決まったやり方より、新しい方法を考えることに惹かれる。' },

  // つむぎタイプ
  { id: 13, type: 'tsumugi', text: '誰かの話を聞いて、その人の気持ちを理解したいと思う。' },
  { id: 14, type: 'tsumugi', text: '誰かと嬉しいことを共有すると、自分まで嬉しくなる。' },
  { id: 15, type: 'tsumugi', text: 'みんなが心地よく過ごせるよう、自然と気を配ることがある。' },
  { id: 16, type: 'tsumugi', text: '人との会話や関わりの中で、共感することに安心を感じる。' },

  // すすみタイプ
  { id: 17, type: 'susumu', text: '思いついたことは、小さくてもすぐに試してみたい。' },
  { id: 18, type: 'susumu', text: '初めてチャレンジすることでもワクワクしちゃう。' },
  { id: 19, type: 'susumu', text: '失敗しても、そこから学べることがあると感じる。' },
  { id: 20, type: 'susumu', text: '座学で学ぶより、体で覚えるタイプだと思う。' },
]

/**
 * 質問をランダムな順番に並び替える
 */
export function shuffleQuestions(): Question[] {
  const shuffled = [...questions]

  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))

    ;[shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]]
  }

  return shuffled
}