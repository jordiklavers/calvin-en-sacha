;(function () {
  const DEV = {
    js: "http://127.0.0.1:3000/app.js",
    css: "http://127.0.0.1:3000/app.css"
  }

  const PROD = {
    js: "https:/https://calvin-en-sacha.pages.dev/app.js",
    css: "https:/https://calvin-en-sacha.pages.dev/app.css"
  }

  const TIMEOUT = 300

  function loadCSS(href) {
    return new Promise((resolve, reject) => {
      const link = document.createElement("link")
      link.rel = "stylesheet"
      link.href = href
      link.onload = resolve
      link.onerror = reject
      document.head.appendChild(link)
    })
  }

  function loadJS(src) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script")
      let done = false

      const timer = setTimeout(() => {
        if (done) return
        done = true
        reject()
      }, TIMEOUT)

      script.src = src
      script.onload = () => {
        if (done) return
        done = true
        clearTimeout(timer)
        resolve()
      }
      script.onerror = () => {
        if (done) return
        done = true
        clearTimeout(timer)
        reject()
      }

      document.head.appendChild(script)
    })
  }

  function loadBundle(env) {
    return Promise.all([
      loadCSS(env.css),
      loadJS(env.js)
    ])
  }

  loadBundle(DEV).catch(() => loadBundle(PROD))
})()
