# 动物城睡前故事

开始工作先读 README.md。用户已确认的插画方向是圆润短身、扁平纯色、无外描边；不要改成长腿角色、写实动画渲染或细密毛发。

## 绘制角色

- 必须先查看 `templates/characters.html` 与 `templates/角色绘制规范.md`。
- 母版是 `assets/characters/judy.svg`、`assets/characters/nick.svg`；所有故事使用 `assets/characters.js`。
- 新角色实例使用 `<g data-character="judy|nick" ...>`，先选表情、姿态与前后朝向，再按场景缩放；不要复制旧版的圆脸拼图。
- 尼克必须有两侧可辨的袖子、前臂和手掌；手掌与尾巴留出空隙，盖膝尾巴不能遮掉整只手。拿纸等道具要画接触点。
- 保留每一幕的情绪、视线、道具与动作；捧杯、抱盒、递物、盖尾巴不能被默认站姿替代。
- 修改母版或 `scripts/characters-runtime.js` 后运行 `python3 scripts/build-characters.py`，不要手改生成的 `assets/characters.js`。
- `output/` 是本地实验目录，不是后续绘画基准；第一版长身描边样稿已被用户否定。

## 验证

- 改图后按真实 CSS 视口 `390×844` 逐幕检查，确认表情清楚、道具关系正确、没有越界或遮住正文。
- 检查互动初态、点击后的终态、控制台错误与 `file://` 直接打开的行为。
- SVG 静态定位使用 `transform` 属性；不要对 SVG 内 `<g>` 写 CSS transform 动画。
- 故事文字和发布流程遵循 README.md；修改插画本身不需要重新审文字稿。
