// 小满的衣柜 · Client 侧（单文件，运行时 require('react')，不需要打包）
window.__ModuleLoader__.load({
  id: 'dsh-xiaoman-wardrobe',
  factory(require) {
    const React = require('react');
    const h = React.createElement;
    const { useState, useEffect, useMemo, useRef, useCallback } = React;

    const PANEL_ID = 'xiaoman-wardrobe';
    const NS = 'xiaoman-wardrobe';
    const ROUTE = '/xiaoman-wardrobe';
    const ZH = {
      'panel.title': '小满的衣柜',
    'hero.eyebrow': 'WARDROBE',
    'hero.titleDefault': '我的衣柜',
    'hero.titleNamed': '{name}的衣柜',
    'hero.subtitle': '今晚想穿哪一件？翻开衣柜慢慢挑。',
    'hero.today': '今天穿：',
    'hero.todayNamed': '{name}今天穿：',
    'hero.none': '还没挑好',
    'hero.add': '添一件',
    'owner.label': '谁的衣柜',
    'owner.defaultName': '我',
    'owner.manage': '管理主人',
    'owner.dialogTitle': '衣柜里的主人',
    'owner.dialogSub': '可以给衣柜加几位主人，各自记各自今天穿什么。',
    'owner.namePh': '名字（留空就显示「我」）',
    'owner.add': '添加',
    'owner.rename': '保存名字',
    'owner.remove': '删除',
    'owner.hint': '删除主人前，要先把名下的衣服清空或搬走。',
    'owner.empty': '还没有主人，先加一位。',
    'owner.toastAdded': '加了一位主人',
    'owner.toastRenamed': '名字改好了',
    'owner.toastRemoved': '这位主人删掉了',
      'edit.owner': '属于谁',
      'filters.all': '全部',
      'search.placeholder': '找找看…「夜航」「睡衣」「橘猫」',
      'search.clear': '清空搜索',
      'grid.count': '共 {shown} / {total} 套',
      'grid.footnote': '网格只加载 480px 小缩略图，点开才看大图。',
      'empty.title': '这一格空空的…',
      'empty.body': '没找到符合条件的衣服。换个词，或者切回「全部」看看。',
      'empty.reset': '看全部衣服',
      'empty.first.title': '衣柜还是空的',
      'empty.first.body': '先添第一套吧：填一个名字，再挑一张本机已有的成图；参考图和提示词都可以以后补。',
      'empty.first.action': '＋ 添第一套',
      'loading': '正在打开衣柜…',
      'error.title': '衣柜暂时打不开',
      'error.retry': '再试一次',
      'card.current': '今天穿',
      'detail.close': '关闭',
      'detail.edit': '编辑',
      'detail.openOriginal': '原图 ↗',
      'detail.traits': '画图设定（当前提示词）',
      'detail.traitsHint': '这几枚标签说的是现在画画的要求，不是对历史成图的标注——旧图可能还是当初的造型。',
      'detail.tags': '标签',
      'detail.ears': '耳鳍',
      'detail.ears.none': '不画，普通人类耳朵',
      'detail.ears.old': '原稿要求鳍耳（旧版）',
      'detail.tail': '尾巴',
      'detail.tail.none': '不画',
      'detail.tail.optional': '可选，画不好就省',
      'detail.tail.present': '出镜',
      'detail.prompt': '提示词',
      'detail.refs': '参考图（{n}）',
      'detail.noRefs': '这套没有参考图。',
      'detail.refCap': '参考图 {n}',
      'detail.refHint': '点击参考图看大图',
      'detail.source': '出处',
      'detail.notes': '整理备注',
      'detail.setCurrent': '设为当前穿着',
      'detail.currentBtn': '今天正穿着这套 ✓',
      'detail.setting': '正在换上…',
      'detail.genPrompt': '生成画这套的提示词',
      'detail.missing': '这套衣服已经不在衣柜里了。',
      'prompt.eyebrow': 'SEEDREAM · 提示词',
      'prompt.heading': '{name} · 画这套的提示词',
      'prompt.sub': '给火山方舟 seedream 用的中文自然语言提示词，复制走就能画。',
      'prompt.tabCurrent': '当前版',
      'prompt.tabOriginal': '写真脚本原稿',
      'prompt.model': '模型',
      'prompt.size': '尺寸',
      'prompt.refs': '参考图 {n} 张',
      'prompt.copy': '复制提示词',
      'prompt.copyOriginal': '复制原稿（旧版）',
      'prompt.copied': '已复制 ✓',
      'prompt.copiedOriginal': '已复制原稿 ✓',
      'prompt.copyFail': '复制失败，请手动全选',
      'prompt.originalWarn': '这是写真脚本里的旧稿，可能还要求画鳍耳或旧发型，只供对照。想按现在的设定画，请切回「当前版」。',
      'prompt.artWarn': '成图和参考图是已有素材，可能仍带旧版造型；新生成以这份当前版提示词为准。',
      'prompt.close': '关闭',
      'prompt.loading': '正在取提示词…',
      'prompt.noOriginal': '这套没有单独保留的旧原稿。',
      'prompt.empty': '这套还没有提示词，点「编辑」补上吧。',
      'edit.addTitle': '添一件新衣服',
      'edit.editTitle': '编辑这套衣服',
      'edit.editEyebrow': '修改衣服',
      'edit.sub': '成图和参考图填这台电脑上的文件路径，保存时会顺手生成长边 480 的缩略图。',
      'edit.name': '衣服名',
      'edit.namePh': '比如：月下散步',
      'edit.category': '分类',
      'edit.categoryPh': '日常 / 睡衣 / 季节装…',
      'edit.occasion': '场合',
      'edit.occasionPh': '比如：傍晚的海边',
      'edit.description': '描述',
      'edit.descriptionPh': '这套长什么样、去哪里穿、有什么小细节…',
      'edit.prompt': '提示词（seedream 用）',
      'edit.promptPh': '中文自然语言描述，比如：画一张…',
      'edit.image': '成图路径',
      'edit.imagePh': 'E:/.../draw/manman_xxx.jpg',
      'edit.refs': '参考图路径（一行一张，可留空）',
      'edit.refsPh': 'E:/AI/refs/xiaoman-sheet.jpg',
      'edit.tags': '标签（逗号或空格分开）',
      'edit.tagsPh': '定稿 日常 秋天',
      'edit.ears': '带耳鳍（旧版造型；默认不勾，按普通人类耳朵画）',
      'edit.tail': '尾巴',
      'edit.tail.none': '不画 / 没有',
      'edit.tail.optional': '可选，画不好可以省',
      'edit.tail.present': '出镜',
      'edit.save': '保存',
      'edit.saving': '正在收进衣柜…',
      'edit.cancel': '取消',
      'edit.required': '衣服名和成图路径要填好。',
      'edit.hint': '成图和参考图都填本机已有的图片路径，参考图可以留空；没装 Python/Pillow 也能保存，只是不会自动生成缩略图。',
      'edit.newTitle': '新衣服',
      'toast.current': '换好了，今天穿：{name}',
      'toast.saved': '收进衣柜了：{name}',
      'toast.updated': '改好了：{name}',
      'toast.warnSaved': '已保存，但{warning}',
      'image.alt': '{name} 成图',
      'ref.alt': '{name} 参考图 {n}',
      'crash.title': '衣柜面板打了个结…',
      'crash.retry': '重新打开',
    };
    const EN = {
      'panel.title': "Xiaoman's Wardrobe",
    'hero.eyebrow': 'WARDROBE',
    'hero.titleDefault': 'My Wardrobe',
    'hero.titleNamed': "{name}'s Wardrobe",
    'hero.subtitle': 'What shall we wear tonight? Take your time.',
    'hero.today': 'Wearing today: ',
    'hero.todayNamed': '{name} wears today: ',
    'hero.none': 'Not picked yet',
    'hero.add': 'Add look',
    'owner.label': 'Whose wardrobe',
    'owner.defaultName': 'Me',
    'owner.manage': 'Manage owners',
    'owner.dialogTitle': 'Wardrobe owners',
    'owner.dialogSub': 'Add a few people; each one remembers what they are wearing today.',
    'owner.namePh': 'Name (leave empty to show “Me”)',
    'owner.add': 'Add',
    'owner.rename': 'Save name',
    'owner.remove': 'Remove',
    'owner.hint': 'Before removing an owner, empty their looks or move them to someone else.',
    'owner.empty': 'No owner yet — add one first.',
    'owner.toastAdded': 'Owner added',
    'owner.toastRenamed': 'Name saved',
    'owner.toastRemoved': 'Owner removed',
      'edit.owner': 'Belongs to',
      'filters.all': 'All',
      'search.placeholder': 'Search… "night", "pajama", "cat"',
      'search.clear': 'Clear search',
      'grid.count': '{shown} of {total} looks',
      'grid.footnote': 'The grid loads 480px thumbnails only; open a look for full art.',
      'empty.title': 'Nothing on this rail…',
      'empty.body': 'No outfit matches. Try another word or go back to All.',
      'empty.reset': 'Show all looks',
      'empty.first.title': 'The wardrobe is empty',
      'empty.first.body': 'Add the first look: give it a name and point to an existing local image. References and a prompt can wait.',
      'empty.first.action': '+ Add first look',
      'loading': 'Opening the wardrobe…',
      'error.title': 'The wardrobe will not open right now',
      'error.retry': 'Try again',
      'card.current': 'Today',
      'detail.close': 'Close',
      'detail.edit': 'Edit',
      'detail.openOriginal': 'Original ↗',
      'detail.traits': 'Drawing spec (current prompt)',
      'detail.traitsHint': 'These pills describe what to draw now, not labels for the historical artwork, which may still show the old look.',
      'detail.tags': 'Tags',
      'detail.ears': 'Ear fins',
      'detail.ears.none': 'Not drawn; ordinary human ears',
      'detail.ears.old': 'Fin ears required (legacy draft)',
      'detail.tail': 'Tail',
      'detail.tail.none': 'Not drawn',
      'detail.tail.optional': 'Optional; omit if hard to draw',
      'detail.tail.present': 'Visible',
      'detail.prompt': 'Prompt',
      'detail.refs': 'References ({n})',
      'detail.noRefs': 'No references for this look.',
      'detail.refCap': 'Reference {n}',
      'detail.refHint': 'Click a reference to enlarge',
      'detail.source': 'Source',
      'detail.notes': 'Editor note',
      'detail.setCurrent': 'Wear this today',
      'detail.currentBtn': "Wearing this today ✓",
      'detail.setting': 'Changing…',
      'detail.genPrompt': 'Render draw prompt',
      'detail.missing': 'This outfit is no longer in the wardrobe.',
      'prompt.eyebrow': 'SEEDREAM · PROMPT',
      'prompt.heading': '{name} · draw prompt',
      'prompt.sub': 'Chinese natural-language prompt for Volcengine Ark Seedream. Copy and draw.',
      'prompt.tabCurrent': 'Current',
      'prompt.tabOriginal': 'Original script draft',
      'prompt.model': 'Model',
      'prompt.size': 'Size',
      'prompt.refs': '{n} reference(s)',
      'prompt.copy': 'Copy prompt',
      'prompt.copyOriginal': 'Copy legacy draft',
      'prompt.copied': 'Copied ✓',
      'prompt.copiedOriginal': 'Legacy draft copied ✓',
      'prompt.copyFail': 'Copy failed; select manually',
      'prompt.originalWarn': 'This is the old script draft. It may still ask for fin ears or the old hairstyle; for reference only. Switch back to Current to draw with today’s canon.',
      'prompt.artWarn': 'The artwork and references are existing assets and may show the old look. New generations follow this Current prompt.',
      'prompt.close': 'Close',
      'prompt.loading': 'Fetching prompt…',
      'prompt.noOriginal': 'No separate legacy draft is stored for this look.',
      'prompt.empty': 'No prompt yet. Use Edit to add one.',
      'edit.addTitle': 'Add a new outfit',
      'edit.editTitle': 'Edit this outfit',
      'edit.editEyebrow': 'EDIT OUTFIT',
      'edit.sub': 'Give local file paths for the art and references. Saving also builds a 480px thumbnail.',
      'edit.name': 'Name',
      'edit.namePh': 'e.g. Moonlit walk',
      'edit.category': 'Category',
      'edit.categoryPh': 'daily / pajama / seasonal…',
      'edit.occasion': 'Occasion',
      'edit.occasionPh': 'e.g. seaside at dusk',
      'edit.description': 'Description',
      'edit.descriptionPh': 'How it looks, where to wear it, little details…',
      'edit.prompt': 'Prompt (for Seedream)',
      'edit.promptPh': 'Chinese natural-language description…',
      'edit.image': 'Art file path',
      'edit.imagePh': 'E:/.../draw/manman_xxx.jpg',
      'edit.refs': 'Reference paths (one per line, optional)',
      'edit.refsPh': 'E:/AI/refs/xiaoman-sheet.jpg',
      'edit.tags': 'Tags (comma or space separated)',
      'edit.tagsPh': 'final daily autumn',
      'edit.ears': 'Fin ears (legacy look; leave unchecked for ordinary human ears)',
      'edit.tail': 'Tail',
      'edit.tail.none': 'Not drawn / none',
      'edit.tail.optional': 'Optional; may be omitted',
      'edit.tail.present': 'Visible',
      'edit.save': 'Save',
      'edit.saving': 'Putting it away…',
      'edit.cancel': 'Cancel',
      'edit.required': 'Name and art path are required.',
      'edit.hint': 'Use existing local image paths for the art and references; references are optional. Saving works without Python/Pillow — you just will not get an automatic thumbnail.',
      'edit.newTitle': 'New outfit',
      'toast.current': 'Changed. Wearing today: {name}',
      'toast.saved': 'Added to the wardrobe: {name}',
      'toast.updated': 'Saved changes: {name}',
      'toast.warnSaved': 'Saved, but {warning}',
      'image.alt': '{name} artwork',
      'ref.alt': '{name} reference {n}',
      'crash.title': 'The wardrobe got its sleeves tangled…',
      'crash.retry': 'Reopen',
    };

    function translate(lang, key, params) {
      const dict = lang === 'en' ? EN : ZH;
      let s = dict[key] !== undefined ? dict[key] : (ZH[key] !== undefined ? ZH[key] : key);
      if (params) for (const k of Object.keys(params)) s = s.replace(new RegExp('\\{' + k + '\\}', 'g'), String(params[k]));
      return s;
    }
    function readLocale(ctx) {
      try {
        const snap = ctx.locale.getLocale();
        const id = typeof snap === 'string' ? snap : (snap && (snap.id || snap.locale || snap.lang || snap.value)) || 'zh';
        return String(id).toLowerCase().startsWith('en') ? 'en' : 'zh';
      } catch { return 'zh'; }
    }
    const enc = encodeURIComponent;
    const thumbUrl = (it) => `${ROUTE}/media/thumb/${enc(it.id)}?v=${enc(it.updatedAt || '')}`;
    const fullUrl = (it) => `${ROUTE}/media/full/${enc(it.id)}?v=${enc(it.updatedAt || '')}`;
    const refUrl = (it, i) => `${ROUTE}/media/ref/${enc(it.id)}/${i + 1}?v=${enc(it.updatedAt || '')}`;

    async function copyToClipboard(text) {
      try {
        if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(text); return true; }
      } catch { /* 换兜底方案 */ }
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', '');
        ta.style.position = 'fixed'; ta.style.left = '-9999px'; ta.style.top = '0';
        document.body.appendChild(ta); ta.focus(); ta.select();
        const ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch { return false; }
    }

    const CSS = `
.xmw-root{position:relative;flex:1 1 auto;min-height:0;height:100%;display:flex;flex-direction:column;overflow:hidden;background:var(--dsw-alias-bg-base);color:var(--dsw-alias-label-primary);font-family:"Segoe UI Variable Text","Segoe UI","PingFang SC","Microsoft YaHei",system-ui,sans-serif;font-size:14px;line-height:1.5;-webkit-font-smoothing:antialiased}
.xmw-root *{box-sizing:border-box}
.xmw-root button:focus-visible,.xmw-root a:focus-visible,.xmw-root input:focus-visible,.xmw-root textarea:focus-visible,.xmw-root select:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.xmw-hero{position:relative;flex:none;padding:26px 32px 22px;display:flex;align-items:flex-end;justify-content:space-between;gap:18px;flex-wrap:wrap;border-bottom:1px solid var(--dsw-alias-border-subtle);background:radial-gradient(110% 180% at 100% 0%, color-mix(in srgb,var(--dsw-alias-brand-primary) 26%,transparent) 0%, transparent 58%),radial-gradient(80% 150% at 0% 100%, color-mix(in srgb,var(--dsw-alias-brand-primary) 11%,transparent) 0%, transparent 60%),linear-gradient(135deg, color-mix(in srgb,var(--dsw-alias-brand-primary) 7%,var(--dsw-alias-bg-base)), var(--dsw-alias-bg-base) 72%);overflow:hidden}
.xmw-hero::after{content:"";position:absolute;right:120px;top:-64px;width:210px;height:210px;border-radius:50%;border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,transparent);box-shadow:0 0 0 26px color-mix(in srgb,var(--dsw-alias-brand-primary) 5%,transparent),0 0 0 54px color-mix(in srgb,var(--dsw-alias-brand-primary) 3%,transparent);opacity:.7;pointer-events:none}
.xmw-brand{position:relative;z-index:1;min-width:0}
.xmw-eyebrow{display:flex;align-items:center;gap:8px;font-size:11px;font-weight:700;letter-spacing:3px;color:var(--dsw-alias-brand-primary)}
.xmw-star{font-size:12px;letter-spacing:0}
.xmw-title{margin:7px 0 6px;font-size:32px;line-height:1.15;font-weight:800;letter-spacing:.6px;color:var(--dsw-alias-label-primary)}
.xmw-sub{margin:0;font-size:13.5px;color:var(--dsw-alias-label-secondary)}
.xmw-hero-actions{position:relative;z-index:1;display:flex;align-items:center;gap:12px;flex-wrap:wrap;max-width:100%}
.xmw-today{display:flex;align-items:center;gap:10px;padding:6px 16px 6px 6px;min-height:56px;max-width:100%;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 84%,transparent);border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 24%,var(--dsw-alias-border-subtle));box-shadow:0 6px 20px rgba(0,0,0,.08);backdrop-filter:blur(8px)}
.xmw-today-thumb{width:42px;height:42px;border-radius:50%;object-fit:cover;object-position:center 18%;flex:none;border:2px solid color-mix(in srgb,var(--dsw-alias-bg-base) 78%,transparent);background:var(--dsw-alias-bg-layer-2);box-shadow:0 2px 6px rgba(0,0,0,.16)}
.xmw-today-dot{width:42px;height:42px;border-radius:50%;flex:none;display:flex;align-items:center;justify-content:center;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,var(--dsw-alias-bg-layer-2));color:var(--dsw-alias-brand-primary);font-size:18px}
.xmw-today-text{display:flex;flex-direction:column;line-height:1.32;min-width:0;padding-right:4px}
.xmw-today-label{font-size:11.5px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.xmw-today-name{font-size:14.5px;font-weight:700;color:var(--dsw-alias-label-primary);max-width:220px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.xmw-btn-add{height:44px;padding:0 20px;border-radius:999px;border:1px solid rgba(160,196,255,.32);background:linear-gradient(135deg,#3d68c2,#254484);color:#fff;font:inherit;font-weight:700;font-size:14px;cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;box-shadow:0 8px 22px rgba(18,34,74,.45);transition:transform .16s ease,filter .16s ease}
.xmw-btn-add:hover{transform:translateY(-1px);filter:brightness(1.06)}
.xmw-btn-add:active{transform:translateY(0)}
.xmw-owners{flex:none;display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding:14px 32px 0}
.xmw-owners-label{font-size:12px;font-weight:700;letter-spacing:1px;color:var(--dsw-alias-label-secondary);margin-right:2px}
.xmw-owner-btn{height:38px;padding:0 14px 0 12px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:8px;transition:background .16s ease,color .16s ease,border-color .16s ease,transform .16s ease,box-shadow .16s ease}
.xmw-owner-btn:hover{background:var(--dsw-alias-bg-hover);color:var(--dsw-alias-label-primary);transform:translateY(-1px)}
.xmw-owner-btn.is-active,.xmw-owner-btn.is-active:hover{background:linear-gradient(135deg,#3d68c2,#254484);border-color:rgba(160,196,255,.38);color:#fff;box-shadow:0 6px 16px rgba(18,34,74,.42);transform:none}
.xmw-owner-dot{font-size:13px;line-height:1}
.xmw-owner-count{font-size:11.5px;font-weight:700;padding:1px 7px;border-radius:999px;background:rgba(127,145,180,.18);opacity:.9}
.xmw-owner-btn.is-active .xmw-owner-count{background:rgba(255,255,255,.2)}
.xmw-owner-manage{color:var(--dsw-alias-label-secondary)}
.xmw-owner-manage:hover{color:var(--dsw-alias-label-primary)}
.xmw-ownerrows{display:flex;flex-direction:column;gap:8px}
.xmw-ownerrow{display:grid;grid-template-columns:minmax(0,1fr) auto auto auto;align-items:center;gap:8px;padding:8px 10px;border-radius:12px;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-subtle)}
.xmw-ownerrow .xmw-input{height:36px}
.xmw-ownercount{font-size:11.5px;font-weight:700;padding:1px 8px;border-radius:999px;background:rgba(127,145,180,.18);color:var(--dsw-alias-label-secondary)}
.xmw-owneradd{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:8px;margin-top:12px}
.xmw-owneradd .xmw-input{height:38px}
.xmw-toolbar{flex:none;display:flex;align-items:center;justify-content:space-between;gap:12px 16px;padding:16px 32px 12px;flex-wrap:wrap}
.xmw-chips{display:flex;gap:8px;flex-wrap:wrap;align-items:center;min-width:0}
.xmw-chip{height:34px;padding:0 14px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:7px;transition:background .16s ease,color .16s ease,border-color .16s ease,transform .16s ease;white-space:nowrap}
.xmw-chip:hover{background:var(--dsw-alias-bg-hover);color:var(--dsw-alias-label-primary)}
.xmw-chip.is-active,.xmw-chip.is-active:hover{background:linear-gradient(135deg,#3d68c2,#254484);border-color:rgba(160,196,255,.38);color:#fff;box-shadow:0 4px 12px rgba(18,34,74,.42)}
.xmw-chip-count{font-size:11.5px;font-weight:600;opacity:.72}
.xmw-search{position:relative;display:flex;align-items:center;flex:0 1 280px;min-width:210px}
.xmw-search-ico{position:absolute;left:12px;color:var(--dsw-alias-label-secondary);pointer-events:none}
.xmw-search-input{width:100%;height:36px;padding:0 34px 0 36px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:13px;outline:none;transition:border-color .16s ease,box-shadow .16s ease}
.xmw-search-input::placeholder{color:var(--dsw-alias-label-secondary);opacity:.78}
.xmw-search-input:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 15%,transparent)}
.xmw-search-clear{position:absolute;right:6px;width:24px;height:24px;border-radius:50%;border:none;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:13px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
.xmw-search-clear:hover{background:var(--dsw-alias-bg-hover);color:var(--dsw-alias-label-primary)}
.xmw-main{flex:1 1 auto;min-height:0;overflow-y:auto;overflow-x:hidden;padding:6px 32px 40px}
.xmw-main::-webkit-scrollbar,.xmw-detail-info::-webkit-scrollbar,.xmw-dialog-body::-webkit-scrollbar,.xmw-prompt-text::-webkit-scrollbar{width:10px}
.xmw-main::-webkit-scrollbar-thumb,.xmw-detail-info::-webkit-scrollbar-thumb,.xmw-dialog-body::-webkit-scrollbar-thumb,.xmw-prompt-text::-webkit-scrollbar-thumb{background:var(--dsw-alias-border-l1);border-radius:999px;border:3px solid transparent;background-clip:content-box}
.xmw-count{display:flex;align-items:center;justify-content:space-between;gap:10px 16px;flex-wrap:wrap;margin:4px 2px 14px;font-size:12.5px;color:var(--dsw-alias-label-secondary)}
.xmw-footnote{font-size:11.5px;opacity:.85}
.xmw-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(176px,1fr));gap:20px 18px;align-items:start}
.xmw-card-hit{display:flex;flex-direction:column;width:100%;padding:0;border:1px solid var(--dsw-alias-border-subtle);border-radius:20px;background:var(--dsw-alias-bg-layer-1);color:inherit;font:inherit;text-align:left;cursor:pointer;overflow:hidden;transition:transform .22s cubic-bezier(.2,.7,.2,1),box-shadow .22s ease,border-color .22s ease;box-shadow:0 2px 10px rgba(0,0,0,.04)}
.xmw-card-hit:hover{transform:translateY(-4px);box-shadow:0 18px 34px -12px rgba(0,0,0,.32);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 40%,var(--dsw-alias-border-subtle))}
.xmw-thumb{position:relative;width:100%;aspect-ratio:3/4;background:var(--dsw-alias-bg-layer-2);overflow:hidden}
.xmw-thumb img{width:100%;height:100%;object-fit:cover;object-position:center 20%;display:block;transition:transform .5s cubic-bezier(.2,.7,.2,1)}
.xmw-card-hit:hover .xmw-thumb img{transform:scale(1.045)}
.xmw-badge{position:absolute;left:10px;top:10px;z-index:2;padding:4px 9px;border-radius:999px;font-size:11.5px;font-weight:700;letter-spacing:.3px;color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-bg-base) 80%,transparent);backdrop-filter:blur(8px);border:1px solid color-mix(in srgb,var(--dsw-alias-border-l1) 70%,transparent);box-shadow:0 2px 8px rgba(0,0,0,.12)}
.xmw-nowtag{position:absolute;right:10px;top:10px;z-index:2;padding:4px 10px;border-radius:999px;font-size:11.5px;font-weight:700;color:#fff;background:linear-gradient(135deg,#3d68c2,#254484);box-shadow:0 3px 10px rgba(18,34,74,.42);display:inline-flex;align-items:center;gap:4px}
.xmw-card-body{padding:12px 14px 14px;display:flex;flex-direction:column;gap:5px;min-width:0;flex:1}
.xmw-card-name{margin:0;font-size:15.5px;font-weight:700;line-height:1.35;color:var(--dsw-alias-label-primary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.xmw-card-occ{margin:0;font-size:12px;line-height:1.45;color:var(--dsw-alias-label-secondary);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.xmw-card-tags{display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;min-height:20px}
.xmw-minitag{font-size:11px;line-height:1.5;padding:2px 7px;border-radius:6px;background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-secondary);white-space:nowrap;max-width:112px;overflow:hidden;text-overflow:ellipsis}
.xmw-skel{border-radius:20px;border:1px solid var(--dsw-alias-border-subtle);background:var(--dsw-alias-bg-layer-1);overflow:hidden}
.xmw-skel-thumb{aspect-ratio:3/4;background:linear-gradient(100deg,var(--dsw-alias-bg-layer-2) 30%,var(--dsw-alias-bg-hover) 50%,var(--dsw-alias-bg-layer-2) 70%);background-size:200% 100%;animation:xmw-shimmer 1.4s linear infinite}
.xmw-skel-line{height:12px;border-radius:6px;background:var(--dsw-alias-bg-layer-2);margin:12px 14px 0}
.xmw-skel-line.is-short{width:55%;margin-bottom:16px}
@keyframes xmw-shimmer{to{background-position:-200% 0}}
.xmw-loadingline{display:flex;align-items:center;gap:10px;padding:26px 4px;color:var(--dsw-alias-label-secondary);font-size:13.5px}
.xmw-spinner{width:16px;height:16px;border-radius:50%;border:2px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 25%,var(--dsw-alias-border-l1));border-top-color:var(--dsw-alias-brand-primary);animation:xmw-spin .8s linear infinite;flex:none}
@keyframes xmw-spin{to{transform:rotate(360deg)}}
.xmw-empty{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:70px 20px 60px;gap:8px;color:var(--dsw-alias-label-secondary)}
.xmw-empty-ico{width:72px;height:72px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:30px;color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,var(--dsw-alias-bg-layer-1));border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent);margin-bottom:8px}
.xmw-empty h3{margin:0;color:var(--dsw-alias-label-primary);font-size:18px;font-weight:700}
.xmw-empty p{margin:0;max-width:380px;line-height:1.75;font-size:13.5px}
.xmw-empty > button{margin-top:12px}
.xmw-primary{height:40px;padding:0 18px;border-radius:999px;border:1px solid rgba(160,196,255,.32);background:linear-gradient(135deg,#3d68c2,#254484);color:#fff;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:7px;transition:transform .16s ease,filter .16s ease,background .16s ease;white-space:nowrap;text-decoration:none}
.xmw-primary:hover:not(:disabled){transform:translateY(-1px);filter:brightness(1.06)}
.xmw-primary:active:not(:disabled){transform:translateY(0)}
.xmw-primary:disabled{opacity:.78;cursor:default}
.xmw-primary.is-current{background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-brand-primary);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 30%,var(--dsw-alias-border-l1));opacity:1}
.xmw-ghost{height:40px;padding:0 16px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:13.5px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;transition:background .16s ease,border-color .16s ease;white-space:nowrap;text-decoration:none}
.xmw-ghost:hover:not(:disabled){background:var(--dsw-alias-bg-hover);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 30%,var(--dsw-alias-border-l1))}
.xmw-ghost:disabled{opacity:.55;cursor:default}
.xmw-overlay{position:fixed;inset:0;z-index:1000;display:flex;align-items:center;justify-content:center;padding:24px;background:rgba(5,9,20,.63);backdrop-filter:blur(10px);animation:xmw-fade .18s ease}
.xmw-overlay.is-top{z-index:1020}
.xmw-overlay.is-top2{z-index:1040}
@keyframes xmw-fade{from{opacity:0}to{opacity:1}}
.xmw-pop{animation:xmw-pop .24s cubic-bezier(.2,.8,.2,1)}
@keyframes xmw-pop{from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}
.xmw-modal-x{position:absolute;top:14px;right:14px;z-index:6;width:36px;height:36px;border-radius:50%;border:1px solid var(--dsw-alias-border-subtle);background:color-mix(in srgb,var(--dsw-alias-bg-layer-1) 84%,transparent);backdrop-filter:blur(6px);color:var(--dsw-alias-label-primary);font:inherit;font-size:15px;line-height:1;cursor:pointer;display:inline-flex;align-items:center;justify-content:center;transition:background .16s ease,transform .16s ease}
.xmw-modal-x:hover{background:var(--dsw-alias-bg-hover);transform:rotate(6deg)}
.xmw-detail{position:relative;width:min(1100px,100%);height:min(790px,88vh);display:grid;grid-template-columns:minmax(0,1.02fr) minmax(0,.98fr);background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:28px;overflow:hidden;box-shadow:0 34px 90px -20px rgba(0,0,0,.55)}
.xmw-detail-media{position:relative;min-height:0;min-width:0;background:radial-gradient(80% 80% at 50% 30%, color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,var(--dsw-alias-bg-layer-2)), var(--dsw-alias-bg-layer-2));display:flex;align-items:center;justify-content:center;padding:22px;overflow:hidden}
.xmw-big{max-width:100%;max-height:100%;width:auto;height:auto;object-fit:contain;border-radius:18px;box-shadow:0 24px 50px -18px rgba(0,0,0,.45);display:block}
.xmw-open-orig{position:absolute;right:16px;bottom:16px;padding:6px 12px;border-radius:999px;font-size:12px;font-weight:600;color:var(--dsw-alias-label-primary);background:color-mix(in srgb,var(--dsw-alias-bg-base) 80%,transparent);border:1px solid var(--dsw-alias-border-subtle);backdrop-filter:blur(8px);text-decoration:none;transition:background .16s ease}
.xmw-open-orig:hover{background:var(--dsw-alias-bg-hover)}
.xmw-detail-info{min-height:0;min-width:0;overflow-y:auto;padding:30px 28px 0;display:flex;flex-direction:column;gap:16px}
.xmw-detail-head{display:flex;flex-direction:column;gap:7px}
.xmw-detail-top{display:flex;align-items:center;gap:8px;flex-wrap:wrap;padding-right:40px}
.xmw-pill{display:inline-flex;align-items:center;gap:5px;padding:4px 11px;border-radius:999px;font-size:12px;font-weight:700;letter-spacing:.3px;color:var(--dsw-alias-brand-primary);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 12%,var(--dsw-alias-bg-layer-1));border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 22%,transparent);white-space:nowrap}
.xmw-pill.is-solid{color:#fff;background:linear-gradient(135deg,#3d68c2,#254484);border-color:rgba(160,196,255,.32)}
.xmw-dtitle{margin:0;font-size:30px;line-height:1.25;font-weight:800;letter-spacing:.4px;color:var(--dsw-alias-label-primary);word-break:break-word}
.xmw-docc{margin:0;color:var(--dsw-alias-label-secondary);font-size:13.5px;line-height:1.55}
.xmw-ddesc{margin:0;line-height:1.88;font-size:14px;color:var(--dsw-alias-label-primary);white-space:pre-wrap;word-break:break-word}
.xmw-edit-btn{flex:none;height:32px;padding:0 13px;border-radius:999px;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:5px;transition:background .16s ease,border-color .16s ease}
.xmw-edit-btn:hover{background:var(--dsw-alias-bg-hover);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 30%,var(--dsw-alias-border-l1))}
.xmw-dtitle-row{display:flex;align-items:flex-start;justify-content:space-between;gap:12px}
.xmw-sec-title{margin:0 0 8px;font-size:12px;font-weight:700;letter-spacing:1px;color:var(--dsw-alias-label-secondary);display:flex;align-items:center;gap:8px}
.xmw-sec-title::before{content:"";width:4px;height:12px;border-radius:2px;background:var(--dsw-alias-brand-primary)}
.xmw-traits{display:flex;gap:8px;flex-wrap:wrap}
.xmw-trait{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:10px;font-size:12px;line-height:1.55;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-subtle);color:var(--dsw-alias-label-primary)}
.xmw-trait b{font-weight:600;color:var(--dsw-alias-label-secondary)}
.xmw-traitnote{margin:8px 0 0;font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary)}
.xmw-tags{display:flex;gap:6px;flex-wrap:wrap}
.xmw-tag{font-size:12px;line-height:1.6;padding:4px 10px;border-radius:999px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 9%,var(--dsw-alias-bg-layer-1));color:var(--dsw-alias-label-primary);border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 16%,transparent);max-width:100%;overflow-wrap:anywhere}
.xmw-snippet{position:relative;display:block;width:100%;border-radius:14px;border:1px solid var(--dsw-alias-border-subtle);background:var(--dsw-alias-bg-layer-2);padding:12px 14px 26px;font-size:12.5px;line-height:1.75;color:var(--dsw-alias-label-secondary);max-height:112px;overflow:hidden;white-space:pre-wrap;word-break:break-word;cursor:pointer;text-align:left;font-family:inherit;transition:border-color .16s ease}
.xmw-snippet::after{content:"";position:absolute;left:1px;right:1px;bottom:1px;height:38px;border-radius:0 0 13px 13px;background:linear-gradient(to bottom,transparent,var(--dsw-alias-bg-layer-2));pointer-events:none}
.xmw-snippet:hover{border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 38%,var(--dsw-alias-border-l1))}
.xmw-refs{display:grid;grid-template-columns:repeat(auto-fill,minmax(96px,1fr));gap:10px}
.xmw-ref{display:flex;flex-direction:column;gap:5px;padding:0;border:none;background:transparent;color:inherit;font:inherit;cursor:zoom-in;text-align:center;min-width:0}
.xmw-ref-img{width:100%;height:92px;border-radius:12px;overflow:hidden;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-subtle);display:flex;align-items:center;justify-content:center;transition:transform .16s ease,border-color .16s ease}
.xmw-ref:hover .xmw-ref-img{transform:translateY(-2px);border-color:color-mix(in srgb,var(--dsw-alias-brand-primary) 42%,var(--dsw-alias-border-l1))}
.xmw-ref-img img{max-width:100%;max-height:100%;object-fit:contain;display:block}
.xmw-ref-cap{font-size:11px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.xmw-hint{font-size:11.5px;color:var(--dsw-alias-label-secondary);margin-top:6px}
.xmw-note{font-size:12px;line-height:1.7;color:var(--dsw-alias-label-secondary);padding:9px 12px;border-left:3px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 55%,transparent);background:color-mix(in srgb,var(--dsw-alias-brand-primary) 6%,var(--dsw-alias-bg-layer-1));border-radius:0 10px 10px 0;white-space:pre-wrap;word-break:break-word}
.xmw-note b{color:var(--dsw-alias-label-primary);font-weight:600}
.xmw-source{font-size:11.5px;color:var(--dsw-alias-label-secondary);word-break:break-all;line-height:1.65}
.xmw-dfoot{position:sticky;bottom:0;margin-top:auto;padding:16px 0 22px;display:flex;gap:10px;flex-wrap:wrap;align-items:center;background:linear-gradient(to top,var(--dsw-alias-bg-layer-1) 72%,color-mix(in srgb,var(--dsw-alias-bg-layer-1) 0%,transparent))}
.xmw-dfoot .xmw-primary{flex:1 1 170px;height:44px;font-size:14px}
.xmw-dfoot .xmw-ghost{flex:1 1 168px;height:44px}
.xmw-dialog{position:relative;width:min(780px,100%);max-height:88vh;display:flex;flex-direction:column;background:var(--dsw-alias-bg-layer-1);border:1px solid var(--dsw-alias-border-l1);border-radius:26px;overflow:hidden;box-shadow:0 34px 90px -20px rgba(0,0,0,.55)}
.xmw-dialog.is-wide{width:min(820px,100%)}
.xmw-dialog-head{padding:24px 26px 14px;display:flex;flex-direction:column;gap:6px;flex:none;padding-right:64px}
.xmw-dialog-eyebrow{font-size:11px;letter-spacing:2.2px;font-weight:700;color:var(--dsw-alias-brand-primary);display:flex;align-items:center;gap:7px}
.xmw-dialog-title{margin:0;font-size:22px;font-weight:800;line-height:1.3;color:var(--dsw-alias-label-primary);word-break:break-word}
.xmw-dialog-sub{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.65}
.xmw-dialog-body{padding:4px 26px 0;display:flex;flex-direction:column;gap:12px;min-height:0;flex:1 1 auto;overflow-y:auto}
.xmw-dialog-foot{padding:16px 26px 22px;display:flex;justify-content:flex-end;gap:10px;flex:none;flex-wrap:wrap}
.xmw-dialog-foot .xmw-primary{min-width:116px;height:42px}
.xmw-dialog-foot .xmw-ghost{height:42px}
.xmw-primary.is-small,.xmw-ghost.is-small{height:34px;padding:0 13px;font-size:12.5px;border-radius:999px}
.xmw-tabs{display:inline-flex;padding:3px;border-radius:999px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-subtle);align-self:flex-start;gap:2px;max-width:100%;flex-wrap:wrap}
.xmw-tab{height:30px;padding:0 13px;border:none;border-radius:999px;background:transparent;color:var(--dsw-alias-label-secondary);font:inherit;font-size:12.5px;font-weight:600;cursor:pointer;white-space:nowrap;transition:background .16s ease,color .16s ease,box-shadow .16s ease}
.xmw-tab:hover{color:var(--dsw-alias-label-primary)}
.xmw-tab.is-active{background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);box-shadow:0 1px 5px rgba(0,0,0,.14)}
.xmw-meta-row{display:flex;gap:7px;flex-wrap:wrap}
.xmw-meta-chip{display:inline-flex;align-items:center;gap:5px;font-size:11.5px;line-height:1.6;padding:4px 10px;border-radius:8px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-subtle);color:var(--dsw-alias-label-secondary);max-width:100%;overflow-wrap:anywhere}
.xmw-meta-chip b{font-weight:700;color:var(--dsw-alias-label-primary)}
.xmw-prompt-text{margin:0;padding:16px 18px;border-radius:16px;border:1px solid var(--dsw-alias-border-subtle);background:var(--dsw-alias-bg-layer-2);color:var(--dsw-alias-label-primary);font-family:"Segoe UI Variable Text","Microsoft YaHei",system-ui,sans-serif;font-size:13.5px;line-height:1.9;white-space:pre-wrap;word-break:break-word;overflow-y:auto;max-height:40vh;min-height:140px;user-select:text;-webkit-user-select:text;cursor:text;flex:1 1 auto}
.xmw-prompt-note{font-size:12px;line-height:1.68;color:var(--dsw-alias-label-secondary);display:flex;gap:6px;align-items:flex-start}
.xmw-prompt-note b{color:var(--dsw-alias-brand-primary);font-weight:700;flex:none}
.xmw-prompt-note.is-warning{padding:9px 12px;border-radius:10px;color:var(--dsw-alias-label-primary);background:color-mix(in srgb,#f0b35a 13%,var(--dsw-alias-bg-layer-2));border:1px solid color-mix(in srgb,#f0b35a 40%,transparent)}
.xmw-prompt-note.is-warning b{color:var(--dsw-alias-label-primary)}
.xmw-errline{font-size:13px;line-height:1.7;padding:12px 14px;border-radius:12px;background:var(--dsw-alias-bg-layer-2);border:1px solid var(--dsw-alias-border-l1);color:var(--dsw-alias-label-primary);word-break:break-word;display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap}
.xmw-form{display:flex;flex-direction:column;gap:13px}
.xmw-form-grid{display:grid;grid-template-columns:1fr 1fr;gap:12px}
.xmw-field{display:flex;flex-direction:column;gap:6px;min-width:0}
.xmw-field-grow{flex:1 1 190px}
.xmw-label{font-size:12.5px;font-weight:700;color:var(--dsw-alias-label-primary);line-height:1.45}
.xmw-input,.xmw-textarea,.xmw-select{width:100%;border:1px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-bg-layer-1);color:var(--dsw-alias-label-primary);border-radius:12px;padding:9px 12px;font:inherit;font-size:13.5px;line-height:1.6;outline:none;transition:border-color .16s ease,box-shadow .16s ease}
.xmw-input::placeholder,.xmw-textarea::placeholder{color:var(--dsw-alias-label-secondary);opacity:.72}
.xmw-input:focus,.xmw-textarea:focus,.xmw-select:focus{border-color:var(--dsw-alias-brand-primary);box-shadow:0 0 0 3px color-mix(in srgb,var(--dsw-alias-brand-primary) 14%,transparent)}
.xmw-textarea{resize:vertical;min-height:76px}
.xmw-form-hint{font-size:11.5px;color:var(--dsw-alias-label-secondary);line-height:1.65}
.xmw-form-row{display:flex;align-items:flex-end;gap:14px;flex-wrap:wrap}
.xmw-check{display:inline-flex;align-items:center;gap:8px;font-size:12.5px;line-height:1.5;color:var(--dsw-alias-label-primary);cursor:pointer;padding-bottom:9px}
.xmw-check input{width:15px;height:15px;accent-color:var(--dsw-alias-brand-primary);cursor:pointer;margin:0}
.xmw-form-error{font-size:12.5px;line-height:1.65;padding:9px 12px;border-radius:10px;background:color-mix(in srgb,var(--dsw-alias-brand-primary) 10%,var(--dsw-alias-bg-layer-2));border:1px solid color-mix(in srgb,var(--dsw-alias-brand-primary) 28%,transparent);color:var(--dsw-alias-label-primary);word-break:break-word}
.xmw-lightbox-inner{display:flex;flex-direction:column;align-items:center;gap:12px;max-width:94vw;max-height:94vh;cursor:default}
.xmw-lightbox-img{display:block;max-width:92vw;max-height:82vh;width:auto;height:auto;object-fit:contain;border-radius:16px;box-shadow:0 28px 80px -16px rgba(0,0,0,.65);background:var(--dsw-alias-bg-layer-1)}
.xmw-lightbox-cap{color:#f2f6ff;font-size:13px;letter-spacing:.4px;text-shadow:0 1px 6px rgba(0,0,0,.5);text-align:center;max-width:80vw}
.xmw-lb-x{position:absolute;top:20px;right:24px;z-index:3;width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.24);background:rgba(15,23,42,.55);color:#fff;font:inherit;font-size:15px;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}
.xmw-toast{position:fixed;left:50%;bottom:30px;transform:translateX(-50%);z-index:1200;display:flex;align-items:center;gap:9px;padding:11px 18px;border-radius:20px;background:#17233d;color:#f4f7ff;border:1px solid rgba(160,196,255,.34);font-size:13.5px;font-weight:600;line-height:1.45;box-shadow:0 16px 40px -10px rgba(0,0,0,.55);max-width:min(580px,calc(100vw - 32px));white-space:normal;text-align:left;animation:xmw-toastin .22s cubic-bezier(.2,.8,.2,1)}
.xmw-toast-dot{width:7px;height:7px;border-radius:50%;background:var(--dsw-alias-brand-primary);flex:none}
@keyframes xmw-toastin{from{opacity:0;transform:translate(-50%,10px)}to{opacity:1;transform:translate(-50%,0)}}
.xmw-crash{align-items:center;justify-content:center;gap:12px;padding:30px;text-align:center}
@media (max-width:760px){
.xmw-hero{padding:20px 18px 18px;align-items:flex-start}
.xmw-hero::after{right:-70px}
.xmw-title{font-size:26px}
.xmw-toolbar{padding:14px 18px 10px}
.xmw-main{padding:6px 18px 30px}
.xmw-grid{grid-template-columns:repeat(auto-fill,minmax(148px,1fr));gap:14px 12px}
.xmw-owners{padding:12px 18px 0}
.xmw-footnote{display:none}
.xmw-overlay{padding:12px}
.xmw-detail{grid-template-columns:1fr;height:auto;max-height:92vh;overflow-y:auto}
.xmw-detail-media{height:42vh;padding:14px}
.xmw-detail-info{overflow:visible;padding:22px 20px 0;max-height:none}
.xmw-dtitle{font-size:24px}
.xmw-dfoot{position:sticky;bottom:0;margin-top:8px}
.xmw-form-grid{grid-template-columns:1fr}
.xmw-dialog-head{padding:20px 20px 10px;padding-right:58px}
.xmw-dialog-body{padding:4px 20px 0}
.xmw-dialog-foot{padding:14px 20px 18px}
.xmw-prompt-text{max-height:34vh}
}
@media (prefers-reduced-motion:reduce){.xmw-root *{animation-duration:.001ms !important;transition-duration:.001ms !important}}
`;

    // ---------------- 小图标 ----------------
    function WardrobeIcon(props) {
      const size = props.size || 20;
      return h('svg', { width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': 'true' },
        h('path', { d: 'M9.3 4.6c.4 1.2 1.4 1.9 2.7 1.9s2.3-.7 2.7-1.9' }),
        h('path', { d: 'M9.3 4.6 6.1 6.6c-.7.4-1.1 1-1.3 1.8L3.6 12l3.3 1.1 1.5-2.3v2.9c-.5 2.8-1.5 4.9-2.8 6.8-.3.5 0 1.2.6 1.2h11.6c.6 0 .9-.7.6-1.2-1.3-1.9-2.3-4-2.8-6.8v-2.9l1.5 2.3 3.3-1.1L21 8.4c-.2-.8-.6-1.4-1.3-1.8l-3.2-2' }),
        h('path', { d: 'M8.6 16.1c1.8.7 5 .7 6.8 0', stroke: 'currentColor', opacity: .75 }),
        h('path', { d: 'M18.6 4.4v2.2M17.5 5.5h2.2' })
      );
    }
    function SearchIcon() {
      return h('svg', { className: 'xmw-search-ico', viewBox: '0 0 24 24', width: 16, height: 16, fill: 'none', stroke: 'currentColor', strokeWidth: 1.9, strokeLinecap: 'round', 'aria-hidden': 'true' },
        h('circle', { cx: 11, cy: 11, r: 6.5 }), h('path', { d: 'm16 16 4.2 4.2' }));
    }

    // ---------------- 参考图灯箱 ----------------
    function Lightbox({ t, view, onClose }) {
      const closeOnBackdrop = (e) => { if (e.target === e.currentTarget) onClose(); };
      return h('div', { className: 'xmw-overlay is-top2', role: 'dialog', 'aria-modal': 'true', 'aria-label': view.label, onMouseDown: closeOnBackdrop },
        h('button', { type: 'button', className: 'xmw-lb-x', onClick: onClose, 'aria-label': t('detail.close') }, '✕'),
        h('div', { className: 'xmw-lightbox-inner xmw-pop', onMouseDown: (e) => e.stopPropagation() },
          h('img', { className: 'xmw-lightbox-img', src: view.url, alt: view.label, draggable: false }),
          h('div', { className: 'xmw-lightbox-cap' }, view.label)
        )
      );
    }

    // ---------------- 提示词弹窗 ----------------
    function PromptDialog({ t, target, onClose }) {
      const [variant, setVariant] = useState('current');
      const [data, setData] = useState(null);
      const [loading, setLoading] = useState(true);
      const [error, setError] = useState('');
      const [copyState, setCopyState] = useState('idle');
      const [nonce, setNonce] = useState(0);
      useEffect(() => {
        let cancelled = false;
        setLoading(true); setError(''); setCopyState('idle');
        const url = `${ROUTE}/api/prompt?id=${enc(target.id)}&variant=${enc(variant)}&_=${Date.now()}_${nonce}`;
        fetch(url, { cache: 'no-store' }).then(async (r) => {
          let j; try { j = await r.json(); } catch { throw new Error('HTTP ' + r.status); }
          if (!r.ok || !j.ok) throw new Error(j.error || ('HTTP ' + r.status));
          if (!cancelled) { setData(j); setLoading(false); }
        }).catch((err) => { if (!cancelled) { setError(err && err.message ? err.message : String(err)); setLoading(false); } });
        return () => { cancelled = true; };
      }, [target.id, variant, nonce]);
      useEffect(() => { if (copyState === 'idle') return; const id = setTimeout(() => setCopyState('idle'), 2200); return () => clearTimeout(id); }, [copyState]);
      const promptText = data && typeof data.prompt === 'string' ? data.prompt : '';
      const canCopy = !loading && !error && !!promptText.trim();
      const isOriginal = variant === 'original';
      const copyLabel = copyState === 'ok' ? t(isOriginal ? 'prompt.copiedOriginal' : 'prompt.copied') : (copyState === 'fail' ? t('prompt.copyFail') : t(isOriginal ? 'prompt.copyOriginal' : 'prompt.copy'));
      async function handleCopy() {
        if (!canCopy) return;
        const ok = await copyToClipboard(promptText);
        setCopyState(ok ? 'ok' : 'fail');
      }
      const closeOnBackdrop = (e) => { if (e.target === e.currentTarget) onClose(); };
      return h('div', { className: 'xmw-overlay is-top', onMouseDown: closeOnBackdrop },
        h('div', { className: 'xmw-dialog xmw-pop', role: 'dialog', 'aria-modal': 'true', 'aria-label': t('prompt.heading', { name: target.name }) },
          h('button', { type: 'button', className: 'xmw-modal-x', onClick: onClose, 'aria-label': t('prompt.close') }, '✕'),
          h('div', { className: 'xmw-dialog-head' },
            h('div', { className: 'xmw-dialog-eyebrow' }, h('span', { className: 'xmw-star' }, '✦'), t('prompt.eyebrow')),
            h('h2', { className: 'xmw-dialog-title' }, t('prompt.heading', { name: target.name })),
            h('p', { className: 'xmw-dialog-sub' }, t('prompt.sub'))
          ),
          h('div', { className: 'xmw-dialog-body' },
            h('div', { className: 'xmw-tabs', role: 'tablist' },
              h('button', { type: 'button', role: 'tab', 'aria-selected': variant === 'current', className: 'xmw-tab' + (variant === 'current' ? ' is-active' : ''), onClick: () => setVariant('current') }, t('prompt.tabCurrent')),
              h('button', { type: 'button', role: 'tab', 'aria-selected': variant === 'original', className: 'xmw-tab' + (variant === 'original' ? ' is-active' : ''), onClick: () => setVariant('original') }, t('prompt.tabOriginal'))
            ),
            data && !loading && !error ? h('div', { className: 'xmw-meta-row' },
              h('span', { className: 'xmw-meta-chip' }, t('prompt.model'), ' ', h('b', null, data.model || '—')),
              h('span', { className: 'xmw-meta-chip' }, t('prompt.size'), ' ', h('b', null, data.size || '—')),
              h('span', { className: 'xmw-meta-chip' }, t('prompt.refs', { n: (data.references || []).length }))
            ) : null,
            loading ? h('div', { className: 'xmw-loadingline' }, h('span', { className: 'xmw-spinner' }), t('prompt.loading')) : null,
            !loading && error ? h('div', { className: 'xmw-errline', role: 'alert' }, h('span', null, error), h('button', { type: 'button', className: 'xmw-ghost', onClick: () => setNonce((n) => n + 1) }, t('error.retry'))) : null,
            !loading && !error ? (promptText.trim()
              ? h('pre', { className: 'xmw-prompt-text', tabIndex: 0 }, promptText)
              : h('div', { className: 'xmw-empty', style: { padding: '28px 16px' } }, h('p', null, variant === 'original' ? t('prompt.noOriginal') : t('prompt.empty')))) : null,
            !loading && !error && promptText.trim() && data ? [
            isOriginal ? h('div', { key: 'legacy-warning', className: 'xmw-prompt-note is-warning', role: 'note' }, h('b', null, '✦'), h('span', null, t('prompt.originalWarn'))) : null,
              data.note ? h('div', { key: 'server-note', className: 'xmw-prompt-note' }, h('b', null, '✦'), h('span', null, data.note)) : null,
            !isOriginal ? h('div', { key: 'art-note', className: 'xmw-prompt-note' }, h('b', null, '✦'), h('span', null, t('prompt.artWarn'))) : null
            ] : null
          ),
          h('div', { className: 'xmw-dialog-foot' },
            h('button', { type: 'button', className: 'xmw-ghost', onClick: onClose }, t('prompt.close')),
            h('button', { type: 'button', className: isOriginal ? 'xmw-ghost' : 'xmw-primary', onClick: handleCopy, disabled: !canCopy }, copyLabel)
          )
        )
      );
    }

    // ---------------- 新增 / 编辑弹窗 ----------------
    const DIALOG_FORM_ID = 'xmw-edit-form';
    function EditDialog({ t, target, categories, owners, onClose, onSaved }) {
      const item = target.mode === 'edit' ? target.item : null;
      const ownerOptions = (owners && owners.length ? owners : [{ id: 'me', name: '' }]).map((o) => ({ id: o.id, name: o.name || t('owner.defaultName') }));
      const [form, setForm] = useState(() => item ? {
        owner: item.owner || '', name: item.name || '', category: item.category || '', occasion: item.occasion || '', description: item.description || '',
        prompt: item.prompt || '', image: item.image || '', references: (item.references || []).join('\n'),
        tags: (item.tags || []).join(' '), earFins: !!(item.traits && item.traits.earFins), tail: (item.traits && item.traits.tail) || 'none',
      } : {
        owner: target.owner || (ownerOptions[0] && ownerOptions[0].id) || '', name: '', category: target.category || '日常', occasion: '', description: '', prompt: '', image: '', references: '', tags: '', earFins: false, tail: 'none',
      });
      const [saving, setSaving] = useState(false);
      const [error, setError] = useState('');
      const set = (key) => (e) => {
        const v = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
        setForm((f) => ({ ...f, [key]: v }));
      };
      const setOwner = (e) => {
        const v = e.target.value;
        setForm((f) => ({ ...f, owner: v }));
      };
      async function submit(e) {
        if (e) e.preventDefault();
        if (saving) return;
        if (!form.name.trim() || !form.image.trim()) { setError(t('edit.required')); return; }
        setSaving(true); setError('');
        const payload = {
          owner: form.owner,
          name: form.name.trim(), category: form.category.trim() || '未分类', occasion: form.occasion.trim(), description: form.description.trim(),
          prompt: form.prompt.trim(), image: form.image.trim(),
          references: form.references.split(/\r?\n/).map((s) => s.trim()).filter(Boolean),
          tags: form.tags.split(/[,，、\s]+/).map((s) => s.trim()).filter(Boolean),
          earFins: !!form.earFins,
          tail: form.tail,
        };
        if (item) payload.id = item.id;
        try {
          const r = await fetch(`${ROUTE}/api/items`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
          let j; try { j = await r.json(); } catch { throw new Error('HTTP ' + r.status); }
          if (!r.ok || !j.ok) throw new Error(j.error || ('HTTP ' + r.status));
          onSaved(j);
        } catch (err) { setError(err && err.message ? err.message : String(err)); setSaving(false); }
      }
      const closeOnBackdrop = (e) => { if (e.target === e.currentTarget && !saving) onClose(); };
      const title = item ? t('edit.editTitle') : t('edit.addTitle');
      return h('div', { className: 'xmw-overlay is-top', onMouseDown: closeOnBackdrop },
        h('div', { className: 'xmw-dialog is-wide xmw-pop', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
          h('button', { type: 'button', className: 'xmw-modal-x', onClick: () => { if (!saving) onClose(); }, 'aria-label': t('edit.cancel') }, '✕'),
          h('div', { className: 'xmw-dialog-head' },
            h('div', { className: 'xmw-dialog-eyebrow' }, h('span', { className: 'xmw-star' }, '✦'), t(item ? 'edit.editEyebrow' : 'edit.newTitle')),
            h('h2', { className: 'xmw-dialog-title' }, title),
            h('p', { className: 'xmw-dialog-sub' }, t('edit.sub'))
          ),
          h('div', { className: 'xmw-dialog-body' },
            h('form', { id: DIALOG_FORM_ID, className: 'xmw-form', onSubmit: submit, noValidate: true },
              h('div', { className: 'xmw-form-grid' },
                h('label', { className: 'xmw-field' }, h('span', { className: 'xmw-label' }, t('edit.name'), ' *'),
                  h('input', { className: 'xmw-input', type: 'text', value: form.name, onChange: set('name'), placeholder: t('edit.namePh'), maxLength: 60, autoFocus: true, disabled: saving })),
                h('label', { className: 'xmw-field' }, h('span', { className: 'xmw-label' }, t('edit.category')),
                  h('input', { className: 'xmw-input', type: 'text', value: form.category, onChange: set('category'), placeholder: t('edit.categoryPh'), maxLength: 24, list: 'xmw-cat-list', disabled: saving }))
              ),
              h('datalist', { id: 'xmw-cat-list' }, (categories || []).map((c) => h('option', { key: c, value: c }))),
              h('label', { className: 'xmw-field' }, h('span', { className: 'xmw-label' }, t('edit.owner')),
                h('select', { className: 'xmw-select', value: form.owner, onChange: setOwner, disabled: saving },
                  ...ownerOptions.map((o) => h('option', { key: o.id, value: o.id }, o.name)))),
              h('label', { className: 'xmw-field' }, h('span', { className: 'xmw-label' }, t('edit.occasion')),
                h('input', { className: 'xmw-input', type: 'text', value: form.occasion, onChange: set('occasion'), placeholder: t('edit.occasionPh'), maxLength: 120, disabled: saving })),
              h('label', { className: 'xmw-field' }, h('span', { className: 'xmw-label' }, t('edit.description')),
                h('textarea', { className: 'xmw-textarea', rows: 3, value: form.description, onChange: set('description'), placeholder: t('edit.descriptionPh'), disabled: saving })),
              h('label', { className: 'xmw-field' }, h('span', { className: 'xmw-label' }, t('edit.prompt')),
                h('textarea', { className: 'xmw-textarea', rows: 6, value: form.prompt, onChange: set('prompt'), placeholder: t('edit.promptPh'), disabled: saving })),
              h('label', { className: 'xmw-field' }, h('span', { className: 'xmw-label' }, t('edit.image'), ' *'),
                h('input', { className: 'xmw-input', type: 'text', value: form.image, onChange: set('image'), placeholder: t('edit.imagePh'), spellCheck: false, disabled: saving })),
              h('label', { className: 'xmw-field' }, h('span', { className: 'xmw-label' }, t('edit.refs')),
                h('textarea', { className: 'xmw-textarea', rows: 3, value: form.references, onChange: set('references'), placeholder: t('edit.refsPh'), spellCheck: false, disabled: saving })),
              h('label', { className: 'xmw-field' }, h('span', { className: 'xmw-label' }, t('edit.tags')),
                h('input', { className: 'xmw-input', type: 'text', value: form.tags, onChange: set('tags'), placeholder: t('edit.tagsPh'), disabled: saving })),
              h('div', { className: 'xmw-form-row' },
                h('label', { className: 'xmw-field xmw-field-grow' }, h('span', { className: 'xmw-label' }, t('edit.tail')),
                  h('select', { className: 'xmw-select', value: form.tail, onChange: set('tail'), disabled: saving },
                    h('option', { value: 'none' }, t('edit.tail.none')),
                    h('option', { value: 'optional' }, t('edit.tail.optional')),
                    h('option', { value: 'present' }, t('edit.tail.present'))
                  )),
                h('label', { className: 'xmw-check' }, h('input', { type: 'checkbox', checked: !!form.earFins, onChange: set('earFins'), disabled: saving }), h('span', null, t('edit.ears')))
              ),
              h('div', { className: 'xmw-form-hint' }, t('edit.hint')),
              error ? h('div', { className: 'xmw-form-error', role: 'alert' }, error) : null
            )
          ),
          h('div', { className: 'xmw-dialog-foot' },
            h('button', { type: 'button', className: 'xmw-ghost', onClick: onClose, disabled: saving }, t('edit.cancel')),
            h('button', { type: 'submit', form: DIALOG_FORM_ID, className: 'xmw-primary', disabled: saving }, saving ? t('edit.saving') : t('edit.save'))
          )
        )
      );
    }

    // ---------------- 主人管理 ----------------
    function OwnerDialog({ t, owners, onClose, onChanged, onToast }) {
      const list = Array.isArray(owners) ? owners : [];
      const [drafts, setDrafts] = useState(() => { const m = {}; for (const o of list) m[o.id] = o.name || ''; return m; });
      const [newName, setNewName] = useState('');
      const [busy, setBusy] = useState('');
      const [error, setError] = useState('');
      async function call(payload, toastKey) {
        if (busy) return;
        setBusy(payload.action);
        setError('');
        try {
          const r = await fetch(`${ROUTE}/api/owners`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
          let j; try { j = await r.json(); } catch { throw new Error('HTTP ' + r.status); }
          if (!r.ok || !j.ok) throw new Error(j.error || ('HTTP ' + r.status));
          if (j.state && typeof onChanged === 'function') onChanged(j.state);
          if (payload.action === 'add') setNewName('');
          if (payload.action === 'rename' && j.owner) setDrafts((d) => ({ ...d, [j.owner.id]: j.owner.name || '' }));
          if (toastKey && typeof onToast === 'function') onToast({ kind: 'ok', text: t(toastKey) });
        } catch (err) { setError(err && err.message ? err.message : String(err)); }
        finally { setBusy(''); }
      }
      const closeOnBackdrop = (e) => { if (e.target === e.currentTarget && !busy) onClose(); };
      const title = t('owner.dialogTitle');
      return h('div', { className: 'xmw-overlay is-top', onMouseDown: closeOnBackdrop },
        h('div', { className: 'xmw-dialog', role: 'dialog', 'aria-modal': 'true', 'aria-label': title },
          h('button', { type: 'button', className: 'xmw-modal-x', onClick: () => { if (!busy) onClose(); }, 'aria-label': t('detail.close') }, '✕'),
          h('div', { className: 'xmw-dialog-head' },
            h('div', { className: 'xmw-dialog-eyebrow' }, h('span', { className: 'xmw-star' }, '✦'), t('owner.label')),
            h('h2', { className: 'xmw-dialog-title' }, title),
            h('p', { className: 'xmw-dialog-sub' }, t('owner.dialogSub'))
          ),
          h('div', { className: 'xmw-dialog-body' },
            h('div', { className: 'xmw-ownerrows' },
              ...(list.length
                ? list.map((o) => h('div', { key: o.id, className: 'xmw-ownerrow' },
                  h('input', {
                    className: 'xmw-input', type: 'text', value: drafts[o.id] ?? '', placeholder: t('owner.namePh'), maxLength: 24, disabled: !!busy,
                    onChange: (e) => { const v = e.target.value; setDrafts((d) => ({ ...d, [o.id]: v })); },
                    onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); call({ action: 'rename', owner: o.id, name: (drafts[o.id] || '').trim() }, 'owner.toastRenamed'); } },
                  }),
                  h('span', { className: 'xmw-ownercount' }, o.count || 0),
                  h('button', { type: 'button', className: 'xmw-ghost is-small', disabled: !!busy || (drafts[o.id] ?? '') === (o.name || ''), onClick: () => call({ action: 'rename', owner: o.id, name: (drafts[o.id] || '').trim() }, 'owner.toastRenamed') }, t('owner.rename')),
                  h('button', { type: 'button', className: 'xmw-ghost is-small', disabled: !!busy || list.length <= 1, onClick: () => call({ action: 'remove', owner: o.id }, 'owner.toastRemoved') }, t('owner.remove'))
                ))
                : h('p', { className: 'xmw-hint' }, t('owner.empty'))
              )
            ),
            h('div', { className: 'xmw-owneradd' },
              h('input', {
                className: 'xmw-input', type: 'text', value: newName, placeholder: t('owner.namePh'), maxLength: 24, disabled: !!busy,
                onChange: (e) => setNewName(e.target.value),
                onKeyDown: (e) => { if (e.key === 'Enter') { e.preventDefault(); call({ action: 'add', name: newName.trim() }, 'owner.toastAdded'); } },
              }),
              h('button', { type: 'button', className: 'xmw-primary is-small', disabled: !!busy, onClick: () => call({ action: 'add', name: newName.trim() }, 'owner.toastAdded') }, '＋ ' + t('owner.add'))
            ),
            h('div', { className: 'xmw-form-hint' }, t('owner.hint')),
            error ? h('div', { className: 'xmw-form-error', role: 'alert' }, error) : null
          ),
          h('div', { className: 'xmw-dialog-foot' },
            h('button', { type: 'button', className: 'xmw-ghost', onClick: onClose, disabled: !!busy }, t('detail.close'))
          )
        )
      );
    }

    // ---------------- 主面板 ----------------
    function WardrobeApp(props) {
      const t = props.t;
      const [state, setState] = useState(null);
      const [ownerId, setOwnerId] = useState('');
      const [loading, setLoading] = useState(true);
      const [loadError, setLoadError] = useState('');
      const [category, setCategory] = useState('__all__');
      const [query, setQuery] = useState('');
      const [selectedId, setSelectedId] = useState(null);
      const [busyId, setBusyId] = useState(null);
      const [promptTarget, setPromptTarget] = useState(null);
      const [editTarget, setEditTarget] = useState(null);
      const [refView, setRefView] = useState(null);
      const [ownerDialog, setOwnerDialog] = useState(false);
      const [toast, setToast] = useState(null);
      const [, setLocaleTick] = useState(0);

      useEffect(() => {
        if (typeof props.localeSubscribe !== 'function') return undefined;
        try { return props.localeSubscribe(() => setLocaleTick((x) => x + 1)); } catch { return undefined; }
      }, []);
      useEffect(() => { if (!toast) return undefined; const ms = toast.kind === 'error' ? 4800 : 2600; const id = setTimeout(() => setToast(null), ms); return () => clearTimeout(id); }, [toast]);

      const load = useCallback(async (who) => {
        const target = (typeof who === 'string' && who) ? who : ownerId;
        setLoading(true); setLoadError('');
        try {
          const r = await fetch(`${ROUTE}/api/state?owner=${enc(target)}`, { cache: 'no-store' });
          let j; try { j = await r.json(); } catch { throw new Error('HTTP ' + r.status); }
          if (!r.ok || !j.ok) throw new Error(j.error || ('HTTP ' + r.status));
          setState(j);
        } catch (err) { setLoadError(err && err.message ? err.message : String(err)); }
        finally { setLoading(false); }
      }, [ownerId]);
      useEffect(() => { load(ownerId); }, [ownerId]);

      const items = state && Array.isArray(state.items) ? state.items : [];
      const today = useMemo(() => items.find((it) => it.id === state.current) || null, [items, state]);
      const selected = useMemo(() => items.find((it) => it.id === selectedId) || null, [items, selectedId]);
      const filtered = useMemo(() => {
        const q = query.trim().toLowerCase();
        return items.filter((it) => {
          if (category !== '__all__' && it.category !== category) return false;
          if (!q) return true;
          return [it.name, it.id, it.category, it.occasion, it.description, ...(it.tags || [])].join(' ').toLowerCase().includes(q);
        });
      }, [items, category, query]);
      const categories = state && Array.isArray(state.categories) ? state.categories : [];
      const counts = useMemo(() => {
        const c = {}; for (const it of items) c[it.category] = (c[it.category] || 0) + 1; return c;
      }, [items]);
      const anyOverlay = !!(selected || promptTarget || editTarget || refView || ownerDialog);
      useEffect(() => {
        if (!anyOverlay) return undefined;
        const onKey = (e) => {
          if (e.key !== 'Escape') return;
          if (refView) setRefView(null);
          else if (promptTarget) setPromptTarget(null);
          else if (editTarget) setEditTarget(null);
          else if (ownerDialog) setOwnerDialog(false);
          else if (selectedId) setSelectedId(null);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
      }, [anyOverlay, refView, promptTarget, editTarget, selectedId, ownerDialog]);
      useEffect(() => {
        if (!anyOverlay) return undefined;
        const prev = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => { document.body.style.overflow = prev; };
      }, [anyOverlay]);

      async function switchTo(item) {
        if (!item || item.isCurrent || busyId) return;
        setBusyId(item.id);
        try {
          const r = await fetch(`${ROUTE}/api/current`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ id: item.id }) });
          let j; try { j = await r.json(); } catch { throw new Error('HTTP ' + r.status); }
          if (!r.ok || !j.ok) throw new Error(j.error || ('HTTP ' + r.status));
          if (j.state) setState(j.state);
          setToast({ kind: 'ok', text: t('toast.current', { name: item.name }) });
        } catch (err) { setToast({ kind: 'error', text: err && err.message ? err.message : String(err) }); }
        finally { setBusyId(null); }
      }
      function openAdd() {
        setEditTarget({ mode: 'add', owner: ownerId, category: category !== '__all__' ? category : (categories.includes('日常') ? '日常' : (categories[0] || '日常')) });
      }
      function openEdit(item) { setEditTarget({ mode: 'edit', item }); }
      function switchOwner(id) {
        if (id === ownerId) return;
        setOwnerId(id);
        setCategory('__all__'); setQuery(''); setSelectedId(null);
        setPromptTarget(null); setEditTarget(null); setRefView(null);
      }
      function onSaved(j) {
        const name = (j.item && j.item.name) || '';
        if (j.state) {
          setState(j.state);
          if (j.state.owner && j.state.owner !== ownerId) setOwnerId(j.state.owner);
        }
        const warnings = Array.isArray(j.warnings) ? j.warnings.filter(Boolean) : [];
        setEditTarget(null);
        if (j.created) { setCategory('__all__'); setQuery(''); }
        if (warnings.length) setToast({ kind: 'error', text: t('toast.warnSaved', { warning: warnings.join('；') }) });
        else setToast({ kind: 'ok', text: t(j.created ? 'toast.saved' : 'toast.updated', { name }) });
      }
      function resetFilters() { setCategory('__all__'); setQuery(''); }
      function tailKey(it) { const v = it.traits && it.traits.tail; return ['none', 'optional', 'present'].includes(v) ? v : 'none'; }

      // ---- 头部 ----
      const ownerItems = state && Array.isArray(state.owners) ? state.owners : [];
      const activeOwnerId = (state && state.owner) || ownerId;
      const activeOwner = ownerItems.find((o) => o.id === activeOwnerId) || ownerItems[0] || null;
      const activeName = activeOwner && activeOwner.name ? activeOwner.name : '';
      const todayLabel = activeName ? t('hero.todayNamed', { name: activeName }) : t('hero.today');
      const heroTitle = activeName ? t('hero.titleNamed', { name: activeName }) : t('hero.titleDefault');
      const hero = h('header', { className: 'xmw-hero' },
        h('div', { className: 'xmw-brand' },
          h('div', { className: 'xmw-eyebrow' }, h('span', { className: 'xmw-star' }, '✦'), t('hero.eyebrow')),
          h('h1', { className: 'xmw-title' }, heroTitle),
          h('p', { className: 'xmw-sub' }, t('hero.subtitle'))
        ),
        h('div', { className: 'xmw-hero-actions' },
          h('div', { className: 'xmw-today', 'aria-live': 'polite', title: today ? todayLabel + today.name : t('hero.none') },
            today ? h('img', { className: 'xmw-today-thumb', src: thumbUrl(today), alt: '', draggable: false }) : h('span', { className: 'xmw-today-dot' }, '✦'),
            h('div', { className: 'xmw-today-text' },
              h('span', { className: 'xmw-today-label' }, todayLabel),
              h('strong', { className: 'xmw-today-name' }, today ? today.name : t('hero.none'))
            )
          ),
          h('button', { type: 'button', className: 'xmw-btn-add', onClick: openAdd }, '＋ ' + t('hero.add'))
        )
      );
      const ownersBar = ownerItems.length ? h('div', { className: 'xmw-owners', role: 'tablist', 'aria-label': t('owner.label') },
        h('span', { className: 'xmw-owners-label' }, t('owner.label')),
        ...ownerItems.map((o) => h('button', { key: o.id, type: 'button', role: 'tab', 'aria-selected': o.id === activeOwnerId, className: 'xmw-owner-btn' + (o.id === activeOwnerId ? ' is-active' : ''), onClick: () => switchOwner(o.id) },
          h('span', { className: 'xmw-owner-dot' }, '✦'),
          h('span', null, o.name || t('owner.defaultName')),
          h('span', { className: 'xmw-owner-count' }, o.count || 0)
        )),
        h('button', { type: 'button', className: 'xmw-owner-btn xmw-owner-manage', onClick: () => setOwnerDialog(true), title: t('owner.manage') },
          h('span', { className: 'xmw-owner-dot' }, '⚙'),
          h('span', null, t('owner.manage'))
        )
      ) : null;

      // ---- 筛选栏 ----
      const allChip = h('button', { key: '__all__', type: 'button', className: 'xmw-chip' + (category === '__all__' ? ' is-active' : ''), onClick: () => setCategory('__all__'), 'aria-pressed': category === '__all__' },
        t('filters.all'), h('span', { className: 'xmw-chip-count' }, items.length));
      const catChips = categories.map((c) => h('button', { key: c, type: 'button', className: 'xmw-chip' + (category === c ? ' is-active' : ''), onClick: () => setCategory(c), 'aria-pressed': category === c },
        c, h('span', { className: 'xmw-chip-count' }, counts[c] || 0)));
      const toolbar = h('div', { className: 'xmw-toolbar' },
        h('div', { className: 'xmw-chips', role: 'group' }, allChip, ...catChips),
        h('div', { className: 'xmw-search' },
          h(SearchIcon),
          h('input', { className: 'xmw-search-input', type: 'search', value: query, onChange: (e) => setQuery(e.target.value), placeholder: t('search.placeholder'), 'aria-label': t('search.placeholder'), spellCheck: false }),
          query ? h('button', { type: 'button', className: 'xmw-search-clear', onClick: () => setQuery(''), 'aria-label': t('search.clear') }, '✕') : null
        )
      );

      // ---- 主内容 ----
      let content;
      if (loading && !state) {
        content = h('div', null,
          h('div', { className: 'xmw-loadingline' }, h('span', { className: 'xmw-spinner' }), t('loading')),
          h('div', { className: 'xmw-grid', 'aria-hidden': 'true' }, Array.from({ length: 8 }).map((_, i) => h('div', { key: i, className: 'xmw-skel' }, h('div', { className: 'xmw-skel-thumb' }), h('div', { className: 'xmw-skel-line' }), h('div', { className: 'xmw-skel-line is-short' }))))
        );
      } else if (loadError && !state) {
        content = h('div', { className: 'xmw-empty', role: 'alert' },
          h('div', { className: 'xmw-empty-ico' }, '✦'),
          h('h3', null, t('error.title')),
          h('p', null, loadError),
          h('button', { type: 'button', className: 'xmw-primary', onClick: load }, t('error.retry'))
        );
      } else {
        const countLine = h('div', { className: 'xmw-count' },
          h('span', null, t('grid.count', { shown: filtered.length, total: items.length })),
          h('span', { className: 'xmw-footnote' }, t('grid.footnote'))
        );
        const grid = filtered.length ? h('div', { className: 'xmw-grid' },
          ...filtered.map((it) => {
            const tags = (it.tags || []).filter((x) => x !== '无耳鳍' && x !== '定稿' && !String(x).startsWith('尾巴·')).slice(0, 2);
            return h('article', { key: it.id, className: 'xmw-card' },
              h('button', { type: 'button', className: 'xmw-card-hit', onClick: () => setSelectedId(it.id), 'aria-label': `${it.name} · ${it.category}` },
                h('div', { className: 'xmw-thumb' },
                  h('img', { src: thumbUrl(it), alt: t('image.alt', { name: it.name }), loading: 'lazy', decoding: 'async', draggable: false }),
                  h('span', { className: 'xmw-badge' }, it.category),
                  it.isCurrent ? h('span', { className: 'xmw-nowtag' }, '✦ ' + t('card.current')) : null
                ),
                h('div', { className: 'xmw-card-body' },
                  h('h3', { className: 'xmw-card-name', title: it.name }, it.name),
                  h('p', { className: 'xmw-card-occ', title: it.occasion || '' }, it.occasion || ' '),
                  tags.length ? h('div', { className: 'xmw-card-tags' }, ...tags.map((x) => h('span', { key: x, className: 'xmw-minitag' }, '#' + x))) : null
                )
              )
            );
          })
        ) : items.length === 0
          ? h('div', { className: 'xmw-empty' },
              h('div', { className: 'xmw-empty-ico' }, '✦'),
              h('h3', null, t('empty.first.title')),
              h('p', null, t('empty.first.body')),
              h('button', { type: 'button', className: 'xmw-primary', onClick: openAdd }, t('empty.first.action'))
            )
          : h('div', { className: 'xmw-empty' },
              h('div', { className: 'xmw-empty-ico' }, '⌕'),
              h('h3', null, t('empty.title')),
              h('p', null, t('empty.body')),
              h('button', { type: 'button', className: 'xmw-primary', onClick: resetFilters }, t('empty.reset'))
            );
        content = h('div', null, countLine, grid);
      }
      const main = h('main', { className: 'xmw-main' }, content);

      // ---- 详情弹窗 ----
      let detail = null;
      if (selectedId && !selected && state) {
        detail = h('div', { className: 'xmw-overlay', onMouseDown: (e) => { if (e.target === e.currentTarget) setSelectedId(null); } },
          h('div', { className: 'xmw-dialog xmw-pop', style: { width: 'min(520px,100%)' }, role: 'dialog', 'aria-modal': 'true' },
            h('button', { type: 'button', className: 'xmw-modal-x', onClick: () => setSelectedId(null), 'aria-label': t('detail.close') }, '✕'),
            h('div', { className: 'xmw-dialog-body', style: { paddingBottom: '24px', paddingTop: '24px' } }, h('p', { className: 'xmw-dialog-sub', style: { fontSize: '14px' } }, t('detail.missing')))
          ));
      }
      if (selected) {
        const isCur = !!selected.isCurrent;
        const busy = busyId === selected.id;
        const src = selected.source || {};
        const srcParts = [];
        if (src.script) srcParts.push(src.script);
        if (Array.isArray(src.args) && src.args.length) srcParts.push('args: ' + src.args.join(' '));
        if (src.model) srcParts.push(src.model);
        if (src.size) srcParts.push(src.size);
        const refs = Array.isArray(selected.references) ? selected.references : [];
        detail = h('div', { key: 'detail-' + selected.id, className: 'xmw-overlay', onMouseDown: (e) => { if (e.target === e.currentTarget) setSelectedId(null); } },
          h('div', { className: 'xmw-detail xmw-pop', role: 'dialog', 'aria-modal': 'true', 'aria-label': selected.name },
            h('button', { type: 'button', className: 'xmw-modal-x', onClick: () => setSelectedId(null), 'aria-label': t('detail.close') }, '✕'),
            h('div', { className: 'xmw-detail-media' },
              h('img', { className: 'xmw-big', src: fullUrl(selected), alt: t('image.alt', { name: selected.name }), draggable: false }),
              h('a', { className: 'xmw-open-orig', href: fullUrl(selected), target: '_blank', rel: 'noreferrer' }, t('detail.openOriginal'))
            ),
            h('div', { className: 'xmw-detail-info' },
              h('div', { className: 'xmw-detail-head' },
                h('div', { className: 'xmw-detail-top' },
                  h('span', { className: 'xmw-pill' }, selected.ownerName || t('owner.defaultName')),
                  h('span', { className: 'xmw-pill' }, selected.category),
                  isCur ? h('span', { className: 'xmw-pill is-solid' }, '✦ ' + t('card.current')) : null
                ),
                h('div', { className: 'xmw-dtitle-row' },
                  h('h2', { className: 'xmw-dtitle' }, selected.name),
                  h('button', { type: 'button', className: 'xmw-edit-btn', onClick: () => openEdit(selected) }, '✎ ' + t('detail.edit'))
                ),
                selected.occasion ? h('p', { className: 'xmw-docc' }, selected.occasion) : null
              ),
              h('p', { className: 'xmw-ddesc' }, selected.description || ''),
              h('div', null,
                h('div', { className: 'xmw-sec-title' }, t('detail.traits')),
                h('div', { className: 'xmw-traits' },
                  h('span', { className: 'xmw-trait' }, h('b', null, t('detail.ears')), selected.traits && selected.traits.earFins ? t('detail.ears.old') : t('detail.ears.none')),
                  h('span', { className: 'xmw-trait' }, h('b', null, t('detail.tail')), t('detail.tail.' + tailKey(selected)))
                ),
                h('p', { className: 'xmw-traitnote' }, t('detail.traitsHint'))
              ),
              (selected.tags || []).length ? h('div', null,
                h('div', { className: 'xmw-sec-title' }, t('detail.tags')),
                h('div', { className: 'xmw-tags' }, ...selected.tags.map((x) => h('span', { key: x, className: 'xmw-tag' }, x)))
              ) : null,
              h('div', null,
                h('div', { className: 'xmw-sec-title' }, t('detail.prompt')),
                h('button', { type: 'button', className: 'xmw-snippet', onClick: () => setPromptTarget({ id: selected.id, name: selected.name }), title: t('detail.genPrompt') }, selected.prompt || t('prompt.empty'))
              ),
              h('div', null,
                h('div', { className: 'xmw-sec-title' }, t('detail.refs', { n: refs.length })),
                refs.length ? h('div', { className: 'xmw-refs' }, ...refs.map((p, i) => h('button', { key: i, type: 'button', className: 'xmw-ref', onClick: () => setRefView({ url: refUrl(selected, i), label: `${selected.name} · ${t('detail.refCap', { n: i + 1 })}` }), title: t('detail.refHint') },
                  h('span', { className: 'xmw-ref-img' }, h('img', { src: refUrl(selected, i), alt: t('ref.alt', { name: selected.name, n: i + 1 }), loading: 'lazy', decoding: 'async', draggable: false })),
                  h('span', { className: 'xmw-ref-cap' }, t('detail.refCap', { n: i + 1 }))
                ))) : h('p', { className: 'xmw-docc' }, t('detail.noRefs')),
                refs.length ? h('div', { className: 'xmw-hint' }, t('detail.refHint')) : null
              ),
              selected.promptNotes ? h('div', { className: 'xmw-note' }, h('b', null, t('detail.notes') + '：'), selected.promptNotes) : null,
              srcParts.length ? h('div', { className: 'xmw-source' }, t('detail.source') + ' · ' + srcParts.join(' · ')) : null,
              h('div', { className: 'xmw-dfoot' },
                h('button', { type: 'button', className: 'xmw-primary' + (isCur ? ' is-current' : ''), disabled: isCur || busy, onClick: () => switchTo(selected) }, busy ? t('detail.setting') : (isCur ? t('detail.currentBtn') : t('detail.setCurrent'))),
                h('button', { type: 'button', className: 'xmw-ghost', onClick: () => setPromptTarget({ id: selected.id, name: selected.name }) }, '✦ ' + t('detail.genPrompt'))
              )
            )
          )
        );
      }

      return h('div', { className: 'xmw-root' },
        h('style', null, CSS),
        hero, ownersBar, toolbar, main,
        detail,
        promptTarget ? h(PromptDialog, { key: 'prompt-' + promptTarget.id, t, target: promptTarget, onClose: () => setPromptTarget(null) }) : null,
        editTarget ? h(EditDialog, { key: 'edit-' + (editTarget.mode === 'edit' ? editTarget.item.id : 'new'), t, target: editTarget, categories, owners: ownerItems, onClose: () => setEditTarget(null), onSaved }) : null,
        ownerDialog ? h(OwnerDialog, { key: 'owners', t, owners: ownerItems, onClose: () => setOwnerDialog(false), onChanged: (st) => { if (st) setState(st); }, onToast: setToast }) : null,
        refView ? h(Lightbox, { t, view: refView, onClose: () => setRefView(null) }) : null,
        toast ? h('div', { className: 'xmw-toast', role: toast.kind === 'error' ? 'alert' : 'status', 'aria-live': 'polite' }, h('span', { className: 'xmw-toast-dot' }), h('span', null, toast.text)) : null
      );
    }

    class WardrobeBoundary extends React.Component {
      constructor(props) { super(props); this.state = { error: null }; }
      static getDerivedStateFromError(error) { return { error }; }
      componentDidCatch(error) { try { console.error('[dsh-xiaoman-wardrobe]', error); } catch { /* ignore */ } }
      render() {
        if (this.state.error) {
          const lang = this.props.localeRef ? this.props.localeRef.value : 'zh';
          return h('div', { className: 'xmw-root xmw-crash' },
            h('style', null, CSS),
            h('div', { className: 'xmw-empty-ico' }, '✦'),
            h('h3', null, translate(lang, 'crash.title')),
            h('p', { style: { maxWidth: '560px', wordBreak: 'break-word' } }, String(this.state.error && this.state.error.message || this.state.error)),
            h('button', { type: 'button', className: 'xmw-primary', onClick: () => this.setState({ error: null }) }, translate(lang, 'crash.retry'))
          );
        }
        return this.props.children;
      }
    }
    function WardrobeShell(props) {
      return h(WardrobeBoundary, { localeRef: props.localeRef }, h(WardrobeApp, props));
    }

    return {
      inject: ['slots'],
      apply(ctx) {
        const localeRef = { value: readLocale(ctx) };
        try {
          ctx.effect(() => ctx.locale.register(NS, 'zh', ZH), 'dsh-xiaoman-wardrobe: zh dictionary');
          ctx.effect(() => ctx.locale.register(NS, 'en', EN), 'dsh-xiaoman-wardrobe: en dictionary');
        } catch { /* locale 服务不可用时仍可用内联字典 */ }
        const t = (key, params) => translate(localeRef.value, key, params);
        const localeSubscribe = (listener) => {
          try { return ctx.locale.subscribe(() => { localeRef.value = readLocale(ctx); listener(); }); }
          catch { return () => {}; }
        };
        try {
          ctx.slots.inject('main', () => ctx.slots.inject('sidebar.panellist', () => {
            const stopMain = ctx.slots.register({ name: 'main', key: PANEL_ID, inject: () => ({ t, localeSubscribe, localeRef }) }, WardrobeShell);
            const stopIcon = ctx.slots.register({ name: 'sidebar.panellist', id: PANEL_ID, order: 47, label: () => translate(localeRef.value, 'panel.title'), locale: NS }, WardrobeIcon);
            return () => { stopIcon(); stopMain(); };
          }));
        } catch (err) { try { console.error('[dsh-xiaoman-wardrobe] mount failed', err); } catch { /* ignore */ } }
      },
      __internals: { WardrobeApp, PromptDialog, EditDialog, Lightbox, translate, ZH, EN, ROUTE, PANEL_ID },
    };
  },
});
