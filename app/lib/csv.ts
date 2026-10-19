/** Quote every field and neutralize spreadsheet formula prefixes. */
export function csvCell(value:unknown){let text=String(value??'');if(/^\s*[=+\-@]/.test(text)||/^[\t\r]/.test(text))text="'"+text;return '"'+text.replace(/"/g,'""')+'"';}
export function csvDocument(rows:unknown[][]){return '\ufeff'+rows.map(row=>row.map(csvCell).join(',')).join('\r\n')+'\r\n';}
