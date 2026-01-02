export const mainQuestion = {
  title: 'What would you choose: a relationship full of adventures or a peaceful one?',
  date: '11/7/2025',
  likes: 595,
  views: 4077,
}

export const relatedPosts = [
  {
    title: 'If you could live anywhere for a year, where?',
    date: '1/2/2026',
    likes: 289,
    views: 3275,
  },
  {
    title: "What's a phrase or word you use way too much?",
    date: '1/1/2026',
    likes: 303,
    views: 3448,
  },
]

// src/data/questions.ts

export const feedPosts = [
  {
    user: { name: 'Phoebe', avatar: 'https://i.pravatar.cc/150?u=a', verified: true, time: '1mo' },
    tags: [{ label: 'INFJ', color: 'bg-teal-600' }, { label: 'Aquarius', color: 'bg-indigo-900' }],
    content: 'A healthy relationship requires both adventure and peace. 💕',
    stats: { likes: 293, comments: 19 }
  },
  {
    user: { name: 'Kostas', avatar: 'https://i.pravatar.cc/150?u=b', verified: true, time: '1mo' },
    tags: [{ label: 'ENFP', color: 'bg-blue-500' }, { label: 'Cancer', color: 'bg-gray-800' }],
    content: "Y'all getting dates and relationships?!",
    // Tidak ada gambar
    stats: { likes: 45, comments: 12 }
  },
  // --- POST BARU DENGAN GAMBAR ---
  {
    user: { name: 'Halie', avatar: 'https://i.pravatar.cc/150?u=c', verified: false, time: '15h' },
    tags: [{ label: 'INFP', color: 'bg-green-500' }, { label: 'Aries', color: 'bg-red-600' }],
    content: '', // Konten teks kosong atau sedikit
    image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&auto=format&fit=crop&q=60', // Gambar Fashion/Selfie
    stats: { likes: 249, comments: 11 }
  }
]
