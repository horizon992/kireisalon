"use strict";

const courses = [
  {
    id: "counseling",
    name: "カウンセリング",
    en: "First Counseling",
    price: "2,200",
    time: "約15分",
    badge: "初回必須",
    cat: "daily",
    accent: "#c77591",
    desc: "初回の方はこちらから。お肌の状態や眉のご希望を伺います。",
    chips: ["安心スタート", "肌診断", "眉デザイン相談"]
  },
  {
    id: "basic-face-shaving",
    name: "お顔そり基本コース",
    en: "Basic Face Shaving",
    price: "6,600",
    time: "約75分",
    badge: "人気No.1",
    cat: "daily",
    accent: "#c69d51",
    desc: "クレンジング・保護保湿のあとにお顔そり。鎮静パックと仕上げの保湿で、顔全体を整えます。",
    chips: ["全顔ケア", "肌をなめらかに", "保湿仕上げ"]
  },
  {
    id: "wa-beauty",
    name: "★ 和美人コース",
    en: "Wa-Beauty Course",
    price: "10,450",
    time: "約90分",
    badge: "着物・浴衣に",
    cat: "kimono",
    accent: "#d0a14c",
    desc: "お顔そりに、うなじ・襟足のケアをプラス。着物や浴衣でのお出かけ前におすすめです。",
    chips: ["顔そり＋襟足", "和装の前に", "特別な日に"]
  },
  {
    id: "party-beauty",
    name: "洋美人コース",
    en: "Party Beauty Course",
    price: "17,600",
    time: "約100分",
    badge: "おしゃれ外出に",
    cat: "special",
    accent: "#ad96c5",
    desc: "お顔そり・うなじ・深襟・背中（ハーフ）・腕（ハーフ）をケア。華やかな装いの前におすすめです。",
    chips: ["全身ケア", "装いに合わせて", "特別な日に"]
  },
  {
    id: "skin-care-pack",
    name: "肌ケアパックコース",
    en: "Skin Care Pack",
    price: "9,350",
    time: "約75分",
    badge: "お肌に合わせて",
    cat: "daily",
    accent: "#c69d51",
    desc: "お顔そりと原液パックのコース。お肌の状態やお悩みに合わせて、3種類からパックをお選びいただけます。",
    chips: ["原液パック", "3タイプ選択", "顔そり込み"]
  },
  {
    id: "lymph-drainage",
    name: "きれいサロンリンパコース",
    en: "Lymph Drainage",
    price: "10,450",
    time: "約90分",
    badge: "リラックスケア",
    cat: "daily",
    accent: "#a8c2aa",
    desc: "オールハンドでリンパに沿ってやさしくケアします。ゆったり過ごしたい方におすすめです。",
    chips: ["オールハンド", "ゆったりケア", "約90分"]
  },
  {
    id: "nape-hair-removal",
    name: "うなじ脱毛デザインコース",
    en: "Nape Hair Removal",
    price: "4,400",
    time: "約45分",
    badge: "後ろ姿ケア",
    cat: "kimono",
    accent: "#a8c2aa",
    desc: "うなじ・襟足を美しく整えるコース。浴衣・着物・アップスタイルの前におすすめです。",
    chips: ["うなじケア", "襟足デザイン", "浴衣前に"]
  },
  {
    id: "premium-serum",
    name: "原液導入プレミアムコース",
    en: "Premium Serum EMS",
    price: "12,650",
    time: "約90分",
    badge: "プレミアム",
    cat: "special",
    accent: "#ad96c5",
    desc: "EMS美顔器と美容液を使ったフェイシャルケアです。お肌の状態を伺いながら丁寧に施術します。",
    chips: ["EMS美顔器", "美容液ケア", "肌状態に合わせて"]
  },
  {
    id: "kimono-hair-make",
    name: "着付け・ヘアメイクコース",
    en: "Kimono Hair & Make Set",
    price: "21,000",
    time: "約120分",
    badge: "着物・浴衣前に",
    cat: "kimono",
    accent: "#ad96c5",
    desc: "うなじ・襟足を整え、着付けとヘアメイクまで承ります。特別なお出かけの前にご利用ください。",
    chips: ["着付け", "ヘアメイク", "特別な日に"]
  },
  {
    id: "bridal",
    name: "ブライダルコース",
    en: "Bridal Course",
    price: "25,850",
    time: "約150分",
    badge: "結婚式3日前に",
    cat: "special",
    accent: "#c8758c",
    desc: "顔・うなじ・深襟・背中・デコルテ・腕をケアします。施術日は挙式の3日前が目安です。",
    chips: ["全身ケア", "挙式前に", "大切な日に"]
  }
];

