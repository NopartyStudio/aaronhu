---
title: 圆 · 定理复习手册
slug: theorem-of-circles
description: 本文通过 5 个母定理，帮助记忆圆的 20 条常用定理
date: 2026-12-12
tags:
  - 初中数学
  - 几何
---
## §0 先看地图：圆里其实只有 5 个母定理

觉得定理多，是因为它们被摊成了 20 多条。其实所有圆中定理都从**同一句话**长出来：

> **圆上每一点到圆心的距离都等于半径。**

这句话给你三把钥匙，5 个母定理就挂在这三把钥匙上。

### 三把钥匙

| 钥匙 | 内容 | 什么时候用 |
|---|---|---|
| **钥匙 1** | 半径都相等 → 见到圆心就连半径，立刻白送一个等腰三角形 | 任何证明的第一步 |
| **钥匙 2** | 圆既是旋转对称图形，又是轴对称图形 | "转"出圆心角定理，"折"出垂径定理 |
| **钥匙 3** | 同一段弧对着许多个圆周角，它们都相等 | 找相似三角形、证四点共圆 |

### 定理依赖树（背这张图，比背 20 条定理快）

```
                        圆的定义：到圆心距离都等于半径
                                   │
        ┌──────────────────────────┴──────────────────────────┐
     旋转对称                                              轴对称
        │                                                    │
  M1 圆心角定理                                        M3 垂径定理
  （转一圈重合）                                      （沿直径对折重合）
        │                                                    │
  M2 圆周角定理                                             ├─ 勾股计算
  （边上的是中间的一半）                                    ├─ 同心圆环
        │                                                    └─ 平行弦（分类讨论）
        ├──► 同弧同角 ────────┐
        ├──► 直径出直角       │
        ├──► 斜边中线         ├──►  M5 圆幂定理
        ├──► 内接四边形 ──────┤      （三条定理，其实是一条）
        └──► 弦切角 ──────────┘
                                   ▲
                                   │
        直线与圆 d = r 的临界 ──► M4 切线系（性质 / 判定 / 切线长 / 弦切角）
```

**读法**：M5 之所以放在最后，是因为它的三种证明，正好把上面四个推论各用了一次。
所以顺序是 **M1 → M2 → M3 → M4 → M5**，前一个给后一个当工具。

---

## §1 母定理一：圆心角定理

### 定理

在同圆或等圆中，相等的圆心角所对的**弧**相等、所对的**弦**相等、所对弦的**弦心距**也相等。

![](/assets/blog/theorem-of-circles-01.svg)

### 证明（旋转法，一步到位）

把圆 O 绕圆心旋转，使射线 OA 与 O′A′ 重合。

- 因为 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OA</mi><mo>=</mo><mi>O'</mi><mi>A'</mi><mo>=</mo><mi>r</mi></mrow></mstyle></math>（半径），所以点 A 落在 A′ 上；
- 因为 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>AOB</mi><mo>=</mo><mo>∠</mo><mi>A'</mi><mi>O'</mi><mi>B'</mi></mrow></mstyle></math>，所以射线 OB 与 O′B′ 重合，点 B 落在 B′ 上；
- 于是整个扇形（弧 + 弦 + 弦心距）与另一个扇形**完全重合**。

所以弧相等、弦相等、弦心距相等。∎

> 这条"定理"严格说不算证出来的，是**转**出来的：圆转多少度都跟自己重合，这是圆最特殊的性质。

### 一句话记住

> **圆心角是总司令，弧、弦、弦心距都听它指挥。**

### 推论（四合一）

在同圆或等圆中，下面四组量，**知道一组相等，其余三组全相等**：

① 圆心角相等　② 弧相等　③ 弦相等　④ 弦心距相等

### 易错

- 只对**同圆或等圆**成立。两个半径不同的圆，弦一样长，弧可不一样长。
- 弦相等 ⇒ 弧相等，要说清是**劣弧**（优弧有两条，容易出错）。

---

## §2 母定理二：圆周角定理

### 定理

一条弧所对的圆周角，等于它所对的圆心角的**一半**：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BAC</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>∠</mo><mi>BOC</mi></mrow></mstyle></math>

![](/assets/blog/theorem-of-circles-02.svg)

### 证明（关键动作：连半径造等腰，用外角翻倍）

**情况①：圆心 O 在圆周角的一条边上**（AB 是直径）。

连 OC。

- ∵ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OA</mi><mo>=</mo><mi>OC</mi></mrow></mstyle></math>（半径）　∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>OCA</mi><mo>=</mo><mo>∠</mo><mi>OAC</mi></mrow></mstyle></math>
- 又 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BOC</mi></mrow></mstyle></math> 是 △AOC 的**外角**　∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BOC</mi><mo>=</mo><mo>∠</mo><mi>OAC</mi><mo>+</mo><mo>∠</mo><mi>OCA</mi><mo>=</mo><mn>2</mn><mo>∠</mo><mi>OAC</mi></mrow></mstyle></math>
- ∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>OAC</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>∠</mo><mi>BOC</mi></mrow></mstyle></math>

**情况②③：圆心在角的内部 / 外部。**

过 A 作直径 AD，把 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BAC</mi></mrow></mstyle></math> 拆成两个"情况①"，再同加或同减即可。∎

> 为什么必须分三种情况？因为圆心相对这个角有三种位置。这一步不是为了难，而是让你记住：**分类讨论的标准是"圆心的位置"**。

### 一句话记住

> **半径是"等腰三角形制造机"，外角把边上的角翻倍搬到圆心。**

### 五条推论（全部一行证明）

**推论 1（同弧同角）** 同弧或等弧所对的圆周角相等；反过来，相等的圆周角所对的弧相等。

> 证：都等于同一个圆心角的一半。

**推论 2（直径出直角）** 直径所对的圆周角是 90°；反过来，90° 的圆周角所对的弦是直径。

> 证：直径所对的圆心角是 180°，一半就是 90°。反过来，90° 的圆周角 ⇒ 圆心角 180° ⇒ 圆心落在弦上 ⇒ 这条弦是直径。

> **"直径出直角，直角出直径。"** 一句话两个方向，考试最常见。

![](/assets/blog/theorem-of-circles-03.svg)

**推论 3（斜边中线）** 三角形一边上的中线等于这边的一半 ⇒ 这个三角形是直角三角形。

> 证：设 D 是 BC 的中点，<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>AD</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>BC</mi></mrow></mstyle></math>，则 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>DA</mi><mo>=</mo><mi>DB</mi><mo>=</mo><mi>DC</mi></mrow></mstyle></math>。于是 A、B、C 都在以 D 为圆心、DB 为半径的圆上，BC 是直径，所以 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>A</mi><mo>=</mo><mn>90</mn><mo>°</mo></mrow></mstyle></math>。

> **"中线等于一半，说明藏着个圆。"** —— 反过来，"直角三角形斜边中线等于斜边一半"是同一个事实。

