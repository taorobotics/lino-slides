import test from 'node:test'
import assert from 'node:assert/strict'
import {parseMarkdown,normalize,issues,toMarkdown} from '../skills/lino-slides/lib/deck.mjs'
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readdirSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
test('teacher source retains decimals, notes, pipe rows and long quiz questions',()=>{
 const question='学校定格动画社团周四下午四点半第一次体验活动的同学在哪里集合参加活动呢'
 const d=parseMarkdown('# 招新\n> 私人讲稿\n## [quiz] '+question+'\n1.5 小时\n2.5 小时\n## [table] 计划\n日期|社团\n9.01|广播社')
 assert.equal(d.slides[0].notes,'私人讲稿')
 assert.equal(d.slides[1].title,question)
 assert.equal(d.slides[1].body,'1.5 小时\n2.5 小时')
 assert.equal(d.slides[2].body,'日期|社团\n9.01|广播社')
 assert.equal(issues(d).length,0)
 assert.equal(toMarkdown(parseMarkdown(toMarkdown(d))),toMarkdown(d))
})
test('page breaks, missing images, invalid layouts and very long text',()=>{
 assert.equal(parseMarkdown('比'.repeat(620)).slides.length>4,true)
 const d=parseMarkdown('# A\n## [image] B\nText')
 assert.equal(issues(d)[0].key,'needImage')
 assert.throws(()=>normalize({slides:[{layout:'image',title:'A',image:'https://x/'}]}))
 assert.throws(()=>normalize({slides:[{layout:'snippet',title:'A'}]}))
 assert.equal(parseMarkdown('# A\n## [steps] Try\n- One\n- Two').slides[1].body,'One\nTwo')
})
test('packaged CLI delivers three files and refuses to overwrite',()=>{
 const temp=mkdtempSync(join(tmpdir(),'lino-test-'))
 const dir=join(temp,'generated')
 const run=()=>execFileSync(process.execPath,['skills/lino-slides/scripts/slides.mjs','skills/lino-slides/examples/report.md','--out',dir],{stdio:'pipe'})
 try{run();assert.deepEqual(readdirSync(dir).sort(),['deck.json','slides.html','slides.pptx']);assert.throws(run)}
 finally{rmSync(temp,{recursive:true,force:true})}
})
