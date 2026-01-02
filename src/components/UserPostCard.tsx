import { Heart, MessageCircle, Share2, MoreHorizontal } from 'lucide-react'

export default function UserPostCard({ user, content, tags, stats, image }: any) {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-lg shadow-gray-400/10 mb-4">
      <div className="flex justify-between items-start mb-4">
        <div className="flex gap-3">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-sm"
          />
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-900">{user.name}</h4>
              {user.verified && <span className="text-yellow-400 text-xs">✨</span>}
            </div>

            <div className="flex gap-2 mt-1 text-xs font-bold text-white">
              {tags.map((tag: any, i: number) => (
                <span
                  key={i}
                  className={`px-2 py-0.5 rounded-full ${tag.color || 'bg-teal-500'}`}
                >
                  {tag.label}
                </span>
              ))}
            </div>
          </div>
        </div>
        <span className="text-xs text-gray-400 font-medium">{user.time}</span>
      </div>

      {content && (
        <p className="text-gray-700 leading-relaxed mb-4 text-[15px]">
          {content}
        </p>
      )}

      {image && (
        <div className="rounded-2xl overflow-hidden mb-4 border border-gray-100">
          <img
            src={image}
            alt="Post content"
            className="w-full h-auto object-cover max-h-[500px]"
          />
        </div>
      )}

      <div className="flex items-center justify-between text-gray-500 pt-2">
        <div className="flex gap-6">
          <button className="flex items-center gap-2 hover:text-teal-500 transition group">
            <Heart size={22} className="group-hover:text-teal-500" />
            <span className="text-sm font-medium">{stats.likes}</span>
          </button>
          <button className="flex items-center gap-2 hover:text-teal-500 transition group">
            <MessageCircle size={22} className="group-hover:text-teal-500" />
            <span className="text-sm font-medium">{stats.comments}</span>
          </button>
          <button className="hover:text-teal-500 transition">
            <Share2 size={22} />
          </button>
        </div>
        <button className="hover:bg-gray-50 p-1 rounded-full transition">
           <MoreHorizontal size={20} />
        </button>
      </div>
    </div>
  )
}