![](/assets/blog/theorem-of-circles-04.svg)

**推论 4（平行弦）** 圆中两条平行弦所夹的弧相等。

> 证：连 AC。AB ∥ CD ⇒ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BAC</mi><mo>=</mo><mo>∠</mo><mi>ACD</mi></mrow></mstyle></math>（内错角）⇒ 等圆周角对等弧 ⇒ 弧 BC = 弧 AD。

**推论 5（内接四边形）** 圆内接四边形对角互补；它的一个外角等于它的内对角。

> 证：<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>A</mi></mrow></mstyle></math> 与 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>C</mi></mrow></mstyle></math> 所对的弧拼起来是**整个圆**，对应的圆心角拼起来是 360°，各取一半：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>A</mi><mo>+</mo><mo>∠</mo><mi>C</mi><mo>=</mo><mn>180</mn><mo>°</mo></mrow></mstyle></math>

> 同理 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>B</mi><mo>+</mo><mo>∠</mo><mi>D</mi><mo>=</mo><mn>180</mn><mo>°</mo></mrow></mstyle></math>。
> **"两个对角分掉整个圆，各拿一半，合起来 180°。"**

> 逆定理（判断四点共圆）：四边形对角互补 ⇒ 四点共圆。

![](/assets/blog/theorem-of-circles-05.svg)

---

## §3 母定理三：垂径定理

### 定理

垂直于弦的直径，**平分这条弦**，并且**平分弦所对的两条弧**。

![](/assets/blog/theorem-of-circles-06.svg)

### 证明（本质就是"三线合一"）

设直径 CD ⊥ 弦 AB 于 M，连 OA、OB。

- <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OA</mi><mo>=</mo><mi>OB</mi></mrow></mstyle></math>（半径），<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OM</mi><mo>⊥</mo><mi>AB</mi></mrow></mstyle></math>
- ∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>Rt</mi><mo>△</mo><mi>OAM</mi><mo>≌</mo><mi>Rt</mi><mo>△</mo><mi>OBM</mi></mrow></mstyle></math>（HL）
- ∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>AM</mi><mo>=</mo><mi>MB</mi></mrow></mstyle></math>，且 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>AOM</mi><mo>=</mo><mo>∠</mo><mi>BOM</mi></mrow></mstyle></math>
- 由 M1（圆心角定理）⇒ 弧 AC = 弧 BC；同理弧 AD = 弧 BD ∎

### 一句话记住

> **等腰三角形底边上的高，一垂就平分 —— 圆只负责提供 OA = OB。**

### 推论（知二推二）

四个条件：① 过圆心　② 垂直于弦　③ 平分弦　④ 平分弦所对的弧。
**任取两个（作条件用时弦不能是直径），可以推出另外两个。**

### 计算模型（考试主战场）

设半径 <math><mstyle displaystyle="true" scriptlevel="0"><mi>r</mi></mstyle></math>、弦心距 <math><mstyle displaystyle="true" scriptlevel="0"><mi>d</mi></mstyle></math>、弦长 <math><mstyle displaystyle="true" scriptlevel="0"><mi>a</mi></mstyle></math>：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><msup><mi>r</mi><mn>2</mn></msup><mo>=</mo><msup><mi>d</mi><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><mfrac><mi>a</mi><mn>2</mn></mfrac><mo>)</mo></mrow><mn>2</mn></msup></mrow></mstyle></math>

> 半径、弦心距、半弦构成直角三角形。拱高 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>h</mi><mo>=</mo><mi>r</mi><mo>-</mo><mi>d</mi></mrow></mstyle></math>。

同心圆环面积：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>S</mi><mo>=</mo><mi>π</mi><mo>(</mo><msup><mi>R</mi><mn>2</mn></msup><mo>-</mo><msup><mi>r</mi><mn>2</mn></msup><mo>)</mo><mo>=</mo><mi>π</mi><mo>·</mo><msup><mrow><mo>(</mo><mtext>半弦</mtext><mo>)</mo></mrow><mn>2</mn></msup></mrow></mstyle></math>

> 环的面积只取决于大圆里那条切小圆的弦。

### 易错

- **平分弦的直径不一定垂直于弦**：如果那条"弦"本身就是直径，任何直径都平分它。所以"知二推二"里，一旦 ③ 是条件，必须补一句"弦不是直径"。
- **平行弦要分类**：两条平行弦之间的距离 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>=</mo><msub><mi>d</mi><mn>1</mn></msub><mo>+</mo><msub><mi>d</mi><mn>2</mn></msub></mrow></mstyle></math>（圆心在两弦之间）或 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>=</mo><mo>&#124;</mo><msub><mi>d</mi><mn>1</mn></msub><mo>-</mo><msub><mi>d</mi><mn>2</mn></msub><mo>&#124;</mo></mrow></mstyle></math>（圆心在同侧）。少一种情况就丢分。

![](/assets/blog/theorem-of-circles-07.svg)

---

## §4 母定理四：切线系

一条直线和圆的位置，由**圆心到直线的距离 <math><mstyle displaystyle="true" scriptlevel="0"><mi>d</mi></mstyle></math>** 和**半径 <math><mstyle displaystyle="true" scriptlevel="0"><mi>r</mi></mstyle></math>** 决定：

![](/assets/blog/theorem-of-circles-08.svg)

> **<math><mstyle displaystyle="true" scriptlevel="0"><mi>d</mi></mstyle></math> 与 <math><mstyle displaystyle="true" scriptlevel="0"><mi>r</mi></mstyle></math> 比大小，中间那条等号线就是"相切"。** 切线不是"碰巧碰到"，而是 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>=</mo><mi>r</mi></mrow></mstyle></math> 这个临界状态。

### 4.1 切线性质定理

**定理**：圆的切线垂直于过切点的半径。

![](/assets/blog/theorem-of-circles-09.svg)

**证明（反证法）**：设切线切 ⊙O 于 P。若 OP 不垂直于切线，过 O 作 OH ⊥ 切线 于 H，则 H ≠ P，且在 Rt△OPH 中

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OH</mi><mo>&lt;</mo><mi>OP</mi><mo>=</mo><mi>r</mi></mrow></mstyle></math>

于是 OH < r，H 在圆内，切线与圆还有第二个公共点，与"相切只有一个公共点"矛盾。∎

> **"只有一个公共点"逼出了垂直**：圆心到直线的最短距离是垂直距离，而垂足恰好就是切点。

**推论（三合一）**：过圆心、过切点、垂直于切线，三者知二推一。

### 4.2 切线判定定理

**定理**：经过半径的外端，并且垂直于这条半径的直线是圆的切线。

两条路，看清题目给的是哪一种：

| 题目的信号 | 做法 | 口诀 |
|---|---|---|
| 直线已经过圆上某点（有切点） | 连半径，证垂直 | **有点连半径** |
| 不知道直线上哪点是切点 | 作垂线，证 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>=</mo><mi>r</mi></mrow></mstyle></math> | **无点作垂线** |

