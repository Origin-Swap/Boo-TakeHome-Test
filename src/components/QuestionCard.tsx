import { Heart, MessageCircle, Share2 } from 'lucide-react'

export default function QuestionCard({ question }: any) {
  return (
    <div className="bg-white rounded-3xl p-4 shadow-xl shadow-gray-400/10">
      <div className="text-sm text-gray-500 mb-2">Question of the Day</div>

      <h1 className="text-xl font-semibold leading-snug mb-6">
        {question.title}
      </h1>

      <div className="flex justify-between items-center text-sm text-gray-500">
        <span>{question.date}</span>

        <div className="flex gap-5">
          <span className="flex items-center gap-1">
            <Heart size={16} /> {question.likes}
          </span>
          <span className="flex items-center gap-1">
            <MessageCircle size={16} /> {question.views}
          </span>
          <Share2 size={16} />
        </div>
      </div>
    </div>
  )
}
