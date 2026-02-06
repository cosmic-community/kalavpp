import ReactMarkdown from 'react-markdown'

interface MarkdownRendererProps {
  content: string
  className?: string
}

export default function MarkdownRenderer({ content, className = '' }: MarkdownRendererProps) {
  return (
    <div className={`prose prose-ink max-w-none prose-headings:font-bold prose-h1:text-3xl prose-h2:text-2xl prose-h3:text-xl prose-a:text-brand-600 hover:prose-a:text-brand-700 prose-img:rounded-xl prose-strong:text-ink-900 prose-li:text-ink-700 ${className}`}>
      <ReactMarkdown>{content}</ReactMarkdown>
    </div>
  )
}