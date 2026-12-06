import Link from 'next/link';
import { useSocialButtons } from '../../../hooks/useSocialButtons';

export const SocialShareButtons = () => {
  const { socialLinks } = useSocialButtons();

  return (
    <div className="flex gap-4 items-center">
      {socialLinks.map(({ title, href, iconProps, icon: Icon }) => (
        <Link
          key={title}
          href={href}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={title}
          className="focus-ring rounded-xl"
        >
          <div
            title={title}
            className="p-2 flex items-center justify-center rounded-xl bg-surface-variant/20 border border-border-subtle hover:bg-surface-variant/40 transition-colors"
          >
            <Icon {...iconProps} />
          </div>
        </Link>
      ))}
    </div>
  );
};
