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

Notes: The standard content layout. The footer bar, slide number and logo are
added automatically.

---

## Two content

<div class="kul-columns">
<div>

- Left column
- Bullets, text or a figure

</div>
<div>

- Right column
- Wrap each column in a `div`

</div>
</div>

<p class="kul-box">Solid KU Leuven blue call-out box</p>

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
| Beta  | 2.5   | Shaded row     |
| Gamma | 4.2   | Latest results |

<p class="kul-panel kul-small">Light-blue panel for secondary information</p>