这是切线题的第一道岔路口，走错方向整道题就废了。

### 4.3 切线长定理

**定理**：从圆外一点 P 引圆的两条切线 PA、PB，则 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>=</mo><mi>PB</mi></mrow></mstyle></math>，且 OP 平分 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>APB</mi></mrow></mstyle></math>。

![](/assets/blog/theorem-of-circles-10.svg)

**证明（全等）**：连 OA、OB。

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>OAP</mi><mo>=</mo><mo>∠</mo><mi>OBP</mi><mo>=</mo><mn>90</mn><mo>°</mo><mo>,</mo><mspace width="0.5em"/><mi>OA</mi><mo>=</mo><mi>OB</mi><mo>,</mo><mspace width="0.5em"/><mi>OP</mi><mo>=</mo><mi>OP</mi></mrow></mstyle></math>

（切线性质 + 半径相等 + 公共边）

- ∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>Rt</mi><mo>△</mo><mi>OAP</mi><mo>≌</mo><mi>Rt</mi><mo>△</mo><mi>OBP</mi></mrow></mstyle></math>（HL）
- ∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>=</mo><mi>PB</mi></mrow></mstyle></math>，<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>APO</mi><mo>=</mo><mo>∠</mo><mi>BPO</mi></mrow></mstyle></math> ∎

**顺带收获**：<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OA</mi><mo>=</mo><mi>OB</mi></mrow></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>=</mo><mi>PB</mi></mrow></mstyle></math> ⇒ OP 是 AB 的垂直平分线，即

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OP</mi><mo>⊥</mo><mi>AB</mi></mrow></mstyle></math>

> **"两条切线一画，全等三角形就出来了。"** 切线长相等、夹角被平分、连心线垂直平分切点弦，三件事一次全给。

**用法**：内切圆题里，三个切点把三条边分成三组相等线段，设其中一组为 <math><mstyle displaystyle="true" scriptlevel="0"><mi>x</mi></mstyle></math>，列方程即可。

### 4.4 弦切角定理

**定理**：弦切角等于它所夹的弧所对的圆周角。

![](/assets/blog/theorem-of-circles-11.svg)

**证明（作直径，借 90°）**：设 AB 是弦，AT 切圆于 A。过 A 作直径 AD。

- AD 是直径且 AT 是切线 ⇒ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>DAT</mi><mo>=</mo><mn>90</mn><mo>°</mo></mrow></mstyle></math>
- ∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>DAB</mi><mo>=</mo><mn>90</mn><mo>°</mo><mo>-</mo><mo>∠</mo><mi>TAB</mi></mrow></mstyle></math>
- AD 是直径 ⇒ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>ABD</mi><mo>=</mo><mn>90</mn><mo>°</mo></mrow></mstyle></math> ⇒

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>ADB</mi><mo>=</mo><mn>90</mn><mo>°</mo><mo>-</mo><mo>∠</mo><mi>DAB</mi><mo>=</mo><mo>∠</mo><mi>TAB</mi></mrow></mstyle></math>

- 又 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>ADB</mi><mo>=</mo><mo>∠</mo><mi>ACB</mi></mrow></mstyle></math>（同弧 AB）
- ∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>TAB</mi><mo>=</mo><mo>∠</mo><mi>ACB</mi></mrow></mstyle></math> ∎

> **"作一条直径，把 90° 借出来，弦切角就变成圆周角。"** 这个套路记住，比背结论管用。

---

## §5 圆与圆的位置关系

把 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>&#124;</mo><mi>R</mi><mo>-</mo><mi>r</mi><mo>&#124;</mo></mrow></mstyle></math> 和 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>R</mi><mo>+</mo><mi>r</mi></mrow></mstyle></math> 标在数轴上，**<math><mstyle displaystyle="true" scriptlevel="0"><mi>d</mi></mstyle></math> 落在哪一段，就是哪种关系**：

![](/assets/blog/theorem-of-circles-12.svg)

| 位置 | <math><mstyle displaystyle="true" scriptlevel="0"><mi>d</mi></mstyle></math> 的范围 | 公共点 | 公切线条数 |
|---|---|---|---|
| 外离 | <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>&gt;</mo><mi>R</mi><mo>+</mo><mi>r</mi></mrow></mstyle></math> | 0 | 4 |
| 外切 | <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>=</mo><mi>R</mi><mo>+</mo><mi>r</mi></mrow></mstyle></math> | 1 | 3 |
| 相交 | <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>&#124;</mo><mi>R</mi><mo>-</mo><mi>r</mi><mo>&#124;</mo><mo>&lt;</mo><mi>d</mi><mo>&lt;</mo><mi>R</mi><mo>+</mo><mi>r</mi></mrow></mstyle></math> | 2 | 2 |
| 内切 | <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>=</mo><mo>&#124;</mo><mi>R</mi><mo>-</mo><mi>r</mi><mo>&#124;</mo></mrow></mstyle></math> | 1 | 1 |
| 内含 | <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>&lt;</mo><mo>&#124;</mo><mi>R</mi><mo>-</mo><mi>r</mi><mo>&#124;</mo></mrow></mstyle></math> | 0 | 0 |

> **"每靠近一步，公切线就少一条"**：4 → 3 → 2 → 1 → 0。
> 内切、内含的分界线和外切用的是同一个思路：**看 <math><mstyle displaystyle="true" scriptlevel="0"><mi>d</mi></mstyle></math> 与 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>R</mi><mo>±</mo><mi>r</mi></mrow></mstyle></math> 谁大**。

**两个常用结论**：

- 两圆相交时，**连心线垂直平分公共弦**（连心线是公共弦的中垂线）。
- 两圆相切时，**连心线过切点**，圆心距 = <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>R</mi><mo>±</mo><mi>r</mi></mrow></mstyle></math>。

---

## §6 三角形三心（不是母定理，是查表题）

![](/assets/blog/theorem-of-circles-13.svg)

| | 是什么的交点 | 到谁的距离相等 | 关键结论 |
|---|---|---|---|
| **外心 O** | 三边中垂线 | 到三个**顶点** | 外接圆圆心；直角三角形外心在斜边中点，钝角三角形外心在形外 |
| **内心 I** | 三条**角平分线** | 到三条**边** | 内切圆圆心；<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>r</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>S</mi></mrow><mrow><mi>a</mi><mo>+</mo><mi>b</mi><mo>+</mo><mi>c</mi></mrow></mfrac></mrow></mstyle></math> |
| **旁心 <math><mstyle displaystyle="true" scriptlevel="0"><msub><mi>I</mi><mi>a</mi></msub></mstyle></math>** | 一个内角平分线 + 另两个外角平分线 | 到三条边**所在直线** | 旁切圆圆心 |

### 记忆主线

> **中垂线管顶点，角平分线管边。**
> 到**点**等距 → 找中垂线；到**线**等距 → 找角平分线。

