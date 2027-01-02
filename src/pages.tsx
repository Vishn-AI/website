import { ArrowMark } from './components/ArrowMark';
export function NotFoundPage(){
 return <section className="ar-page ar-not-found">
  <header className="ar-page-hero ar-wrap">
   <p className="ar-eyebrow">VISHN / PAGE NOT FOUND</p>
   <h1>This page is not available.</h1>
   <p className="ar-lede">The address may have changed or the page may no longer be published.</p>
   <a className="ar-action" href="/">Return to Vishn <ArrowMark/></a>
  </header>
 </section>;
}
