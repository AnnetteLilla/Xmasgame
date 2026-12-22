import * as THREE from 'three';

// Photo backdrops remain fixed in screen space while the 3D tree/camera orbits.
export const roomOptions = [
  {id:'studio', day:'#fff0cc', evening:'#ffbb7a', fill:'#d5e9ff', ground:'#425248', rug:'#ffffff'},
  {id:'classic', day:'#ffe4c1', evening:'#ffb56e', fill:'#d9e8ff', ground:'#684238', rug:'#fff2d6'},
  {id:'scandinavian', day:'#fff6e8', evening:'#ffd6a2', fill:'#dbeaff', ground:'#857868', rug:'#fffdf8'},
  {id:'palace', day:'#fff0d4', evening:'#ffc879', fill:'#e6edff', ground:'#8b795f', rug:'#ffddbb'},
  {id:'chalet', day:'#ffdfb6', evening:'#ffa65c', fill:'#ccdcff', ground:'#563927', rug:'#f1d4b8'},
  {id:'modern', day:'#e6efff', evening:'#ffc48a', fill:'#b7d3ff', ground:'#65707b', rug:'#ecebff'},
  {id:'workshop', day:'#ffdfb5', evening:'#ffb36b', fill:'#d4e4ff', ground:'#71503b', rug:'#ffe8d0'}
];
export const roomsById = Object.fromEntries(roomOptions.map(room=>[room.id,room]));
export const validRoom = id=>Object.hasOwn(roomsById,id) ? id : 'studio';
export const roomImage = (id,mood)=>{const safe=validRoom(id);return safe==='studio'?null:'./rooms/'+safe+'-'+(mood==='night'?'night':'day')+'.webp';};

// Equivalent to CSS object-fit: cover, but part of the actual WebGL image,
// so the room is included in PNG exports. No stretching at different aspect ratios.
export function fitRoomTexture(texture, aspect) {
  if(!texture?.image?.width || !texture.image.height || !(aspect>0))return;
  const imageAspect=texture.image.width/texture.image.height;
  const sx=Math.min(1,aspect/imageAspect), sy=Math.min(1,imageAspect/aspect);
  texture.repeat.set(sx,sy);
  texture.offset.set((1-sx)/2,(1-sy)*.38);
  texture.updateMatrix();
}

export function createBackdropLoader() {
  const loader=new THREE.TextureLoader(), cache=new Map();
  return {
    peek(url){return cache.get(url)?.texture;},
    load(url){
      if(cache.has(url))return cache.get(url).promise;
      const item={texture:null,promise:null};
      item.promise=loader.loadAsync(url).then(texture=>{
        texture.colorSpace=THREE.SRGBColorSpace;
        texture.wrapS=texture.wrapT=THREE.ClampToEdgeWrapping;
        texture.minFilter=THREE.LinearMipmapLinearFilter;texture.magFilter=THREE.LinearFilter;
        item.texture=texture;
        return texture;
      }).catch(error=>{cache.delete(url);throw error;});
      cache.set(url,item);
      return item.promise;
    }
  };
}
