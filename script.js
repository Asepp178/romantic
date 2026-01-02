function openBox() {
    const box = document.querySelector('.box-container');
    if (box.classList.contains('open')) return;

    flowerBurst();              // 1) semburan dulu
    setTimeout(() => {
        box.classList.add('open'); // 2) baru buka kardus
    }, 600);
}

function flowerBurst() {
    const container = document.getElementById('flower-burst');
    const flowers = ["🌸","🌹","💐","🌷","🌼","🌺"];
    const total = 120; // JUMLAH BUNGA (layar penuh)

    const centerX = window.innerWidth / 2;
    const centerY = window.innerHeight / 2;

    for (let i = 0; i < total; i++) {
        const f = document.createElement('div');
        f.className = 'burst-flower';
        f.textContent = flowers[Math.floor(Math.random() * flowers.length)];

        // start dari tengah
        f.style.setProperty('--x0', `${centerX}px`);
        f.style.setProperty('--y0', `${centerY}px`);

        // arah acak ke seluruh layar
        const x1 = Math.random() * window.innerWidth;
        const y1 = Math.random() * window.innerHeight;
        f.style.setProperty('--x1', `${x1}px`);
        f.style.setProperty('--y1', `${y1}px`);

        f.style.left = '0px';
        f.style.top = '0px';
        f.style.animationDelay = `${Math.random() * 0.3}s`;

        container.appendChild(f);

        // bersihkan
        setTimeout(() => f.remove(), 1700);
    }
}
