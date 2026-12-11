import test from 'node:test';import assert from 'node:assert/strict';import React from 'react';import {act,create} from 'react-test-renderer';import {createServer} from 'vite';import {fileURLToPath} from 'node:url';
test('every game in the catalog has artwork on its home card',{timeout:60000},async()=>{
 globalThis.IS_REACT_ACT_ENVIRONMENT=true;
 const root=fileURLToPath(new URL('../',import.meta.url));
 const server=await createServer({root,configFile:false,server:{middlewareMode:true,hmr:false,ws:false}});
 try{
  const art=await server.ssrLoadModule('/src/components/Artwork.jsx'),catalog=await server.ssrLoadModule('/src/data/games.js');
  const Artwork=art.default;
  for(const game of catalog.GAMES){
   let renderer;
   await act(async()=>{renderer=create(React.createElement(Artwork,{id:game.id}));});
   const svg=renderer.root.findByType('svg');
   const drawn=svg.findAll(n=>typeof n.type==='string'&&n.type!=='svg');
   assert.ok(drawn.length>0,`${game.id}: artwork renders nothing, card stays blank`);
   renderer.unmount();
  }
  assert.equal(catalog.GAMES.length,27);
 }finally{await server.close();}
});
test('every LearnMode card has artwork (subject x level/grade/chapter label)',{timeout:60000},async()=>{
 globalThis.IS_REACT_ACT_ENVIRONMENT=true;
 const root=fileURLToPath(new URL('../',import.meta.url));
 const server=await createServer({root,configFile:false,server:{middlewareMode:true,hmr:false,ws:false}});
 try{
  const art=await server.ssrLoadModule('/src/components/Artwork.jsx');
  const {LearnArtwork}=art;
  for(const subject of ['matematika','ipa']){
   for(const label of ['SD','SMP','SMA','1','2','3','4','5','6']){
    let renderer;
    await act(async()=>{renderer=create(React.createElement(LearnArtwork,{subject,label}));});
    const svg=renderer.root.findByType('svg');
    const drawn=svg.findAll(n=>typeof n.type==='string'&&n.type!=='svg');
    assert.ok(drawn.length>0,`${subject}/${label}: LearnArtwork renders nothing, card stays blank`);
    const texts=svg.findAllByType('text').map(t=>(t.children||[]).join(''));
    assert.ok(texts.includes(label),`${subject}/${label}: label tile missing`);
    renderer.unmount();
   }
  }
 }finally{await server.close();}
});
