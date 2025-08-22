export default function EmptyState({ text }: { text?: string }) {
  return <div className="empty">{text ?? 'Nothing found'}</div>;
}
