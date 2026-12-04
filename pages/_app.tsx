import type { AppProps } from "next/app";
import Head from "next/head";
import Script from "next/script";
import "../styles/index.css";

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      <Head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      {/* Follow Up Boss pixel (Widget Tracker WT-XQHVYQWW), live domains only, deferred until first interaction */}
      <Script id="fub-widget-tracker" strategy="lazyOnload">{`
if(location.hostname.slice(-11)!==".vercel.app"&&location.hostname!=="localhost"){(function(){
  var loaded=false;
  function labelFrames(){
    var frames=document.querySelectorAll('iframe:not([title])');
    for(var j=0;j<frames.length;j++){frames[j].setAttribute('title','Contact Dr. Jan Duffy');}
  }
  function loadFub(){
    if(loaded)return;
    loaded=true;
    ['pointerdown','keydown','scroll','touchstart','mousemove'].forEach(function(ev){
      window.removeEventListener(ev,loadFub);
    });
    if(typeof MutationObserver!=='undefined'){
      var obs=new MutationObserver(labelFrames);
      obs.observe(document.body,{childList:true,subtree:true});
      setTimeout(function(){obs.disconnect();},15000);
    }
    (function(w,i,d,g,e,t){w["WidgetTrackerObject"]=g;(w[g]=w[g]||function()
    {(w[g].q=w[g].q||[]).push(arguments);}),(w[g].ds=1*new Date());(e="script"),
    (t=d.createElement(e)),(e=d.getElementsByTagName(e)[0]);t.async=1;t.src=i;
    e.parentNode.insertBefore(t,e);})
    (window,"https://widgetbe.com/agent",document,"widgetTracker");
    window.widgetTracker("create","WT-XQHVYQWW");
    window.widgetTracker("send","pageview");
  }
  ['pointerdown','keydown','scroll','touchstart','mousemove'].forEach(function(ev){
    window.addEventListener(ev,loadFub,{once:true,passive:true});
  });
})();}
      `}</Script>
      <Component {...pageProps} />
    </>
  );
}
