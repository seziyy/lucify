# Task: fill the empty space at the end of the project grid

The last row of the project grid on the Lucify home page leaves a large empty grey area when the number of projects doesn't fill it. Add one invitation cell that always closes the row, and give Task Hunter its own 3D figure. Change nothing else.

## 1. Invitation cell

Add it as the last item of the grid, after all projects, in every filter (Hepsi, Birlikte, Hale, Ömer). It is not a project: leave it out of the data, the board and the filter counts.

**Width.** `n` is the number of projects shown in the grid, without the featured ones.

| Screen | Columns | Columns the cell takes |
| --- | --- | --- |
| Above 1000px | 3 | `3 - (n % 3)`, so 1, 2 or 3 |
| 641 to 1000px | 2 | `2 - (n % 2)`, so 1 or 2 |
| 640px and below | 1 | 1 |

Every project takes exactly one column. Remove any older rule that widens projects when there are few of them. If `n` is 0, leave out the whole grid, this cell included.

**Layout.** When the cell takes 2 or 3 columns: text on the left (46%), figure on the right at full height, text centered vertically. When it takes 1 column: figure on top at 230px, text below, like a project cell. Text side `#0C0A10`, figure side `#121017`, 36px padding (24px when narrow).

**Copy**

| | TR | EN |
| --- | --- | --- |
| Heading, line 1, `#E6E3EC` | Sıradaki proje | The next project |
| Heading, line 2, `#8F8A99` | sizinki olabilir. | could be yours. |
| Text | Bir fikriniz varsa birlikte bakalım. | If you have an idea, let’s look at it together. |
| Button | Bize yazın | Write to us |

The heading is 34px, weight 500 (26px when narrow). The button is the site's solid light button and goes to `#iletisim`.

**Figure:** `invite` below. Two solid blocks, Hale's and Ömer's, joined to an empty dashed place for the next one.

## 2. Task Hunter figure

Task Hunter shows the shelf that belongs to Viral Things. Use `hunter` below: a table of job posts, a plane that scans them, and the matching ones rising in Ömer's violet. Every project needs its own figure, so check that no other figure is used twice and tell Hale if one is.

## 3. Figure code

Add both to the `FIG` object. They use the same pen functions as the other figures (`box`, `line`, `face`, `grid`, `P`) and the helpers `ease`, `rnd`, `tone` and `COL`.

```js
invite: { size: [9.6, 5.2], yaw: .5, draw: function (g, t) { // two solid blocks, and an empty place for the next one
  var k = .5 + .5 * Math.sin(t * .8);
  g.grid(5, 1, -1.1);
  [[-3, COL.hale], [-.6, COL.omer]].forEach(function (b) { g.box(b[0], -.35, 0, 1.5, 1.5, 1.5, { c: COL.white, solid: b[1] }); });
  [-1.8, .75].forEach(function (x, i) { [-.2, .2].forEach(function (z) { g.line([[x - .45, -.35, z], [x + (i ? 1.0 : .45), -.35, z]], { c: i ? COL.grey : COL.white, w: 1.4, dash: i === 1 }); }); });
  g.box(2.6, -.35, 0, 1.5, 1.5, 1.5, { open: 1, c: COL.white, dash: 1 });
  g.box(2.6, -.35, 0, .5 + k * .2, .5 + k * .2, .5 + k * .2, { c: COL.grey, z: 30 });
} },
hunter: { size: [8.4, 5.8], yaw: .7, draw: function (g, t, by) { // a table of job posts; the matching ones rise
  var scan = -3 + ((t / 7) % 1) * 6;
  for (var x = 0; x < 6; x++) for (var z = 0; z < 4; z++) {
    var i = x * 4 + z, hit = rnd(i + 21) < .24, X = (x - 2.5) * 1, Z = (z - 1.5) * 1.3, up = hit ? ease((scan - X + .3) / .8) * (1 - ease((scan - 2.6) / .4)) : 0, Y = -1 + up * 1.1;
    g.box(X, Y, Z, .78, .1, 1.05, { c: up > .3 ? COL.white : COL.grey, solid: hit ? tone(by) : null, k: up });
    [-.25, 0].forEach(function (d) { g.line([[X - .25, Y + .06, Z + d], [X + (d ? .25 : .05), Y + .06, Z + d]], { c: up > .3 ? COL.white : COL.dim, w: 1.6, z: g.P([X, Y, Z])[2] + .05 }); });
  }
  g.face([[scan, -1.4, -2.9], [scan, .9, -2.9], [scan, .9, 2.9], [scan, -1.4, 2.9]], { c: COL.white, dash: 1, z: 40 });
} },
```

## Done when

- [ ] There is no empty area in the grid with any filter, at 1440, 800 and 390 px.
- [ ] Adding or removing a project never leaves a gap.
- [ ] The filter counts and the board are unchanged.
- [ ] TR/EN changes the new text, and the button goes to İletişim.
- [ ] Both figures stop off screen, with “Hareketi durdur”, and with reduced motion.
