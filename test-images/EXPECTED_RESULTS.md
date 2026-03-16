# Expected Results for Test Images

Use this to verify your shape detector. Upload each image from this folder and compare your output to the expected shapes below.

**Tolerances (from ground_truth.json):**
- Center: ±5 px acceptable
- Bounding box: IoU ≥ 0.8 excellent, ≥ 0.6 good
- Area: ±10% acceptable
- Confidence: ≥ 0.8 for clear shapes, ≥ 0.6 for complex scenes

---

## 1. circle_simple.svg (200×200)
**Expected: 1 shape**
| # | Type    | Center (x, y) | Bounding box (x, y, w, h) | Area (approx) |
|---|---------|---------------|---------------------------|---------------|
| 1 | circle  | (100, 100)    | (50, 50, 100, 100)        | 7854          |

---

## 2. triangle_basic.svg (200×200)
**Expected: 1 shape**
| # | Type    | Center (x, y)   | Bounding box (x, y, w, h) | Area (approx) |
|---|---------|-----------------|---------------------------|---------------|
| 1 | triangle| (100, 116.67)   | (25, 30, 150, 130)        | 9750          |

---

## 3. rectangle_square.svg (200×200)
**Expected: 1 shape**
| # | Type     | Center (x, y) | Bounding box (x, y, w, h) | Area (approx) |
|---|----------|---------------|---------------------------|---------------|
| 1 | rectangle| (100, 100)    | (40, 40, 120, 120)        | 14400         |

*(Square should be classified as rectangle.)*

---

## 4. pentagon_regular.svg (200×200)
**Expected: 1 shape**
| # | Type    | Center (x, y) | Bounding box (x, y, w, h) | Area (approx) |
|---|---------|---------------|---------------------------|---------------|
| 1 | pentagon| (100, 102)    | (35, 37, 130, 130)        | 29076         |

---

## 5. star_five_point.svg (200×200)
**Expected: 1 shape**
| # | Type | Center (x, y) | Bounding box (x, y, w, h) | Area (approx) |
|---|------|---------------|---------------------------|---------------|
| 1 | star | (100, 100)    | (30, 30, 140, 140)        | 4993          |

---

## 6. mixed_shapes_simple.svg (250×200)
**Expected: 3 shapes**
| # | Type     | Center (x, y)  | Bounding box (x, y, w, h) | Area (approx) |
|---|----------|----------------|---------------------------|---------------|
| 1 | circle   | (50, 50)       | (20, 20, 60, 60)          | 2827          |
| 2 | triangle | (155, 61.67)   | (120, 15, 70, 70)         | 2450          |
| 3 | rectangle| (100, 135)     | (60, 110, 80, 50)         | 4000          |

---

## 7. complex_scene.svg (300×250)
**Expected: 3 shapes** (scene has gray distractor lines)
| # | Type     | Center (x, y)  | Bounding box (x, y, w, h) | Area (approx) |
|---|----------|----------------|---------------------------|---------------|
| 1 | circle   | (90, 105)      | (45, 60, 90, 90)          | 6362          |
| 2 | rectangle| (200, 70)      | (150, 40, 100, 60)        | 6000          |
| 3 | star     | (210, 172)     | (170, 132, 80, 80)        | 1712          |

---

## 8. edge_cases.svg (250×180)
**Expected: 2 shapes**
| # | Type     | Center (x, y) | Bounding box (x, y, w, h) | Area (approx) | Notes              |
|---|----------|---------------|---------------------------|---------------|--------------------|
| 1 | triangle | (25, 26.67)   | (10, 10, 30, 25)          | 375           | Very small         |
| 2 | rectangle| (135, 80)     | (80, 45, 110, 70)         | 7700          | Rotated ~30°       |

---

## 9. noisy_background.svg (350×220)
**Expected: 2 shapes** (gray noise tiles in background)
| # | Type    | Center (x, y) | Bounding box (x, y, w, h) | Area (approx) |
|---|---------|---------------|---------------------------|---------------|
| 1 | circle  | (120, 130)    | (70, 80, 100, 100)        | 7854          |
| 2 | pentagon| (245, 92)     | (200, 47, 90, 90)         | 13936         |

---

## 10. no_shapes.svg (200×200)
**Expected: 0 shapes**

Contains only lines and text (“No geometric shapes”). Your detector should return **no shapes** (avoid false positives).

---

## Quick checklist

- [ ] circle_simple → 1 circle, center (100,100), area ~7854
- [ ] triangle_basic → 1 triangle, center (100,~117), area ~9750
- [ ] rectangle_square → 1 rectangle (square), center (100,100), area 14400
- [ ] pentagon_regular → 1 pentagon, center (100,102), area ~29076
- [ ] star_five_point → 1 star, center (100,100), area ~4993
- [ ] mixed_shapes_simple → 3 shapes: circle, triangle, rectangle
- [ ] complex_scene → 3 shapes: circle, rectangle, star
- [ ] edge_cases → 2 shapes: small triangle, rotated rectangle
- [ ] noisy_background → 2 shapes: circle, pentagon
- [ ] no_shapes → 0 shapes

**Full numeric ground truth:** see project root `ground_truth.json`.
