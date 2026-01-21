$(document).ready(function () {
	function getQueryParam(name) {
		const params = new URLSearchParams(window.location.search);
		return params.get(name);
	}

	function getActiveTest(data) {
		const typeParam = getQueryParam("type");
		const activeData = data.find((item) => item.type === typeParam) || data.find((item) => item.type === "mood");
		return activeData;
	}

	function calculateTotalScore() {
		let total = 0;

		$(".test__radio input[data-main='true']:checked").each(function () {
			total += parseInt($(this).val(), 10);
		});

		return total;
	}

	function renderRadioButtons(name, isMain = false) {
		const mainAttr = isMain ? 'data-main="true"' : "";
		const states = ["disagree", "", "", "", "agree"];

		return states
			.map(
				(state, index) => `
          <label class="test__radio--button ${state}">
            <input type="radio" name="${name}" value="${index + 1}" ${mainAttr} />
            <span class="test__radio--button-control"></span>
          </label>
        `,
			)
			.join("");
	}

	function renderNextButton() {
		return `
      <div class="swiper--button-next test__navigation--button disabled">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="4"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M9 6L15 12L9 18" />
        </svg>
      </div>
    `;
	}

	function renderPrevButton() {
		return `
      <div class="swiper--button-prev test__navigation--button">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"
          fill="none" stroke="currentColor" stroke-width="4"
          stroke-linecap="round" stroke-linejoin="round">
          <path d="M15 18L9 12L15 6" />
        </svg>
      </div>
    `;
	}

	function renderSubmitButton() {
		return `
      <a class="button--pink test-submit disabled" href="/result.html">Hasil</a>
    `;
	}

	function renderSwiper(data) {
		const $wrapper = $(".swiper--test .swiper-wrapper");
		$wrapper.empty();

		data.test.forEach((item, index) => {
			const isFirst = index === 0;
			const isLast = index === data.test.length - 1;
			const type = data.type;
			const inputName = `${type}-input-${index + 1}`;

			const slideHtml = `
        <div class="swiper-slide">
          <div class="container container--center height--full">

            <div class="test__card--wrapper">
              <div class="test__card">
                <img class="test__card--background" src="${data.card}" alt="kartu-${type}" />
                <div class="test__card--content">
                  <img src="${item.image}" alt="${type}-${index + 1}" />
                  <h3 class="text-center">${item.text}</h3>
                  <div class="test__control d-lg-none">
                    <div class="test__radio">
                      ${renderRadioButtons(inputName + "-mobile")}
                    </div>
                    <!-- test__radio -->

                    <div class="test__navigation ${isFirst ? "start" : ""}">
                      ${!isFirst ? renderPrevButton() : ""}
                      ${!isLast ? renderNextButton() : renderSubmitButton()}
                    </div>
                    <!-- test__navigation -->
                  </div>
                  <!-- test__control -->
                </div>
                <!-- test__card--content -->
              </div>
              <!-- test__card -->
            </div>
            <!-- test__card--wrapper -->

            <div class="test__control d-none d-lg-block">
              <div class="test__radio">
                ${renderRadioButtons(inputName, true)}
              </div>
              <!-- test__radio -->

              <div class="test__navigation ${isFirst ? "start" : ""}">
                ${!isFirst ? renderPrevButton() : ""}
                ${!isLast ? renderNextButton() : renderSubmitButton()}
              </div>
              <!-- test__navigation -->
            </div>
            <!-- test__control -->

          </div>
          <!-- container -->
        </div>
        <!-- swiper-slide -->
      `;

			$wrapper.append(slideHtml);
		});

		$(".swiper--test").removeClass("d-none");
		$(".test__loading").addClass("d-none");
	}

	function initSwiper() {
		const swiperTest = new Swiper(".swiper--test", {
			slidesPerView: 1,
			cssMode: false,
			simulateTouch: false,
			allowTouchMove: false,
			mousewheel: false,
			keyboard: false,
			navigation: {
				nextEl: ".swiper--button-next",
				prevEl: ".swiper--button-prev",
			},
		});
	}

	function getPairedName(name) {
		return name.endsWith("-mobile") ? name.replace("-mobile", "") : `${name}-mobile`;
	}

	function syncRadioPair(name, value) {
		const targetName = getPairedName(name);
		$(`input[type="radio"][name="${targetName}"][value="${value}"]`).prop("checked", true).trigger("change.sync");
	}

	function enableNavigation($radio) {
		const $slide = $radio.closest(".swiper-slide");
		$slide.find(".swiper--button-next, .test-submit").removeClass("disabled");
	}

	function updateScore() {
		const test = getQueryParam("type") || null;
		const key = App.getScoreKey(test);
		const totalScore = calculateTotalScore();

		localStorage.setItem(key, totalScore);
	}

	function handleRadioChange(e) {
		if (e.namespace === "sync") return;

		const $radio = $(this);
		const value = $radio.val();
		const name = $radio.attr("name");

		syncRadioPair(name, value);
		enableNavigation($radio);
		updateScore();
	}

	function updateResultButton(activeTest) {
		const type = activeTest.type;
		$(".test-submit").attr("href", `/result.html?type=${type}`);
	}

	function markTestCompleted(key) {
		if (!key) return;
		localStorage.setItem(key, "completed");
	}

	function initialize() {
		const data = App.getData();
		const activeTest = getActiveTest(data);

		renderSwiper(activeTest);
		initSwiper();

		updateResultButton(activeTest);
	}

	initialize();

	$(document).on("change", ".test__radio input[type='radio']", handleRadioChange);

	$(document).on("click", ".test__navigation--button.disabled", function (e) {
		e.preventDefault();
		e.stopPropagation();
	});

	$(document).on("click", ".test-submit", function (e) {
		e.preventDefault();

		const test = getQueryParam("type") || null;
		const key = App.getTestKey(test);
		markTestCompleted(key);

		const href = $(this).attr("href");
		window.location.href = href;
	});
});
