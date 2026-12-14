/* ==========================================================================
   MAIN.JS — KHỞI TẠO AOS VÀ CÁC TƯƠNG TÁC NHỎ GỌN, DỄ HIỂU
   ========================================================================== */

document.addEventListener('DOMContentLoaded', function () {
  /* 1. Khởi tạo hiệu ứng cuộn trang mượt AOS */
  if (typeof AOS !== 'undefined') {
    AOS.init({
      duration: 600,
      easing: 'ease-out-cubic',
      once: true,
      offset: 30
    });
    window.addEventListener('load', function () {
      AOS.refresh();
    });
  }

  /* 2. Nút cuộn nhẹ lên đầu trang */
  const backToTopBtn = document.getElementById('backToTop');
  if (backToTopBtn) {
    window.addEventListener('scroll', function () {
      backToTopBtn.classList.toggle('show', window.scrollY > 320);
    });
    backToTopBtn.addEventListener('click', function () {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* 3. Lọc danh mục sở thích (trang Sở thích) */
  const filterButtons = document.querySelectorAll('.pill-filter[data-filter]');
  const hobbyCols = document.querySelectorAll('.hobby-col');

  if (filterButtons.length > 0 && hobbyCols.length > 0) {
    filterButtons.forEach(function (button) {
      button.addEventListener('click', function () {
        filterButtons.forEach(function (btn) {
          btn.classList.remove('active');
        });
        button.classList.add('active');

        const selected = button.getAttribute('data-filter');
        hobbyCols.forEach(function (col) {
          const cat = col.getAttribute('data-category');
          col.style.display = (selected === 'all' || cat === selected) ? '' : 'none';
        });
      });
    });
  }

  /* 4. Chọn tựa game yêu thích trong góc chơi game (trang Sở thích) */
  const playButtons = document.querySelectorAll('.play-btn');
  const nowPlayingText = document.getElementById('nowPlaying');

  if (playButtons.length > 0) {
    playButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const gameName = btn.getAttribute('data-game');
        document.querySelectorAll('.playlist-row').forEach(function (row) {
          row.classList.remove('playing');
        });
        playButtons.forEach(function (b) {
          b.textContent = 'Chọn xem';
        });

        btn.closest('.playlist-row').classList.add('playing');
        btn.textContent = 'Đang chọn';

        if (nowPlayingText) {
          nowPlayingText.innerHTML = '<i class="bi bi-controller me-1"></i>Đang xem: ' + gameName;
        }
      });
    });
  }

  /* 5. Nạp ảnh vào Bootstrap Modal khi bấm xem ảnh lớn (trang Góc ảnh & Kết nối) */
  const photoModalEl = document.getElementById('photoModal');
  if (photoModalEl) {
    photoModalEl.addEventListener('show.bs.modal', function (event) {
      const trigger = event.relatedTarget;
      if (!trigger) return;
      const imgSrc = trigger.getAttribute('data-img');
      const imgCaption = trigger.getAttribute('data-caption');
      const modalImg = document.getElementById('modalPhotoImg');
      const modalCaption = document.getElementById('modalPhotoCaption');

      if (modalImg && imgSrc) modalImg.src = imgSrc;
      if (modalCaption && imgCaption) modalCaption.textContent = imgCaption;
    });
  }

  /* 6. Nút sao chép nhanh địa chỉ email (trang Góc ảnh & Kết nối) */
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', function () {
      const email = copyEmailBtn.getAttribute('data-email');
      if (navigator.clipboard) {
        navigator.clipboard.writeText(email).catch(function () {});
      }
      copyEmailBtn.innerHTML = '<i class="bi bi-check2 me-1"></i>Đã sao chép';
      setTimeout(function () {
        copyEmailBtn.innerHTML = '<i class="bi bi-copy me-1"></i>Sao chép email';
      }, 2200);
    });
  }
});
