async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed ${url}`);
  return res.json();
}

function metricCard(label, value) {
  const el = document.createElement('div');
  el.className = 'metric';
  el.innerHTML = `<div class="label">${label}</div><div class="value">${value}</div>`;
  return el;
}

function renderMetrics(metrics) {
  const grid = document.getElementById('metrics-grid');
  grid.innerHTML = '';
  const items = [
    ['DBM MNIST Accuracy', `${metrics.dbm_mnist_acc}%`],
    ['RBM MNIST Accuracy', `${metrics.rbm_mnist_acc}%`],
    ['DBM Params', metrics.dbm_params.toLocaleString()],
    ['RBM Params', metrics.rbm_params.toLocaleString()],
    ['Flips/sec (FPGA)', `${metrics.flips_per_sec_billion}B`],
    ['CD-n sweeps/update', metrics.cd_n.toExponential ? metrics.cd_n.toExponential() : metrics.cd_n],
  ];
  items.forEach(([k, v]) => grid.appendChild(metricCard(k, v)));

  const ctx = document.getElementById('chart');
  const data = {
    labels: ['Params'],
    datasets: [
      {
        label: 'Sparse DBM',
        data: [metrics.dbm_params],
        backgroundColor: 'rgba(102, 252, 241, 0.6)'
      },
      {
        label: 'RBM (iso-accuracy)',
        data: [metrics.rbm_params],
        backgroundColor: 'rgba(69, 162, 158, 0.6)'
      }
    ]
  };
  new Chart(ctx, { type: 'bar', data, options: { plugins: { legend: { labels: { color: '#c5c6c7' } } }, scales: { y: { ticks: { color: '#c5c6c7' } }, x: { ticks: { color: '#c5c6c7' } } } } });
}

function renderSummary(summary) {
  const el = document.getElementById('summary-content');
  el.innerHTML = `
    <p>${summary.tagline}</p>
    <ul>
      <li>${summary.point1}</li>
      <li>${summary.point2}</li>
      <li>${summary.point3}</li>
    </ul>
  `;
}

function renderGallery(gallery) {
  const grid = document.getElementById('gallery-grid');
  grid.innerHTML = '';
  gallery.images.forEach(src => {
    const d = document.createElement('div');
    d.className = 'thumb';
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'generated sample';
    d.appendChild(img);
    grid.appendChild(d);
  });
}

async function boot() {
  try {
    const [summary, metrics, gallery] = await Promise.all([
      fetchJSON('/api/summary'), fetchJSON('/api/metrics'), fetchJSON('/api/gallery')
    ]);
    renderSummary(summary);
    renderMetrics(metrics);
    renderGallery(gallery);
  } catch (e) {
    document.getElementById('summary-content').textContent = 'Failed to load data.';
    console.error(e);
  }
}

boot();




