const universes = [
  { tag: '#outdoors', souls: '6.2M souls' },
  { tag: '#technology', souls: '6.2M souls' },
  { tag: '#books', souls: '6M souls' },
  { tag: '#art', souls: '5.9M souls' },
  { tag: '#memes', souls: '5.6M souls' },
  { tag: '#psychology', souls: '5.1M souls' },
]

export default function UniversesCard() {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-lg shadow-gray-400/10">
      <h3 className="font-bold text-lg mb-6">Universes</h3>
      <div className="space-y-1">
        {universes.map((u) => (
          <div key={u.tag} className="flex justify-between items-center py-2 cursor-pointer hover:bg-gray-50 rounded-lg px-2 -mx-2 transition">
            <span className="font-medium text-xs text-gray-700">
              {u.tag}
            </span>
            <span className="text-xs text-gray-400 font-medium">{u.souls}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
