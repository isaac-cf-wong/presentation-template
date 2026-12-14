// KU Leuven theme: adds the footer bar (slide number, date, footer text,
// logo) to every content slide. Title (.kul-title) and closing (.kul-end)
// slides, and any slide with data-no-footer, are left without it, as in the
// corporate PowerPoint template.
//
// Configure the footer through Reveal.initialize:
//
//     Reveal.initialize({
//         kuleuven: { footer: 'Faculty, department, unit', date: '' },
//         ...
//     })
//
// Listens for 'ready' rather than running at load, because the Markdown
// plugin creates the slides during initialisation.

Reveal.on('ready', function () {
    const options = Reveal.getConfig().kuleuven || {}
    const logo = options.logo || 'images/kuleuven/logo.png'

    Reveal.getSlides().forEach(function (slide, index) {
        if (
            slide.classList.contains('kul-title') ||
            slide.classList.contains('kul-end') ||
            slide.hasAttribute('data-no-footer') ||
            slide.querySelector(':scope > .kul-footer')
        ) {
            return
        }

        const footer = document.createElement('div')
        footer.className = 'kul-footer'

        const parts = [
            ['kul-footer-number', String(index + 1)],
            ['kul-footer-date', options.date || ''],
            ['kul-footer-text', options.footer || ''],
        ]
        parts.forEach(function ([className, text]) {
            const span = document.createElement('span')
            span.className = className
            span.textContent = text
            footer.appendChild(span)
        })

        const img = document.createElement('img')
        img.className = 'kul-footer-logo'
        img.src = logo
        img.alt = 'KU Leuven'
        footer.appendChild(img)

        slide.appendChild(footer)
    })
})
