import Icon from '../Icon/Icon'
import './ProfileEventCard.scss'

type ProfileEventCardProps = {
  title: string
  date: string
  location: string
  badge: string
  image: string
  compactImage?: string
  href?: string
  onDelete?: () => void
  isDeleting?: boolean
  onCancel?: () => void
  isCanceling?: boolean
  onEnd?: () => void
  isEnding?: boolean
}

function ProfileEventCard({
  title,
  date,
  location,
  badge,
  image,
  compactImage,
  href,
  onDelete,
  isDeleting = false,
  onCancel,
  isCanceling = false,
  onEnd,
  isEnding = false,
}: ProfileEventCardProps) {
  const content = (
    <>
      <picture className="profile-event-card__media">
        {compactImage && (
          <source media="(max-width: 760px)" srcSet={compactImage} />
        )}
        <img src={image} alt="" />
      </picture>
      <div className="profile-event-card__body">
        <h3 className="profile-event-card__title">{title}</h3>
        <p className="profile-event-card__meta">
          <Icon name="calendar" />
          {date}
        </p>
        <div className="profile-event-card__footer">
          <p className="profile-event-card__meta">
            <Icon name="pin" />
            {location}
          </p>
          <span className="profile-event-card__badge">{badge}</span>
        </div>
      </div>
    </>
  )

  const hasLifecycleActions = Boolean(onCancel || onEnd)

  return (
    <article className="profile-event-card">
      {href ? (
        <a className="profile-event-card__link" href={href}>
          {content}
        </a>
      ) : content}
      {onDelete && (
        <button
          className="profile-event-card__delete"
          type="button"
          aria-label={`Excluir evento ${title}`}
          title="Excluir evento"
          disabled={isDeleting}
          onClick={onDelete}
        >
          <Icon name="trash" />
        </button>
      )}
      {hasLifecycleActions && (
        <div className="profile-event-card__lifecycle">
          {onEnd && (
            <button type="button" disabled={isEnding} onClick={onEnd}>
              {isEnding ? 'Encerrando...' : 'Encerrar'}
            </button>
          )}
          {onCancel && (
            <button
              className="profile-event-card__lifecycle-danger"
              type="button"
              disabled={isCanceling}
              onClick={onCancel}
            >
              {isCanceling ? 'Cancelando...' : 'Cancelar evento'}
            </button>
          )}
        </div>
      )}
    </article>
  )
}

export default ProfileEventCard
