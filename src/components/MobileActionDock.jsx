import { Home, Layers3, MessageCircle, Tag } from 'lucide-react';

const actions = [
  { label: 'Home', href: '/#top', icon: Home },
  { label: 'Services', href: '/#services', icon: Layers3 },
  { label: 'Pricing', href: '/#pricing', icon: Tag },
  { label: 'Quote', href: '/#quote', icon: MessageCircle, primary: true },
];

export default function MobileActionDock() {
  return (
    <nav className="mobile-action-dock" aria-label="Quick navigation">
      <div className="mobile-action-dock__inner">
        {actions.map(({ label, href, icon: Icon, primary }) => (
          <a
            key={label}
            href={href}
            className={`mobile-action-dock__item${primary ? ' mobile-action-dock__item--primary' : ''}`}
          >
            <Icon size={18} strokeWidth={primary ? 2.3 : 2} aria-hidden="true" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