三心都只是这两句话的应用，不用背"心"的名字。

### 两个角度公式的证明（都很短）

内心：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BIC</mi><mo>=</mo><mn>180</mn><mo>°</mo><mo>-</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>(</mo><mo>∠</mo><mi>B</mi><mo>+</mo><mo>∠</mo><mi>C</mi><mo>)</mo><mo>=</mo><mn>180</mn><mo>°</mo><mo>-</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>(</mo><mn>180</mn><mo>°</mo><mo>-</mo><mo>∠</mo><mi>A</mi><mo>)</mo><mo>=</mo><mn>90</mn><mo>°</mo><mo>+</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>∠</mo><mi>A</mi></mrow></mstyle></math>

（角平分线把 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>B</mi></mrow></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>C</mi></mrow></mstyle></math> 各切一半）

旁心：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>B</mi><msub><mi>I</mi><mi>a</mi></msub><mi>C</mi><mo>=</mo><mn>180</mn><mo>°</mo><mo>-</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>(</mo><mn>180</mn><mo>°</mo><mo>-</mo><mo>∠</mo><mi>B</mi><mo>)</mo><mo>-</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>(</mo><mn>180</mn><mo>°</mo><mo>-</mo><mo>∠</mo><mi>C</mi><mo>)</mo><mo>=</mo><mn>90</mn><mo>°</mo><mo>-</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>∠</mo><mi>A</mi></mrow></mstyle></math>

（外角平分线，用的是"补角的一半"）

### 坐标计算（第 12 讲）

- **外心**：设 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>O</mi><mo>(</mo><mi>x</mi><mo>,</mo><mi>y</mi><mo>)</mo></mrow></mstyle></math>，用 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><msup><mrow><mo>&#124;</mo><mi>OA</mi><mo>&#124;</mo></mrow><mn>2</mn></msup><mo>=</mo><msup><mrow><mo>&#124;</mo><mi>OB</mi><mo>&#124;</mo></mrow><mn>2</mn></msup><mo>=</mo><msup><mrow><mo>&#124;</mo><mi>OC</mi><mo>&#124;</mo></mrow><mn>2</mn></msup></mrow></mstyle></math> 列两个方程解，等价于"两中垂线求交点"。
- **内心**：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>I</mi><mo>=</mo><mfrac><mrow><mi>a</mi><mo>·</mo><mi>A</mi><mo>+</mo><mi>b</mi><mo>·</mo><mi>B</mi><mo>+</mo><mi>c</mi><mo>·</mo><mi>C</mi></mrow><mrow><mi>a</mi><mo>+</mo><mi>b</mi><mo>+</mo><mi>c</mi></mrow></mfrac></mrow></mstyle></math>

其中 <math><mstyle displaystyle="true" scriptlevel="0"><mi>a</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>b</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>c</mi></mstyle></math> 是 A、B、C 的**对边**长。
→ 口诀：**"对边越长，对面的顶点话语权越大。"**

- **旁心**：把上式中对应顶点的边长换成负号：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><msub><mi>I</mi><mi>a</mi></msub><mo>=</mo><mfrac><mrow><mo>-</mo><mi>a</mi><mo>·</mo><mi>A</mi><mo>+</mo><mi>b</mi><mo>·</mo><mi>B</mi><mo>+</mo><mi>c</mi><mo>·</mo><mi>C</mi></mrow><mrow><mo>-</mo><mi>a</mi><mo>+</mo><mi>b</mi><mo>+</mo><mi>c</mi></mrow></mfrac></mrow></mstyle></math>

- **半径**：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>R</mi><mo>=</mo><mfrac><mi>abc</mi><mrow><mn>4</mn><mi>S</mi></mrow></mfrac><mo>,</mo><mspace width="1em"/><mi>r</mi><mo>=</mo><mfrac><mrow><mn>2</mn><mi>S</mi></mrow><mrow><mi>a</mi><mo>+</mo><mi>b</mi><mo>+</mo><mi>c</mi></mrow></mfrac></mrow></mstyle></math>

（<math><mstyle displaystyle="true" scriptlevel="0"><mi>S</mi></mstyle></math> 为面积）

---

## §7 母定理五：圆幂定理

前面四个母定理，最后在这里汇合。

### 7.1 相交弦定理（P 在圆内）

**定理**：圆内两条相交弦被交点分成的两段之积相等：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>·</mo><mi>PB</mi><mo>=</mo><mi>PC</mi><mo>·</mo><mi>PD</mi></mrow></mstyle></math>

![](/assets/blog/theorem-of-circles-14.svg)

**证明（同弧同角 ⇒ 相似）**：连 AC、BD。

- <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>A</mi><mo>=</mo><mo>∠</mo><mi>D</mi></mrow></mstyle></math>（同弧 BC 所对的圆周角）
- <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>C</mi><mo>=</mo><mo>∠</mo><mi>B</mi></mrow></mstyle></math>（同弧 AD 所对）
- ∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>△</mo><mi>PAC</mi><mo>∽</mo><mo>△</mo><mi>PDB</mi></mrow></mstyle></math> ⇒

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mfrac><mi>PA</mi><mi>PD</mi></mfrac><mo>=</mo><mfrac><mi>PC</mi><mi>PB</mi></mfrac><mo>⇒</mo><mi>PA</mi><mo>·</mo><mi>PB</mi><mo>=</mo><mi>PC</mi><mo>·</mo><mi>PD</mi></mrow></mstyle></math>

### 7.2 割线定理（P 在圆外，两条割线）

**定理**：从圆外一点 P 引两条割线 PAB、PCD：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>·</mo><mi>PB</mi><mo>=</mo><mi>PC</mi><mo>·</mo><mi>PD</mi></mrow></mstyle></math>

![](/assets/blog/theorem-of-circles-15.svg)

**证明（内接四边形外角 ⇒ 相似）**：连 AC、BD。

- A、B、D、C 四点共圆，<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>PAC</mi></mrow></mstyle></math> 是圆内接四边形在 A 处的外角，等于内对角 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BDC</mi></mrow></mstyle></math>；而 D、C、P 共线，故 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BDC</mi><mo>=</mo><mo>∠</mo><mi>PDB</mi></mrow></mstyle></math>
- ∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>PAC</mi><mo>=</mo><mo>∠</mo><mi>PDB</mi></mrow></mstyle></math>，又 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>P</mi></mrow></mstyle></math> 公共
- ∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>△</mo><mi>PAC</mi><mo>∽</mo><mo>△</mo><mi>PDB</mi></mrow></mstyle></math> ⇒ 同上 ⇒ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>·</mo><mi>PB</mi><mo>=</mo><mi>PC</mi><mo>·</mo><mi>PD</mi></mrow></mstyle></math> ∎

### 7.3 切割线定理（一条切线 + 一条割线）

