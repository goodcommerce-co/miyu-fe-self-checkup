$(document).ready(function () {
	const $startBtn = $(".button--white-pink");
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
	// Helper: update href
	// ==========================
	function updateSelectedSwiper(swiper) {
		if (!swiper) return;

		const slide = swiper.slides[swiper.activeIndex];
		if (!slide) return;

		const selected = slide.dataset.selected || defaultSelected;
		localStorage.setItem("selected_test", selected);
	}

	// ==========================
	// Init Mobile Swiper
	// ==========================
	swiperMobile = new Swiper(".swiper--mobile", {
		slidesPerView: 1,
		mousewheel: true,
		pagination: {
			el: ".swiper-pagination--mobile",
			clickable: true,
		},
		on: {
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
		mousewheel: true,
		pagination: {
			el: ".swiper-pagination--desktop",
			clickable: true,
		},
		on: {
			slideChange() {
				updateSelectedSwiper(this);
			},
		},
	});

	// ==========================
	// Initial set
	// ==========================
	updateSelectedSwiper(getActiveSwiper());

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
