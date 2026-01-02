import type { NextApiRequest, NextApiResponse } from 'next'
import { mainQuestion, relatedPosts } from '@/data/questions'

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.status(200).json({
    mainQuestion,
    relatedPosts,
  })
}
