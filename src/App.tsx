import {useEffect} from 'react'
import Raw from './components/Raw'
import Work from './sections/Work'
import Trace from './sections/Trace'
import {startInk} from './lib/inkEngine'
import nav from './sections/nav.html?raw'
import hero from './sections/hero.html?raw'
import about from './sections/about.html?raw'
import explore from './sections/explore.html?raw'
import process from './sections/process.html?raw'
import behind from './sections/behind.html?raw'
import contact from './sections/contact.html?raw'
import footer from './sections/footer.html?raw'
import pen from './sections/pen.html?raw'
export default function App(){
useEffect(()=>startInk(),[])
return <><a className="skip" href="#main">Skip to content</a><Raw html={nav}/><Raw html={hero}/>
<main id="main"><Raw html={about}/><Raw html={explore}/><Raw html={process}/><Work/><Raw html={behind}/><Raw html={contact}/><Trace/></main>
<Raw html={footer}/><Raw html={pen}/></>}
