$(document).ready(function () {
	function getQueryParam(name) {
		const params = new URLSearchParams(window.location.search);
		return params.get(name);
	}

	function getResultByTypeAndScore(data, type, score) {
		const testData = data.find((item) => item.type === type);
		if (!testData) {
			renderInvalidScore();
			return null;
		}

		const result = testData.result.find((r) => score >= r.start_range && score <= r.end_range);
		if (!result) {
			renderInvalidScore();
			return null;
		}

		return {
			type: testData.type,
			label: testData.label,
			score,
			...result,
		};
	}

	function renderResult(result) {
		const $container = $(".result .container");

		const { label = "", name = "", badge = "", image = "", card = "", description = "" } = result;

		const resultHtml = `
      <div class="result__heading">
        <div class="result__heading--title">
          <h1 class="m-0 text-uppercase">hasil</h1>
          <h3 class="text-uppercase">${label}</h3>
        </div>
        <!-- result__heading--title -->
        <div class="result__heading--image">
          <img class="result__heading--image-badge" src="${badge}" alt="badge ${name}" />
          <img class="result__heading--image-icon" src="${image}" alt="mood ${name}" />
        </div>
        <!-- result__heading--image -->
        <a href="/select.html" class="button--pink button-submit d-none d-lg-block">lanjut tes</a>
      </div>
      <!-- result__heading -->
      <div class="result__content">
        <img class="result__content--image" src="${card}" alt="kartu ${name}" />
        <div class="result__content--description">
          <p>${description}</p>
        </div>
        <!-- result__content--description -->
      </div>
      <!-- result__content -->
      <a href="/select.html" class="button--pink button-submit d-lg-none">lanjut tes</a>
    `;

		$container.append(resultHtml);
		$container.removeClass("d-none");
		$(".result__loading").addClass("d-none");
	}

	function renderInvalidScore() {
		$(".result__invalid").removeClass("d-none").addClass("d-flex");
		$(".result__loading").addClass("d-none");
	}

	function isLastTestCompleted(data) {
		let firstIncompleteType = null;

		const allCompleted = data.every((item) => {
			const testKey = App.getTestKey(item.type);
			if (!testKey) return false;

			const status = localStorage.getItem(testKey) || "incomplete";
			if (status !== "completed" && !firstIncompleteType) {
				firstIncompleteType = item.type;
			}

			return status === "completed";
		});

		if (!allCompleted && firstIncompleteType) {
			$(".button-submit").attr("href", `/select.html?pre=${firstIncompleteType}`).text("lanjut tes");
		}

		return getQueryParam("type") === "keterbukaan";
	}

	function initialize() {
		const data = App.getData();
		const test = getQueryParam("type") || null;

		const scoreKey = App.getScoreKey(test);
		const score = localStorage.getItem(scoreKey) || null;

		const result = getResultByTypeAndScore(data, test, score);
		if (result) renderResult(result);

		if (isLastTestCompleted(data)) {
			$(".button-submit").attr("href", "/finish.html").text("akhiri tes");
		}
	}

	initialize();
});
