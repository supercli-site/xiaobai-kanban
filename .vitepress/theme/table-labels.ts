/**
 * 给表格单元格写上所属列名（data-label），并按列数加 class。
 * 手机上三列以上的表格会改成一条一条往下排，列名靠它显示，见 custom.css「表格」。
 */
export function labelTableCells(md: any): void {
  // VitePress 自带的规则写死了 <table tabindex="0">，会丢掉 class，这里补回来
  md.renderer.rules.table_open = (tokens: any[], i: number) =>
    `<table tabindex="0" class="${tokens[i].attrGet('class') ?? ''}">\n`

  md.core.ruler.push('xb-table-labels', (state: any) => {
    const tokens = state.tokens
    let table: any = null
    let heads: string[] = []
    let col = 0
    tokens.forEach((token: any, i: number) => {
      if (token.type === 'table_open') {
        table = token
        heads = []
      } else if (token.type === 'tr_open') {
        col = 0
      } else if (token.type === 'th_open') {
        const text = (tokens[i + 1].children ?? [])
          .filter((t: any) => t.type === 'text' || t.type === 'code_inline')
          .map((t: any) => t.content)
          .join('')
        heads.push(text.trim())
      } else if (token.type === 'thead_close') {
        table.attrJoin('class', heads.length > 2 ? 'xb-table-wide' : 'xb-table-pair')
        // 列名太长，挤在左边会和内容打架，改放到内容上方
        if (heads.some((t) => t.length > 6)) table.attrJoin('class', 'xb-table-long')
      } else if (token.type === 'td_open') {
        if (heads[col]) token.attrSet('data-label', heads[col])
        col++
      }
    })
  })
}
