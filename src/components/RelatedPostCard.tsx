import { Heart, Eye } from 'lucide-react'

export default function RelatedPostCard({ post }: any) {
  return (
    <div className="bg-white rounded-2xl p-5 shadow-lg shadow-gray-400/10 hover:shadow-md transition">
      <div className="text-sm text-gray-500 mb-1">Question of the Day</div>
      <h3 className="font-medium mb-3">{post.title}</h3>

      <div className="flex justify-between text-xs text-gray-500">
        <span>{post.date}</span>
        <div className="flex gap-3">
          <span className="flex items-center gap-1">
            <Heart size={12} /> {post.likes}
          </span>
          <span className="flex items-center gap-1">
            <Eye size={12} /> {post.views}
          </span>
        </div>
      </div>
    </div>
  )
}
