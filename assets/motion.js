(() => {
  if (!window.gsap || !window.matchMedia || !window.IntersectionObserver) return;
  const mm = gsap.matchMedia();
  mm.add('(prefers-reduced-motion: no-preference)', () => {
    const intro = gsap.timeline({defaults:{ease:'power3.out'}});
    intro.from('.hero-copy > *', {y:22,autoAlpha:0,duration:.72,stagger:.09,clearProps:'transform,opacity,visibility'})
      .from('.hero-stage', {y:34,autoAlpha:0,duration:.9,clearProps:'transform,opacity,visibility'}, '-=.53');

    const bars = gsap.utils.toArray('.signal-bars i');
    const waveform = gsap.to(bars, {
      scaleY:(index) => .5 + ((index * 7) % 11) / 12,
      duration:.65,ease:'sine.inOut',stagger:{each:.055,from:'center'},
      repeat:-1,yoyo:true
    });
    const onVisibility = () => document.hidden ? waveform.pause() : waveform.resume();
    document.addEventListener('visibilitychange',onVisibility);

    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        gsap.from(entry.target, {y:26,autoAlpha:0,duration:.72,ease:'power2.out',clearProps:'transform,opacity,visibility'});
      }
    }, {threshold:.08,rootMargin:'0px 0px -30px 0px'});
    document.querySelectorAll('.section-head,.feature,.step,.download-panel,.integrity').forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.removeEventListener('visibilitychange',onVisibility);
      waveform.kill();
      intro.kill();
    };
  });
})();
