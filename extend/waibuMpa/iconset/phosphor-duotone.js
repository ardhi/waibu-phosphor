import mapping from './_mapping.js'

function phosphorDuotone () {
  const { cloneDeep } = this.app.lib._
  return {
    name: 'phosphor-duotone',
    css: [
      'waibuPhosphor.virtual:/phosphor/duotone/style.css',
      'waibuPhosphor.asset:/css/iconset.css'
    ],
    prefix: 'ph-duotone ph-',
    mapping: cloneDeep(mapping)
  }
}

export default phosphorDuotone
