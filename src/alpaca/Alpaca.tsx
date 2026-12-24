import { alpacaIcon, alpacaLost, alpacaReading } from './draw';

const MARK = alpacaIcon({ size: 100 }).replace(/ width="100" height="100" viewBox/, ' viewBox');
const READING = alpacaReading();
const LOST = alpacaLost();

type Props = { className?: string };
const Picture = ({ className, svg }: Props & { svg: string }) => <span className={`alpaca ${className ?? ''}`.trim()} aria-hidden="true" dangerouslySetInnerHTML={{ __html: svg }} />;

/** The logo. The words beside it name the site, so the picture itself stays silent for screen readers. */
export const AlpacaMark = ({ size }: { size: number }) => <span className="alpaca" style={{ width: size, height: size }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: MARK }} />;
export const AlpacaReading = ({ className }: Props) => <Picture className={className} svg={READING} />;
export const AlpacaLost = ({ className = 'alpaca--small' }: Props) => <Picture className={className} svg={LOST} />;