**定理**：PT 切圆于 T，PAB 是割线：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><msup><mi>PT</mi><mn>2</mn></msup><mo>=</mo><mi>PA</mi><mo>·</mo><mi>PB</mi></mrow></mstyle></math>

![](/assets/blog/theorem-of-circles-16.svg)

**证明（弦切角 ⇒ 相似）**：连 TA、TB。

- <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>PTA</mi><mo>=</mo><mo>∠</mo><mi>TBA</mi></mrow></mstyle></math>（弦切角定理）
- <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>P</mi></mrow></mstyle></math> 公共
- ∴ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>△</mo><mi>PTA</mi><mo>∽</mo><mo>△</mo><mi>PBT</mi></mrow></mstyle></math> ⇒

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mfrac><mi>PT</mi><mi>PB</mi></mfrac><mo>=</mo><mfrac><mi>PA</mi><mi>PT</mi></mfrac><mo>⇒</mo><msup><mi>PT</mi><mn>2</mn></msup><mo>=</mo><mi>PA</mi><mo>·</mo><mi>PB</mi></mrow></mstyle></math>

### 7.4 三条定理其实是一个：圆幂

设 P 到圆心距离为 <math><mstyle displaystyle="true" scriptlevel="0"><mi>d</mi></mstyle></math>，半径为 <math><mstyle displaystyle="true" scriptlevel="0"><mi>r</mi></mstyle></math>，则不管 P 在圆内还是圆外：

<math display="block"><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>·</mo><mi>PB</mi><mo>=</mo><mo>&#124;</mo><msup><mi>OP</mi><mn>2</mn></msup><mo>-</mo><msup><mi>r</mi><mn>2</mn></msup><mo>&#124;</mo></mrow></mstyle></math>

| P 的位置 | 乘积等于 | 说明 |
|---|---|---|
| 圆外（<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>&gt;</mo><mi>r</mi></mrow></mstyle></math>） | <math><mstyle displaystyle="true" scriptlevel="0"><mrow><msup><mi>d</mi><mn>2</mn></msup><mo>-</mo><msup><mi>r</mi><mn>2</mn></msup></mrow></mstyle></math> | 正好是切线长的平方 |
| 圆上（<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>=</mo><mi>r</mi></mrow></mstyle></math>） | <math><mstyle displaystyle="true" scriptlevel="0"><mn>0</mn></mstyle></math> | 退化成一点 |
| 圆内（<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>&lt;</mo><mi>r</mi></mrow></mstyle></math>） | <math><mstyle displaystyle="true" scriptlevel="0"><mrow><msup><mi>r</mi><mn>2</mn></msup><mo>-</mo><msup><mi>d</mi><mn>2</mn></msup></mrow></mstyle></math> | 取绝对值 |

这个数只跟 P 点的位置有关，跟你怎么画弦、怎么画割线完全无关 —— 所以叫**"幂"**。

> **"同一个点，同一个幂。"**
> 记住这一个式子，三条定理不用背，写的时候现推：**两个三角形相似 → 交叉相乘**。

### 7.5 三条证明的"用料"对照（复习用）

| 定理 | 用的前置结论 |
|---|---|
| 相交弦 | 同弧同角（§2 推论 1） |
| 割线 | 内接四边形外角 = 内对角（§2 推论 5） |
| 切割线 | 弦切角（§4.4） |

能自己填出这张表，说明 §2 和 §4 真懂了。

---

## §8 急救表：看到什么，就连什么

做题时按这张表反应，比"想想该用哪个定理"快得多。

| 看到 | 立刻做 | 依据 |
|---|---|---|
| 有圆心 + 有弦 | 连 OA、OB，作弦心距 OM | 造等腰 + 勾股 |
| 有弦长、半径、拱高 | 列 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><msup><mi>r</mi><mn>2</mn></msup><mo>=</mo><msup><mi>d</mi><mn>2</mn></msup><mo>+</mo><msup><mrow><mo>(</mo><mfrac><mi>a</mi><mn>2</mn></mfrac><mo>)</mo></mrow><mn>2</mn></msup></mrow></mstyle></math> | 垂径计算模型 |
| 有直径 | 找圆上一点连成 90° | 直径对直角 |
| 有 90° 的圆周角 | 那条弦就是直径，取中点当圆心 | 直角对直径 |
| 有切线 | 连过切点的半径，得垂直 | 切线性质 |
| 题目说"求证切线" | 有点连半径证垂直 / 无点作垂线证 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>=</mo><mi>r</mi></mrow></mstyle></math> | 切线判定 |
| 一点引出两条切线 | 连 OP，找全等，得 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>=</mo><mi>PB</mi></mrow></mstyle></math>、OP 平分角 | 切线长定理 |
| 有弦切角 | 作直径借 90°，或直接用弦切角定理 | §4.4 |
| 两弦/割线/切线交于一点 | 找两个相似三角形（交叉相乘） | 圆幂定理 |
| 有圆内接四边形 | 对角互补、外角 = 内对角 | §2 推论 5 |
| 两个角在同侧、对同一段弧 | 相等；若证不出来，考虑四点共圆 | 同弧同角 |
| 出现"中点""中线 = 一半" | 想"隐藏的圆"，取中点为圆心 | §2 推论 3 |
| 内切圆、三条边上的切点 | 设切线长为 <math><mstyle displaystyle="true" scriptlevel="0"><mi>x</mi></mstyle></math>，三组相等列方程 | 切线长定理 |
| 直角三角形的内切圆 | <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>r</mi><mo>=</mo><mfrac><mrow><mi>a</mi><mo>+</mo><mi>b</mi><mo>-</mo><mi>c</mi></mrow><mn>2</mn></mfrac></mrow></mstyle></math> | 切线长推出来的 |
| 求外心/内心坐标 | 外心：到三点等距；内心：对边加权 | §6 |

---

## §9 口诀总表（背这一页就够）

1. **圆的定义**：到圆心距离都等于半径 → 到处都是等腰三角形。
2. **圆心角**：圆心角是总司令，弧、弦、弦心距听它指挥。
3. **圆周角**：边上的是中间的一半。
4. **直径**：直径出直角，直角出直径。
5. **中线**：中线等于一半，藏着一个圆。
6. **垂径**：垂直劈弦，弦两半、弧也两半；勾股算半弦。
7. **平行弦**：两弦平行，夹的弧相等；算距离要分同侧、异侧。
8. **切线性质**：切线一碰就垂直，垂的是过切点的半径。
9. **切线判定**：有点连半径，无点作垂线。
10. **切线长**：一点两切线，长度相等，夹角被平分。
11. **弦切角**：作条直径借 90°，弦切角就是圆周角。
12. **圆幂**：同一个点同一个幂，两段相乘只跟 P 的位置有关。
13. **两圆**：一根数轴五格子；公切线 4、3、2、1、0。
14. **三心**：中垂线管顶点，角平分线管边。

---

## §10 自测 20 题（点开看答案）

先自己做，再点开对答案。能全部答上，这一章就通了。

