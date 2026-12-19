// Web Worker that runs msagl-js layouts off the main thread for the deck's live demos.
importScripts('./msagl-live.js', './msagl-layout.js')

self.onmessage = (event) => {
  const {id, spec} = event.data
  try {
    self.postMessage({id, result: self.MsaglLayout.run(spec)})
  } catch (err) {
    self.postMessage({id, error: String((err && err.message) || err)})
  }
}
