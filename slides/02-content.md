<!-- .slide: class="kul-section" -->

## Section title

A short description of this section

---

## Title and content

- First level text
    - Second level
        - Third level
- Text in **KU Leuven blue** for emphasis
- Links look like [this](https://revealjs.com/)
- This point appears on click <!-- .element: class="fragment" -->

<p class="kul-takeaway">A take-away line closes the slide</p>

Notes: The standard content layout. The footer bar, slide number and logo are
added automatically.

---

## Blocks

<p class="kul-eyebrow">Label above the title</p>

<div class="kul-columns">
<div class="kul-block">
<h3>Block</h3>
<ul>
<li>A header strip over a white body</li>
<li>Write the contents as HTML inside the block</li>
</ul>
</div>
<div class="kul-block highlight">
<h3>Highlighted block</h3>
<p>For the one result the slide is about.</p>
</div>
</div>

<p class="kul-takeaway">Blocks, columns and take-away lines combine freely</p>

---

## Three ruled columns

<div class="kul-columns three ruled">
<div>
<h3>First</h3>
<p>Plain columns are separated by hairlines.</p>
</div>
<div>
<h3>Second</h3>
<p>Use them for parallel points.</p>
</div>
<div class="kul-block highlight">
<h3>Third</h3>
<p>A block can sit in a column too.</p>
</div>
</div>

---

## Code and maths

```python
def strain(amplitude, frequency, t):
    return amplitude * np.cos(2 * np.pi * frequency * t)
```

$$h(t) = A \cos(2 \pi f t)$$

---

## Table

| Item  | Value | Note           |
| ----- | ----- | -------------- |
| Alpha | 1.0   | Reference      |
| Beta  | 2.5   | Second row     |
| Gamma | 4.2   | Latest results |

<p class="kul-panel kul-small">Light-blue panel for secondary information</p>