const faqs = [
  [
    "初めてで怖いのですが、大丈夫ですか？",
    "もちろんです。最初に丁寧なカウンセリングを行い、お肌の状態やご希望を確認してから施術に入ります。"
  ],
  [
    "顔そりは男性もできますか？",
    "当サロンは女性専用のプライベートサロンとして営業しています。"
  ],
  [
    "どのくらいの頻度で通えばいいですか？",
    "うぶ毛の生え変わりに合わせ、2〜3週間に一度を目安におすすめしています。"
  ],
  [
    "施術後にすぐメイクできますか？",
    "保湿を十分に行ってから可能です。こちらでメイクし仕上げることもできます。"
  ],
  [
    "着物・浴衣を着る前日でも大丈夫ですか？",
    "前日・当日朝も対応可能です。大切な予定前は早めのご予約をおすすめします。"
  ]
];

document.addEventListener("DOMContentLoaded", () => {

  const cards = document.querySelector("#menuCards");
  const modal = document.querySelector("#detailModal");
  const modalContent = document.querySelector("#modalContent");
  const faqList = document.querySelector("#faqList");
  const toast = document.querySelector("#toast");

  const menuToggle = document.querySelector(".menu-toggle");
  const headerNav = document.querySelector(".header-nav");
  const filterButtons = document.querySelectorAll(".filters button");

  let toastTimerId = null;
  let resizeTimer = null;

  /* =========================================================
     メニュー表示
     ========================================================= */

  function renderCourses(filter = "all") {

    if (!cards) {
      return;
    }

    const filteredCourses = courses.filter((course) => {
      return filter === "all" || course.cat === filter;
    });

    cards.innerHTML = filteredCourses.map((course) => {

      const courseIndex = courses.indexOf(course);

      return `
        <article
          id="course-${course.id}"
          class="course-card"
          style="--accent: ${course.accent};"
        >

          <div class="course-heading">

            <div class="course-title-wrap">

              <span class="badge">
                ${course.badge}
              </span>

              <h3>
                ${course.name}
              </h3>

              <span class="en">
                ${course.en}
              </span>

            </div>

            <div class="course-price-wrap">

              <div class="price">
                ¥${course.price}
              </div>

              <span class="duration">
                ${course.time}
              </span>

            </div>

          </div>

          <p>
            ${course.desc}
          </p>

          <div class="chips">
            ${course.chips
              .map((chip) => `<span>${chip}</span>`)
              .join("")}
          </div>

          <div class="card-actions">

            <button
              class="js-book"
              type="button"
            >
              このコースを予約
            </button>

            <button
              class="detail"
              type="button"
              data-course="${courseIndex}"
              aria-label="${course.name}の詳細を見る"
            >
              詳細
            </button>

          </div>

        </article>
      `;

    }).join("");

    applyMenuResponsiveState();
  }


  /* =========================================================
     PC / スマホ表示状態
     ========================================================= */

  function applyMenuResponsiveState() {

    if (!cards) {
      return;
    }

    const isMobile = window.innerWidth <= 780;

    cards.style.display = "grid";
    cards.style.visibility = "visible";
    cards.style.opacity = "1";
    cards.style.width = "100%";
    cards.style.maxWidth = "100%";

    if (isMobile) {

      cards.style.gridTemplateColumns =
        "minmax(0, 1fr)";

      cards.style.gap = "16px";

    } else {

      cards.style.gridTemplateColumns =
        "repeat(2, minmax(0, 1fr))";

      cards.style.gap = "21px";

      cards.style.maxWidth = "1120px";
    }

    const courseCards =
      cards.querySelectorAll(".course-card");

    courseCards.forEach((card) => {

      card.style.display = "flex";
      card.style.visibility = "visible";
      card.style.opacity = "1";
      card.style.width = "100%";
      card.style.minWidth = "0";

    });

  }


  /* =========================================================
     初回メニュー表示
     ========================================================= */

  if (cards) {
    renderCourses("all");
  }


  /* =========================================================
     ハンバーガーメニュー
     
     スマホの touchend + click の二重発火を防ぐため、
     click のみで処理する
     ========================================================= */

  function closeMobileNavigation() {

    if (!menuToggle || !headerNav) {
      return;
    }

    headerNav.classList.remove("open");

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle.setAttribute(
      "aria-label",
      "メニューを開く"
    );

  }


  function toggleMobileNavigation(event) {

    if (event) {
      event.preventDefault();
      event.stopPropagation();
    }

    if (!menuToggle || !headerNav) {
      return;
    }

    const isOpen =
      headerNav.classList.contains("open");

    if (isOpen) {

      closeMobileNavigation();

    } else {

      headerNav.classList.add("open");

      menuToggle.setAttribute(
        "aria-expanded",
        "true"
      );

      menuToggle.setAttribute(
        "aria-label",
        "メニューを閉じる"
      );

    }

  }


  if (menuToggle && headerNav) {

    menuToggle.setAttribute(
      "type",
      "button"
    );

    menuToggle.setAttribute(
      "aria-expanded",
      "false"
    );

    menuToggle.setAttribute(
      "aria-label",
      "メニューを開く"
    );

    /*
     * clickのみ使用。
     * touchendは使用しない。
     */
    menuToggle.addEventListener(
      "click",
      toggleMobileNavigation,
      false
    );


    headerNav
      .querySelectorAll("a")
      .forEach((link) => {

        link.addEventListener(
          "click",
          closeMobileNavigation
        );

      });

  }


  /* =========================================================
     画面サイズ変更
     ========================================================= */

  window.addEventListener("resize", () => {

    if (resizeTimer) {
      window.clearTimeout(resizeTimer);
    }

    resizeTimer = window.setTimeout(() => {

      applyMenuResponsiveState();

      if (window.innerWidth > 780) {
        closeMobileNavigation();
      }

    }, 100);

  });


  /* =========================================================
     コースへの移動
     ========================================================= */

  function scrollToCourse(courseId) {

    if (!courseId) {
      return;
    }

    if (cards) {

      setActiveFilter("all");

      renderCourses("all");

    }

    window.requestAnimationFrame(() => {

      const targetCourse =
        document.querySelector(
          `#course-${courseId}`
        );

      if (!targetCourse) {
        return;
      }

      targetCourse.scrollIntoView({
        behavior: "smooth",
        block: "center"
      });

    });

  }


  document
    .querySelectorAll("[data-course-target]")
    .forEach((item) => {

      item.addEventListener("click", () => {

        const courseId =
          item.dataset.courseTarget;

        scrollToCourse(courseId);

      });

    });


  /* =========================================================
     フィルター
     ========================================================= */

  function setActiveFilter(filter) {

    filterButtons.forEach((button) => {

      button.classList.toggle(
        "active",
        button.dataset.filter === filter
      );

    });

  }


  filterButtons.forEach((button) => {

    button.addEventListener("click", () => {

      const filter =
        button.dataset.filter || "all";

      setActiveFilter(filter);

      renderCourses(filter);

    });

  });


  /* =========================================================
     詳細モーダル
     ========================================================= */

  if (cards && modal && modalContent) {

    cards.addEventListener("click", (event) => {

      const detailButton =
        event.target.closest(".detail");

      if (!detailButton) {
        return;
      }

      const courseIndex =
        Number(detailButton.dataset.course);

      const course =
        courses[courseIndex];

      if (!course) {
        return;
      }

      modalContent.innerHTML = `

        <p class="modal-badge">
          ${course.badge}
        </p>

        <h2 class="modal-title">
          ${course.name}
        </h2>

        <p class="en">
          ${course.en}
        </p>

        <p class="modal-price">
          ¥${course.price}
          <small>
            ${course.time}
          </small>
        </p>

        <p class="modal-desc">
          ${course.desc}
        </p>

        <div class="chips">
          ${course.chips
            .map((chip) => `<span>${chip}</span>`)
            .join("")}
        </div>

      `;

      if (typeof modal.showModal === "function") {

        modal.showModal();

      }

    });

  }


  /* =========================================================
     モーダルを閉じる
     ========================================================= */

  if (modal) {

    const closeModalButton =
      document.querySelector(".close-modal");

    const closeAfterButton =
      document.querySelector(".close-after");


    if (closeModalButton) {

      closeModalButton.addEventListener(
        "click",
        () => modal.close()
      );

    }


    if (closeAfterButton) {

      closeAfterButton.addEventListener(
        "click",
        () => modal.close()
      );

    }


    modal.addEventListener("click", (event) => {

      if (event.target === modal) {

        modal.close();

      }

    });

  }


  /* =========================================================
     FAQ
     ========================================================= */

  if (faqList) {

    faqList.innerHTML = faqs
      .map(([question, answer], index) => {

        const answerId =
          `faq-answer-${index + 1}`;

        return `

          <article class="faq-item">

            <button
              class="faq-q"
              type="button"
              aria-expanded="false"
              aria-controls="${answerId}"
            >

              <span>
                ${question}
              </span>

              <b aria-hidden="true">
                +
              </b>

            </button>

            <div
              id="${answerId}"
              class="faq-a"
              hidden
            >

              <p>
                ${answer}
              </p>

            </div>

          </article>

        `;

      })
      .join("");


    faqList.addEventListener("click", (event) => {

      const clickedButton =
        event.target.closest(".faq-q");

      if (!clickedButton) {
        return;
      }

      const currentItem =
        clickedButton.closest(".faq-item");

      if (!currentItem) {
        return;
      }

      const shouldOpen =
        !currentItem.classList.contains("open");


      faqList
        .querySelectorAll(".faq-item")
        .forEach((item) => {

          const button =
            item.querySelector(".faq-q");

          const answer =
            item.querySelector(".faq-a");

          const icon =
            button?.querySelector("b");


          item.classList.remove("open");


          if (button) {

            button.setAttribute(
              "aria-expanded",
              "false"
            );

          }


          if (answer) {

            answer.hidden = true;

          }


          if (icon) {

            icon.textContent = "+";

          }

        });


      if (shouldOpen) {

        const answer =
          currentItem.querySelector(".faq-a");

        const icon =
          clickedButton.querySelector("b");


        currentItem.classList.add("open");


        clickedButton.setAttribute(
          "aria-expanded",
          "true"
        );


        if (answer) {

          answer.hidden = false;

        }


        if (icon) {

          icon.textContent = "−";

        }

      }

    });

  }


  /* =========================================================
     予約ボタン
     ========================================================= */

  function showBookingToast() {

    if (!toast) {
      return;
    }

    if (toastTimerId) {

      window.clearTimeout(
        toastTimerId
      );

    }

    toast.classList.add("show");


    toastTimerId =
      window.setTimeout(() => {

        toast.classList.remove("show");

        toastTimerId = null;

      }, 2300);

  }


  document.addEventListener("click", (event) => {

    const bookingButton =
      event.target.closest(".js-book");

    if (!bookingButton) {
      return;
    }

    event.preventDefault();

    showBookingToast();

  });

});