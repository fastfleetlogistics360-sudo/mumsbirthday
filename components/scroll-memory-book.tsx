"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

const notes = ["Your love taught me how to give.", "Your prayers have carried more than you know.", "Your strength is written into my story."];

export default function ScrollMemoryBook() {
  const root = useRef<HTMLElement>(null);
  useLayoutEffect(() => {
    if (!root.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(max-width: 700px)").matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis = new Lenis({ lerp: 0.09, smoothWheel: true });
    const tick = (time: number) => lenis.raf(time * 1000);
    lenis.on("scroll", ScrollTrigger.update); gsap.ticker.add(tick); gsap.ticker.lagSmoothing(0);
    const context = gsap.context(() => {
      gsap.timeline({ scrollTrigger: { trigger: ".photo-story", start: "top top", end: "+=135%", scrub: 1, pin: true, anticipatePin: 1 } }).fromTo(".floating-photo", { opacity: 0, x: (i) => [-240, 220, -170][i], y: (i) => [-100, 90, 170][i], rotate: (i) => [-16, 13, -10][i] }, { opacity: 1, x: 0, y: 0, rotate: (i) => [-5, 4, -2][i], stagger: .16, duration: 1 }).fromTo(".photo-tape", { scaleX: 0, opacity: 0 }, { scaleX: 1, opacity: 1, stagger: .12, duration: .45 }, .35).fromTo(".photo-caption", { opacity: 0, y: 16 }, { opacity: 1, y: 0, stagger: .12, duration: .4 }, .55).fromTo(".photo-sprig", { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .55 }, .6);
      gsap.timeline({ scrollTrigger: { trigger: ".letter-story", start: "top top", end: "+=125%", scrub: 1, pin: true, anticipatePin: 1 } }).fromTo(".envelope", { y: 180, rotate: 6, opacity: .1 }, { y: 0, rotate: 0, opacity: 1, duration: .5 }).to(".envelope-flap", { rotateX: 180, transformOrigin: "top", duration: .35 }, .25).fromTo(".unfolding-letter", { y: 100, scaleY: .25, opacity: 0, transformOrigin: "bottom" }, { y: -55, scaleY: 1, opacity: 1, duration: .7 }, .38).fromTo(".unfolding-letter > *", { opacity: 0, y: 12 }, { opacity: 1, y: 0, stagger: .12, duration: .38 }, .72);
      gsap.timeline({ scrollTrigger: { trigger: ".gratitude-story", start: "top top", end: "+=130%", scrub: 1, pin: true, anticipatePin: 1 } }).fromTo(".gratitude-note", { opacity: 0, y: 55, rotate: -3 }, { opacity: 1, y: 0, rotate: 0, stagger: .55, duration: .45 }).to(".gratitude-note", { opacity: .34, stagger: .45, duration: .3 }, 1.1).to(".gratitude-note:last-child", { opacity: 1, scale: 1.06, duration: .4 }, 1.9);
      gsap.timeline({ scrollTrigger: { trigger: ".final-story", start: "top 72%", end: "bottom 90%", scrub: 1 } }).fromTo(".final-story .bloom", { opacity: 0, scale: .2, rotate: -35 }, { opacity: 1, scale: 1, rotate: 0, stagger: .15, duration: 1 }).fromTo(".final-story h2,.final-story p,.final-story strong", { opacity: 0, y: 25 }, { opacity: 1, y: 0, stagger: .12, duration: .7 }, .25);
    }, root);
    ScrollTrigger.refresh();
    return () => { context.revert(); lenis.destroy(); gsap.ticker.remove(tick); };
  }, []);
  const photos = [["/images/mum-portrait.png", "A cherished moment", "A smiling portrait of Mum"], ["/images/mum-and-son.png", "A beautiful memory", "Mum with her son"], ["/images/family-portrait.png", "A page of love", "A family portrait"]];
  return <section ref={root} className="scroll-book" aria-label="Interactive memory book chapters"><section className="photo-story scroll-scene"><div className="scene-copy"><p className="eyebrow">Turn the page</p><h2>Little spaces filled with treasured moments.</h2><p>Each photograph finds its place in the album as you move through the page.</p></div><div className="album-grid" aria-label="Family photographs arranged in the memory book">{photos.map(([source, caption, alt], index) => <figure className="floating-photo" key={source}><b className="photo-tape" /><img src={source} alt={alt} /><figcaption className="photo-caption">{caption}</figcaption>{index === 1 && <i className="photo-sprig">✾</i>}</figure>)}</div></section><section className="letter-story scroll-scene"><div className="envelope"><i className="envelope-flap" /><span>for Mum ♡</span></div><article className="unfolding-letter"><p className="eyebrow">A note from my heart</p><h2>If these words could hold my gratitude</h2><p>There are gifts that cannot be wrapped: your care, your faith, and the quiet way you have made room for my dreams.</p><em>with all my love, Joshua</em></article></section><section className="gratitude-story scroll-scene"><div className="gratitude-frame"><p className="eyebrow">The story of gratitude</p>{notes.map((note, i) => <p className="gratitude-note" key={note}><span>0{i + 1}</span>{note}</p>)}</div></section><section className="final-story"><div className="bloom bloom-one">✾</div><div className="bloom bloom-two">❀</div><div className="bloom bloom-three">❋</div><p className="eyebrow">The last page</p><h2>HAPPY BIRTHDAY,<br/>MY EVERYTHING.</h2><p>Your love is part of my story.<br/>Your life is one of my greatest blessings.</p><strong>— A.O. JOSHUA</strong></section></section>;
}
