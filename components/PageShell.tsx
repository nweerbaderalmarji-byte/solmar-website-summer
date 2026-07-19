import {Header} from './Header';import {CartDrawer} from './CartDrawer';import {Footer} from './Footer';import type {Locale} from '@/lib/i18n';
export function PageShell({locale,children}:{locale:Locale;children:React.ReactNode}){return <><Header locale={locale}/><CartDrawer locale={locale}/><main>{children}</main><Footer locale={locale}/></>}