**地基**

<details>
<summary>1. 圆的集合定义是什么？为什么这一句就能推出"同圆的半径都相等"？</summary>

答：平面上到定点（圆心）的距离等于定长（半径）的**所有点**组成的集合。

因为每个点满足的是**同一个**距离条件，所以任意两条半径都等于同一个定长，自然相等。后面所有定理（等腰三角形、垂径、旋转对称）都从这个"全都相等"里长出来。

</details>

<details>
<summary>2. 圆心角定理是靠"证"还是靠"转"？为什么？</summary>

答：靠"转"。

把圆绕圆心旋转，使 <math><mstyle displaystyle="true" scriptlevel="0"><mi>OA</mi></mstyle></math> 与 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>O'</mi><mi>A'</mi></mrow></mstyle></math> 重合。因为 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OA</mi><mo>=</mo><mi>O'</mi><mi>A'</mi><mo>=</mo><mi>r</mi></mrow></mstyle></math>，点 <math><mstyle displaystyle="true" scriptlevel="0"><mi>A</mi></mstyle></math> 一定落在 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>A'</mi></mrow></mstyle></math> 上；又因为 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>AOB</mi><mo>=</mo><mo>∠</mo><mi>A'</mi><mi>O'</mi><mi>B'</mi></mrow></mstyle></math>，射线 <math><mstyle displaystyle="true" scriptlevel="0"><mi>OB</mi></mstyle></math> 与 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>O'</mi><mi>B'</mi></mrow></mstyle></math> 重合。于是弧、弦、弦心距所在的整个扇形**完全重合**。

它不是推理出来的，而是"圆转多少度都跟自己重合"这个性质的直接结果。

</details>

<details>
<summary>3. 同圆中圆心角、弧、弦、弦心距这四组量，知道一组相等能推出几组？有什么前提？</summary>

答：推出另外三组，共"四合一"。

前提是**同圆或等圆**。两个半径不同的圆，弦一样长，弧可不一定一样长。

</details>

**圆周角**

<details>
<summary>4. 默写圆周角定理，并说明证明要分几种情况、分情况的依据是什么。</summary>

答：<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BAC</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mo>∠</mo><mi>BOC</mi></mrow></mstyle></math>（同一条弧所对）。

分三种情况：圆心在角的一边上、圆心在角内、圆心在角外。

依据就是**圆心相对于这个角的位置** —— 只有三种，别的情况没有了。

</details>

<details>
<summary>5. 证明圆周角定理时，哪两个工具是必需的？</summary>

答：① 连半径造等腰三角形（<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OA</mi><mo>=</mo><mi>OC</mi></mrow></mstyle></math>，于是底角相等）；② 三角形的外角等于两个不相邻内角之和（把"边上的角"翻倍搬到圆心）。

一个负责**造出相等的角**，一个负责**把角翻倍**。

</details>

<details>
<summary>6. 用圆来证明：直角三角形斜边上的中线等于斜边的一半。</summary>

答：设 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>Rt</mi><mo>△</mo><mi>ABC</mi></mrow></mstyle></math> 中 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>A</mi><mo>=</mo><mn>90</mn><mo>°</mo></mrow></mstyle></math>，<math><mstyle displaystyle="true" scriptlevel="0"><mi>D</mi></mstyle></math> 为斜边 <math><mstyle displaystyle="true" scriptlevel="0"><mi>BC</mi></mstyle></math> 的中点。

以 <math><mstyle displaystyle="true" scriptlevel="0"><mi>D</mi></mstyle></math> 为圆心、<math><mstyle displaystyle="true" scriptlevel="0"><mi>DB</mi></mstyle></math> 为半径作圆：因为 <math><mstyle displaystyle="true" scriptlevel="0"><mi>BC</mi></mstyle></math> 是直径、<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BAC</mi><mo>=</mo><mn>90</mn><mo>°</mo></mrow></mstyle></math>，所以 <math><mstyle displaystyle="true" scriptlevel="0"><mi>A</mi></mstyle></math> 在这个圆上，即 <math><mstyle displaystyle="true" scriptlevel="0"><mi>A</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>B</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>C</mi></mstyle></math> 三点共圆。

于是 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>DA</mi><mo>=</mo><mi>DB</mi><mo>=</mo><mi>DC</mi><mo>=</mo><mfrac><mn>1</mn><mn>2</mn></mfrac><mi>BC</mi></mrow></mstyle></math>。

</details>

<details>
<summary>7. 用一句话证明"圆内接四边形对角互补"。</summary>

答：<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>A</mi></mrow></mstyle></math> 与 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>C</mi></mrow></mstyle></math> 所对的弧拼起来是**整个圆**，对应的圆心角合起来是 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mn>360</mn><mo>°</mo></mrow></mstyle></math>，各取一半，所以 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>A</mi><mo>+</mo><mo>∠</mo><mi>C</mi><mo>=</mo><mn>180</mn><mo>°</mo></mrow></mstyle></math>。

</details>

<details>
<summary>8. 反过来，四边形对角互补，四点一定共圆吗？怎么证？</summary>

答：一定共圆，用反证法。

设过 <math><mstyle displaystyle="true" scriptlevel="0"><mi>A</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>B</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>C</mi></mstyle></math> 的圆与 <math><mstyle displaystyle="true" scriptlevel="0"><mi>AD</mi></mstyle></math> 交于 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>D'</mi></mrow></mstyle></math>（<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>D'</mi><mi>D</mi></mrow></mstyle></math>）。因为 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>ABCD'</mi></mrow></mstyle></math> 内接于圆，所以 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>AD'</mi><mi>C</mi><mo>=</mo><mn>180</mn><mo>°</mo><mo>-</mo><mo>∠</mo><mi>ABC</mi><mo>=</mo><mo>∠</mo><mi>ADC</mi></mrow></mstyle></math>。

但 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>AD'</mi><mi>C</mi></mrow></mstyle></math> 是 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>△</mo><mi>CDD'</mi></mrow></mstyle></math> 在 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>D'</mi></mrow></mstyle></math> 处的外角，必有 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>AD'</mi><mi>C</mi><mo>&gt;</mo><mo>∠</mo><mi>ADC</mi></mrow></mstyle></math>，矛盾。所以 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>D'</mi></mrow></mstyle></math> 与 <math><mstyle displaystyle="true" scriptlevel="0"><mi>D</mi></mstyle></math> 重合。

</details>

**垂径**

<details>
<summary>9. 默写垂径定理，并说出它的本质是哪个熟悉性质。</summary>

答：垂直于弦的直径平分这条弦，并且平分弦所对的两条弧。

本质是**等腰三角形底边上的高三线合一**：<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OA</mi><mo>=</mo><mi>OB</mi></mrow></mstyle></math> 提供等腰，<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OM</mi><mo>⊥</mo><mi>AB</mi></mrow></mstyle></math> 就是底边上的高，于是 <math><mstyle displaystyle="true" scriptlevel="0"><mi>M</mi></mstyle></math> 也是中点。圆只负责提供 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OA</mi><mo>=</mo><mi>OB</mi></mrow></mstyle></math>。

