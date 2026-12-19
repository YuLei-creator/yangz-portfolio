(() => {
  "use strict";
  const $ = selector => document.querySelector(selector);
  const all = selector => document.querySelectorAll(selector);
  const profile = window.portfolio;
  const { works } = profile;
  const dialog = $('#detail');
  const pad = n => String(n).padStart(2, '0');
  const mod = (n, size) => (n % size + size) % size;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const copy = {
    home:['回到首页','Home'], film:['视频','Videos'], photo:['摄影','Photos'],
    ai:['AI 设计','AI Design'], designSummary:['三维场景 / 动态设计 / 创作工具','3D scenes / Motion / Tools'],
    desks:['桌面场景','Desk scenes'],
    prevDesign:['上个项目','Previous project'], nextDesign:['下个项目','Next project'],
    watch:['播放视频','Play video'], visitApp:['在线体验','Try online'], seeApp:['查看界面','Preview'],
    prevScreen:['上一个界面','Previous screen'], nextScreen:['下一个界面','Next screen'],
    demo:['v0.1.6 内测版 · 示例数据','v0.1.6 beta · Demo data'],
    about:['关于','About'], experience:['实习经历','Experience'], aboutMe:['关于我','About me'],
    films:['视频','Videos'], photos:['摄影','Photography'],
    index:['作品索引','Index'], all:['全部','All'], return:['返回首页','Back to home'],
    prev:['上一个视频','Previous video'], next:['下一个视频','Next video'], close:['关闭详情','Close project'],
    hi:['你好，我是','Hi, I’m'], still:['张','photos'], chapters:['镜头目录','Scenes'],
    nextFrame:['下一张','Next photograph'],prevFrame:['上一张','Previous photograph'],
    zoom:['放大查看','Enlarge'], zoomOut:['恢复视图','Fit to screen'],
    retry:['重新载入视频','Reload video'], play:['播放','Play'],
    quality:['播放画质','Quality'], light:['流畅','Lite'], full:['清晰','Higher quality'],
    openFile:['单独打开视频','Open video'], goBili:['B 站观看','Bilibili'], goRed:['小红书观看','RedNote'],
    goPan:['百度网盘','Baidu Drive'], goFolder:['网盘合集','Baidu Drive'],
    collection:['百度网盘合集','Baidu Drive'], accessCode:['提取码','Code'],
    slowPan:['加载较慢，可以去百度网盘观看。','Loading slowly? Open in Baidu Drive.'],
    slowPost:['加载较慢，可以点「{platform}」。','Loading slowly? Watch on {platform}.'],
    slowFile:['加载较慢，可以点「单独打开视频」。','Loading slowly? Open the video directly.'],
    autoLight:['清晰版加载较慢，已切换到流畅版。','Switched to Lite for a smoother connection.'],
    prevSet:['上一组','Previous series'],nextSet:['下一组','Next series'],
    site:['影像作品集','Visual Portfolio'], details:['查看作品','View project'],
    tagline:['视频拍摄  /  后期剪辑  /  AI 设计','Video  /  Editing  /  AI Design'],
    red:['小红书','Xiaohongshu'], visitRed:['我的小红书主页','My Xiaohongshu'],
    visitBili:['去B站看看','Visit Bilibili'], channel:['麦橘TEL · B 站','麦橘TEL · Bilibili'],
    job:['主力拍摄 / 剪辑','Lead camera & editing'],
    motto:['评测热爱，分享生活。','Reviewing what we love. Sharing our lives.'],
    jobDesc:['在这里，我们分享产品的使用体验、把好奇的想法做成实验，也记录身边的人、城市和生活。希望透过这些作品，让你认识我们的世界。','We share what it’s like to use the gear we try, turn our questions into experiments, and document the people, cities and everyday moments around us. We hope these stories give you a glimpse of our world.'],
    bio:['一个热爱数码与影像的“复古小众哥”。\n喜欢复古的审美，也对新鲜的技术充满好奇。','I’m a tech and photography nerd with a soft spot for obscure retro finds. I love vintage design, and I’m always curious about new technology.'],
    bioDaily:['对我来说，研究器材和拿着它们出去拍摄，同样让人快乐。\n我想留下好看的画面，也想记录那些珍贵的日常。','I get as much joy out of reading up on gear as I do taking it out on a shoot. I want to make beautiful images and hold on to the little moments I treasure.'],
    welcome:['欢迎来到，世界尽头与冷酷仙境','Welcome to the End of the World and Hard-Boiled Wonderland'],
    portraitAlt:['黑白照片，戴眼镜的人低头看着手里的相机','Black-and-white portrait of a person in glasses looking down at a camera'],
    shots:['选择作品封面','Choose a cover'],
    views:['播放','views'], comments:['评论','comments'],
    original:['B站原片','Bilibili'], asOf:['截至','As of'],
    promotion:['为大疆、影石、TCL、智云、HOLLYLAND 猛玛、斯莫格、酷态科、安克、绿联等厂商做过内容推广。','We’ve created promotional content for DJI, Insta360, TCL, ZHIYUN, HOLLYLAND, SmallRig, CUKTECH, Anker, UGREEN and more.'],
    top:['回到顶部','Back to top'], sets:['组','series']
  };
  let lang = 0;
  try { lang = localStorage.getItem('yangz-lang') === 'en' ? 1 : 0 } catch {}
  const local = value => Array.isArray(value) ? (value[lang] || value[0]) : value;
  const t = key => local(copy[key]);
  const category = work => local(work.type);
  const isAlbum = w => w.category === 'photo';
  const isTool = w => Boolean(w.platform);
  const routes = {film:'films', photo:'portraits', ai:'ai'};
  const amount = w => isTool(w) ? w.platform : isAlbum(w) ? w.gallery.length + ' ' + t('still') : w.duration;
  const stamp = n => pad(Math.floor(n / 60)) + ':' + pad(Math.floor(n % 60));
  const node = (type, cls, text) => {
    const element = document.createElement(type);
    if (cls) element.className = cls;
    if (text) element.textContent = text;
    return element;
  };
  // Browser lazy loading can fetch several screens on a slow connection.
  // Keep the near-viewport fetch window small even when the page is tall.
  const compact = matchMedia('(max-width: 760px)');
  const fast = (src, w) => 'assets/fast/' + w + '/' + src.split('/').pop();
  const cover = work => {
    if (compact.matches) return fast(work.cover,768);
    if (work.category === 'film' || work.id === 'transition') {
      return innerWidth > 1900 ? work.cover : fast(work.cover,1280);
    }
    return innerWidth > 1440 ? work.cover : fast(work.cover,768);
  };
  function reveal(img) {
    if (!img.dataset.src) return;
    img.src = img.dataset.src;
    delete img.dataset.src;
  }
  const nearby = window.IntersectionObserver && new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const target = entry.target;
      nearby.unobserve(target);
      if (target.tagName === 'IMG') reveal(target);
      else target.querySelectorAll('img[data-src]').forEach(reveal);
    }
  }, {rootMargin:'260px 0px'});
  function loadNear(img, src) {
    if (nearby) {
      img.dataset.src = src;
      nearby.observe(img);
    } else {
      img.loading = 'lazy';
      img.src = src;
    }
  }
  function createImage(work, lazy = false, src = work.cover || work.src) {
    const img = new Image();
    img.alt = local(work.alt || work.title) || '';
    img.draggable = false;
    img.decoding = 'async';
    const original = work.cover || work.src;
    if (src !== original) {
      img.addEventListener('error', () => { img.src = original }, {once:true});
    }
    if (work.focus) img.style.objectPosition = work.focus;
    if (lazy) loadNear(img,src);
    else img.src = src;
    return img;
  }
  function metadata(target, work) {
    target.replaceChildren(...[category(work), amount(work), local(work.credit)].filter(Boolean).map(s => node('span', '', s)));
  }
  function animateIn(el, y = 10) {
    if (reduced.matches) return;
    el.animate([{opacity:0,transform:'translateY(' + y + 'px)'},{opacity:1,transform:'none'}],
      {duration:380,easing:'cubic-bezier(.2,.7,.2,1)'});
  }

  let detail = -1, lastFocus, restoreY = null, filter = 'all', inIndex = false;
  let photoNumber = 0, hls, playback, activePreview = null, pending, bufferedURL, playFilmAt;
  let bufferTimer;
  const byId = id => works.find(w => w.id === id);
  function ordered(cat) {
    const ids = {film:profile.films, photo:profile.portraits, ai:profile.design}[cat];
    return works.filter(w => w.category === cat).sort((a,b) =>
      (ids.includes(a.id) ? ids.indexOf(a.id) : Infinity) - (ids.includes(b.id) ? ids.indexOf(b.id) : Infinity));
  }
  const films = ordered('film'), portraits = ordered('photo'), designs = ordered('ai');
  const groups = {film:films, photo:portraits, ai:designs};
  const clipPreview = (btn, work, container) => {
    if (!work.preview) return;
    let timer;
    const end = () => {
      clearTimeout(timer);
      timer = null;
      if (activePreview?.btn !== btn) return;
      activePreview.video.pause();
      activePreview.video.remove();
      activePreview = null;
    };
    btn.addEventListener('pointermove', e => {
      if (e.pointerType !== 'mouse' || reduced.matches || dialog.open || navigator.connection?.saveData) return;
      if (timer || activePreview?.btn === btn) return;
      timer = setTimeout(start, 340);
    });
    function start() {
      timer = null;
      if (dialog.open || !btn.matches(':hover') || !btn.isConnected || document.hidden) return;
      stopPreview();
      const video = node('video', 'preview');
      video.muted = video.loop = video.playsInline = true;
      video.disablePictureInPicture = true;
      video.setAttribute('aria-hidden','true');
      video.src = work.preview;
      activePreview = {btn, video};
      container.append(video);
      video.play().then(() => video.classList.add('ready')).catch(end);
    }
    btn.addEventListener('pointerleave',end);
  };
  function stopPreview() {
    if (!activePreview) return;
    activePreview.video.pause();
    activePreview.video.remove();
    activePreview = null;
  }

  function group() { return groups[works[detail].category] }
  function advance(by) {
    const set = group();
    const current = works[detail];
    const next = set[mod(set.indexOf(current)+by,set.length)];
    const playing = current.series === 'desks' && current.series === next.series && playback && !playback.paused;
    showProject(works.indexOf(next));
    if (playing) playFilmAt?.(0);
  }
  all('.prev').forEach(el => el.onclick = () => advance(-1));
  all('.next').forEach(el => el.onclick = () => advance(1));

  function projectButton(work,cls) {
    const btn = node('button',cls);
    btn.dataset.work = work.id;
    btn.setAttribute('aria-label',[local(work.title),category(work),amount(work),local(work.credit)].filter(Boolean).join(' · '));
    btn.onclick = () => showProject(works.indexOf(work));
    return btn;
  }
  function counts(stats) {
    const row = node('span','counts');
    for (const key of ['views','comments']) {
      const item = node('span','metric');
      const icon = document.createElementNS('http://www.w3.org/2000/svg','svg');
      icon.setAttribute('class','icon');
      icon.setAttribute('aria-hidden','true');
      const use = document.createElementNS(icon.namespaceURI,'use');
      use.setAttribute('href','#'+key);
      icon.append(use);
      item.append(icon,stats[key].toLocaleString('en-US'),node('span','',t(key)));
      row.append(item);
    }
    return row;
  }
  function statsDateLabel() {
    return t('asOf')+' '+profile.statsDate.replaceAll('-','.');
  }
  function showStats(target, stats, platform) {
    target.replaceChildren();
    if (!stats) {
      if (platform) target.append(node('span','source-only',t(platform)));
      return;
    }
    const date = node('time','',statsDateLabel());
    date.dateTime = profile.statsDate;
    target.append(counts(stats),date);
    if (target.id !== 'filmStats') target.append(biliLink(stats,t('original')));
  }
  function externalLink(href,label) {
    const original = node('a','original',label);
    original.href = href;
    original.target = '_blank';
    original.rel = 'noopener noreferrer';
    return original;
  }
  function biliLink(stats,label) {
    return externalLink('https://www.bilibili.com/video/'+stats.bvid+'/',label);
  }
  function filmPost(work) {
    const stats = profile.bilibili[work.id];
    if (stats) return biliLink(stats,t('goBili'));
    const note = profile.xiaohongshu?.[work.id];
    return note ? externalLink(note,t('goRed')) : null;
  }
  function panLink(work) {
    const single = work && profile.pan?.files?.[work.id];
    const share = single || profile.pan?.folder;
    if (!share) return null;
    let url;
    try { url = new URL(share) } catch { return null }
    if (url.protocol !== 'https:' || url.hostname !== 'pan.baidu.com' || url.username || url.password || url.port) return null;
    return externalLink(url.href,t(single ? 'goPan' : 'goFolder'));
  }
  function renderCollection() {
    $('#panCollection')?.remove();
    const folder = panLink();
    if (!folder) return;
    const group = node('div');
    group.id = 'panCollection';
    folder.className = 'collection-link';
    folder.textContent = t('collection');
    group.append(folder);
    const code = new URL(folder.href).searchParams.get('pwd');
    if (code) {
      const hint = node('small','',t('accessCode')+' ');
      hint.append(node('code','',code));
      group.append(hint);
    }
    $('#films .index-link').before(group);
  }
  function filmEntry(work,i) {
    const tile = filmTile(work,i);
    const card = node('article','film-entry');
    if (tile.classList.contains('lead')) card.classList.add('wide');
    card.append(tile);
    const link = filmPost(work) || panLink(work);
    if (link) {
      link.className = 'quick-view';
      link.setAttribute('aria-label',link.textContent+' · '+local(work.title));
      card.append(link);
    }
    return card;
  }
  function setTitle(el,work) {
    const text = local(work.title);
    if (!lang && work.id==='outlet') {
      const split = text.indexOf('，')+1;
      el.replaceChildren(node('span','',text.slice(0,split)),text.slice(split));
    } else el.textContent = text;
  }
  function filmTile(work,i) {
    const feature = work.id === 'outlet';
    const lead = work.id === 'days' || feature;
    const firstFilm = work.category === 'film' && i === 0;
    const btn = projectButton(work,'film-tile' + (lead?' lead':'') + (feature?' feature':''));
    const picture = node('span','picture');
    if (work.ratio) picture.style.aspectRatio = work.ratio;
    const img = createImage(work,!firstFilm || (location.hash && !['#work','#films'].includes(location.hash)),cover(work));
    if (firstFilm) img.fetchPriority='high';
    const info = node('span','film-info');
    const title = node('strong');
    setTitle(title,work);
    if (work.id === 'days' && !lang) {
      title.replaceChildren(node('span','',local(work.title).slice(0,4)),local(work.title).slice(4));
    }
    const duration = node('span','length',work.duration);
    const type = node('span','genre',work.credit ? local(work.credit) : category(work));
    if (work.colors) {
      const swatches = node('span','swatches');
      swatches.setAttribute('aria-hidden','true');
      for (const color of work.colors) {
        const chip = node('i');
        chip.style.backgroundColor = color;
        swatches.append(chip);
      }
      title.append(swatches);
    }
    const play = node('span','watch');
    play.append(node('i','play-symbol'));
    if (lead) play.append(node('span','watch-label',t('watch')));
    play.append(duration);
    picture.append(img);
    info.append(type,title,play);
    if (feature && profile.bilibili[work.id]) {
      const stats = counts(profile.bilibili[work.id]);
      const source = node('span','source','Bilibili · '+statsDateLabel());
      info.append(stats,source);
    }
    btn.append(picture,info);
    btn.onclick = e => {
      showProject(works.indexOf(work));
      if (work.layout === 'study' || play.contains(e.target)) playFilmAt?.(0);
    };
    clipPreview(btn,work,picture);
    return btn;
  }
  function softwareTile(work) {
    const wrap = node('article','product');
    wrap.dataset.app = work.id;
    const text = node('div','product-text');
    const actions = node('div','product-actions');
    const preview = projectButton(work,'explore');
    preview.textContent = t('seeApp');
    preview.setAttribute('aria-label', t('seeApp')+' · '+local(work.title));
    if (work.url) {
      const visit=node('a','launch',t('visitApp'));
      visit.href=work.url;
      visit.target='_blank';
      visit.rel='noopener noreferrer';
      visit.setAttribute('aria-label',t('visitApp')+' · '+local(work.title));
      actions.append(visit);
    }
    actions.append(preview);
    text.append(node('span','platform-label',work.platform),node('h3','',local(work.title)),
      node('p','brief',local(work.summary).replace('，','，\n')),actions);
    const shot = node('span','product-shot');
    shot.append(createImage(work,true,cover(work)));
    wrap.append(text,shot);
    return wrap;
  }
  function portraitTile(work) {
    const btn = projectButton(work,'portrait-tile');
    const picture = node('span','picture');
    const item = work.gallery[0];
    const img = createImage(item,true,innerWidth > 1600 ? item.src :
      compact.matches && work.id !== 'rail' ? item.cover : fast(item.src,work.id==='rail'?1024:768));
    const title = node('span','portrait-title');
    title.append(node('strong','',local(work.title)),node('span','',amount(work)));
    picture.append(img);
    btn.append(picture,title);
    return btn;
  }
  function renderPortfolio() {
    renderCollection();
    $('#filmGrid').replaceChildren(...films.map(filmEntry));
    $('#photoGrid').replaceChildren(...portraits.map(portraitTile));
    $('#studyGrid').replaceChildren(...designs.filter(w=>w.layout==='study').map(filmTile));
    $('#motionGrid').replaceChildren(...designs.filter(w=>!isTool(w) && w.layout!=='study').map(filmTile));
    $('#software').replaceChildren(...designs.filter(isTool).map(softwareTile));
    const total = portraits.reduce((sum,w)=>sum+w.gallery.length,0);
    $('.summary').textContent = portraits.length+' '+t('sets')+' / '+total+' '+t('still');
  }
  function renderIndex() {
    all('#grid img[data-src]').forEach(img=>nearby?.unobserve(img));
    $('#filters').replaceChildren(...['all','film','photo','ai'].map(key => {
      const b = node('button','',t(key));
      b.setAttribute('aria-pressed',key===filter);
      b.onclick = () => { filter=key; renderIndex(); $('#filters [aria-pressed="true"]').focus({preventScroll:true}) };
      return b;
    }));
    const rows = [...films,...portraits,...designs].filter(w=>filter==='all'||w.category===filter);
    $('#grid').replaceChildren(...rows.map(work => {
      const b=projectButton(work,isAlbum(work)?'index-item album':'index-item');
      const src = isAlbum(work) ? work.gallery[0].src : work.cover;
      b.append(createImage(work,true,fast(src,224)),node('strong','',local(work.title)),node('span','',category(work)),node('span','',amount(work)));
      return b;
    }));
  }
  const cuts = profile.cuts.map(({title,video,bili,platform},i) => {
    const work=video && byId(video);
    return {title:title || work?.title, work, stats:profile.bilibili[bili || video], platform, src:'assets/studio/cut-'+i+'.webp'};
  });
  let cutIndex = 0;
  function setCut(i) {
    cutIndex=i;
    const {title,work,src,stats,platform}=cuts[i];
    const caption=local(title);
    loadNear($('#cut'),compact.matches ? fast(src,768) : src);
    $('#cut').alt=caption;
    $('#cutName').textContent=caption;
    showStats($('#cutStats'),stats,platform);
    $('#monitor').setAttribute('aria-label',t(work?'watch':'zoom')+' · '+caption);
    $('#monitor .icon').toggleAttribute('hidden',Boolean(work));
    $('#cutDuration').hidden=!work;
    $('#cutDuration').textContent=work?.duration || '';
    [...$('#cuts').children].forEach((btn,j)=>btn.setAttribute('aria-pressed',i===j));
  }
  function renderCuts() {
    const rail=$('#cuts');
    rail.replaceChildren(...cuts.map(({title,src},i) => {
      const btn=node('button');
      btn.append(createImage({src},true,fast(src,224)));
      btn.setAttribute('aria-label',local(title));
      btn.setAttribute('aria-controls','monitor cutStats');
      btn.onclick=()=>setCut(i);
      return btn;
    }));
    setCut(cutIndex);
  }
  const coverView=$('#coverView');
  function enlargeImage(src, title) {
    $('#coverImage').src=src;
    $('#coverImage').alt=title;
    coverView.setAttribute('aria-label',title);
    coverView.showModal();
  }
  const aboutPhoto=$('.about-photo img');
  $('.about-photo').onclick=()=>enlargeImage(aboutPhoto.dataset.full,aboutPhoto.alt);
  $('#monitor').onclick = () => {
    const {work,src,title}=cuts[cutIndex];
    if (work) {
      showProject(works.indexOf(work));
      playFilmAt?.(0);
      return;
    }
    enlargeImage(src,local(title));
  };
  coverView.onclick=()=>coverView.close();
  $('#cuts').onkeydown = e => {
    if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    const i=mod(cutIndex+(e.key==='ArrowLeft'?-1:1),cuts.length);
    setCut(i);
    $('#cuts').children[i].focus({preventScroll:true});
  };

  function releaseMedia() {
    stopPreview();
    clearTimeout(bufferTimer);
    bufferTimer = null;
    $('#playOptions').hidden = $('#playStatus').hidden = true;
    $('#playOptions').replaceChildren();
    $('#playStatus').textContent = '';
    playFilmAt = null;
    pending?.abort();
    pending = null;
    if (bufferedURL) URL.revokeObjectURL(bufferedURL);
    bufferedURL = null;
    if (playback) {
      const old = playback;
      playback = null;
      old.onerror = old.ontimeupdate = old.onloadedmetadata = null;
      hls?.destroy();
      hls = null;
      old.pause();
      old.removeAttribute('src');
      old.load();
    }
    $('#media').replaceChildren();
    $('#media').classList.remove('loading');
    $('#gallery').replaceChildren();
    dialog.classList.remove('enlarged');
  }
  function markThumb(n) {
    const active = $('#gallery [aria-current]');
    const btn = $('#gallery').children[n];
    if (!btn || btn === active) return;
    active?.removeAttribute('aria-current');
    btn.setAttribute('aria-current','true');
    const strip = $('#gallery');
    if (strip.scrollWidth > strip.clientWidth) {
      strip.scrollTo({left:btn.offsetLeft - (strip.clientWidth-btn.offsetWidth)/2,behavior:reduced.matches?'instant':'smooth'});
    }
  }
  function choosePhoto(n) {
    const list = works[detail].gallery;
    photoNumber = mod(n,list.length);
    const img = createImage({...list[photoNumber], cover:null});
    img.fetchPriority = 'high';
    $('.print').replaceChildren(img);
    if (isTool(works[detail])) {
      $('#pickerTitle').textContent = local(list[photoNumber].alt);
      $('#note').textContent = local(list[photoNumber].description);
    } else $('#pickerTitle').textContent = pad(photoNumber + 1) + ' / ' + pad(list.length);
    markThumb(photoNumber);
    animateIn(img,4);
  }
  function toggleZoom() {
    const zoom = dialog.classList.toggle('enlarged');
    $('.print').setAttribute('aria-label',t(zoom?'zoomOut':'zoom'));
    if (isTool(works[detail])) dialog.scrollTo({left:0,top:0,behavior:'instant'});
    if (!zoom) requestAnimationFrame(() => markThumb(photoNumber));
  }
  function renderAlbum(work) {
    const print = node('button','print');
    print.setAttribute('aria-label',t('zoom'));
    print.onclick = toggleZoom;
    let start, moved = false;
    print.addEventListener('pointerdown',e => {
      if (!e.isPrimary) return;
      moved = false;
      start = [e.clientX,e.clientY];
      print.setPointerCapture(e.pointerId);
    });
    print.addEventListener('pointerup',e => {
      if (!start || !e.isPrimary) return;
      const dx = e.clientX - start[0], dy = e.clientY - start[1];
      if (works[detail].gallery.length>1 && Math.abs(dx)>30 && Math.abs(dx)>Math.abs(dy)) {
        moved = true;
        choosePhoto(photoNumber - Math.sign(dx));
      }
      start = null;
    });
    print.addEventListener('click', e => {
      if (moved && e.detail) { e.stopImmediatePropagation(); moved = false }
    },true);
    $('#media').append(print);
    $('#gallery').replaceChildren(...work.gallery.map((item,i) => {
      const thumb = node('button','mini');
      if (isTool(work)) thumb.textContent = local(item.alt);
      else thumb.append(createImage(item));
      thumb.setAttribute('aria-label',pad(i+1) + ' · ' + local(item.alt));
      thumb.onclick = () => choosePhoto(i);
      return thumb;
    }));
    choosePhoto(0);
  }
  $('#prevPhoto').onclick = () => choosePhoto(photoNumber-1);
  $('#nextPhoto').onclick = () => choosePhoto(photoNumber+1);
  function renderDeskPicker(work) {
    const series = designs.filter(w=>w.series===work.series);
    $('#pickerTitle').textContent = t('desks');
    $('#gallery').replaceChildren(...series.map(item => {
      const thumb = node('button','scene');
      const label = node('span');
      label.append(node('span','time',item.duration),node('strong','',local(item.title)));
      thumb.append(createImage({src:fast(item.cover,224),alt:''}),label);
      thumb.onclick = () => {
        if (work !== item) {
          showProject(works.indexOf(item));
          $('#gallery [aria-current]').focus({preventScroll:true});
        }
        playFilmAt?.(0);
      };
      return thumb;
    }));
    markThumb(series.indexOf(work));
  }
  let hlsLibrary;
  function loadHls() {
    if (window.Hls) return Promise.resolve(window.Hls);
    if (!hlsLibrary) {
      hlsLibrary = new Promise((resolve,reject) => {
        const script = document.createElement('script');
        script.src = './vendor/hls.light.min.js';
        script.onload = () => window.Hls ? resolve(window.Hls) : reject();
        script.onerror = reject;
        document.head.append(script);
      }).catch(error => { hlsLibrary = null; throw error });
    }
    return hlsLibrary;
  }
  function renderFilm(work, quality = 'light') {
    const media = $('#media');
    const video = playback = node('video');
    const choice = Boolean(work.light);
    const pan = choice && panLink(work);
    const lite = choice && quality === 'light';
    const stream = lite ? null : work.stream;
    const post = choice && filmPost(work);
    const slowHint = post ? t('slowPost').replace('{platform}',post.textContent) : t(pan ? 'slowPan' : 'slowFile');
    const status = $('#playStatus');
    function message(text) {
      if (playback !== video) return;
      status.hidden = !text;
      status.textContent = text || '';
    }
    function changeSource(next, automatic = false) {
      if (playback !== video) return;
      const time = video.ended ? 0 : video.currentTime || requestedTime;
      const volume = video.volume, muted = video.muted, rate = video.playbackRate;
      releaseMedia();
      renderFilm(work,next);
      playback.muted = muted;
      playback.volume = volume;
      playback.playbackRate = rate;
      playFilmAt(time);
      if (automatic) {
        status.hidden = false;
        status.textContent = t('autoLight');
      }
    }
    if (choice) {
      const options = $('#playOptions');
      const group = node('div','quality');
      group.setAttribute('role','group');
      group.setAttribute('aria-label',t('quality'));
      for (const key of ['light','full']) {
        const b = node('button','',t(key));
        b.dataset.quality = key;
        b.setAttribute('aria-pressed',String(quality === key));
        b.onclick = () => {
          if (key === quality) return;
          changeSource(key);
          $('#playOptions [aria-pressed=true]')?.focus({preventScroll:true});
        };
        group.append(b);
      }
      options.replaceChildren(group);
      if (post) options.append(post);
      if (pan) options.append(pan);
      if (!post && !pan) options.append(externalLink(work.light,t('openFile')));
      options.hidden = false;
    }
    const play = node('button','play');
    play.setAttribute('aria-label',t('play') + ' · ' + local(work.title));
    const retry = node('button','retry',t('retry'));
    retry.hidden = true;
    retry.onclick = () => changeSource(quality);
    video.poster = cover(work);
    if (work.ratio) media.style.setProperty('--poster-ratio',work.ratio);
    else media.style.removeProperty('--poster-ratio');
    video.preload = 'none';
    video.loop = work.series === 'desks' && !reduced.matches;
    video.playsInline = true;
    video.setAttribute('webkit-playsinline','');
    video.setAttribute('aria-label',local(work.title));
    media.append(video, play, retry);
    const fail = () => {
      if (video !== playback) return;
      clearTimeout(bufferTimer);
      bufferTimer = null;
      media.classList.remove('loading');
      if (choice && !lite) return changeSource('light',true);
      if (choice) message(slowHint);
      play.hidden = true;
      retry.hidden = false;
    };
    function buffering() {
      if (video !== playback || !choice || !retry.hidden || bufferTimer) return;
      media.classList.add('loading');
      bufferTimer = setTimeout(() => {
        bufferTimer = null;
        if (video !== playback || video.ended) return;
        if (!lite) changeSource('light',true);
        else message(slowHint);
      },lite ? 5000 : 9000);
    }
    function stopWaiting() {
      if (video !== playback) return;
      clearTimeout(bufferTimer);
      bufferTimer = null;
      media.classList.remove('loading');
      message(null);
    }
    video.addEventListener('waiting',buffering);
    video.addEventListener('playing',stopWaiting);
    video.addEventListener('seeked',() => {
      if (video.paused || video.readyState>=3) stopWaiting();
    });
    video.addEventListener('pause',stopWaiting);
    video.onerror = fail;
    const needsHls = stream && location.protocol !== 'file:' && !video.canPlayType('application/vnd.apple.mpegurl');
    if (needsHls) loadHls().catch(() => {});
    let attached = false, requestedTime = 0, waitingForHls = false;
    function attach() {
      if (attached) return;
      attached = true;
      if (lite) video.src = work.light;
      else if (!stream) video.src = location.protocol === 'file:' && work.offline ? work.offline : work.video;
      else if (location.protocol === 'file:') video.src = '../offline/' + work.id + '.mp4';
      else if (!needsHls) video.src = stream;
      else if (window.Hls?.isSupported()) {
        hls = new Hls({startPosition:requestedTime,maxBufferLength:24,backBufferLength:12,enableWorker:false});
        hls.on(Hls.Events.ERROR, (_,data) => { if (data.fatal) fail() });
        hls.loadSource(stream);
        hls.attachMedia(video);
      } else fail();
    }
    // Some simple static servers do not implement byte ranges. A local blob
    // restores seeking for short MP4s without downloading either HLS feature.
    async function seek() {
      if (video !== playback) return;
      if (requestedTime && !choice && !stream && !bufferedURL && location.protocol !== 'file:' &&
          (!video.seekable.length || !video.seekable.end(0))) {
        if (pending) return;
        video.pause();
        video.removeAttribute('src');
        video.onerror = null;
        video.load();
        pending = new AbortController();
        media.classList.add('loading');
        try {
          const response = await fetch(work.video, {signal:pending.signal});
          if (!response.ok) throw new Error('Media unavailable');
          const blob = await response.blob();
          if (video !== playback) return;
          bufferedURL = URL.createObjectURL(blob);
          video.onerror = fail;
          video.src = bufferedURL;
          start();
        } catch (error) {
          if (error.name !== 'AbortError') fail();
        } finally {
          if (video === playback) { pending = null; media.classList.remove('loading') }
        }
        return;
      }
      if (requestedTime || video.currentTime > .1) video.currentTime = requestedTime;
    }
    function start() {
      video.play().catch(e => {
        if (e.name !== 'AbortError' && video === playback && retry.hidden) {
          stopWaiting();
          play.hidden = false;
        }
      });
    }
    function playFrom(time) {
      requestedTime = time;
      if (pending || waitingForHls) return;
      buffering();
      if (needsHls && !window.Hls) {
        waitingForHls = true;
        play.hidden = true;
        media.classList.add('loading');
        loadHls().then(() => {
          if (video !== playback) return;
          waitingForHls = false;
          media.classList.remove('loading');
          playFrom(requestedTime);
        }).catch(() => {
          if (video !== playback) return;
          media.classList.remove('loading');
          fail();
        });
        return;
      }
      attach();
      if (playback !== video || !retry.hidden) return;
      video.controls = true;
      play.hidden = true;
      video.onloadedmetadata = () => {
        if (video.videoWidth && video.videoHeight) media.style.setProperty('--poster-ratio', video.videoWidth + '/' + video.videoHeight);
        seek();
      };
      if (video.readyState) seek();
      if (!video.paused && !video.seeking && video.readyState>=3) stopWaiting();
      if (!pending) start();
    }
    playFilmAt = playFrom;
    play.onclick = () => playFrom(requestedTime);
    if (work.series === 'desks') {
      renderDeskPicker(work);
      return;
    }
    $('#pickerTitle').textContent = t('chapters');
    $('#gallery').replaceChildren(...work.chapters.map(({time,title,src}) => {
      const thumb = node('button','scene');
      const label = node('span');
      label.append(node('span','time',stamp(time)),node('strong','',local(title)));
      thumb.append(createImage({src,alt:''}),label);
      thumb.onclick = () => playFrom(time);
      return thumb;
    }));
    video.ontimeupdate = () => {
      let current = 0;
      work.chapters.forEach(({time},i) => { if (time <= video.currentTime) current = i });
      markThumb(current);
    };
    markThumb(0);
  }
  function showProject(i, fromURL = false) {
    releaseMedia();
    const work = works[i];
    if (!fromURL) {
      const path = '#' + (inIndex ? 'index' : routes[work.category]) + '/' + encodeURIComponent(work.id);
      if (dialog.open) history.replaceState(history.state,'',path);
      else history.pushState({fromGallery:true, origin:location.hash, scroll:window.scrollY},'',path);
    }
    detail = i;
    const subset = group(), photos = isAlbum(work);
    dialog.dataset.work = work.id;
    dialog.dataset.section = work.category;
    dialog.toggleAttribute('data-desk',work.series==='desks');
    dialog.dataset.kind = work.gallery ? 'photo' : 'film';
    dialog.toggleAttribute('data-tool',isTool(work));
    if (!dialog.open) {
      lastFocus = document.activeElement;
      dialog.showModal();
    }
    $('#sectionTitle').textContent = t(work.category);
    $('#detailCount').textContent = pad(subset.indexOf(work)+1) + ' / ' + pad(subset.length);
    const keys = work.category === 'ai' ? ['prevDesign','nextDesign'] : photos ? ['prevSet','nextSet'] : ['prev','next'];
    all('.change').forEach((el,n) => {
      el.hidden = subset.length < 2;
      el.querySelector('span').textContent = t(keys[n]);
      el.setAttribute('aria-label',t(keys[n]));
    });
    setTitle($('#projectTitle'),work);
    metadata($('#details'),work);
    if (work.id==='se') $('#details').append(node('span','',t('demo')));
    $('#note').textContent = local(work.note) || '';
    const stats=profile.bilibili[work.id];
    $('#filmStats').hidden = !stats;
    showStats($('#filmStats'),stats);
    $('#launch').hidden = !work.url;
    if (work.url) $('#launch').href = work.url;
    else $('#launch').removeAttribute('href');
    $('#flip').hidden = !work.gallery || work.gallery.length<2;
    $('.picker').hidden = isTool(work) && work.gallery.length<2;
    $('#prevPhoto').setAttribute('aria-label', t(isTool(work)?'prevScreen':'prevFrame'));
    $('#nextPhoto').setAttribute('aria-label', t(isTool(work)?'nextScreen':'nextFrame'));
    if (work.gallery) renderAlbum(work);
    else renderFilm(work);
    dialog.scrollTop = 0;
    animateIn($('.viewer'));
    document.title = local(work.title) + ' — ' + profile.name;
  }
  $('#close').onclick = () => dialog.classList.contains('enlarged') ? toggleZoom() : dialog.close();
  dialog.addEventListener('cancel', e => {
    if (dialog.classList.contains('enlarged')) { e.preventDefault(); toggleZoom() }
  });
  dialog.addEventListener('close', () => {
    if (location.hash.includes('/')) {
      if (history.state?.fromGallery) { restoreY = history.state.scroll; history.back() }
      else if (detail >= 0) history.replaceState(null,'',inIndex ? '#index' : '#'+routes[works[detail].category]);
    }
    releaseMedia();
    detail = -1;
    document.title = profile.name + ' — ' + t('site');
    lastFocus?.focus({preventScroll:true});
  });
  window.addEventListener('keydown', e => {
    if (e.altKey || e.ctrlKey || e.metaKey || e.target.matches('input,video')) return;
    if (!dialog.open) { if (e.key === 'Escape' && inIndex) location.hash = 'work'; return }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      e.preventDefault();
      const by = e.key === 'ArrowLeft' ? -1 : 1;
      if (works[detail].gallery?.length > 1 || dialog.classList.contains('enlarged')) choosePhoto(photoNumber + by);
      else advance(by);
    }
  });

  function renderText() {
    nearby?.disconnect();
    // Observe the whole row because some logos are cropped by their wrappers.
    if (nearby) nearby.observe($('.brand-row'));
    else all('.brand-row img[data-src]').forEach(reveal);
    loadNear(aboutPhoto,compact.matches ? fast(aboutPhoto.dataset.full,800) : aboutPhoto.dataset.full);
    document.documentElement.lang = lang ? 'en' : 'zh-CN';
    document.title = profile.name + ' — ' + t('site');
    $('#language span').textContent = lang ? '中文' : 'EN';
    $('#language').setAttribute('aria-label',lang ? '切换至中文' : 'Switch to English');
    all('[data-label]').forEach(el => el.setAttribute('aria-label',t(el.dataset.label)));
    all('[data-i]').forEach(el => el.textContent = t(el.dataset.i));
    aboutPhoto.alt = t('portraitAlt');
    aboutPhoto.parentElement.setAttribute('aria-label',t('zoom')+' · '+aboutPhoto.alt);
    all('[data-link]').forEach(el => el.href = profile.links[el.dataset.link]);
    all('.name').forEach(el => el.textContent = profile.name);
    $('#letters').toggleAttribute('hidden',profile.name !== 'YANGZ');
    stopPreview();
    renderPortfolio();
    renderCuts();
    if (inIndex) renderIndex();
  }
  $('#language').onclick = () => {
    lang = 1 - lang;
    try { localStorage.setItem('yangz-lang',lang ? 'en' : 'zh') } catch {}
    renderText();
  };
  const sections = [...all('#nav a')].map(a=>$(a.hash));
  function markNav() {
    const threshold = Math.min(innerHeight*.35,320);
    let selected=sections.filter(section => section.getBoundingClientRect().top<=threshold).at(-1);
    if (window.scrollY+innerHeight>=document.documentElement.scrollHeight-5) selected=$('#about');
    all('#nav a').forEach(a=>{
      if(!inIndex && a.hash==='#'+(selected?.id || 'films')) a.setAttribute('aria-current','location');
      else a.removeAttribute('aria-current');
    });
    $('.header').classList.toggle('scrolled',scrollY>12);
  }
  let updating=false;
  window.addEventListener('scroll',()=>{
    if (!updating) requestAnimationFrame(()=>{markNav();updating=false});
    updating=true;
  },{passive:true});
  function syncURL() {
    const [route,id] = location.hash.slice(1).split('/');
    const oldIndex = inIndex;
    if (oldIndex && route !== 'index') {
      all('#grid img[data-src]').forEach(img=>nearby?.unobserve(img));
      $('#grid').replaceChildren();
    }
    inIndex = route === 'index';
    $('#work').hidden=inIndex;
    $('#index').hidden=!inIndex;
    if (inIndex && !oldIndex) { renderIndex(); window.scrollTo(0,0) }
    const i = works.findIndex(w=>encodeURIComponent(w.id)===id);
    if (i >= 0 && !inIndex && route !== routes[works[i].category]) {
      history.replaceState(history.state,'','#'+routes[works[i].category]+'/'+id);
    }
    if (i >= 0) {
      if (!dialog.open && !history.state?.fromGallery) {
        const origin = routes[works[i].category];
        if (!inIndex) document.getElementById(origin).scrollIntoView({behavior:'instant'});
      }
      showProject(i,true);
    } else if (dialog.open) dialog.close();
    else if (restoreY !== null) {
      window.scrollTo({top:restoreY,behavior:'instant'});
      restoreY=null;
    } else if(oldIndex && !inIndex) {
      (document.getElementById(route) || $('#work')).scrollIntoView({behavior:'instant'});
    }
    markNav();
  }
  window.addEventListener('hashchange',syncURL);
  renderText();
  syncURL();
})();
