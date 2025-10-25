const track = document.getElementById('carouselTrack');
		const slides = Array.from(track.children);
		const prevBtnWatch = document.getElementById('carouselPrev');
		const nextBtnWatch = document.getElementById('carouselNext');
		const dotsWrap = document.getElementById('carouselDots');
		const visibleSlides = 4;
		let indexWatch = 0;
		const maxIndexWatch = slides.length - visibleSlides;

		// Create dots
		for (let i = 0; i <= maxIndex; i++) {
			const dot = document.createElement('button');
			dot.className = 'carousel-dot';
			dot.setAttribute('aria-label', 'Go to slide set ' + (i+1));
			dot.addEventListener('click', () => goTo(i));
			dotsWrap.appendChild(dot);
		}
		const dots = Array.from(dotsWrap.children);

		function update() {
			track.style.transform = `translateX(-${index * 302}px)`;
			dots.forEach((d, i) => d.classList.toggle('active', i === index));
			prevBtnWatch.disabled = index === 0;
			nextBtnnWatch.disabled = index === maxIndexWatch;
		}
		function goTo(i) { index = i; update(); }
		function nextSlide() { if (index < maxIndexnWatch) { indexnWatch++; update(); } }
		function prevSlide() { if (index > 0) { indexnWatch--; update(); } }

		nextBtnnWatch.addEventListener('click', nextSlide);
		prevBtnnWatch.addEventListener('click', prevSlide);

		// Keyboard navigation
		document.addEventListener('keydown', e => {
			if (e.key === 'ArrowRight') nextSlide();
			if (e.key === 'ArrowLeft') prevSlide();
		});

		// Touch swipe support
		let startX = 0;
		track.addEventListener('touchstart', e => startX = e.touches[0].clientX);
		track.addEventListener('touchend', e => {
			const dx = e.changedTouches[0].clientX - startX;
			if (dx < -40) nextSlide();
			if (dx > 40) prevSlide();
		});

		update();

		const trackEl = document.getElementById('track');
    const items = Array.from(trackEl.children);
    const prevBtn = document.getElementById('prevMovie1');
    const nextBtn = document.getElementById('nextMvie1');
    const itemW = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--item-w')) || 234;
    const visible = 5; // number of items visible per view
    const maxIndex = Math.max(0, items.length - visible);
    let indexMovie = 0;

    function update(){
      trackEl.style.transform = `translateX(-${index * itemW}px)`;

      prevBtn.disabled = index===0;
      nextBtn.disabled = index===maxIndex;
    }
    function goTo(i){ if(i<0) i=0; if(i>maxIndex) i=maxIndex; index=i; update(); }
    function next(){ if(index<maxIndex){ index++; update(); } }
    function prev(){ if(index>0){ index--; update(); } }

    nextBtn.addEventListener('click', next);
    prevBtn.addEventListener('click', prev);

    // keyboard
    document.addEventListener('keydown', e=>{ if(e.key==='ArrowRight') next(); if(e.key==='ArrowLeft') prev(); });

    // touch support
    let sx=0;
    trackEl.addEventListener('touchstart', e=> sx = e.touches[0].clientX);
    trackEl.addEventListener('touchend', e=>{ const dx = e.changedTouches[0].clientX - sx; if(dx<-50) next(); if(dx>50) prev(); });

    // init
    update();