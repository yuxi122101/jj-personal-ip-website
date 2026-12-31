# JJ 徐雪娇 · 个人网站初稿

## 本地预览

在项目目录运行 `node preview.cjs`，然后选择以下入口。无需安装依赖或构建。

- [A/B 切换](http://127.0.0.1:5189/compare.html) 默认全宽展示 B 版。点击顶部 A、B 按钮切换版本，保留各自的浏览位置，自动暂停隐藏页的视频。
- [B 版 · 沉浸式影像墙](http://127.0.0.1:5189/b.html) 使用独立的 `b.html`、`b.css` 和 `b.js`，与 A 版共用本地素材。点击照片或视频进入大图浏览，使用方向键或滑动翻页，按 Esc 关闭。左上角切换总览，底部目录直达六个章节，筛选可按影像类型或主题浏览。SBS 受访信息和奖项见[关于 JJ](http://127.0.0.1:5189/b.html#profile)。
- [A 版 · 电影感履历](http://127.0.0.1:5189/) 保留在原网址。以下首屏与整页截图均为 A 版。

## A 版操作

可直接打开 [index.html](index.html)，也可以在项目目录运行 `node preview.cjs` 后访问 [本地预览](http://127.0.0.1:5189/)。预览进程只监听本机地址，支持视频分段读取和进度跳转。无需安装或构建。首屏由左右箭头或横向滑动切换。相册可用方向键、滑动或缩略图切换，按 Esc 关闭。网站跟随系统的减少动态效果设置。

[桌面首屏](preview/desktop.png) · [手机首屏](preview/mobile.png) · [桌面整页](preview/desktop-page.jpg) · [手机整页](preview/mobile-page.jpg)

## 视频

| 入口 | 来源 | 本地播放 |
| --- | --- | --- |
| [镜头中的JJ](http://127.0.0.1:5189/#interviews) | 压缩包演员目录中的[舞台对谈](https://drive.google.com/file/d/19y2VcgknQrizoWkpE_cDBNSd6wmlEa2C/view) | [02:53](assets/video/stage.mp4) · 1272 × 720 |
| [关于我的故事](http://127.0.0.1:5189/#story) | 压缩包《视频自述.txt》所指目录中的[《JJ的逆袭之路》](https://drive.google.com/file/d/1-tiapZ6JDtnodccG3wr_q6iVUcE2JQcw/view) | [11:30](assets/video/story.mp4) · 1280 × 720 |

两段视频均使用 H.264 画面和原 AAC 音轨。封面取自对应视频的 27.8 秒及 12 秒处。点击播放后才请求本地视频，可使用原生控件暂停、跳转及全屏。点击关闭按钮、背景或按 Esc 可退出，退出时停止播放并返回原入口。页面不预加载云盘内容。

[舞台对谈入口截图](preview/stage.jpg) · [故事入口截图](preview/story.jpg) · [加入视频前的整页截图](preview/v3/)

## 照片

本版保留需求中的简介和六个章节标题，使用用户提供的《网页照片.zip》。共收录 27 张不同图片，另存为去除 EXIF、位置等元数据的本地 WebP。原始压缩包未改动，不放入项目。可回看[初版截图](preview/v1/)和[上一版 22 张照片的整页截图](preview/v2/)。

首屏使用[商务合影](assets/photos/business-1.webp)右侧人物的局部。页面用 SVG 限定取景范围，未生成或重绘面部。第一版剪影图的局部光线仍用作装饰背景。后续有单独授权的正式肖像时，可直接替换 index.html 的 portrait-stage，不必修改相册中的原始构图。

| 入口 | 数量 | 使用依据 |
| --- | ---: | --- |
| 网球 | 2 | 网球目录 |
| 商业导师 | 3 | 导师目录中的活动与校园合影 |
| 演员 | 4 | 演员目录中的合影 |
| 荣誉与成就 | 2 | [奖杯](assets/photos/honours-1.webp)和[座谈会合影](assets/photos/honours-2.webp) |
| 品牌与商业版图 | 12 | 商业目录中的合影，不据此推断合作、投资、师承或代言关系 |
| 镜头中的JJ | 3 | 采访目录中的[演播室照片](assets/photos/studio-1.webp)及两张合影 |
| 媒体报道与行业关注 | 1 | [SBS 中文报道截图](assets/photos/press-1.webp)，未附可核验的原报道链接 |

首屏原文“2026年澳洲青年企业家TOP30”与奖杯的地理范围和称谓不同。奖杯刻有“TOP 30 · 2026 AUSTRALIA–CHINA OUTSTANDING EMERGING BUSINESS LEADERS”，本版暂译为“2026 澳中杰出新锐商业领袖 TOP 30”。该译名尚未核对主办方正式中文名称。SBS 受访者身份及职业介绍沿用用户提供的文案。图片只证明画面显示的内容。

新增的 5 张合影按压缩包原文件名记录。商业导师第 3 张为[牛津全球创业博士后](assets/photos/mentor-3.webp)。商务合影第 9 至 12 张依次为[李开复](assets/photos/business-9.webp)、[李斌](assets/photos/business-10.webp)、[雷军](assets/photos/business-11.webp)、[冯仑](assets/photos/business-12.webp)。照片在导出前已裁去胸牌或证书区域。页面和大图浏览均使用裁切后的版本。文件名仅作素材索引。

5 张单独的证书或证明及 1 张重复照片未纳入相册。影片和照片只用于本地预览。对外使用前仍需确认影像授权，逐帧检查影片中可能出现的证件、证书和个人信息。另待补公司品牌素材、报道原文和正式奖项译名。

相册入口由 index.html 中的 data-album 标记，额外照片在 site.js 的 albumItems 清单中按顺序维护。所有照片仅用于本地预览。

## 初版视觉素材记录

下列文件为第一版内置 ImageGen 生成的概念图及原始提示词。当前版本只保留背景光线和地球作为页面装饰。首屏人物和相册内容均来自用户提供的照片。左上角 [JJ 字母标识](assets/jj.svg) 为本稿绘制，不代表本人签名。

### [nocturne.webp](assets/nocturne.webp)

Original fine-art cinematic digital illustration, ultra-wide 16:9 landscape, 2400x1350. A widescreen, full-bleed film title background, absolutely NO typography. An anonymous, almost black, iconic adult feminine silhouette in strict profile, facing RIGHT and looking very slightly upwards. A powerful, serene posture. Just her head, long windblown hair and the sculptural high neck and shoulder of a sweeping black couture jacket. Not a photograph of a real person. The contour is the portrait: the entire interior of her face is pure dark midnight ink, completely unidentifiable, NO skin, NO visible facial features or eye details. An extremely fine silver-blue luminous rim along her forehead, nose, lips, chin. Behind her a spectacular concentrated icy white light blooms into a rich luminous cobalt blue sky with elevated, misty atmospheric depth. Wind sends hundreds of exquisitely fine strands of her long silky hair streaming to the left in slow motion, highlighted in electric sapphire and silver light, sweeping across frame, subtly dissolving into sparing silver dust and a few delicate lens glints. A suggestion of glossy deep blue silk folds and long windblown silver strands crossing the bottom edge. Avoid flat vectors, sci-fi robots or neon outlines. Expensive cinematic title sequence, tactile and richly detailed, beautifully restrained analog lens with soft halation, abyssal cool blacks. 
Composition is crucial: subject large entirely on right half. Top of head at 13% down, nose at 82% across and 43% down, chin at 58% down. Shoulders flow out of bottom edge. Leave the left 44% calm, beautifully near-black midnight with subtle blue light falloff, for overlaid website text that will be added separately. Upper edge is dark. Fine hair flowing across, but darkest on the left. Strong value contrast, majestic, minimal, dramatic. No letters, logos, text, border, graphics, no visible starscape, no objects or additional people.

### [horizon.webp](assets/horizon.webp)

A breathtaking cinematic photorealistic wallpaper. Widescreen 2.35:1 landscape. A distant quiet dawn over the deep midnight blue EARTH at night seen from orbit, with intricate tiny warmly glowing city lights tracing meandering coastlines and a hint of wispy cloud. A very slim vivid sapphire atmospheric rim with a single pinpoint silver sun just breaking at the exact center of the horizon, a gentle luminous blue glow. The arcing curved horizon stretches from lower left to lower right. Horizon at the center is 52% down the picture, the top 48% must be almost pitch black empty space with just a few understated faint stars. The Earth occupies only the bottom half and fades to pitch black at the lower edge. Balanced, serene, restrained. Like a premium 70mm film. Almost monochromatic ink black and deep cobalt blue with touches of tiny warm lights. No graphics, no labels, no text at all, no lines, no data overlays, no planets in the sky, no other subjects.

### [tennis.webp](assets/tennis.webp)

Create a sophisticated original editorial still life for a cinematic photo portfolio, full bleed wide landscape 16:10. Shot like 70mm analog film with a subtle layer of fine film grain, rich shadows, extremely beautiful tactile, sharp details, slightly dreamy highlights, an expensive art director's eye. Entirely object-based conceptual filler. No humans, no writing, no signage, absolutely no logos, no numbers or words, no typography, no watermark. A stylish close shot of a single white fuzzy tennis ball towards the center-right of a richly textured ultramarine blue hardcourt, resting at the edge of a razor sharp diagonal white court line. Part of a graphite tennis racket with a silver rim and finely strung strings, entering from the top right, casting a long graphic lattice shadow on the court. Diagonal shadows, striking cobalt and midnight blue colors, slanted afternoon sun catching the fuzz and making it shimmer. The subject area around 65% across the frame. Very graphic, simple yet breathtaking. Asymmetric composition, viewer almost looking down. Keep left third darker with just the textured court and shadow. No other balls, no yellow.

### [mentor.webp](assets/mentor.webp)

Create a sophisticated original editorial still life for a cinematic photo portfolio, full bleed wide landscape 16:10. Shot like 70mm analog film with a subtle layer of fine film grain, rich shadows, extremely beautiful tactile, sharp details, slightly dreamy highlights, an expensive art director's eye. Entirely object-based conceptual filler. No humans, no writing, no signage, absolutely no logos, no numbers or words, no typography, no watermark. Still life of an elegant open ivory notebook with a single black and silver pen laid across it on an extremely dark walnut conference table. The empty dark leather conference chairs, and an atmospheric city skyline behind a floor to ceiling window dissolve into cinematic defocus. Rich copper golden shafts of light from low morning sun across the scene from the right, deep ink black shadows. Wide low angle closeup from table height, focused on the notebook. Reflections. Thoughtful, the quiet minute before a mentoring session. No legible writing anywhere.

### [cinema.webp](assets/cinema.webp)

Create a sophisticated original editorial still life for a cinematic photo portfolio, full bleed wide landscape 16:10. Shot like 70mm analog film with a subtle layer of fine film grain, rich shadows, extremely beautiful tactile, sharp details, slightly dreamy highlights, an expensive art director's eye. Entirely object-based conceptual filler. No humans, no writing, no signage, absolutely no logos, no numbers or words, no typography, no watermark. A single vintage black cinema fresnel light on the right side of an empty atmospheric film soundstage. Close framing on the lens and metal barn doors, soft luminous champagne warm beam casting dramatic soft rays through suspended dust towards dark left. Cinema backstage, poetry, amber and midnight, subtle anamorphic flares and almost black velvety shadows throughout. Faint second out of focus tiny practical in the depth. Lens glowing. No director's chair. No clapperboard.

### [honours.webp](assets/honours.webp)

Create a sophisticated original editorial still life for a cinematic photo portfolio, full bleed wide landscape 16:10. Shot like 70mm analog film with a subtle layer of fine film grain, rich shadows, extremely beautiful tactile, sharp details, slightly dreamy highlights, an expensive art director's eye. Entirely object-based conceptual filler. No humans, no writing, no signage, absolutely no logos, no numbers or words, no typography, no watermark. Extreme macro of a real sculptural golden laurel branch, meticulously crafted individual gold metallic laurel leaves with fine veins, sweeping up diagonally from bottom left towards top right on black velvet. Off-center diagonal composition, lush inky black negative space. A shaft of glistening warm side lighting grazes the textured gold, shallow depth of field. A symbol only, NO trophy, no award, no medallion, no certificate, no letters.

### [city.webp](assets/city.webp)

Create a sophisticated original editorial still life for a cinematic photo portfolio, full bleed wide landscape 16:10. Shot like 70mm analog film with a subtle layer of fine film grain, rich shadows, extremely beautiful tactile, sharp details, slightly dreamy highlights, an expensive art director's eye. Entirely object-based conceptual filler. No humans, no writing, no signage, absolutely no logos, no numbers or words, no typography, no watermark. Powerful graphic abstract architectural fine art. Looking vertically up through the space between two modern glass and steel towers, their dark blue facades reflecting the silver late evening sky and each other's slightly distorted geometric patterns. Asymmetrical, receding, dramatic precise perspective. Very sleek linear luminous shapes of light, minimal diagonal bands of silver and teal blue against rich black and cobalt blue. No signs, no antennae, no text.

### [radio.webp](assets/radio.webp)

Create a sophisticated original editorial still life for a cinematic photo portfolio, full bleed wide landscape 16:10. Shot like 70mm analog film with a subtle layer of fine film grain, rich shadows, extremely beautiful tactile, sharp details, slightly dreamy highlights, an expensive art director's eye. Entirely object-based conceptual filler. No humans, no writing, no signage, absolutely no logos, no numbers or words, no typography, no watermark. A close-up of a modern classic suspended radio broadcaster's professional silver metal studio microphone and black shock mount dramatically backlit in deep blue with a faint hint of purple in a recording studio. It hangs diagonally from the upper right towards the center-right. Center of the capsule around 70 percent across. The grill has tactile shining silver metal mesh. Out of focus small bokeh in blues, an occasional tiny amber practical in a quiet, dark soundproof booth behind. Moody studio alternative album cover. Deep shadow on the left.

### [press.webp](assets/press.webp)

Create a sophisticated original editorial still life for a cinematic photo portfolio, full bleed wide landscape 16:10. Shot like 70mm analog film with a subtle layer of fine film grain, rich shadows, extremely beautiful tactile, sharp details, slightly dreamy highlights, an expensive art director's eye. Entirely object-based conceptual filler. No humans, no writing, no signage, absolutely no logos, no numbers or words, no typography, no watermark. Elegant extreme close up of the intersecting curved page edges of folded, stacked sheets of matte ivory newsprint paper. Light catches curls, crisp edges, inky deep cool blue shadows, faint soft bokeh. Macro abstract landscape of white paper architectural folds and curls. Monochrome cool silver, ink tones. No ink or type is visible, just the paper edges. No text, no masthead, no graphics.

### [stage.webp](assets/stage.webp)

A minimalist wide full-bleed cinematic film still for a documentary title background. A single EMPTY vintage black director's chair seen from the back, positioned at 72% horizontal and 57% vertical. Set on an empty, dark, almost black soundstage. One powerful diagonal beam of soft, cool blue-white light from the upper right barely illuminates the dark chair and a pool of light on the reflective stage floor, tiny dust floating in the beam, subtle indigo atmospheric haze and long shadows, a heavy black velvet curtain in shadow on the far right. Deep black and sapphire blue. Striking chiaroscuro. Beautiful, moody, understated. The whole of the chair including its legs is well within the image with plenty of space above and below. The left half must remain empty and black, negative space for titles that will be added later. Absolutely NO text, no writing of any kind, no letters, no typography, no logos or watermark or UI, no play icon, no people, no additional props. Wide 2:1 landscape.
