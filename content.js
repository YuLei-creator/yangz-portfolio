// 站点的作品顺序。每条字幕可以是单个字符串，也可以为 [中文, English]。
// 视频的镜头目录按原片秒数定位。照片的编号对应源文件，first 指定首图。
(() => {
  function film(id, title, type, duration, note, chapters, options = {}) {
    return {
      id, title, type, duration, note, category:'film', ...options,
      cover:'assets/stills/' + id + '-0.webp', preview:'assets/previews/' + id + '.mp4',
      chapters:chapters.map(([time, cn, en],i) => ({
        time, title:[cn,en], src:'assets/stills/' + id + '-' + (i+1) + '.webp'
      })),
      video:'assets/film/' + id + '.mp4',
      light:['outlet','ag1','court','days','pocket','rig'].includes(id) ? 'assets/mobile/'+id+'.mp4' : null,
      stream:['court','ag1','outlet'].includes(id) ? 'assets/film/' + id + '/stream.m3u8' : null
    }
  }
  function study(id, title, type, duration, note, chapters, options) {
    const work = film(id,title,type,duration,note,chapters,{category:'ai',layout:'study',...options});
    return {...work, preview:work.video, offline:'../offline/' + id + '.mp4'};
  }
  function desk(id, title, duration, note, colors) {
    const type = id === 'orbit' ? ['镜头动画','Camera animation'] : ['三维场景','3D scene'];
    return study(id,title,type,duration,note,[],{
      series:'desks',colors,credit:['Codex调用Blender + Tripo','Codex with Blender + Tripo']
    });
  }
  function tool(id, title, type, platform, summary, screens, url = '') {
    const gallery = screens.map(([name, label, description]) => ({
      src:'assets/design/' + name + '.webp', alt:label, description
    }));
    return {id,title,type,platform,summary,url,gallery,category:'ai',cover:gallery.at(-1).src};
  }
  function album(id,title,note,views,{first=1,focus='50% 32%'}={}) {
    const gallery=views.map((alt,i) => ({
      number:i+1,
      src:'assets/portraits/'+id+'-'+(i+1)+'.webp',
      cover:'assets/portraits/'+id+'-'+(i+1)+'s.webp',
      alt
    }));
    if (first > 1 && first <= gallery.length) gallery.unshift(...gallery.splice(first-1,1));
    return {id,title,note,focus,gallery,category:'photo',cover:gallery[0].cover,alt:gallery[0].alt,type:['人像摄影','Portraits']};
  }
  window.portfolio = {
    name:'YANGZ',
    links:{
      bili:'https://space.bilibili.com/285044195',
      red:'https://www.xiaohongshu.com/user/profile/64a307d6000000002a0343be'
    },
    // 百度网盘分享链接。folder 为整个合集，files 用下方的作品 ID 对应单片。
    pan:{folder:'https://pan.baidu.com/s/194igSzKJO_HoyM77LHTobg?pwd=cy3u',files:{}},
    // 小红书单条笔记，按作品 ID 对应，保留完整分享参数。
    xiaohongshu:{
      pocket:'https://www.xiaohongshu.com/discovery/item/690209d70000000007032eca?source=webshare&xhsshare=pc_web&xsec_token=AB3s-GHY681oo7wiGBM7FtWW9WnpjmidOU-WA0TKbzDqw=&xsec_source=pc_share',
      rig:'https://www.xiaohongshu.com/discovery/item/6964a060000000002203a3cb?source=webshare&xhsshare=pc_web&xsec_token=ABkfTyWA89UtN7z_barSYyNDj0ZMLrMk7XgHS3i0FgdEc=&xsec_source=pc_share',
      days:'https://www.xiaohongshu.com/discovery/item/68fa6cef0000000007030c3a?source=webshare&xhsshare=pc_web&xsec_token=ABch2xSJbwWcX9FwzJCQ5Q-2EEKz0zh8D4kHX-1N5QTTo=&xsec_source=pc_share'
    },
    // 这里是首页的编排顺序，未指定的新作品会追加在对应分区末尾。
    films:['outlet','pocket','rig','ag1','court','days'],
    design:['retro','tech','minimal','orbit','palette','transition','music','se'],
    portraits:['forest','october','jk','rail','christmas'],
    // B 站公开稿件数据，使用 stat.view 和 stat.reply。未核对的作品不填数字。
    statsDate:'2026-12-17',
    bilibili:{
      keynote:{bvid:'BV1w5t366Eru',views:125909,comments:359},
      driving:{bvid:'BV1tH7v6oESS',views:112205,comments:467},
      ag1:{bvid:'BV18MEv68ELv',views:31463,comments:23},
      liveAction:{bvid:'BV1ZoyWz4EMv',views:61056,comments:200},
      tim:{bvid:'BV1yiHpzkEWz',views:54308,comments:55},
      court:{bvid:'BV11DX7BdErE',views:61737,comments:34},
      outlet:{bvid:'BV1Xy8T6nEvg',views:1040357,comments:536}
    },
    // video 关联站内作品，其他封面点击放大。bili 指向上方对应的 B 站稿件。
    cuts:[
      {bili:'keynote',title:['当我用大学生的方式，打开苹果发布会？','What if college students ran an Apple keynote?']},
      {platform:'red',title:['比闪电分镜更好用？免费AI分镜软件来了！','Better than 闪电分镜? A free AI storyboarding tool is here!']},
      {bili:'driving',title:['学生的你...真的需要驾照吗？','Do you really need a driver’s license as a student?']},
      {video:'ag1',title:['新手挑战航拍大片？影翎Antigravity A1 趣味体验','Can a beginner shoot cinematic drone footage? Trying the Antigravity A1']},
      {bili:'liveAction',title:['100次机会！你会选择实拍还是AI？','100 chances! Would you choose live action or AI?']},
      {bili:'tim',title:['在大疆，问了Tim一个问题...','I asked Tim a question at DJI...']},
      {video:'court',title:['万元争夺赛！谁是真球王？「Xbot Go球场大挑战」','Who’s the real MVP? The ¥10,000 Xbot Go Sports Challenge']}
    ],
    works:[
      film('days',['献给永远热爱世界的我们','For the Love of This World'],['日系混剪','Film edit'],'02:02',
        ['从深水里的气泡，到两个人在海边举起手。','From bubbles in deep water to two figures lifting their arms by the sea.'],
        [[0,'水下','Underwater'],[32,'夜樱','Cherry blossoms'],[60,'沿海岸走','On the shore'],[86,'迎着风','Into the wind']]),
      album('christmas',['圣诞来信','Christmas Letters'],
        ['红白条纹、毛绒熊和窗边的暖光。','Red and white stripes, a teddy bear and warm window light.'],
        [['圣诞帽下的侧脸','Profile framed by a Santa hat'],['坐在圣诞树之间','Seated between Christmas trees'],['抱着小熊看向镜头','Holding a teddy bear'],['伏在窗边','Resting at the window'],['低头看着手心','Looking down at her hands'],['靠着毛绒熊','Leaning against the teddy bear'],['坐在毯子上','Sitting on a blanket'],['窗边的侧影','Window portrait'],['伸出手心','An outstretched hand'],['低头抱着小熊','Looking down at a bear'],['灯串下的肖像','Under strings of lights']],{first:2,focus:'50% 42%'}),
      film('pocket',['当我把 Pocket 3 换成 Action 5 Pro','From Pocket 3 to Action 5 Pro'],['运动短片','Sports short'],'00:27',
        ['球从镜头前滚过。下一秒，视角跟着人冲进了球场。','A ball rolls past the lens. Then we follow the players onto the court.'],
        [[0,'球场开局','Opening'],[7,'运球','Dribble'],[14,'第一视角','Point of view'],[23,'篮下仰拍','Under the rim']],{ratio:'4/3'}),
      album('rail',['铁轨情绪','Between the Rails'],
        ['蓝色围巾、透明伞和一排白色立柱。','A blue scarf, a clear umbrella and a row of white columns.'],
        [['铁轨边翻开书页','Open pages beside the tracks'],['透明伞下的近景','A close-up under a clear umbrella'],['草丛边的透明伞','An umbrella in the grass'],['坐在白色立柱旁','Seated beside white columns'],['轨道中间的仰卧人像','Reclining portrait between the rails']],{first:5,focus:'76% 46%'}),
      film('ag1',['影翎 AG1 新手体验','First Flight with AG1'],['器材体验','Field test'],'08:42',
        ['戴上眼镜，从地面看向空中，再把城市收进一颗小行星。','From ground level to a miniature planet through a pair of flight goggles.'],
        [[0,'初次上手','First impressions'],[50.5,'全景飞行','Panorama'],[156,'操控体验','Flight controls'],[259,'空中视角','From above'],[393,'素材与剪辑','Editing']]),
      album('october',['万圣夜','All Hallows’ Eve'],
        ['一盏南瓜灯，一束红玫瑰。','A glowing pumpkin and a handful of red roses.'],
        [['玫瑰前的眼神特写','Close-up behind red roses'],['捧着南瓜灯','Holding a pumpkin lantern'],['下巴抵着小熊','Resting her chin on a bear'],['幕布前的尖顶帽','A pointed hat against a drape'],['玫瑰和暗红色前景','Roses framed by red'],['脸颊贴着小熊','Cheek against a bear'],['灰色幕布前的玫瑰','Roses against grey'],['手中的小灯','A lantern in hand'],['烛光里的红玫瑰','Roses in candlelight']]),
      film('rig',['斯莫格街拍套件体验','SmallRig Street Kit'],['器材体验','Field test'],'01:22',
        ['给运动相机装上握柄，再带它走进街巷。','A grip turns an action camera into a companion for the street.'],
        [[0,'运动相机','Action camera'],[12,'装上套件','The rig'],[30,'接口与握柄','Mounts and grip'],[60,'街拍样片','Street footage']]),
      film('court',['Xbot Go 球场大挑战','Xbot Go Sports Challenge'],['运动挑战','Sports challenge'],'15:14',
        ['从足球场到篮球馆，最后一轮换上羽毛球拍。','From the football pitch to the basketball court, with badminton to finish.'],
        [[0,'比赛规则','The challenge'],[52,'足球','Football'],[444,'篮球','Basketball'],[661,'羽毛球','Badminton'],[831,'赛果揭晓','Results']]),
      film('outlet',['在一座城市里，插座到底有多难找？','How Hard Is It to Find an Outlet in the City?'],['综艺挑战','Variety challenge'],'14:32',
        ['两块充电宝，一块没电，一块满电。一组满城找插座，另一组给路人充电。充满和用完，哪边更快？','One team hunts for outlets to fill an empty power bank. The other has a full one and needs to give its charge away. Who will finish first?'],
        [[0,'挑战规则','The rules'],[50,'两组出发','Two teams set off'],[194,'便利店找插座','The convenience store'],[462,'中场汇报','Halfway check-in'],[642,'转战图书馆','At the library'],[780,'两组会合','The final tally']]),
      album('jk',['放学以后','After School'],
        ['小店门口停一会儿，再去草坡上荡秋千。','A pause outside the shop, then a swing on the hillside.'],
        [['林间回眸','A glance back among the trees'],['站在小店门口','Outside a small shop'],['门边侧影','Profile at the doorway'],['草坡上的秋千','A swing on a hillside'],['秋千上的侧脸','In profile on the swing']]),
      desk('retro',['复古风','Retro'],'00:06',
        ['一台米白色的老电脑，旁边摆着收音机和胶片相机。窗边的光斜斜地照在唱片海报上。','Light falls across the record posters above a cream computer, a radio and a film camera.'],
        ['#97432a','#dfc6a0','#476153']),
      desk('tech',['科技风','Tech'],'00:08',
        ['上下两块屏幕照亮了黑色桌面，靠墙的小灯留了一点暖光。','Two stacked screens light the black desk. A small lamp casts a warm glow on the wall.'],
        ['#242831','#64717f','#c4cdd6']),
      desk('minimal',['极简风','Minimal'],'00:08',
        ['把键盘和触控板留在桌面中央，让视线落在屏幕里的那块橙色上。','A keyboard and trackpad sit in the middle of the desk, just below a splash of orange on the screen.'],
        ['#716860','#d7cfc0','#ca772f']),
      desk('orbit',['运镜展示','Camera Move'],'00:12',
        ['镜头掠过掌机和电话，绕到胶片相机正面，再慢慢拉远，露出整张书桌。','The camera glides past a handheld console and a telephone, circles the film camera and pulls back to reveal the desk.']),
      study('palette',['配色设计介绍','Color in UI Design'],['界面动效','UI motion'],'00:25',
        ['两个界面并排放，改一改按钮的颜色，看看你会先注意到哪一个。','Two versions of the same screen sit side by side. As the button colors change, which one catches your eye first?'],
        [[0,'开机','Power on'],[1.5,'界面对比','Side by side'],[8,'按钮配色','Button colors'],[19.6,'图标动效','Icons in motion']]),
      film('transition',['新的创作……','New Creations…'],['AI 动态设计','AI motion design'],'00:25',
        ['从一只蝴蝶开始，让手绘线条、镜头和文字轮流接住画面。','A butterfly leads into a sequence of linework, cameras and moving type.'],
        [[0,'手绘开场','Illustration'],[3.4,'蝶翼','Butterfly'],[6.5,'器材变换','Objects in motion'],[16.6,'文字收尾','Closing type']],{category:'ai'}),
      tool('music','Music Rename Desk',['音乐文件整理','Music file management'],'Web',
        ['识别歌单截图，批量重命名音乐文件。','Rename music files in batches from a playlist screenshot.'],
        [['music',['重命名预览','Rename preview'],
          ['把歌单截图拖进网页，识别歌名和作者。对照原文件逐项检查，确认后再批量改名。','Drop in a playlist screenshot to identify titles and artists. Review the matches next to the original filenames before renaming the batch.']]],
        'https://musicrename.netlify.app/'),
      tool('se','SE LIBRARY',['音效检索与动效配音','Sound design'],'macOS',
        ['用一句话找音效，跟着画面给动作配音。','Find sounds by description and sync them to motion.'],
        [['se-library',['音效库','Sound library'],
            ['试着搜「纸张掠过，尾音短一点」。从本地音效库里挑出合适的声音，点波形试听，再截取需要的那一段。','Try “paper swishing past, with a short tail.” Search a local library, audition a sound on its waveform and trim the part you need.']],
          ['se-motion',['动效配音台','Motion editor'],
            ['用《新的创作……》演示配音。给镜头推进、文字入场分别标记落点，跟画面一起试听，再把音轨送进达芬奇。','This example uses New Creations. Mark the camera push and type entrance, audition the cues against the picture, then send the track to DaVinci Resolve.']]]),
      album('forest',['林间初夏','Early Summer'],
        ['光穿过树叶，落在发梢和草帽边缘。','Light filters through the leaves and catches the brim of a straw hat.'],
        [['树影下的逆光侧脸','Backlit portrait under the trees'],['草帽遮住半张脸','Peering over a straw hat'],['手扶帽檐','A hand on the brim'],['草帽下的近景','Close-up under the straw hat'],['拿调色盘的女孩','Holding a paint palette'],['发辫与树影','Braids and shade'],['抱着草帽回头','Looking back, hat in hand'],['对着阳光抬头','Looking up into the sun']],{first:7,focus:'50% 30%'})
    ]
  };
})();
