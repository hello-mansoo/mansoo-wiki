import { pageScreen } from '@/app/screens';

const screen = pageScreen('en');
export const dynamicParams = false;
export const generateStaticParams = screen.params;
export const generateMetadata = screen.metadata;
export default screen.Screen;
