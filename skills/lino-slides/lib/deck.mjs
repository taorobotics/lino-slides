// This is the only document boundary shared by the browser, CLI and agent.
export const layouts = ['cover','bullets','steps','compare','image','chart','table','quiz','optics']
// Color tokens shared by the HTML and PowerPoint renderers, never from a project file.
export const artThemes = {
  garnet: {
    bg:'FFF8F0', paper:'FFFFFF', ink:'49101B', accent:'AF1227', sub:'793442',
    tint:'FFE6D9', line:'EED2C9', secondary:'EA9528', onAccent:'FFFFFF',
    water:'F9D6BB', ray:'901326', glow:'FFD994', coverInk:'FFF8EB', coverAccent:'FFDC88',
  },
  steel: {
    bg:'F5F8FC', paper:'FFFFFF', ink:'11263E', accent:'165FC4', sub:'405677',
    tint:'E3ECFA', line:'C6D6EB', secondary:'70AACD', onAccent:'FFFFFF',
    water:'D2EDFF', ray:'164596', glow:'83E8FF',
  },
  jade: {
    bg:'032E32', paper:'0A3C41', ink:'F5FFF8', accent:'64F0BA', sub:'BDE6DA',
    tint:'114B4D', line:'336863', secondary:'FFCF6B', onAccent:'042A30',
    water:'154A56', ray:'70FFE7', glow:'FFF5BA',
  },
  midnight: {
    bg:'17123F', paper:'241D58', ink:'FFFFFF', accent:'BBA8FF', sub:'D1CFF3',
    tint:'31266D', line:'49427C', secondary:'70E8FF', onAccent:'17123F',
    water:'193B65', ray:'70E8FF', glow:'E1FCFF',
  },
  atlas: {
    bg:'F3F7FA', paper:'FFFFFF', ink:'102957', accent:'234FDB', sub:'425C7E',
    tint:'E0EDFF', line:'C7D9EA', secondary:'5AA6FA', onAccent:'FFFFFF',
    water:'D6EEFF', ray:'18579B', glow:'7CDDFF',
  },
  amber: {
    bg:'FFF3E3', paper:'FFFBF6', ink:'462312', accent:'BD420A', sub:'74432B',
    tint:'FFE4C6', line:'F1CBAB', secondary:'FF8E37', onAccent:'FFFFFF',
    water:'FFE1BE', ray:'933008', glow:'FFB045',
  },
}
export const themes = Object.freeze(['iris','ocean',...Object.keys(artThemes)])
export const themeName = value => themes.includes(value) ? value : 'iris'
export const maxFile = 24 * 1024 * 1024
export const uid = () => globalThis.crypto.randomUUID()
const clean = value => String(value ?? '').replace(/[\x00-\x08\x0b\x0c\x0e-\x1f]/g,'').trim()
export const lines = s => clean(s).split(/\r?\n/).map(s=>s.trim()).filter(Boolean)
export const width = s => Array.from(s).reduce((t,c)=>t+(/[^\x00-\xff]/u.test(c)?1:0.54),0)
export const newSlide = (title='',body='',layout='bullets') => ({id:uid(),layout,title,body,notes:'',locked:false})
function split(line,max) {
  const out=[]
  while(width(line)>max) {
    let n=0, w=0, space=0
    for(const char of line){
      w+=width(char)
      if(w>max) break
      n+=char.length
      if(/[，、。；：,;.!?！？\s]/.test(char)&&w>max*.55)space=n
    }
    out.push(line.slice(0,space||n).trim())
    line=line.slice(space||n).trim()
  }
  if(line)out.push(line)
  return out
}
export function isImage(data){
  return typeof data==='string' && data.length<9*1024*1024 && /^data:image\/(?:png;base64,iVBORw0KGgo|jpeg;base64,\/9j\/)[a-zA-Z0-9+/]+={0,2}$/.test(data)
}
function validCover(art){
  return themes.includes(art?.theme) && isImage(art.data)
}
export function coverImage(deck,index){
  const art=deck.coverArt
  return index===0 && deck.slides[0].layout==='cover' && art?.theme===deck.theme && validCover(art) ? art.data : null
}
export function normalize(input) {
  if (!input || !Array.isArray(input.slides)||!input.slides.length || input.slides.length>100)throw Error('Expected 1–100 slides')
  const used=new Set()
  const slides=input.slides.map((s,i)=>{
    if(!s||!layouts.includes(s.layout)||typeof s.title!=='string'||(s.body!=null&&typeof s.body!=='string'))throw Error('Invalid slide '+(i+1))
    const r=newSlide(clean(s.title), clean(s.body),s.layout)
    if (s.id && /^[\w-]{1,90}$/.test(s.id) && !used.has(s.id))r.id=s.id
    used.add(r.id)
    if(s.image){
      if(!isImage(s.image))throw Error('Invalid inline PNG or JPEG on slide '+(i+1))
      r.image=s.image
    }
    if(s.source)r.source=clean(s.source).slice(0,1000)
    r.notes=clean(s.notes); r.locked=s.locked===true
    if(r.body.length>5000||r.notes.length>12000||r.title.length>500)throw Error('Slide too long: '+(i+1))
    return r
  })
  const deck={version:1,title:clean(input.title)||slides[0].title||'Slides',theme:themeName(input.theme),slides}
  if(input.coverArt!=null){
    if(!validCover(input.coverArt))throw Error('Expected a known cover theme and an inline PNG or JPEG')
    const {theme,data}=input.coverArt
    deck.coverArt={theme,data}
  }
  return deck
}
function strip(s){return s.replace(/^(?:[-*+]\s+|\d+(?:[.)]\s+|、\s*))/,'').replace(/\[([^\]]+)\]\([^)]*\)/g,'$1').replace(/\*\*|__/g,'').replaceAll(String.fromCharCode(96),'').trim()}
const parseRow=row=>row.replace(/^\||\|$/g,'').split('|').map(x=>x.trim()).join('|')
export function parseMarkdown(raw,theme='iris'){
  const text=clean(raw.replace(/^\uFEFF/,''))
  if(!text||text.length>120000)throw Error('Expected 1–120000 characters')
  const slides=[]
  const hasHead=/^#{1,3}\s+/m.test(text)
  const en=!/[\u3400-\u9fff]/.test(text)
  const untitled=en?'Outline':'内容提要'
  let group
  function flush(){
    if(!group)return
    const {title,body,layout,notes}=group
    const blocks=[]
    const parts=['cover','bullets','steps'].includes(layout)&&!body.some(r=>r.includes('|')) ? split(title,34) : [title]
    const first=parts.shift()||untitled
    const paragraphs=[...parts,...body]
    const table=paragraphs.length>1 && paragraphs.every(r=>r.includes('|'))
    const type=table&&layout==='bullets'?'table':layout
    if(['cover','bullets','steps','image','compare'].includes(type)){
      let rows=[]
      const limit=type==='cover'?60:150
      for(const line of paragraphs.flatMap(r=>split(r,60))){
        if(rows.length && (rows.length>=6||width([...rows,line].join(''))>(blocks.length?150:limit))) {blocks.push(rows);rows=[]}
        rows.push(line)
      }
      if(rows.length||!blocks.length)blocks.push(rows)
    }else if(type==='table'){
      const rs=paragraphs.filter(r=>!/^\|?[\s:|-]+\|?$/.test(r)).map(parseRow)
      if(!rs.length)blocks.push([])
      for(let i=1;i<Math.max(rs.length,2);i+=5)blocks.push([rs[0],...rs.slice(i,i+5)])
    }else blocks.push(paragraphs)
    blocks.forEach((rows,i)=>{
      const page=newSlide(first+(i?' · '+(i+1):''),rows.join('\n'),i&&type==='cover'?'bullets':type)
      if(!i)page.notes=notes.join('\n')
      slides.push(page)
    })
    group=null
  }
  function begin(line,layout){
    flush()
    const m=line.match(/^\[(\w+)\]\s*(.*)/)
    if(m&&layouts.includes(m[1])){layout=m[1];line=m[2]}
    group={title:strip(line),body:[],notes:[],layout}
  }
  for(const rawLine of text.split(/\r?\n/)){
    const s=rawLine.trim()
    if(!s)continue
    if(/^---+$/.test(s)){flush();continue}
    const heading=s.match(/^(#{1,3})\s+(.+)/)
    if(heading){
      begin(heading[2],heading[1]==='#'&&!slides.length&&!group?'cover':'bullets')
    }else if(!group&&!hasHead&&!slides.length){
      const [first,...rest]=split(strip(s),30)
      begin(first||untitled,'cover')
      if(rest.length){flush();begin(untitled,'bullets');group.body.push(...rest)}
    }else{
      if(!group)begin(untitled,'bullets')
      if(s.startsWith('>')){group.notes.push(s.replace(/^>\s?/,''));continue}
      if(!hasHead&&group.layout==='cover'){flush();begin(untitled,'bullets')}
      const row=strip(s)
      if(row)group.body.push(row)
    }
  }
  flush()
  return normalize({theme,slides})
}
export function toMarkdown(deck){
  return deck.slides.map((p,i)=>{
    const head=(i===0&&p.layout==='cover'?'# ':'## ['+p.layout+'] ')+p.title
    return [head,p.body,...lines(p.notes).map(n=>'> '+n)].filter(Boolean).join('\n')
  }).join('\n\n')+'\n'
}
export function issues(deck){
  const out=[]
  deck.slides.forEach((p,i)=>{
    const r=lines(p.body)
    const add=(key,error=false)=>out.push({i,key,error})
    if(!p.title.trim())add('emptyTitle',true)
    if(width(p.title)>36 || width(p.body)>160 || r.length>6 || r.some(v=>width(v)>64))add('tooLong')
    if(p.layout==='image'&&!p.image)add('needImage',true)
    if(p.layout==='chart' && (r.length<1||r.length>6||r.some(x=>!/^([^|]+)\|\s*[+-]?(?:\d+\.?\d*|\.\d+)$/.test(x)||!Number.isFinite(+x.split('|')[1]))))add('badChart',true)
    if(p.layout==='table' && (r.length<2||r.length>6||r.some(x=>x.split('|').length!==r[0].split('|').length || x.split('|').length<2 || x.split('|').length>6)))add('badTable',true)
    if(p.layout==='quiz' && (r.length<2||r.length>4||new Set(r).size!==r.length))add('badQuiz',true)
    if(p.layout==='compare'&&r.length<2)add('badCompare',true)
  })
  return out
}
export function parseFile(raw,name,theme){
  if(/\.json$/i.test(name))return normalize(JSON.parse(raw.replace(/^\uFEFF/,'')))
  return parseMarkdown(raw,theme)
}
