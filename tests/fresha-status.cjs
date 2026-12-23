const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const html=fs.readFileSync(path.join(__dirname,'../index.html'),'utf8');
for(const match of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)) new Function(match[1]);
const helper=html.slice(html.indexOf('function freshaBotStatus('),html.indexOf('function freshaLight('));
const status=new Function(helper+'return freshaBotStatus;')();
const now=Date.parse('2026-12-22T23:50:00Z');
const at=minutes=>new Date(now-minutes*60000).toISOString();
const cases=[
 ['no job',null,'waiting','work','Manual Fresha step needed'],
 ['queued fresh',{state:'queued',queuedAt:at(2)},'waiting','work','Waiting for the MacBook'],
 ['queued stale',{state:'queued',queuedAt:at(10)},'waiting','bad','MacBook job still queued'],
 ['working fresh',{state:'working',claimedAt:at(3)},'waiting','work','MacBook is working'],
 ['working stale',{state:'working',claimedAt:at(12)},'waiting','bad','MacBook job may be stalled'],
 ['failed',{state:'failed',error:'drawer read failed'},'waiting','bad','Automatic Fresha change failed'],
 ['cancelled',{state:'cancelled'},'waiting','bad','Automatic Fresha job cancelled'],
 ['unknown',{state:'done'},'waiting','work','Fresha result not confirmed'],
 ['closing',{state:'failed'},'close_needed','bad','Automatic Fresha change failed'],
 ['confirmed',{state:'done'},'applied',null,null]
];
for(const [name,bot,state,tone,title] of cases){
 const result=status({fresha:{state,bot}},now);
 assert.equal(result?.tone??null,tone,name);
 assert.equal(result?.title??null,title,name);
}
assert.equal(status({fresha:{state:'waiting',bot:{state:'failed',error:'screen couldn\'t be read (3 tries)'}}},now).detail,'screen couldn\'t be read (3 tries)');
console.log('Fresha status: 10 state fixtures, failure detail and script parsing passed');
