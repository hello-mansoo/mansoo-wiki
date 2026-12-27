import { pageScreen } from '@/app/screens';

const screen = pageScreen('ko');
export const dynamicParams = false;
export const generateStaticParams = screen.params;
export const generateMetadata = screen.metadata;
export default screen.Screen;
