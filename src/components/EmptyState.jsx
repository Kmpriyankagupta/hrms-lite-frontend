export function EmptyState({ icon = '📋', title, description, action }) {
  return (
    <div className="state-empty">
      <div className="state-empty__icon" aria-hidden>
        {icon}
      </div>
      {title && <p className="section-title" style={{ marginBottom: 'var(--space-sm)' }}>{title}</p>}
      {description && <p style={{ margin: 0, maxWidth: 360, marginLeft: 'auto', marginRight: 'auto' }}>{description}</p>}
      {action && <div className="mt-md">{action}</div>}
    </div>
  );
}
