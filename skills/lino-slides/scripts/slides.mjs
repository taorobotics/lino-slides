#!/usr/bin/env node
import {readFile,writeFile,mkdir,stat} from 'node:fs/promises'
import {resolve,join} from 'node:path'
import {parseFile,maxFile,issues,themes} from '../lib/deck.mjs'
import {makeHtml} from '../lib/html.mjs'
import {makePptx} from '../lib/pptx.mjs'

async function run(){
  const args=process.argv.slice(2)
  if(args.includes('--help')||!args.length){
    console.log(`node slides.mjs INPUT.md|INPUT.json --out NEW_DIRECTORY [--theme ${themes.join('|')}] [--student] [--check]`)
    return
  }
  const path=resolve(args.shift())
  let out,theme,student=false,check=false
  while(args.length){
    const arg=args.shift()
    if(arg==='--student')student=true
    else if(arg==='--check')check=true
    else if(arg==='--theme'&&themes.includes(args[0]))theme=args.shift()
    else if(arg==='--out'&&args.length)out=resolve(args.shift())
    else throw Error('Unexpected argument: '+arg)
  }
  if((await stat(path)).size>maxFile)throw Error('File exceeds 24 MB')
  const deck=parseFile(await readFile(path,'utf8'),path,theme)
  if(theme)deck.theme=theme
  const list=issues(deck)
  console.log(JSON.stringify({pages:deck.slides.length,theme:deck.theme,issues:list.map(({i,key})=>({page:i+1,issue:key}))}))
  if(list.some(s=>s.error))throw Error('Correct the invalid slides before export.')
  if(check)return
  if(!out)throw Error('Choose a new folder with --out')
  const web=makeHtml(deck,{student})
  const pptx=await makePptx({...deck,student})
  await mkdir(out)
  const files=student?{'student.pptx':pptx,'student.html':web}:{'slides.pptx':pptx,'slides.html':web,'deck.json':JSON.stringify(deck,null,2)}
  for(const [name,data] of Object.entries(files)){
    const file=join(out,name)
    await writeFile(file,data,{flag:'wx'})
    console.log(file)
  }
}
run().catch(e=>{console.error(e.message);process.exitCode=1})
