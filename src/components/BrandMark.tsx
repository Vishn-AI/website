import { VISHN_LOGO_DATA_URL } from '../assets/logoBase64';

interface BrandMarkProps {
  size?: number;
  withWordmark?: boolean;
  dark?: boolean;
  wordmark?: boolean;
}

// Renders the exact attached PNG without cropping, recolouring or distortion.
export function BrandMark({ size = 32, withWordmark = true, dark = false }: BrandMarkProps) {
  return (
    <span className={`brand-lockup ${dark ? 'brand-lockup-dark' : ''}`}>
      <img
        src={VISHN_LOGO_DATA_URL}
        width={size}
        height={size}
        alt={withWordmark ? '' : 'Vishn AI'}
        className="brand-image"
        style={{ width: size, height: size }}
      />
      {withWordmark && <span className="brand-wordmark">VISHN</span>}
    </span>
  );
}
