import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getApiErrorMessage } from '../services/getApiErrorMessage'
import type { PostItem } from '../services/posts.service'
import { postsService } from '../services/posts.service'
import { getPostItColor } from '../utils/getPostItColor'

const palestraItaliaImage = `data:image/svg+xml;utf8,${encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 180">
    <rect width="320" height="180" rx="28" fill="#0f5132" />
    <rect x="10" y="10" width="300" height="160" rx="24" fill="#f8f8e8" />
    <rect x="18" y="18" width="284" height="124" rx="18" fill="#0f5132" />
    <path d="M42 54 H278" stroke="#f8f8e8" stroke-width="6" />
    <text x="160" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="24" font-weight="800" fill="#f8f8e8">Palestra</text>
    <text x="160" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="20" font-weight="700" fill="#f8f8e8">Itália</text>
    <text x="160" y="130" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" fill="#c5f3d0">1914</text>
  </svg>`
)}`

interface PostCardProps {
  post: PostItem
  onDeleted?: () => void
}

function formatarData(data: string) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  }).format(new Date(data))
}

export default function PostCard({ post, onDeleted }: PostCardProps) {
  const { isAuthenticated, user } = useAuth()
  const [isDeleting, setIsDeleting] = useState(false)
  const [error, setError] = useState('')

  const isOwner = isAuthenticated && user?.profile.username === post.profile.username
  const rotationClass = useMemo(() => {
    const rotations = ['-rotate-2', '-rotate-1', 'rotate-1', 'rotate-2']
    const hash = Array.from(post.id.toString()).reduce((acc, char) => acc + char.charCodeAt(0), 0)
    return rotations[hash % rotations.length]
  }, [post.id])

  const postItColorClass = useMemo(() => getPostItColor(post.id), [post.id])
  const hasEasterEgg = post.content.includes('~avante palestra')
  const cleanContent = post.content.replaceAll('~avante palestra', '').trim()

  async function handleDelete() {
    const confirmed = window.confirm('Tem certeza que deseja excluir este post?')
    if (!confirmed) {
      return
    }

    try {
      setIsDeleting(true)
      setError('')
      await postsService.delete(post.id)
      onDeleted?.()
    } catch (deleteError) {
      setError(getApiErrorMessage(deleteError, 'Nao foi possivel excluir o post.'))
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <article
      className={`postit-card ${postItColorClass} ${rotationClass} transition-all duration-300 hover:scale-105 hover:shadow-2xl`}
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Link
            to={`/perfil/${post.profile.username}`}
            className="text-lg font-semibold text-slate-950 hover:text-devconnect-700"
          >
            {post.profile.name}
          </Link>
          <p className="text-sm text-slate-950/80">@{post.profile.username}</p>
        </div>

        <p className="text-sm text-slate-950/70">{formatarData(post.createdAt)}</p>
      </div>

      <p className="mt-4 whitespace-pre-wrap text-base text-slate-950">{cleanContent}</p>

      {hasEasterEgg ? (
        <div className="mt-4 flex justify-center">
          <img
            src={palestraItaliaImage}
            alt="Easter egg Palestra Itália 1914"
            className="h-28 w-auto rounded-3xl border border-white/20 bg-slate-950/5 shadow-soft"
          />
        </div>
      ) : null}

      {isOwner ? (
        <div className="mt-4 flex items-center gap-3">
          <Link to={`/post/editar/${post.id}`} className="text-sm font-medium text-devconnect-600 hover:text-devconnect-700">
            Editar
          </Link>
          <button
            type="button"
            onClick={handleDelete}
            disabled={isDeleting}
            className="text-sm font-medium text-red-600 hover:text-red-700 disabled:cursor-not-allowed disabled:text-red-300"
          >
            {isDeleting ? 'Excluindo...' : 'Excluir'}
          </button>
        </div>
      ) : null}

      {error ? <p className="mt-3 text-sm text-red-600">{error}</p> : null}
    </article>
  )
}