</details>

<details>
<summary>10. "知二推二"的四个条件是什么？哪一个作条件时要加限制？</summary>

答：① 过圆心　② 垂直于弦　③ 平分弦　④ 平分弦所对的弧。

以 ③（平分弦）作条件时必须补一句"**弦不是直径**"：任何直径都被圆心平分，但两条直径一般不垂直。

</details>

<details>
<summary>11. 半径 10、弦长 12，求弦心距和拱高。</summary>

答：半弦 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>=</mo><mn>6</mn></mrow></mstyle></math>，弦心距 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>=</mo><msqrt><mrow><msup><mn>10</mn><mn>2</mn></msup><mo>-</mo><msup><mn>6</mn><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>8</mn></mrow></mstyle></math>，拱高 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>h</mi><mo>=</mo><mn>10</mn><mo>-</mo><mn>8</mn><mo>=</mo><mn>2</mn></mrow></mstyle></math>。

</details>

<details>
<summary>12. 两条平行弦长分别为 6 和 8，半径 5，两弦之间的距离有几种可能？分别是多少？</summary>

答：两种可能。

弦心距分别是 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><msqrt><mrow><msup><mn>5</mn><mn>2</mn></msup><mo>-</mo><msup><mn>3</mn><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>4</mn></mrow></mstyle></math> 和 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><msqrt><mrow><msup><mn>5</mn><mn>2</mn></msup><mo>-</mo><msup><mn>4</mn><mn>2</mn></msup></mrow></msqrt><mo>=</mo><mn>3</mn></mrow></mstyle></math>。

- 圆心在两弦之间：距离 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>=</mo><mn>4</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>7</mn></mrow></mstyle></math>
- 两弦在圆心同侧：距离 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>=</mo><mn>4</mn><mo>-</mo><mn>3</mn><mo>=</mo><mn>1</mn></mrow></mstyle></math>

漏掉第二种，这道题就丢一半分。

</details>

**切线**

<details>
<summary>13. 用反证法证明"切线垂直于过切点的半径"，关键的不等式是什么？</summary>

答：若 <math><mstyle displaystyle="true" scriptlevel="0"><mi>OP</mi></mstyle></math> 不垂直于切线，过 <math><mstyle displaystyle="true" scriptlevel="0"><mi>O</mi></mstyle></math> 作 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OH</mi><mo>⊥</mo></mrow></mstyle></math> 切线于 <math><mstyle displaystyle="true" scriptlevel="0"><mi>H</mi></mstyle></math>，则 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>H</mi><mi>P</mi></mrow></mstyle></math>，且在 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>Rt</mi><mo>△</mo><mi>OPH</mi></mrow></mstyle></math> 中 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OH</mi><mo>&lt;</mo><mi>OP</mi><mo>=</mo><mi>r</mi></mrow></mstyle></math>。

于是 <math><mstyle displaystyle="true" scriptlevel="0"><mi>H</mi></mstyle></math> 落在圆内，切线与圆有了第二个公共点，与"相切只有一个公共点"矛盾。

关键是**垂线段最短**：<math><mstyle displaystyle="true" scriptlevel="0"><mi>OP</mi></mstyle></math> 是斜边，<math><mstyle displaystyle="true" scriptlevel="0"><mi>OH</mi></mstyle></math> 是直角边。

</details>

<details>
<summary>14. 证明一条直线是切线有两条路，怎么判断该走哪条？</summary>

答：看题目有没有给出切点。

- 直线已经过圆上某一点 → 连半径，证垂直（**有点连半径**）
- 不知道切点在哪 → 作垂线，证 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>=</mo><mi>r</mi></mrow></mstyle></math>（**无点作垂线**）

走错方向，整道题的辅助线就白作了。

</details>

<details>
<summary>15. 证明切线长定理用的是哪种全等判定？顺带还能得到什么？</summary>

答：HL。<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>Rt</mi><mo>△</mo><mi>OAP</mi></mrow></mstyle></math> 与 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>Rt</mi><mo>△</mo><mi>OBP</mi></mrow></mstyle></math> 中，<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OA</mi><mo>=</mo><mi>OB</mi></mrow></mstyle></math>（直角边）、<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OP</mi><mo>=</mo><mi>OP</mi></mrow></mstyle></math>（斜边），两个直角相等。

顺带得到三件事：<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>=</mo><mi>PB</mi></mrow></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>OP</mi></mstyle></math> 平分 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>APB</mi></mrow></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>OP</mi></mstyle></math> 垂直平分 <math><mstyle displaystyle="true" scriptlevel="0"><mi>AB</mi></mstyle></math>。

</details>

<details>
<summary>16. 默写弦切角定理的证明，说清"借 90°"具体怎么借。</summary>

答：过 <math><mstyle displaystyle="true" scriptlevel="0"><mi>A</mi></mstyle></math> 作直径 <math><mstyle displaystyle="true" scriptlevel="0"><mi>AD</mi></mstyle></math>。

- <math><mstyle displaystyle="true" scriptlevel="0"><mi>AD</mi></mstyle></math> 是直径、<math><mstyle displaystyle="true" scriptlevel="0"><mi>AT</mi></mstyle></math> 是切线 ⇒ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>DAT</mi><mo>=</mo><mn>90</mn><mo>°</mo></mrow></mstyle></math>
- <math><mstyle displaystyle="true" scriptlevel="0"><mi>AD</mi></mstyle></math> 是直径 ⇒ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>ABD</mi><mo>=</mo><mn>90</mn><mo>°</mo></mrow></mstyle></math>

于是 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>ADB</mi><mo>=</mo><mn>90</mn><mo>°</mo><mo>-</mo><mo>∠</mo><mi>DAB</mi><mo>=</mo><mo>∠</mo><mi>TAB</mi></mrow></mstyle></math>；又 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>ADB</mi><mo>=</mo><mo>∠</mo><mi>ACB</mi></mrow></mstyle></math>（同弧 <math><mstyle displaystyle="true" scriptlevel="0"><mi>AB</mi></mstyle></math>），所以 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>TAB</mi><mo>=</mo><mo>∠</mo><mi>ACB</mi></mrow></mstyle></math>。

"借 90°"就是借直径造出来的那两个直角，把弦切角换成了圆周角。

</details>

**圆幂**

<details>
<summary>17. 相交弦定理的证明用了哪条推论？</summary>

答：同弧所对的圆周角相等（§2 推论 1）。

于是 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>A</mi><mo>=</mo><mo>∠</mo><mi>D</mi></mrow></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>C</mi><mo>=</mo><mo>∠</mo><mi>B</mi></mrow></mstyle></math>，两组角相等 ⇒ <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>△</mo><mi>PAC</mi><mo>∽</mo><mo>△</mo><mi>PDB</mi></mrow></mstyle></math> ⇒ 交叉相乘即可。

