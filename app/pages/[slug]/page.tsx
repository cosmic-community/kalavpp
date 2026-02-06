// app/pages/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getPageBySlug } from '@/lib/cosmic'
import MarkdownRenderer from '@/components/MarkdownRenderer'

export default async function DynamicPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const page = await getPageBySlug(slug)

  if (!page || !page.metadata?.published) {
    notFound()
  }

  const imageUrl = page.metadata?.featured_image?.imgix_url
  const content = page.metadata?.content

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <nav className="mb-6">
        <ol className="flex items-center gap-2 text-sm text-ink-400">
          <li><Link href="/" className="hover:text-ink-900">Home</Link></li>
          <li>/</li>
          <li className="text-ink-900 font-medium">{page.title}</li>
        </ol>
      </nav>

      {imageUrl && (
        <div className="aspect-[3/1] rounded-2xl overflow-hidden bg-ink-50 mb-10">
          <img
            src={`${imageUrl}?w=1600&h=500&fit=crop&auto=format,compress`}
            alt={page.title}
            className="w-full h-full object-cover"
            width={800}
            height={250}
          />
        </div>
      )}

      {content ? (
        <MarkdownRenderer content={content} />
      ) : (
        <div className="text-center py-16 text-ink-400">
          <p>This page has no content yet.</p>
        </div>
      )}
    </div>
  )
}