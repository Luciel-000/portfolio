/* ============================================================
   script.js — ダークファンタジー風ポートフォリオ
   ★ 各機能にコメントをつけているので自由に改造してください
   ============================================================ */

/* ========================================================
   1. スクロールでナビの見た目を変える
   ======================================================== */
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    // スクロールしたら背景を濃くする
    nav.style.background = 'rgba(8,8,14,0.97)';
  } else {
    nav.style.background = 'rgba(13,13,20,0.85)';
  }
});


/* ========================================================
   2. ハンバーガーメニュー（スマホ用）
   ======================================================== */
const navToggle = document.getElementById('nav-toggle');
const navList   = document.querySelector('.nav ul');

navToggle.addEventListener('click', () => {
  // open クラスをトグルしてメニューを開閉
  navList.classList.toggle('open');
  navToggle.classList.toggle('active');
});

// メニューのリンクをタップしたら閉じる
navList.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navList.classList.remove('open');
    navToggle.classList.remove('active');
  });
});


/* ========================================================
   3. スクロールで要素をフェードイン表示（Intersection Observer）
   ======================================================== */
// フェードさせたい要素にクラスを付ける
const revealTargets = [
  '.about-card',
  '.skill-card',
  '.work-card',
  '.contact-box',
];

revealTargets.forEach(selector => {
  document.querySelectorAll(selector).forEach(el => {
    el.classList.add('reveal'); // CSSの .reveal クラスを追加
  });
});

// Intersection Observer: 画面に入ったら .visible を付けてアニメーション
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target); // 一度表示したら監視をやめる
      }
    });
  },
  { threshold: 0.1 } // 10%見えたら発火
);

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));


/* ========================================================
   4. スキルバーのアニメーション
   スキルバーが画面に入ったとき幅を広げる
   ======================================================== */
const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const fill  = entry.target;
        // data-level 属性（0〜100）を読み取る
        const level = fill.getAttribute('data-level') || 0;
        fill.style.width = level + '%';
        skillObserver.unobserve(fill);
      }
    });
  },
  { threshold: 0.3 }
);

document.querySelectorAll('.skill-fill').forEach(el => skillObserver.observe(el));


/* ========================================================
   5. パーティクル（浮遊する光の粒）
   Canvas を使って背景にアニメーションを描く
   ======================================================== */
const canvas  = document.getElementById('particles-canvas');
const ctx     = canvas.getContext('2d');

// キャンバスをウィンドウサイズに合わせる
function resizeCanvas() {
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

// ★ パーティクルの数（多いとPC負荷が上がります）
const PARTICLE_COUNT = 60;

// パーティクルを生成
const particles = Array.from({ length: PARTICLE_COUNT }, () => createParticle());

function createParticle() {
  return {
    x:     Math.random() * canvas.width,
    y:     Math.random() * canvas.height,
    r:     Math.random() * 1.5 + 0.3,   // 半径
    alpha: Math.random() * 0.6 + 0.1,   // 透明度
    speedX: (Math.random() - 0.5) * 0.3, // 横移動速度
    speedY: -Math.random() * 0.5 - 0.1,  // 上方向に漂う
    // ★ 粒の色: ゴールドか赤紫をランダムで選ぶ
    color: Math.random() > 0.5
      ? `rgba(201,168,76,`   // ゴールド
      : `rgba(139,32,80,`,   // 赤紫
  };
}

// アニメーションループ
function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  particles.forEach(p => {
    // 粒を描く
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = p.color + p.alpha + ')';
    ctx.fill();

    // 移動
    p.x += p.speedX;
    p.y += p.speedY;
    p.alpha -= 0.001; // 徐々に薄くなる

    // 画面外 or 消えたらリセット
    if (p.y < -10 || p.alpha <= 0) {
      Object.assign(p, createParticle(), { y: canvas.height + 10 });
    }
  });

  requestAnimationFrame(animateParticles);
}

animateParticles();


/* ========================================================
   6. スムーズスクロール（アンカーリンク用）
   ナビのリンクをクリックしたとき、ナビの高さ分ずらす
   ======================================================== */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href');
    if (targetId === '#') return; // 空リンクは何もしない

    const target = document.querySelector(targetId);
    if (!target) return;

    e.preventDefault();

    const navHeight = nav.offsetHeight; // ナビの高さを取得
    const top = target.getBoundingClientRect().top + window.scrollY - navHeight - 8;

    window.scrollTo({ top, behavior: 'smooth' });
  });
});


/* ========================================================
   7. 現在年を自動でフッターに表示（任意）
   ======================================================== */
// ★ フッターに © 年 を自動で入れたいときは index.html の
//    <p>© 2025 Your Name...  の 2025 を以下の変数で置き換えてください
// const year = new Date().getFullYear();
// document.querySelector('.footer p').textContent = `© ${year} Your Name — Game Engineer Portfolio`;
