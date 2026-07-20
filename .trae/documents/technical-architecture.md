## 1. 架构设计

```mermaid
graph TD
    A[React App] --> B[GameCanvas 组件]
    B --> C[GameEngine 游戏引擎]
    C --> D[Renderer 渲染器]
    C --> E[Physics 物理系统]
    C --> F[InputManager 输入管理]
    C --> G[AIController AI控制器]
    C --> H[StateManager 状态管理]
    D --> I[PixelSprite 像素精灵]
    D --> J[ParticleSystem 粒子系统]
    D --> K[SceneRenderer 场景渲染]
    H --> L[GameState 游戏状态机]
```

## 2. 技术描述

- **前端**: React@18 + TypeScript + TailwindCSS + Vite
- **游戏渲染**: HTML5 Canvas 2D API（自研轻量级游戏引擎）
- **状态管理**: React useState/useRef（游戏状态机）
- **动画**: 基于 requestAnimationFrame 的游戏循环
- **素材方案**: 程序生成像素精灵（通过 Canvas API 绘制像素矩阵），无需外部图片资源

## 3. 路由定义

本项目为单页游戏应用，无需路由系统。通过游戏状态机管理不同界面：

| 状态 | 说明 |
|-----|------|
| MENU | 开始菜单界面 |
| BATTLE | 对战中 |
| RESULT | 结算界面 |

## 4. 核心数据结构

```typescript
interface Mech {
  id: string;
  x: number;
  y: number;
  width: number;
  height: number;
  hp: number;
  maxHp: number;
  facing: 'left' | 'right';
  state: 'idle' | 'walk' | 'attack' | 'defend' | 'hit';
  stateTimer: number;
  velocityX: number;
  velocityY: number;
  isPlayer: boolean;
  color: string;
}

interface GameState {
  screen: 'menu' | 'battle' | 'result';
  player: Mech;
  enemy: Mech;
  particles: Particle[];
  cameraShake: number;
  winner: string | null;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
}
```

## 5. 游戏循环架构

```
requestAnimationFrame
    ├── processInput()      // 处理键盘输入
    ├── updateAI()          // AI逻辑更新
    ├── updatePhysics()     // 位置/速度/碰撞更新
    ├── updateStateTimers() // 状态机计时
    ├── checkCollisions()   // 攻击判定与伤害计算
    ├── updateParticles()   // 粒子系统更新
    └── render()            // 渲染所有元素
```

## 6. 素材方案

所有素材均通过 Canvas API 程序化生成：

### 6.1 机甲精灵（32x32 像素矩阵）
- 使用二维数组定义像素图案
- 每个像素映射到具体颜色
- 支持水平翻转实现朝向切换

### 6.2 动画帧
- 待机：2帧呼吸动画
- 行走：4帧步行动画
- 攻击：3帧挥砍动画
- 受击：1帧闪烁效果
- 防御：1帧护盾姿态

### 6.3 场景
- 背景：渐变填充 + 随机星星点
- 地面：像素块拼接平台
- 远景：视差滚动的像素建筑轮廓

### 6.4 特效
- 攻击：白色/橙色粒子爆发
- 受击：红色粒子 + 伤害数字
- 防御：蓝色半透明护盾矩形
