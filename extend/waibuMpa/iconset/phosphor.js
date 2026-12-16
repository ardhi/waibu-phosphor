import mapping from './_mapping.js'

function phosphor () {
  const { cloneDeep } = this.app.lib._
  return {
    name: 'phosphor',
    css: [
      'waibuPhosphor.virtual:/phosphor/regular/style.css',
      'waibuPhosphor.asset:/css/iconset.css'
    ],
    prefix: 'ph ph-',
    mapping: cloneDeep(mapping)
  }
}

export default phosphor