</details>

<details>
<summary>18. 割线定理的证明为什么用"外角 = 内对角"，而不用"同弧同角"？</summary>

答：因为 <math><mstyle displaystyle="true" scriptlevel="0"><mi>P</mi></mstyle></math> 在圆外，四个交点 <math><mstyle displaystyle="true" scriptlevel="0"><mi>A</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>B</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>C</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>D</mi></mstyle></math> 在圆上不成"同一个角对着同一段弧"的格局，直接用同弧同角凑不出相等。

而 <math><mstyle displaystyle="true" scriptlevel="0"><mi>A</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>B</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>D</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>C</mi></mstyle></math> 四点共圆，<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>PAC</mi></mrow></mstyle></math> 是圆内接四边形在 <math><mstyle displaystyle="true" scriptlevel="0"><mi>A</mi></mstyle></math> 处的外角，等于内对角 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BDC</mi></mrow></mstyle></math>；又 <math><mstyle displaystyle="true" scriptlevel="0"><mi>D</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>C</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>P</mi></mstyle></math> 共线，<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>BDC</mi><mo>=</mo><mo>∠</mo><mi>PDB</mi></mrow></mstyle></math>，这样才能配合公共角 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>∠</mo><mi>P</mi></mrow></mstyle></math> 凑成 AA 相似。

</details>

<details>
<summary>19. 把三条定理统一成一个式子，并说明 <math><mstyle displaystyle="true" scriptlevel="0"><mi>P</mi></mstyle></math> 在圆内时为什么要加绝对值。</summary>

答：<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>·</mo><mi>PB</mi><mo>=</mo><mo>&#124;</mo><msup><mi>OP</mi><mn>2</mn></msup><mo>-</mo><msup><mi>r</mi><mn>2</mn></msup><mo>&#124;</mo></mrow></mstyle></math>。

- 圆外：<math><mstyle displaystyle="true" scriptlevel="0"><mrow><msup><mi>OP</mi><mn>2</mn></msup><mo>-</mo><msup><mi>r</mi><mn>2</mn></msup><mo>&gt;</mo><mn>0</mn></mrow></mstyle></math>，正好是切线长的平方
- 圆上：等于 <math><mstyle displaystyle="true" scriptlevel="0"><mn>0</mn></mstyle></math>
- 圆内：<math><mstyle displaystyle="true" scriptlevel="0"><mrow><msup><mi>OP</mi><mn>2</mn></msup><mo>-</mo><msup><mi>r</mi><mn>2</mn></msup><mo>&lt;</mo><mn>0</mn></mrow></mstyle></math>，而两条线段的乘积必须是正数，所以要取绝对值（即 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><msup><mi>r</mi><mn>2</mn></msup><mo>-</mo><msup><mi>OP</mi><mn>2</mn></msup></mrow></mstyle></math>）

之所以叫"幂"，是因为这个数**只跟 <math><mstyle displaystyle="true" scriptlevel="0"><mi>P</mi></mstyle></math> 的位置有关**，跟你怎么画弦、怎么画割线无关。

</details>

<details>
<summary>20. 圆外一点 <math><mstyle displaystyle="true" scriptlevel="0"><mi>P</mi></mstyle></math>，<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>OP</mi><mo>=</mo><mn>5</mn></mrow></mstyle></math>，半径 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>r</mi><mo>=</mo><mn>3</mn></mrow></mstyle></math>，过 <math><mstyle displaystyle="true" scriptlevel="0"><mi>P</mi></mstyle></math> 的割线交圆于 <math><mstyle displaystyle="true" scriptlevel="0"><mi>A</mi></mstyle></math>、<math><mstyle displaystyle="true" scriptlevel="0"><mi>B</mi></mstyle></math>，求 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>·</mo><mi>PB</mi></mrow></mstyle></math>。</summary>

答：<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>PA</mi><mo>·</mo><mi>PB</mi><mo>=</mo><msup><mn>5</mn><mn>2</mn></msup><mo>-</mo><msup><mn>3</mn><mn>2</mn></msup><mo>=</mo><mn>16</mn></mrow></mstyle></math>。

验证：过圆心的那条割线，两交点分别距 <math><mstyle displaystyle="true" scriptlevel="0"><mi>P</mi></mstyle></math> 为 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mn>5</mn><mo>-</mo><mn>3</mn><mo>=</mo><mn>2</mn></mrow></mstyle></math> 和 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mn>5</mn><mo>+</mo><mn>3</mn><mo>=</mo><mn>8</mn></mrow></mstyle></math>，<math><mstyle displaystyle="true" scriptlevel="0"><mrow><mn>2</mn><mn>8</mn><mo>=</mo><mn>16</mn></mrow></mstyle></math> ✓。

顺便，过 <math><mstyle displaystyle="true" scriptlevel="0"><mi>P</mi></mstyle></math> 的切线长就是 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><msqrt><mn>16</mn></msqrt><mo>=</mo><mn>4</mn></mrow></mstyle></math>。

</details>

---

## §11 易错清单（考前扫一眼）

1. 弦相等 ⇒ 弧相等，忘了区分优弧 / 劣弧。
2. 把"平分弦的直径垂直于弦"当成永远成立（弦是直径时反例）。
3. 平行弦求距离只算 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><msub><mi>d</mi><mn>1</mn></msub><mo>+</mo><msub><mi>d</mi><mn>2</mn></msub></mrow></mstyle></math>，漏掉同侧情况。
4. 圆周角定理证完情况① 就交卷，忘了另外两种情况。
5. 切点没确定就"连半径证垂直"，其实应该"作垂线证 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>d</mi><mo>=</mo><mi>r</mi></mrow></mstyle></math>"。
6. 圆幂定理写成交叉相乘时对应错了点（谁是 A 谁是 B 要对清楚）。
7. 两圆位置关系只比 <math><mstyle displaystyle="true" scriptlevel="0"><mi>d</mi></mstyle></math> 和 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mi>R</mi><mo>+</mo><mi>r</mi></mrow></mstyle></math>，忘了 <math><mstyle displaystyle="true" scriptlevel="0"><mrow><mo>&#124;</mo><mi>R</mi><mo>-</mo><mi>r</mi><mo>&#124;</mo></mrow></mstyle></math>。
8. 内心、外心的性质张冠李戴（顶点 vs 边）。
9. 圆内接四边形用"对角相等"（应该互补）。
10. 求出 <math><mstyle displaystyle="true" scriptlevel="0"><mi>r</mi></mstyle></math> 后忘了检查是否满足 <math><mstyle displaystyle="true" scriptlevel="0"><mi>d</mi></mstyle></math> 与 <math><mstyle displaystyle="true" scriptlevel="0"><mi>r</mi></mstyle></math> 的大小关系（多解时取舍）。
