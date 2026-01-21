$(document).ready(function () {
	const defaultSelected = "mood";

	let swiperMobile, swiperDesktop;

	// ==========================
	// Helper: get active swiper
	// ==========================
	function getActiveSwiper() {
		if (window.innerWidth < 992 && swiperMobile) {
			return swiperMobile;
		}
		if (window.innerWidth >= 992 && swiperDesktop) {
			return swiperDesktop;
		}
		return null;
	}

	// ==========================
	// Helper: update selected swiper
	// ==========================
	function updateSelectedSwiper(swiper) {
		if (!swiper) return;

		const slide = swiper.slides[swiper.activeIndex];
		if (!slide) return;

		const selected = slide.dataset.selected || defaultSelected;
		$("#button-start").attr("href", `/test.html?type=${selected}`);

		const $prev = $(".swiper--button-prev");
		const $next = $(".swiper--button-next");

		if (swiper.isBeginning) {
			$prev.addClass("disabled");
		} else {
			$prev.removeClass("disabled");
		}

		if (swiper.isEnd) {
			$next.addClass("disabled");
		} else {
			$next.removeClass("disabled");
		}
	}

	// ==========================
	// Helper: get query param
	// ==========================
	function getQueryParam(name) {
		const params = new URLSearchParams(window.location.search);
		return params.get(name);
	}

	// ==========================
	// Helper: get slider by data selected
	// ==========================
	function getSlideIndexByDataSelected(swiper, selected) {
		let index = -1;

		swiper.slides.forEach((slide, i) => {
			if (slide.dataset.selected === selected) {
				index = i;
			}
		});

		return index;
	}

	// ==========================
	// Helper: set swiper from query
	// ==========================
	function setSwiperFromQuery(swiper) {
		if (!swiper) return;

		const pre = getQueryParam("pre");
		if (!pre) return;

		const index = getSlideIndexByDataSelected(swiper, pre);
		if (index >= 0) {
			swiper.slideTo(index, 0);
		}
	}

	// ==========================
	// Init Mobile Swiper
	// ==========================
	swiperMobile = new Swiper(".swiper--mobile", {
		slidesPerView: 1,
		cssMode: false,
		simulateTouch: false,
		allowTouchMove: false,
		mousewheel: false,
		keyboard: false,
		pagination: {
			el: ".swiper-pagination--mobile",
		},
		on: {
			init() {
				setSwiperFromQuery(this);
				updateSelectedSwiper(this);
			},
			slideChange() {
				updateSelectedSwiper(this);
			},
		},
	});

	// ==========================
	// Init Desktop Swiper
	// ==========================
	swiperDesktop = new Swiper(".swiper--desktop", {
		direction: "vertical",
		slidesPerView: 1,
		cssMode: false,
		simulateTouch: false,
		allowTouchMove: false,
		mousewheel: false,
		keyboard: false,
		pagination: {
			el: ".swiper-pagination--desktop",
		},
		on: {
			init() {
				setSwiperFromQuery(this);
				updateSelectedSwiper(this);
			},
			slideChange() {
				updateSelectedSwiper(this);
			},
		},
	});

	// ==========================
	// Handle Resize
	// ==========================
	let resizeTimeout;
	$(window).on("resize", function () {
		clearTimeout(resizeTimeout);
		resizeTimeout = setTimeout(() => {
			updateSelectedSwiper(getActiveSwiper());
		}, 150);
	});
});
