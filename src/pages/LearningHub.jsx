import { useState } from 'react'
import { useTranslation } from 'react-i18next'

export default function LearningHub() {
  const { t } = useTranslation()
  const [expandedArticle, setExpandedArticle] = useState(null)

  const articles = [
    {
      id: 1,
      titleEn: 'What are Forex Market Hours?',
      titleAm: 'ፍሪ ገበያ ሰዓቶች ምንድን ናቸው?',
      contentEn: `Forex markets operate 24/5, starting Sunday evening in Tokyo and closing Friday evening in New York. The major sessions are Sydney, Tokyo, London, and New York. Understanding these hours is crucial for traders because market volatility and volume vary by session.`,
      contentAm: `ፍሪ ገበያዎች 24/5 ይሰራሉ፣ እሁድ ሌት ቶክዮ ጀምሮ እና ሮብ ለንደን ገበያ ይዘጋል። ዋነኞቹ ክፍለ-ጊዜዎች ሲድኒ፣ ቶክዮ፣ ለንደን እና ኒውዮርክ ናቸው።`,
    },
    {
      id: 2,
      titleEn: 'Overlapping Market Sessions',
      titleAm: 'የገበያ ክፍለ-ጊዜዎች መደራረብ',
      contentEn: `Overlapping sessions occur when two major markets are open simultaneously. The London-New York overlap (8am-1pm London time) is the most liquid period with the highest trading volume and volatility.`,
      contentAm: `ሁለት ዋነኞች ገበያዎች በአንድ ጊዜ ሲክፍቱ የገበያ ክፍለ-ጊዜ መደራረብ ይከሰታል።`,
    },
    {
      id: 3,
      titleEn: 'Best Time to Trade in Ethiopia',
      titleAm: 'በኢትዮጵያ ውስጥ ለመገበር ምርጥ ሰዓት',
      contentEn: `For Ethiopian traders in EAT (UTC+3), the London and New York sessions offer the best liquidity. The London-New York overlap runs from 1pm-6pm EAT, providing high volume and tight spreads.`,
      contentAm: `ኢትዮጵያ ውስጥ በEAT ውስጥ ለሚገቡ ነጋዴዎች፣ ለንደን እና ኒውዮርክ ክፍለ-ጊዜ ምርጥ የጋራ መሳሪያ አሰጣጥ ይሰጣሉ።`,
    },
    {
      id: 4,
      titleEn: 'Understanding Time Zones',
      titleAm: 'የሰዓት ክልልን መረዳት',
      contentEn: `Different financial centers operate in different time zones. Sydney is UTC+10, Tokyo is UTC+9, London is UTC+0, and New York is UTC-5. Ethiopia operates in EAT (UTC+3), which helps you plan your trading schedule accordingly.`,
      contentAm: `የተለያዩ የገንዘብ ማዕከላት በተለያዩ ሰዓት ክልልች ይሰራሉ።`,
    },
  ]

  const language = localStorage.getItem('language') || 'en'

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-6">{t('learning')}</h1>

      <div className="space-y-4">
        {articles.map((article) => (
          <div
            key={article.id}
            className="card cursor-pointer hover:shadow-lg transition"
            onClick={() =>
              setExpandedArticle(expandedArticle === article.id ? null : article.id)
            }
          >
            <div className="flex items-start justify-between">
              <h2 className="font-bold text-lg">
                {language === 'am' ? article.titleAm : article.titleEn}
              </h2>
              <span className="text-xl">
                {expandedArticle === article.id ? '▼' : '▶'}
              </span>
            </div>

            {expandedArticle === article.id && (
              <div className="mt-4 pt-4 border-t border-gray-300 dark:border-gray-600">
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {language === 'am' ? article.contentAm : article.contentEn}
                </p>
                <button className="mt-4 text-indigo-600 dark:text-indigo-400 font-medium hover:underline">
                  {language === 'am' ? 'ተጨማሪ ይወቁ' : 'Learn more'}
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Key Points */}
      <div className="mt-8 bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-lg p-6">
        <h2 className="font-bold text-lg mb-4">
          {language === 'am' ? 'ዋነኛ ነጥቦች' : 'Key Takeaways'}
        </h2>
        <ul className="space-y-2 text-sm">
          <li className="flex gap-2">
            <span>✓</span>
            <span>
              {language === 'am'
                ? 'ፍሪ በEAT ውስጥ ለመገበር ምርጥ ሰዓት ምሸት 1-6 ሰዓት ነው'
                : 'Best trading hours in EAT: 1pm-6pm (London-NY overlap)'}
            </span>
          </li>
          <li className="flex gap-2">
            <span>✓</span>
            <span>
              {language === 'am'
                ? 'ከ10 ሌት ጀምሮ ሙሌት ሚናkoሚናኩ ፍሪ ገበያ ክፍትር'
                : 'Sydney opens 10pm EAT (weekends)'}{' '}
            </span>
          </li>
          <li className="flex gap-2">
            <span>✓</span>
            <span>
              {language === 'am'
                ? 'ቶክዮ ጥዋት 6 ሰዓት ይከፈታል EAT'
                : 'Tokyo opens 6am EAT (morning)'}
            </span>
          </li>
          <li className="flex gap-2">
            <span>✓</span>
            <span>
              {language === 'am'
                ? 'ለንደን ጥዋት 10 ሰዓት ይከፈታል EAT'
                : 'London opens 10am EAT (morning)'}
            </span>
          </li>
        </ul>
      </div>
    </div>
  )
}
