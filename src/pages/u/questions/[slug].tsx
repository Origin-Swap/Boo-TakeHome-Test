import Layout from '@/components/Layout'
import QuestionCard from '@/components/QuestionCard'
import CommunityCard from '@/components/CommunityCard'
import RelatedPostCard from '@/components/RelatedPostCard'
import UniversesCard from '@/components/UniversesCard'
import UserPostCard from '@/components/UserPostCard'
import { mainQuestion, relatedPosts, feedPosts } from '@/data/questions'

export default function QuestionPage() {
  return (
    <Layout>
      <div className="flex justify-center px-4 py-4">
        <div className="w-full max-w-[1200px] flex gap-6 items-start">
          <aside className="hidden lg:block w-[240px] sticky top-24 shrink-0">
             <UniversesCard />
          </aside>

          <main className="space-y-6 min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-2">
                <button className="w-8 h-8 rounded-full bg-white flex items-center justify-center shadow-sm text-gray-600 hover:bg-gray-50 transition">
                    &lt;
                </button>
                <span className="bg-teal-400 text-black px-3 py-1 rounded-full text-xs shadow-sm shadow-teal-100">
                  #questions
                </span>
            </div>

            <QuestionCard question={mainQuestion} />

            <CommunityCard />

            <div className="flex justify-center gap-2 py-2">
                <button className="bg-teal-400 text-white px-5 py-1.5 rounded-full text-sm font-bold shadow-sm shadow-teal-100 transition transform active:scale-95">
                  best
                </button>
                <button className="bg-white text-gray-500 px-5 py-1.5 rounded-full text-sm font-bold shadow-sm hover:bg-gray-50 transition transform active:scale-95">
                  new
                </button>
            </div>

            <div className="space-y-6">
               {feedPosts.map((post, i) => (
                 <UserPostCard key={i} {...post} />
               ))}
            </div>
          </main>

          <aside className="hidden xl:flex w-[300px] flex-col gap-6 sticky top-24 shrink-0">
            <h3 className="font-bold text-lg text-gray-800 px-2">Related Posts</h3>
            {relatedPosts.map((post, i) => (
              <RelatedPostCard key={i} post={post} />
            ))}
          </aside>
        </div>
      </div>
    </Layout>
  )
}
