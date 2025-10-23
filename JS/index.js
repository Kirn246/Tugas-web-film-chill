const track = document.getElementById('carouselTrack');
		const slides = Array.from(track.children);
		const prevBtn = document.getElementById('carouselPrev');
		const nextBtn = document.getElementById('carouselNext');
		const dotsWrap = document.getElementById('carouselDots');
		const visibleSlides = 4;
		let index = 0;
		const maxIndex = slides.length - visibleSlides;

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
			prevBtn.disabled = index === 0;
			nextBtn.disabled = index === maxIndex;
		}
		function goTo(i) { index = i; update(); }
		function nextSlide() { if (index < maxIndex) { index++; update(); } }
		function prevSlide() { if (index > 0) { index--; update(); } }

		nextBtn.addEventListener('click', nextSlide);
		prevBtn.addEventListener('click', prevSlide);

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