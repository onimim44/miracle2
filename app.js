/* Minimal app logic: handles listing, search, dark mode, mock login, uploads and playing */
const SAMPLE_VIDEOS = [
  {
    id: "sample1",
    title: "Big Buck Bunny (sample)",
    channel: "Sample Channel",
    views: "1.2M",
    src: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
    thumb: "https://picsum.photos/seed/bunny/400/230",
    desc: "A sample open video used for demos."
  },
  {
    id: "sample2",
    title: "Tiny Planet Drone Clip",
    channel: "Demo Studio",
    views: "234k",
    src: "https://sample-videos.com/video123/mp4/720/big_buck_bunny_720p_1mb.mp4",
    thumb: "https://picsum.photos/seed/drone/400/230",
    desc: "Another sample clip (same source to keep small)."
  }
];

function byId(id){return document.getElementById(id)}
function saveState(){ localStorage.setItem('minitube_videos', JSON.stringify(VIDEOS)) }
function loadState(){ const s = localStorage.getItem('minitube_videos'); return s? JSON.parse(s) : null }

let VIDEOS = loadState() || SAMPLE_VIDEOS.slice();
let FILTER = "";

function renderGrid(){
  const grid = byId('videoGrid');
  if (!grid) return;
  grid.innerHTML = '';
  const list = VIDEOS.filter(v=> v.title.toLowerCase().includes(FILTER.toLowerCase()) || v.channel.toLowerCase().includes(FILTER.toLowerCase()));
  list.forEach(v=>{
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `<img class="thumb" src="${v.thumb}" alt=""><h3>${v.title}</h3><p class="meta">${v.channel} • ${v.views} views</p>`;
    div.onclick = ()=> location.href = 'watch.html?id=' + encodeURIComponent(v.id);
    grid.appendChild(div);
  });
}

function doSearch(){
  FILTER = document.getElementById('searchInput').value || '';
  renderGrid();
}

function toggleDark(){
  document.documentElement.classList.toggle('dark');
}

function openLogin(){ byId('loginModal').classList.remove('hidden') }
function closeLogin(){ byId('loginModal').classList.add('hidden') }
function login(){
  const name = byId('loginName').value || 'Guest';
  localStorage.setItem('minitube_user', name);
  byId('loginBtn').innerText = name;
  closeLogin();
}

function openUpload(){ byId('uploadModal').classList.remove('hidden') }
function closeUpload(){ byId('uploadModal').classList.add('hidden') }

function uploadVideo(){
  const fileInput = byId('uploadFile');
  if (!fileInput.files || fileInput.files.length === 0){ alert('Pick a local video file first'); return; }
  const file = fileInput.files[0];
  const title = byId('uploadTitle').value || file.name;
  const thumb = byId('uploadThumb').value || URL.createObjectURL(file);
  const id = 'u_' + Date.now();
  const objectURL = URL.createObjectURL(file);
  const newV = { id, title, channel: localStorage.getItem('minitube_user') || 'You', views: '0', src: objectURL, thumb, desc: 'Uploaded video (local)' };
  VIDEOS.unshift(newV);
  saveState();
  renderGrid();
  alert('Uploaded — it will appear in the list. Note: local uploads are available only in this browser session.');
  closeUpload();
}

function loadAndPlay(id){
  const v = VIDEOS.find(x=> x.id === id);
  if (!v){ alert('Video not found'); return; }
  const player = document.getElementById('player');
  player.src = v.src;
  byId('playerTitle').innerText = v.title;
  byId('playerMeta').innerText = v.channel + ' • ' + v.views + ' views';
  byId('description').innerText = v.desc || '';
}

function buildSuggestions(currentId){
  const el = byId('suggestList');
  if (!el) return;
  el.innerHTML = '';
  VIDEOS.filter(v=> v.id !== currentId).slice(0,6).forEach(v=>{
    const d = document.createElement('div');
    d.className = 'mini card';
    d.innerHTML = `<img src="${v.thumb}" /><div><b>${v.title}</b><p class="small">${v.channel}</p></div>`;
    d.onclick = ()=> location.href = 'watch.html?id=' + encodeURIComponent(v.id);
    el.appendChild(d);
  });
}

/* init on index pages */
if (document.readyState !== 'loading') init(); else document.addEventListener('DOMContentLoaded', init);
function init(){
  // update login button if user found
  const name = localStorage.getItem('minitube_user');
  if (name) byId('loginBtn').innerText = name;

  renderGrid();
}

