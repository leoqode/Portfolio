import{t as c}from"./three-renderer-DlQpcJTN.js";import{D as d,E as j,En as L,G as i,H as a,I as o,K as s,Kt as e,L as l,M as u,S as t,T as f,Tn as p,U as m,V as h,W as g,X as _,Yt as v,Zt as y,a as b,an as x,at as S,c as C,dn as w,et as T,f as E,fn as D,in as O,it as k,kn as A,l as ee,ln as te,nn as n,nt as M,o as N,on as P,ot as ne,q,qt as re,r as I,rt as r,sn as ie,tt as ae,u as R,un as oe,v as se}from"./three-core-Cteo-K4z.js";import{t as ce}from"./index-C1b0sMsw.js";var le={type:`change`},ue={type:`start`},de={type:`end`},et=new e,tt=new r,nt=Math.cos(70*m.DEG2RAD),z=new L,B=2*Math.PI,V={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},rt=1e-6,it=class extends E{constructor(e,t=null){super(e,t),this.state=V.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:a.ROTATE,MIDDLE:a.DOLLY,RIGHT:a.PAN},this.touches={ONE:D.ROTATE,TWO:D.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=``,this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new ne,this._lastTargetPosition=new L,this._quat=new ne().setFromUnitVectors(e.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new w,this._sphericalDelta=new w,this._scale=1,this._panOffset=new L,this._rotateStart=new p,this._rotateEnd=new p,this._rotateDelta=new p,this._panStart=new p,this._panEnd=new p,this._panDelta=new p,this._dollyStart=new p,this._dollyEnd=new p,this._dollyDelta=new p,this._dollyDirection=new L,this._mouse=new p,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=ot.bind(this),this._onPointerDown=at.bind(this),this._onPointerUp=st.bind(this),this._onContextMenu=tn.bind(this),this._onMouseWheel=ut.bind(this),this._onKeyDown=H.bind(this),this._onTouchStart=dt.bind(this),this._onTouchMove=en.bind(this),this._onMouseDown=ct.bind(this),this._onMouseMove=lt.bind(this),this._interceptControlDown=nn.bind(this),this._interceptControlUp=rn.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=``}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=V.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this._cursorStyle===`grab`&&(this.domElement.style.cursor=``)}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(le),this.update(),this.state=V.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;z.copy(t).sub(this.target),z.applyQuaternion(this._quat),this._spherical.setFromVector3(z),this.autoRotate&&this.state===V.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=B:n>Math.PI&&(n-=B),r<-Math.PI?r+=B:r>Math.PI&&(r-=B),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(z.setFromSpherical(this._spherical),z.applyQuaternion(this._quatInverse),t.copy(this.target).add(z),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=z.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new L(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new L(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=z.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(et.origin.copy(this.object.position),et.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(et.direction))<nt?this.object.lookAt(this.target):(tt.setFromNormalAndCoplanarPoint(this.object.up,this.target),et.intersectPlane(tt,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>rt||8*(1-this._lastQuaternion.dot(this.object.quaternion))>rt||this._lastTargetPosition.distanceToSquared(this.target)>rt?(this.dispatchEvent(le),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?B/60/60*this.autoRotateSpeed:B/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){z.setFromMatrixColumn(t,0),z.multiplyScalar(-e),this._panOffset.add(z)}_panUp(e,t){this.screenSpacePanning===!0?z.setFromMatrixColumn(t,1):(z.setFromMatrixColumn(t,0),z.crossVectors(this.object.up,z)),z.multiplyScalar(e),this._panOffset.add(z)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;z.copy(r).sub(this.target);let i=z.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(B*this._rotateDelta.x/t.clientHeight),this._rotateUp(B*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(B*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-B*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(B*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-B*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(B*this._rotateDelta.x/t.clientHeight),this._rotateUp(B*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new p,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function at(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function ot(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function st(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(de),this.state=V.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function ct(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case a.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=V.DOLLY;break;case a.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=V.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=V.ROTATE}break;case a.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=V.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=V.PAN}break;default:this.state=V.NONE}this.state!==V.NONE&&this.dispatchEvent(ue)}function lt(e){switch(this.state){case V.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case V.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case V.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function ut(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===V.NONE&&(e.preventDefault(),this.dispatchEvent(ue),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(de))}function H(e){this.enabled!==!1&&this._handleKeyDown(e)}function dt(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case D.ROTATE:if(this.enableRotate===!1){this.state=V.NONE;break}this._handleTouchStartRotate(e),this.state=V.TOUCH_ROTATE;break;case D.PAN:if(this.enablePan===!1){this.state=V.NONE;break}this._handleTouchStartPan(e),this.state=V.TOUCH_PAN;break;default:this.state=V.NONE}break;case 2:switch(this.touches.TWO){case D.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=V.TOUCH_DOLLY_PAN;break;case D.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=V.TOUCH_DOLLY_ROTATE;break;default:this.state=V.NONE}break;default:this.state=V.NONE}this.state!==V.NONE&&this.dispatchEvent(ue)}function en(e){switch(this._trackPointer(e),this.state){case V.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case V.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case V.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case V.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=V.NONE}}function tn(e){this.enabled!==!1&&e.preventDefault()}function nn(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function rn(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var an=Math.sqrt(3828);function on(e){return Math.max(32,26/e)}var U=.067,sn=e=>2*Math.PI*U*(4/e)**1.5;function cn(e,t,n,r){let i=Math.sin(e),a=Math.cos(e);n.set(t*a,0,t*i),r.set(i,0,-a)}var ln=new L,un=new L,W=new L,G=new L,dn=new i,er=new ne,tr=new t(0,0,0,`YXZ`);function nr(e,t,n,r,i,a,o){ln.copy(e.position).normalize(),G.subVectors(n,e.position).normalize(),un.crossVectors(r,G).normalize(),W.crossVectors(G,un),e.quaternion.setFromRotationMatrix(dn.makeBasis(un,W,G));let s=.21+.19*ln.dot(W)+.15*ln.dot(G),c=-.57*ln.dot(un)+.24*t.dot(un);tr.set(s+(.09-s)*a,c*(1-.72*a),o*(1-a)),e.quaternion.multiply(er.setFromEuler(tr)),e.scale.setScalar(i*(1+.16*a))}var rr=`
  float sourceSpeedAt(float radius) {
    return ${(Math.PI*2*U).toFixed(9)} * pow(4. / radius, 1.5);
  }
  float inflow(float descent) {
    return exp(-.145 * smoothstep(.035,.65,descent));
  }
`,ir=`
precision highp int;

// The two neighboring rings move at their own Keplerian speeds. Interpolating
// between them keeps filaments intact even after many minutes of rotation.
float diskFlow(float logR, float azimuth, float turns, float frequency,
               uint cells, vec2 footprint) {
  float pixel = max(frequency * footprint.x, float(cells) * footprint.y);
  if (pixel >= 1.6) return 0.0;

  float layer = logR * frequency;
  vec2 rings = floor(layer) + vec2(0.0, 1.0);
  vec2 speed = exp2((-2.16404 / frequency) * rings);
  vec2 orbit = fract(azimuth - turns * speed) * float(cells);

  // Wrap the angular lattice at one turn. All ring sizes are powers of two.
  uvec2 k = uvec2(orbit);
  uvec4 h = uvec4(k, (k + 1u) & (cells - 1u));
  h += uvec4(rings.xyxy) * 257u + cells * 65537u;
  h ^= h >> 16u;
  h *= 0x7feb352du;
  h ^= h >> 15u;
  h *= 0x846ca68bu;
  h ^= h >> 16u;
  vec4 samples = vec4(h) * 4.656612873e-10 - 1.0;

  vec3 f = fract(vec3(orbit, layer));
  f = f * f * (3.0 - 2.0 * f);
  vec2 gas = mix(samples.xy, samples.zw, f.xy);
  return mix(gas.x, gas.y, f.z) * (1.0 - smoothstep(0.35, 1.6, pixel));
}

// Filter the radial and angular axes independently. Use direction derivatives
// for the angular footprint so atan's wrap seam doesn't appear in the disk.
float diskEmission(vec2 p, float t, float radialWidth) {
  float r = length(p);
  vec2 footprint = vec2(radialWidth, length(fwidth(p / max(r,0.001))) * 0.22);
  if (r <= 1.15 || r >= 5.0) return 0.0;
  // Trace each grain back to its source radius in the rotating flow.
  // The luminous rim and heat falloff stay at the physical radius.
  float logRadius = log(r);
  float fall = smoothstep(.035,.65,descent);
  float x = logRadius + .145 * fall;
  float angle = atan(p.y, p.x) * 0.159154943;
  float turns = -${U} * t;

  // Bend the small-scale flow with the larger eddies. A little radial drift
  // in the angular phase trails the wisps behind the faster inner rings.
  float cloud = diskFlow(x, angle + 0.24*x, turns, 5.3, 8u, footprint);
  float y = x + 0.026 * cloud;
  float stream = diskFlow(y, angle + 0.14*y, turns, 12.7, 16u, footprint);
  float z = y + 0.015 * stream + fall * (.018 * cloud + .007 * stream);
  // Fine-scale turbulence advects more slowly than the broad flow to
  // preserve temporal detail in the strongly magnified image.
  float curl = diskFlow(z, angle + 0.0014*stream, turns*0.04, 8.9, 512u, footprint);
  float w = z + 0.008 * curl;
  float strand = diskFlow(w, angle + 0.15*z, turns, 33.8, 32u, footprint);
  float thread = diskFlow(w+0.006*strand, angle + 0.064*z, turns, 81.3, 64u, footprint);
  float granule = diskFlow(w, angle + 0.00036*strand, turns*0.012, 49.5, 2048u, footprint);
  float dust = diskFlow(w + 0.005*granule, angle + 0.00017*granule, turns*0.003, 75.0, 8192u, footprint);

  float density = 0.81*cloud + 0.96*stream + 0.84*strand + 1.05*thread
                + 0.62*curl + 0.65*granule + 0.8*dust;
  density += smoothstep(.24,.72,descent) * (.32*thread + .22*granule - .19*cloud);
  float rim = smoothstep(1.15, 1.32, r) * (1.0 - smoothstep(3.25, 5.0, r));
  return rim * exp2(density - 0.17 - 2.64 * (logRadius - 0.3365));
}

float diskEmission(vec2 p, float t) {
  return diskEmission(p, t, fwidth(log(max(length(p), 0.001))));
}
`,ar=`
uniform float branch, descent;
varying vec2 gas;
varying float velocity;
varying float intensity;

void main() {
  vec3 centre = modelViewMatrix[3].xyz;
  float distanceToEye = max(length(centre), .001);
  vec3 eye = -centre / distanceToEye;
  mat3 basis = mat3(modelViewMatrix);
  vec3 axis = -normalize(basis[2]);
  float shadow = 4.0 * length(basis[0]);
  vec3 radial = normalize(basis * position);
  float radius = length(position) * .25;
  float mu = clamp(dot(radial, eye), -1.0, 1.0);
  float elevation = clamp(dot(axis, eye), -1.0, 1.0);
  float inclination = smoothstep(.0,.07,abs(elevation));
  bool winding = branch == 0.0;
  float side = winding ? (elevation < 0. ? -1. : 1.) : branch;
  float primary = smoothstep(-.085, .085, side * elevation);

  // Decompose each vertex relative to the instantaneous line of sight.
  // A finite thickness regularises the disk when viewed exactly edge-on.
  vec3 tangent = radial - eye * mu;
  float cos2 = max(.0001, 1.0 - elevation * elevation);
  float thickness = mix(.026, .061, smoothstep(.0, .9, -mu));
  float projected = side * sqrt(elevation*elevation + thickness*thickness*cos2);
  projected = mix(projected, elevation, smoothstep(.1, .65, mu) * (1.0 - smoothstep(0., .085, abs(elevation))));
  vec3 direction = tangent + (axis - eye*elevation) * (mu/cos2) * (elevation-projected);
  direction *= inversesqrt(max(dot(direction, direction), .000001));

  // Approximate the direct ray's impact parameter with the Beloborodov
  // bending relation. At the back of the ring, this lifts the disk above
  // the shadow. The higher-order image bunches up near the critical radius.
  float sin2 = max(0.0, 1.0 - mu*mu + thickness*thickness*mu*mu);
  float axial = distanceToEye - mu * radius * shadow;
  // Near-side gas passes us. Keep projected triangles in front of the eye
  // after their light has fallen to zero to avoid inverted wedges.
  float depth = max(axial, .5 * shadow);
  float focalDistance = sqrt(max(distanceToEye*distanceToEye-shadow*shadow, .01));
  float transverse = radius * sqrt(sin2) * focalDistance / depth;
  float direct = sqrt(transverse*transverse + .302*radius*(1.0-mu)*(1.0-mu));
  float indirect = 1.024 + (.055 + .237 * max(0.0, -mu)) * log(radius);
  float farSide = smoothstep(-.25, 0.0, -mu);
  float apparent = mix(direct, indirect, (1.0-primary)*farSide);

  // A third, time-delayed image of the same gas. Rays spending another
  // turn near the critical curve emerge in a narrow strip at the limb.
  if (winding) {
    float psi = acos(clamp(mu,-.9999,.9999));
    apparent = 1.0 + (.012 + .046 * log(radius)) * exp(-psi);
    depth = distanceToEye;
  } else {
    // Resolve the near edge lower in frame on approach so that the
    // foreground ribbon sweeps past the camera rather than covering it.
    float sweep = inclination * smoothstep(.36,.90,descent) * smoothstep(0.,.85,mu);
    apparent += .58 * sweep * exp(-.65 * apparent);
  }

  // Preserve the depth of the physical disk for occlusion. Correct the
  // transverse offset for perspective so the lensed image follows its sphere.
  vec3 bent = (direction * (shadow * apparent / focalDistance) - eye) * depth;
  gl_Position = projectionMatrix * vec4(bent, 1.0);

  gas = position.xy * .25;
  velocity = dot(cross(axis,radial), eye) / sqrt(radius);
  float echo = .52 * smoothstep(.08,.76,-mu) * smoothstep(.0,.32,cos2);
  intensity = mix(echo, 1.0, primary) * smoothstep(.501,1.1,axial/shadow);
  if (winding) intensity = .68 * inclination * smoothstep(.26,.64,descent);
}
`,or=`
uniform float time, descent;
varying vec2 gas;
varying float velocity;
varying float intensity;

${ir}

// Small, stationary grain in sensor space. It stays quiet while the disk flows.
float grain(uvec2 pixel) {
  uint v = (pixel.x + pixel.y*16807u) * 747796405u + 2891336453u;
  v = ((v >> ((v >> 28u) + 4u)) ^ v) * 277803737u;
  return float((v >> 22u) ^ v) * 2.32830643e-10;
}

void main() {
  float r = length(gas);
  float emission = diskEmission(gas, time);
  float beaming = exp2(1.72 * velocity);
  float dust = .81 + .38 * grain(uvec2(gl_FragCoord.xy));
  float heat = exp2(-3.0 * abs(r-1.31));
  float radiance = (emission + .16*heat*smoothstep(1.15,1.27,r)) * beaming * dust;
  float light = 1.0 - exp(-1.18 * radiance);
  // Keep thin filaments readable as the bright approaching side fills
  // the frame. Roll off the highlights more gently before scattering.
  light = mix(light, radiance / (.95 + radiance), smoothstep(.24,.74,descent));
  // The gas both emits light and absorbs light from objects behind it.
  float opacity = intensity * light * (1.0 - .26*smoothstep(1.8,3.,r));
  gl_FragColor = vec4(vec3(1.), opacity);
}
`;function sr(e=`direct`){return new x({uniforms:{time:{value:0},branch:{value:e===`winding`?0:e===`secondary`?-1:1},descent:{value:0}},vertexShader:ar,fragmentShader:or,side:2,transparent:!0,blending:5,blendSrc:204,blendDst:205,blendSrcAlpha:200,blendDstAlpha:201,depthWrite:!1,forceSinglePass:!0,toneMapped:!1})}var cr=`
  varying vec3 vEyePosition;
  varying vec3 vCenter;
  varying vec3 vAxis;

  void main() {
    vec4 eye = modelViewMatrix * vec4(position, 1.0);
    float shadowRadius = 4.0 * length(modelViewMatrix[0].xyz);
    vEyePosition = eye.xyz;
    vCenter = modelViewMatrix[3].xyz / shadowRadius;
    vAxis = normalize(modelViewMatrix[1].xyz);
    gl_Position = projectionMatrix * eye;
  }
`,lr=`
  uniform float descent, time;
  varying vec3 vEyePosition;
  varying vec3 vCenter;
  varying vec3 vAxis;

  float photonLight(float halo) {
    // Impact parameter b is exactly 1 on the perspective silhouette.
    // On the inner sphere, 1 - b² is the squared view-normal cosine.
    vec3 ray = normalize(vEyePosition);
    vec3 impact = cross(ray, vCenter);
    float b = length(impact);
    float gap = abs(b - 1.0);
    float pixel = length(vec2(dFdx(b), dFdy(b)));
    float resolved = smoothstep(0.24, 0.72, descent);
    float width = max(mix(0.0035, 0.0014, resolved), 0.58 * pixel);
    float core = 0.48 * exp2(-pow(gap / width, 2.0));
    float scatter = 0.14 * exp2(-gap * 68.0);
    float bloom = halo * exp2(-gap * 12.0);
    // Dim the receding limb. The asymmetry vanishes in a face-on view.
    float beam = 1.0 - 0.37 * dot(impact, vAxis);
    if (resolved > 0.0 && gap < 0.16) {
      // Use the projected disk axis on both shells. The coordinate is
      // continuous around the rim, even where the two meshes meet.
      vec2 p = vec2(dot(impact, vAxis), dot(cross(impact, normalize(vCenter)), vAxis));
      float eddy = sin(dot(p, vec2(3.7, 2.1)) - time * 0.13);
      float strand = sin(dot(p, vec2(-8.3, 12.4)) + eddy * 2.1 + time * 0.21);
      float light = smoothstep(-0.7, 0.9, 0.68 * eddy + 0.32 * strand);
      float detail = resolved * (1.0 - smoothstep(0.05, 0.16, gap));
      core *= mix(1.0, 0.4 + 0.86 * light, detail);
      scatter *= mix(1.0, 0.26 + 1.12 * light * light, detail);
    }
    return beam * (core + scatter + bloom);
  }
`,ur=`
  attribute vec4 orbit;
  uniform float time;
  vec3 skyPosition() {
    float angle = orbit.w * time;
    return position*cos(angle) + orbit.xyz*sin(angle);
  }
`,dr=`
  ${rr}
  vec4 projectDust(vec3 p, vec3 eye, float distanceToEye, float shadow) {
    vec3 delta = mat3(modelViewMatrix) * p;
    float r = length(delta);
    float mu = dot(delta, eye) / r;
    vec3 tangent = delta - r * mu * eye;
    float t2 = dot(tangent,tangent);
    float bend = .302 * r * shadow * (1. - mu) * (1. - mu);
    // Both tangent samples must stay finite as the eye passes a grain.
    // Grains on this near plane are fully extinguished below.
    float depth = max(.5*shadow, distanceToEye-r*mu);
    float focus2 = max(.01,distanceToEye*distanceToEye-shadow*shadow);
    float relative = focus2 / (depth * depth);
    float s = sqrt(relative / focus2 + bend / (max(.0001,t2) * focus2));
    // Follow the same near-side sweep as the foreground ribbon.
    float elevation = abs(dot(normalize(modelViewMatrix[1].xyz), eye));
    float sweep = smoothstep(.0,.07,elevation) * smoothstep(.36,.90,descent) * smoothstep(0.,.85,mu);
    float transverse = sqrt(max(.0001,t2));
    float apparent = s*transverse*sqrt(focus2)/shadow;
    s += .58*sweep*exp(-.65*apparent)*shadow/(sqrt(focus2)*transverse);
    return projectionMatrix * vec4((tangent*s-eye) * depth,1.);
  }

`,K=new L,F=new L,J=new L;function Y(e,t,n){let r=t.length();K.copy(t).divideScalar(r);let i=e.dot(K),a=e.length(),o=i/a;F.copy(e).addScaledVector(K,-i);let s=F.lengthSq(),c=1.208*a*(1-o)**2*(r-i)**2/(r**2-16),l=Math.sqrt(1+c/(s+(.085*a)**2)),u=.37*Math.tanh((l-1)/.65)/(s+.6),d=-.52*u;J.crossVectors(K,F);let f=n.identity().elements;for(let e=0;e<3;e++)for(let t=0;t<3;t++)f[e*4+t]+=u*J.getComponent(e)*J.getComponent(t)+d*F.getComponent(e)*F.getComponent(t);return n.setPosition(F.multiplyScalar(l-1-d*s)),n}var ei=new L,X=new L,ti=new L,Z=new L,ni=new i,Q=new i,ri=new L,ii=new L;function ai(e,t,n,r,i,a,o){ei.copy(e).addScaledVector(t,.018),Y(ei,n,ni),ei.applyMatrix4(ni),Y(e,n,o),Z.copy(e).applyMatrix4(o),ei.multiplyScalar((n.length()-K.dot(Z))/Math.max(.1,n.length()-K.dot(ei))),X.subVectors(ei,Z).projectOnPlane(K);let s=m.smoothstep(X.length()/.018,.1,.74);X.normalize(),ti.crossVectors(K,X),ii.crossVectors(r,K);let c=1.09*X.dot(ii)*X.dot(r)*(.56+.44*s),l=(.22+.78*s)*i,u=.17*s*(1-a)+1.58*l,d=-.16*s*(1-a)-.63*i,f=Q.identity().elements;for(let e=0;e<3;e++)for(let t=0;t<3;t++)f[e*4+t]+=u*X.getComponent(e)*X.getComponent(t)+d*ti.getComponent(e)*ti.getComponent(t)+.6*l*ti.getComponent(e)*X.getComponent(t);return ri.copy(Z).applyMatrix4(Q).negate().add(Z),o.premultiply(Q.setPosition(ri)),c}var oi=[[.135,-.32,.07],[.064,-.32,.41],[.012,-.27,.68],[0,-.232,.46],[0,-.075,.135],[.026,-.042,.06],[.026,.014,.012],[0,.044,.23],[0,.218,.17],[.016,.26,.48],[.069,.317,.76],[.105,.33,.56],[.129,.33,.32],[.151,.307,.078],[.158,.29,.014]],si=`
  float releaseAt(vec3 p, float silver, float side) {
    vec2 w = vec2(.91 * side, .415);
    float u = dot(p.xy,w);
    float v = dot(p.xy,vec2(-w.y,w.x));
    float lane = floor(24.*v + 2.1*sin(3.*u + 5.*v) + .53*sin(12.*u-7.*v));
    float h = fract((lane+47.3+11.53*side)*.1031);
    h = fract(h*(h+33.33)*(h+h));
    float cut = clamp(.5-.28*u+.43*(h-.5)+.084*sin(19.*v+7.*u)+.08*p.z,0.,1.);
    // The outer shoulder is already fraying at rest. Leave the raised
    // glyph intact until the first pieces of its backing have streamed off.
    float edge = smoothstep(.91,1.25,length(p.xy))*(1.-silver);
    return .015 + .255*cut + .079*silver - edge*(.046+.168*h);
  }
`;function ci(e,t,n){let r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t);if(!t)return{positions:r,normals:i,tones:a};let{position:o,normal:s,color:c}=e.attributes,l=e.index,u=e=>l?l.getX(e):e,d=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0)/4294967296,f=new L,p=new L,m=new L,h=new L,g=new Float64Array(Math.floor((l?.count??o.count)/3)),_=0;for(let e=0;e<g.length;e++)f.fromBufferAttribute(o,u(3*e)),p.fromBufferAttribute(o,u(3*e+1)).sub(f),m.fromBufferAttribute(o,u(3*e+2)).sub(f),_+=p.cross(m).length(),g[e]=_;if(!(_>0))throw Error(`Cannot sample a surface with zero area`);let v=0;for(let e=0;e<t;e++){let n=(e+d())/t*_;for(;g[v]<=n;)v++;let l=u(3*v),y=u(3*v+1),b=u(3*v+2),x=Math.sqrt(d()),S=1-x,C=x*d(),w=x-C;f.fromBufferAttribute(o,l),p.fromBufferAttribute(o,y),m.fromBufferAttribute(o,b),h.copy(f).multiplyScalar(S).addScaledVector(p,C).addScaledVector(m,w).toArray(r,e*3),s?(f.fromBufferAttribute(s,l),p.fromBufferAttribute(s,y),m.fromBufferAttribute(s,b),h.copy(f).multiplyScalar(S).addScaledVector(p,C).addScaledVector(m,w)):h.crossVectors(p.sub(f),m.sub(f)),h.normalize().toArray(i,e*3),a[e]=c?S*c.getX(l)+C*c.getX(y)+w*c.getX(b):1}return{positions:r,normals:i,tones:a}}var $=`
  uniform mat4 body, lens;
  uniform float descent, side, time, pixelRatio, sourceSpeed;
  uniform sampler2D radiance;
  attribute vec4 grain;
  attribute float silver;
  varying vec2 slope;
  varying float luminosity, opacity, widthPx, trail, sizePx;
  ${si}
  ${dr}
  void main() {
    float threshold = releaseAt(position,silver,side);
    float age = descent - threshold;
    // A sparse skin of fine grains is swept off the metal before it ruptures.
    float loose = (1.-silver) * smoothstep(.975,1.22,length(position.xy)) * (1.-smoothstep(.11,.37,grain.z));
    age = max(age, loose*(.06+.17*grain.y+.41*descent)-.16*(1.-loose));
    if (age < -.004 || descent >= .79) {
      gl_Position = vec4(2.,2.,2.,1.);
      gl_PointSize = 1.;
      return;
    }
    vec3 seed = (body*vec4(position,1.)).xyz;
    vec4 origin = projectionMatrix * viewMatrix * lens * modelMatrix * vec4(seed,1.);
    vec3 face = normalize(mat3(body)*normal);
    float distanceToEye = length(modelViewMatrix[3].xyz);
    vec3 eye = -modelViewMatrix[3].xyz / distanceToEye;
    float shear = smoothstep(0.,.25,age);
    float free = smoothstep(0.,.097,age);
    float settle = smoothstep(0.,.123,age);
    float noise = grain.y-.5;
    // Inner fragments fall ahead of the outer edge. Evolve in polar
    // coordinates so even long streams follow the gas around the shadow.
    float sourceR = length(seed.xz);
    float flow = max(0.,age)*smoothstep(.0,.048,age);
    float lane = floor(19.*sourceR + grain.y*3.);
    float filament = sin(73.64*lane);
    float r = mix(sourceR, max(4.85, .85*sourceR + .33 + filament*.95 + noise*.78),shear);
    float omega = sourceSpeedAt(r/inflow(descent));
    // A steady supply of grains crosses the stream at its own annular
    // speed even when the scroll stops. Hide both ends of the cycle.
    float life = fract(grain.z+grain.y*.371+time/5.);
    float drift = 5.*(life-.5)*(omega-sourceSpeed);
    float turn = omega*(flow*(24.+18.*noise)+settle*4.2*(grain.z-.5));
    float phase = atan(seed.z,seed.x) - turn - settle*drift;
    float eddy = 14.*sourceR + 2.8*grain.z + time*.61;
    phase += shear*.026*sin(eddy);
    float height = mix(seed.y, (.05+.25*grain.z)*sin(eddy+grain.y*4.),settle);
    vec3 radial = vec3(cos(phase),0.,sin(phase));
    vec3 velocity = vec3(radial.z,0.,-radial.x);
    vec3 p = radial*(r+.072*shear*cos(eddy))+vec3(0.,height,0.);
    vec4 current = projectDust(p,eye,distanceToEye,4.);
    vec4 ahead = projectDust(p+.085*velocity,eye,distanceToEye,4.);
    gl_Position = mix(origin,current,free);
    vec2 d = (ahead.xy/ahead.w-current.xy/current.w) * vec2(projectionMatrix[1][1]/projectionMatrix[0][0],-1.);
    slope = d / max(.000001,length(d));

    // Sample the same moving emission map as the intact metal.
    float heat = textureLod(radiance,vec2(phase/6.2831853,(r-4.6)/15.4),1.).r;
    float beam = exp2(1.72*dot(mat3(modelViewMatrix)*velocity,eye)*sqrt(4./max(r,4.)));
    float glint = pow(grain.x,7.);
    float surface = smoothstep(-.36,.34,dot(mat3(modelViewMatrix)*face,eye));
    float fade = 1.-smoothstep(.37+.17*grain.z,.78,descent);
    float ignition = smoothstep(-.004,.006,age);
    luminosity = mix(.31+.48*sqrt(grain.w),.47+.44*heat,free)+.27*glint;
    luminosity *= mix(1.,clamp(.46+.48*beam,.62,1.4),free);
    float light = (.3+.6*grain.x)*mix(.78,1.,silver);
    opacity = mix(light*mix(.27,1.,surface),.16+.34*glint,free);
    opacity *= ignition * fade * smoothstep(2.01,4.8,current.w);
    opacity *= (1.-.49*shear) * smoothstep(0.,.075,min(life,1.-life));
    widthPx = (.34+.16*grain.y+.13*glint)*pixelRatio;
    float projected = length(cross(mat3(modelViewMatrix)*velocity,eye));
    trail = (.13+free*(.54+3.3*glint)*projected)*pixelRatio;
    sizePx = min(19.,6.*widthPx+2.*trail);
    gl_PointSize = sizePx;
  }
`,li=`
  varying vec2 slope;
  varying float luminosity, opacity, widthPx, trail, sizePx;
  void main() {
    vec2 p = (gl_PointCoord-.5)*sizePx;
    float along = dot(p,slope);
    vec2 d = (p-slope*clamp(along,-trail,trail))/widthPx;
    float taper = 1.-.87*smoothstep(.06,1.,abs(along)/(trail+widthPx));
    gl_FragColor = vec4(vec3(luminosity), opacity*taper*exp(-.65*dot(d,d)));
  }
`,ui=n,di=class e extends h{constructor(e){super(e),this.defaultDPI=90,this.defaultUnit=`px`}load(e,t,n,r){let i=this,a=new j(i.manager);a.setPriority(i.priority),a.setCache(i.cache),a.setPath(i.path),a.setRequestHeader(i.requestHeader),a.setWithCredentials(i.withCredentials),a.load(e,function(n){try{t(i.parse(n))}catch(t){r?r(t):console.error(t),i.manager.itemError(e)}},n,r)}parse(e){let t=this;function n(e,t){if(e.nodeType!==1||(t=function(e,t){t=Object.assign({},t);let n={};if(e.hasAttribute(`class`)){let t=e.getAttribute(`class`).split(/\s/).filter(Boolean).map(e=>e.trim());for(let e=0;e<t.length;e++)n=Object.assign(n,T.get(`.`+t[e]))}function r(r,i,a){a===void 0&&(a=function(e){return e}),e.hasAttribute(r)&&(t[i]=a(e.getAttribute(r))),n[r]&&(t[i]=a(n[r])),e.style&&e.style[r]!==``&&(t[i]=a(e.style[r]))}function i(e){return Math.max(0,Math.min(1,v(e)))}function a(e){return Math.max(0,v(e))}return e.hasAttribute(`id`)&&(n=Object.assign(n,T.get(`#`+e.getAttribute(`id`)))),r(`color`,`color`),r(`fill`,`fill`),r(`fill-opacity`,`fillOpacity`,i),r(`fill-rule`,`fillRule`),r(`opacity`,`opacity`,i),r(`stroke`,`stroke`),r(`stroke-opacity`,`strokeOpacity`,i),r(`stroke-width`,`strokeWidth`,a),r(`stroke-linejoin`,`strokeLineJoin`),r(`stroke-linecap`,`strokeLineCap`),r(`stroke-miterlimit`,`strokeMiterLimit`,a),r(`visibility`,`visibility`),r(`display`,`display`),t}(e,t)).display===`none`)return;e.hasAttribute(`filter`)&&console.warn(`THREE.SVGLoader: Filters are not supported.`);let i=function(e){if(!(e.hasAttribute(`transform`)||e.nodeName===`use`&&(e.hasAttribute(`x`)||e.hasAttribute(`y`))))return null;let t=function(e){let t=new g;if(e.nodeName===`use`&&(e.hasAttribute(`x`)||e.hasAttribute(`y`))){let n=v(e.getAttribute(`x`)||0),r=v(e.getAttribute(`y`)||0);t.makeTranslation(n,r)}return e.hasAttribute(`transform`)&&y(e.getAttribute(`transform`),t),t}(e);return D.length>0&&t.premultiply(D[D.length-1]),M.copy(t),D.push(t),t}(e),a=!1,f=null;switch(e.nodeName){case`path`:e.hasAttribute(`d`)&&(f=r(e));break;case`rect`:f=o(e);break;case`polygon`:f=s(e);break;case`polyline`:f=c(e);break;case`circle`:f=l(e);break;case`ellipse`:f=u(e);break;case`line`:f=d(e);break;case`defs`:case`clipPath`:case`mask`:case`pattern`:case`marker`:a=!0;break;case`use`:let i=(e.getAttributeNS(`http://www.w3.org/1999/xlink`,`href`)||e.getAttribute(`href`)||``).substring(1),p=e.viewportElement.getElementById(i);p?n(p,t):console.warn(`SVGLoader: 'use node' references non-existent node id: `+i)}if(f){ea.test(t.fill)&&(t.fill=t.color),ea.test(t.stroke)&&(t.stroke=t.color),t.fill!==void 0&&t.fill!==`none`&&!t.fill.startsWith(`url`)&&f.color.setStyle(t.fill,ui),function(e,t){function n(e){j.set(e.x,e.y,1).applyMatrix3(t),e.set(j.x,j.y)}function r(e){let n=e.xRadius,r=e.yRadius,i=Math.cos(e.aRotation),a=Math.sin(e.aRotation),o=new L(n*i,n*a,0),s=new L(-r*a,r*i,0),c=o.applyMatrix3(t),l=s.applyMatrix3(t),u=O.set(c.x,l.x,0,c.y,l.y,0,0,0,1),d=k.copy(u).invert(),f=A.copy(d).transpose().multiply(d).elements,p=function(e,t,n){let r,i,a,o,s,c=e+n,l=e-n,u=Math.sqrt(l*l+4*t*t);return c>0?(r=.5*(c+u),s=1/r,i=e*s*n-t*s*t):c<0?i=.5*(c-u):(r=.5*u,i=-.5*u),a=l>0?l+u:l-u,Math.abs(a)>2*Math.abs(t)?(s=-2*t/a,o=1/Math.sqrt(1+s*s),a=s*o):Math.abs(t)===0?(a=1,o=0):(s=-.5*a/t,a=1/Math.sqrt(1+s*s),o=s*a),l>0&&(s=a,a=-o,o=s),{rt1:r,rt2:i,cs:a,sn:o}}(f[0],f[1],f[4]),m=Math.sqrt(p.rt1),h=Math.sqrt(p.rt2);if(e.xRadius=1/m,e.yRadius=1/h,e.aRotation=Math.atan2(p.sn,p.cs),!((e.aEndAngle-e.aStartAngle)%(2*Math.PI)<2**-52)){let n=k.set(m,0,0,0,h,0,0,0,1),r=A.set(p.cs,p.sn,0,-p.sn,p.cs,0,0,0,1),i=n.multiply(r).multiply(u),a=e=>{let{x:t,y:n}=new L(Math.cos(e),Math.sin(e),0).applyMatrix3(i);return Math.atan2(n,t)};e.aStartAngle=a(e.aStartAngle),e.aEndAngle=a(e.aEndAngle),b(t)&&(e.aClockwise=!e.aClockwise)}}function i(e){let n=S(t),r=C(t);e.xRadius*=n,e.yRadius*=r;let i=n>2**-52?Math.atan2(t.elements[1],t.elements[0]):Math.atan2(-t.elements[3],t.elements[4]);e.aRotation+=i,b(t)&&(e.aStartAngle*=-1,e.aEndAngle*=-1,e.aClockwise=!e.aClockwise)}let a=e.subPaths;for(let e=0,o=a.length;e<o;e++){let o=a[e].curves;for(let e=0;e<o.length;e++){let a=o[e];a.isLineCurve?(n(a.v1),n(a.v2)):a.isCubicBezierCurve?(n(a.v0),n(a.v1),n(a.v2),n(a.v3)):a.isQuadraticBezierCurve?(n(a.v0),n(a.v1),n(a.v2)):a.isEllipseCurve&&(te.set(a.aX,a.aY),n(te),a.aX=te.x,a.aY=te.y,x(t)?r(a):i(a))}}}(f,M),w.push(f);let n=Object.assign({},t);n.strokeWidth=t.strokeWidth*function(e){let t=e.elements,n=t[0]*t[4]-t[1]*t[3];return Math.sqrt(Math.abs(n))}(M),f.userData={node:e,style:n,transform:M.clone(),gradients:E}}let p=e.childNodes;for(let e=0;e<p.length;e++){let r=p[e];a||r.nodeName!==`symbol`&&n(r,t)}i&&(D.pop(),D.length>0?M.copy(D[D.length-1]):M.identity())}function r(e){let t=new P,n=new p,r=new p,a=new p,o=!1,s=e.getAttribute(`d`);if(s===``||s===`none`)return null;let c=s.match(/[a-df-z][^a-df-z]*/gi);for(let e=0,s=c.length;e<s;e++){let s=c[e],l=s.charAt(0),u=s.slice(1).trim(),d;switch(o===!0&&(l!==`M`&&l!==`m`&&l!==`Z`&&l!==`z`&&t.moveTo(a.x,a.y),o=!1),l){case`M`:d=m(u);for(let e=0,i=d.length;e<i;e+=2)n.x=d[e+0],n.y=d[e+1],r.x=n.x,r.y=n.y,e===0?t.moveTo(n.x,n.y):t.lineTo(n.x,n.y),e===0&&a.copy(n);break;case`H`:d=m(u);for(let e=0,i=d.length;e<i;e++)n.x=d[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`V`:d=m(u);for(let e=0,i=d.length;e<i;e++)n.y=d[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`L`:d=m(u);for(let e=0,i=d.length;e<i;e+=2)n.x=d[e+0],n.y=d[e+1],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`C`:d=m(u);for(let e=0,i=d.length;e<i;e+=6)t.bezierCurveTo(d[e+0],d[e+1],d[e+2],d[e+3],d[e+4],d[e+5]),r.x=d[e+2],r.y=d[e+3],n.x=d[e+4],n.y=d[e+5];break;case`S`:d=m(u);for(let e=0,i=d.length;e<i;e+=4)t.bezierCurveTo(f(n.x,r.x),f(n.y,r.y),d[e+0],d[e+1],d[e+2],d[e+3]),r.x=d[e+0],r.y=d[e+1],n.x=d[e+2],n.y=d[e+3];break;case`Q`:d=m(u);for(let e=0,i=d.length;e<i;e+=4)t.quadraticCurveTo(d[e+0],d[e+1],d[e+2],d[e+3]),r.x=d[e+0],r.y=d[e+1],n.x=d[e+2],n.y=d[e+3];break;case`T`:d=m(u);for(let e=0,i=d.length;e<i;e+=2){let i=f(n.x,r.x),a=f(n.y,r.y);t.quadraticCurveTo(i,a,d[e+0],d[e+1]),r.x=i,r.y=a,n.x=d[e+0],n.y=d[e+1]}break;case`A`:d=m(u,[3,4],7);for(let e=0,a=d.length;e<a;e+=7){if(d[e+5]==n.x&&d[e+6]==n.y)continue;let a=n.clone();n.x=d[e+5],n.y=d[e+6],r.x=n.x,r.y=n.y,i(t,d[e],d[e+1],d[e+2],d[e+3],d[e+4],a,n)}break;case`m`:d=m(u);for(let e=0,i=d.length;e<i;e+=2)n.x+=d[e+0],n.y+=d[e+1],r.x=n.x,r.y=n.y,e===0?t.moveTo(n.x,n.y):t.lineTo(n.x,n.y),e===0&&a.copy(n);break;case`h`:d=m(u);for(let e=0,i=d.length;e<i;e++)n.x+=d[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`v`:d=m(u);for(let e=0,i=d.length;e<i;e++)n.y+=d[e],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`l`:d=m(u);for(let e=0,i=d.length;e<i;e+=2)n.x+=d[e+0],n.y+=d[e+1],r.x=n.x,r.y=n.y,t.lineTo(n.x,n.y);break;case`c`:d=m(u);for(let e=0,i=d.length;e<i;e+=6)t.bezierCurveTo(n.x+d[e+0],n.y+d[e+1],n.x+d[e+2],n.y+d[e+3],n.x+d[e+4],n.y+d[e+5]),r.x=n.x+d[e+2],r.y=n.y+d[e+3],n.x+=d[e+4],n.y+=d[e+5];break;case`s`:d=m(u);for(let e=0,i=d.length;e<i;e+=4)t.bezierCurveTo(f(n.x,r.x),f(n.y,r.y),n.x+d[e+0],n.y+d[e+1],n.x+d[e+2],n.y+d[e+3]),r.x=n.x+d[e+0],r.y=n.y+d[e+1],n.x+=d[e+2],n.y+=d[e+3];break;case`q`:d=m(u);for(let e=0,i=d.length;e<i;e+=4)t.quadraticCurveTo(n.x+d[e+0],n.y+d[e+1],n.x+d[e+2],n.y+d[e+3]),r.x=n.x+d[e+0],r.y=n.y+d[e+1],n.x+=d[e+2],n.y+=d[e+3];break;case`t`:d=m(u);for(let e=0,i=d.length;e<i;e+=2){let i=f(n.x,r.x),a=f(n.y,r.y);t.quadraticCurveTo(i,a,n.x+d[e+0],n.y+d[e+1]),r.x=i,r.y=a,n.x+=d[e+0],n.y+=d[e+1]}break;case`a`:d=m(u,[3,4],7);for(let e=0,a=d.length;e<a;e+=7){if(d[e+5]==0&&d[e+6]==0)continue;let a=n.clone();n.x+=d[e+5],n.y+=d[e+6],r.x=n.x,r.y=n.y,i(t,d[e],d[e+1],d[e+2],d[e+3],d[e+4],a,n)}break;case`Z`:case`z`:t.currentPath.autoClose=!0,t.currentPath.curves.length>0&&(n.copy(a),t.currentPath.currentPoint.copy(n),o=!0);break;default:console.warn(s)}}return t}function i(e,t,n,r,i,o,s,c){if(t==0||n==0){e.lineTo(c.x,c.y);return}r=r*Math.PI/180,t=Math.abs(t),n=Math.abs(n);let l=(s.x-c.x)/2,u=(s.y-c.y)/2,d=Math.cos(r)*l+Math.sin(r)*u,f=-Math.sin(r)*l+Math.cos(r)*u,p=t*t,m=n*n,h=d*d,g=f*f,_=h/p+g/m;if(_>1){let e=Math.sqrt(_);t=e*t,n=e*n,p=t*t,m=n*n}let v=p*g+m*h,y=(p*m-v)/v,b=Math.sqrt(Math.max(0,y));i===o&&(b=-b);let x=b*t*f/n,S=-b*n*d/t,C=Math.cos(r)*x-Math.sin(r)*S+(s.x+c.x)/2,w=Math.sin(r)*x+Math.cos(r)*S+(s.y+c.y)/2,T=a(1,0,(d-x)/t,(f-S)/n),E=a((d-x)/t,(f-S)/n,(-d-x)/t,(-f-S)/n)%(Math.PI*2);e.currentPath.absellipse(C,w,t,n,T,T+E,o===0,r)}function a(e,t,n,r){let i=e*n+t*r,a=Math.sqrt(e*e+t*t)*Math.sqrt(n*n+r*r),o=Math.acos(Math.max(-1,Math.min(1,i/a)));return e*r-t*n<0&&(o=-o),o}function o(e){let t=v(e.getAttribute(`x`)||0),n=v(e.getAttribute(`y`)||0),r=v(e.getAttribute(`width`)),i=v(e.getAttribute(`height`)),a=Math.min(v(e.getAttribute(`rx`)||e.getAttribute(`ry`)||0),r/2),o=Math.min(v(e.getAttribute(`ry`)||e.getAttribute(`rx`)||0),i/2);if(r<=0||i<=0)return null;let s=.448084975506,c=new P;return c.moveTo(t+a,n),c.lineTo(t+r-a,n),(a!==0||o!==0)&&c.bezierCurveTo(t+r-a*s,n,t+r,n+o*s,t+r,n+o),c.lineTo(t+r,n+i-o),(a!==0||o!==0)&&c.bezierCurveTo(t+r,n+i-o*s,t+r-a*s,n+i,t+r-a,n+i),c.lineTo(t+a,n+i),(a!==0||o!==0)&&c.bezierCurveTo(t+a*s,n+i,t,n+i-o*s,t,n+i-o),c.lineTo(t,n+o),(a!==0||o!==0)&&c.bezierCurveTo(t,n+o*s,t+a*s,n,t+a,n),c}function s(e){let t=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,n=new P,r=0;return e.getAttribute(`points`).replace(t,function(e,t,i){let a=v(t),o=v(i);r===0?n.moveTo(a,o):n.lineTo(a,o),r++}),n.currentPath.autoClose=!0,n}function c(e){let t=/([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)(?:\s*,\s*|\s+)([+-]?(?:\d+(?:\.\d+)?|\.\d+)(?:e[+-]?\d+)?)/g,n=new P,r=0;return e.getAttribute(`points`).replace(t,function(e,t,i){let a=v(t),o=v(i);r===0?n.moveTo(a,o):n.lineTo(a,o),r++}),n.currentPath.autoClose=!1,n}function l(e){let t=v(e.getAttribute(`cx`)||0),n=v(e.getAttribute(`cy`)||0),r=v(e.getAttribute(`r`)||0);if(r===0)return null;let i=new ae;i.absarc(t,n,r,0,Math.PI*2);let a=new P;return a.subPaths.push(i),a}function u(e){let t=v(e.getAttribute(`cx`)||0),n=v(e.getAttribute(`cy`)||0),r=v(e.getAttribute(`rx`)||0),i=v(e.getAttribute(`ry`)||0);if(r===0||i===0)return null;let a=new ae;a.absellipse(t,n,r,i,0,Math.PI*2);let o=new P;return o.subPaths.push(a),o}function d(e){let t=v(e.getAttribute(`x1`)||0),n=v(e.getAttribute(`y1`)||0),r=v(e.getAttribute(`x2`)||0),i=v(e.getAttribute(`y2`)||0),a=new P;return a.moveTo(t,n),a.lineTo(r,i),a.currentPath.autoClose=!1,a}function f(e,t){return e-(t-e)}function m(e,t,n){if(typeof e!=`string`)throw TypeError(`Invalid input: `+typeof e);let r={SEPARATOR:/[ \t\r\n\,.\-+]/,WHITESPACE:/[ \t\r\n]/,DIGIT:/[\d]/,SIGN:/[-+]/,POINT:/\./,COMMA:/,/,EXP:/e/i,FLAGS:/[01]/},i=0,a=!0,o=``,s=``,c=[];function l(e,t,n){let r=SyntaxError(`Unexpected character "`+e+`" at index `+t+`.`);throw r.partial=n,r}function u(){o!==``&&(s===``?c.push(Number(o)):c.push(Number(o)*10**Number(s))),o=``,s=``}let d,f=e.length;for(let p=0;p<f;p++)if(d=e[p],Array.isArray(t)&&t.includes(c.length%n)&&r.FLAGS.test(d))i=1,o=d,u();else{if(i===0){if(r.WHITESPACE.test(d))continue;if(r.DIGIT.test(d)||r.SIGN.test(d)){i=1,o=d;continue}if(r.POINT.test(d)){i=2,o=d;continue}r.COMMA.test(d)&&(a&&l(d,p,c),a=!0)}if(i===1){if(r.DIGIT.test(d)){o+=d;continue}if(r.POINT.test(d)){o+=d,i=2;continue}if(r.EXP.test(d)){i=3;continue}r.SIGN.test(d)&&o.length===1&&r.SIGN.test(o[0])&&l(d,p,c)}if(i===2){if(r.DIGIT.test(d)){o+=d;continue}if(r.EXP.test(d)){i=3;continue}r.POINT.test(d)&&o[o.length-1]===`.`&&l(d,p,c)}if(i===3){if(r.DIGIT.test(d)){s+=d;continue}if(r.SIGN.test(d)){if(s===``){s+=d;continue}s.length===1&&r.SIGN.test(s)&&l(d,p,c)}}r.WHITESPACE.test(d)?(u(),i=0,a=!1):r.COMMA.test(d)?(u(),i=0,a=!0):r.SIGN.test(d)?(u(),i=1,o=d):r.POINT.test(d)?(u(),i=2,o=d):l(d,p,c)}return u(),c}let h=[`mm`,`cm`,`in`,`pt`,`pc`,`px`],_={mm:{mm:1,cm:.1,in:1/25.4,pt:72/25.4,pc:6/25.4,px:-1},cm:{mm:10,cm:1,in:1/2.54,pt:72/2.54,pc:6/2.54,px:-1},in:{mm:25.4,cm:2.54,in:1,pt:72,pc:6,px:-1},pt:{mm:25.4/72,cm:2.54/72,in:1/72,pt:1,pc:6/72,px:-1},pc:{mm:25.4/6,cm:2.54/6,in:1/6,pt:12,pc:1,px:-1},px:{px:1}};function v(e){let n=`px`,r;if(typeof e==`string`||e instanceof String)for(let t=0,r=h.length;t<r;t++){let r=h[t];if(e.endsWith(r)){n=r,e=e.substring(0,e.length-r.length);break}}return n===`px`&&t.defaultUnit!==`px`?r=_.in[t.defaultUnit]/t.defaultDPI:(r=_[n][t.defaultUnit])<0&&(r=_[n].in*t.defaultDPI),r*parseFloat(e)}function y(e,t){let n=O,r=e.split(`)`);for(let e=r.length-1;e>=0;e--){let i=r[e].trim();if(i===``)continue;let a=i.indexOf(`(`),o=i.length;if(a>0&&a<o){let r=i.slice(+(e>0&&i[0]===`,`),a).trim(),o=m(i.slice(a+1));switch(n.identity(),r){case`translate`:if(o.length>=1){let e=o[0],t=0;o.length>=2&&(t=o[1]),n.makeTranslation(e,t)}break;case`rotate`:if(o.length>=1){let e=0,t=0,r=0;e=o[0]*Math.PI/180,o.length>=3&&(t=o[1],r=o[2]),k.makeTranslation(-t,-r),A.makeRotation(e),ee.multiplyMatrices(A,k),k.makeTranslation(t,r),n.multiplyMatrices(k,ee)}break;case`scale`:if(o.length>=1){let e=o[0],t=e;o.length>=2&&(t=o[1]),n.makeScale(e,t)}break;case`skewX`:o.length===1&&n.set(1,Math.tan(o[0]*Math.PI/180),0,0,1,0,0,0,1);break;case`skewY`:o.length===1&&n.set(1,0,0,Math.tan(o[0]*Math.PI/180),1,0,0,0,1);break;case`matrix`:o.length===6&&n.set(o[0],o[2],o[4],o[1],o[3],o[5],0,0,1)}t.premultiply(n)}}return t}function b(e){let t=e.elements;return t[0]*t[4]-t[1]*t[3]<0}function x(e){let t=e.elements,n=t[0]*t[3]+t[1]*t[4];if(n===0)return!1;let r=S(e),i=C(e);return Math.abs(n/(r*i))>2**-52}function S(e){let t=e.elements;return Math.sqrt(t[0]*t[0]+t[1]*t[1])}function C(e){let t=e.elements;return Math.sqrt(t[3]*t[3]+t[4]*t[4])}let w=[],T=new Map,E=Object.create(null),D=[],O=new g,k=new g,A=new g,ee=new g,te=new p,j=new L,M=new g,N=new DOMParser().parseFromString(e,`image/svg+xml`);return function(e){let t=e.querySelectorAll(`linearGradient, radialGradient`),n=[`x1`,`y1`,`x2`,`y2`,`cx`,`cy`,`r`,`fx`,`fy`,`gradientUnits`,`gradientTransform`,`spreadMethod`],r=new Map;for(let e of t){let t=e.getAttribute(`id`);if(!t)continue;let i={type:e.nodeName===`radialGradient`?`radialGradient`:`linearGradient`,attrs:{},stops:null,href:null},a=e.getAttributeNS(`http://www.w3.org/1999/xlink`,`href`)||e.getAttribute(`href`)||``;a.startsWith(`#`)&&(i.href=a.substring(1));for(let t of n)e.hasAttribute(t)&&(i.attrs[t]=e.getAttribute(t));let o=e.querySelectorAll(`stop`);if(o.length>0){i.stops=[];for(let e of o){let t=e.getAttribute(`stop-color`);!t&&e.style&&(t=e.style[`stop-color`]),t||=`#000`;let n=e.getAttribute(`stop-opacity`);(n===null||n===``)&&e.style&&(n=e.style[`stop-opacity`]),n=n===null||n===``||n===void 0?1:Math.max(0,Math.min(1,parseFloat(n)));let r=e.getAttribute(`offset`)||`0`,a=Math.max(0,Math.min(1,parseFloat(r)/(r.trim().endsWith(`%`)?100:1)));i.stops.push({offset:a,color:t,opacity:n})}}r.set(t,i)}function i(e,t){let n=r.get(e);if(!n||t.has(e))return n;if(t.add(e),n.href&&r.has(n.href)){let e=i(n.href,t);if(e){n.stops||=e.stops;for(let t in e.attrs)t in n.attrs||(n.attrs[t]=e.attrs[t])}}return n}for(let e of r.keys())i(e,new Set);for(let[e,t]of r){let n=t.attrs,r=n.gradientUnits===`userSpaceOnUse`?`userSpaceOnUse`:`objectBoundingBox`,i={type:t.type,gradientUnits:r,spreadMethod:n.spreadMethod===`reflect`||n.spreadMethod===`repeat`?n.spreadMethod:`pad`,gradientTransform:null,stops:(t.stops||[]).slice().sort((e,t)=>e.offset-t.offset)};n.gradientTransform&&(i.gradientTransform=new g,y(n.gradientTransform,i.gradientTransform));function a(e){return typeof e==`string`?e.endsWith(`%`)?parseFloat(e)/100:v(e):0}if(t.type===`linearGradient`)i.x1=n.x1===void 0?0:a(n.x1),i.y1=n.y1===void 0?0:a(n.y1),i.x2=n.x2===void 0?+(r===`objectBoundingBox`):a(n.x2),i.y2=n.y2===void 0?0:a(n.y2);else{let e=r===`objectBoundingBox`?.5:0,t=r===`objectBoundingBox`?.5:0;i.cx=n.cx===void 0?e:a(n.cx),i.cy=n.cy===void 0?e:a(n.cy),i.r=n.r===void 0?t:a(n.r),i.fx=n.fx===void 0?i.cx:a(n.fx),i.fy=n.fy===void 0?i.cy:a(n.fy)}E[e]=i}}(N),N.querySelectorAll(`style`).forEach(function(e){if(e.sheet&&e.sheet.cssRules&&e.sheet.cssRules.length)for(let t=0;t<e.sheet.cssRules.length;t++){let n=e.sheet.cssRules[t];if(n.type!==1)continue;let r=n.selectorText.split(/,/gm).filter(Boolean).map(e=>e.trim()),i={};for(let e=0;e<n.style.length;e++){let t=n.style[e];i[t]=n.style.getPropertyValue(t)}for(let e=0;e<r.length;e++)T.set(r[e],Object.assign(T.get(r[e])||{},i))}}),n(N.documentElement,{color:`#000`,fill:`#000`,fillOpacity:1,strokeOpacity:1,strokeWidth:1,strokeLineJoin:`miter`,strokeLineCap:`butt`,strokeMiterLimit:4}),{paths:w,gradients:E,xml:N.documentElement}}static createFillMaterial(e){let t=e.userData.style;if(t.fill===void 0||t.fill===`none`)return null;let n=e.color,r=null,i=ta.exec(t.fill);i&&(r=na(e.userData.gradients&&e.userData.gradients[i[1]],e));let a=new q({opacity:t.fillOpacity*(t.opacity||1),transparent:!0,side:2,depthWrite:!1});return r===null?a.color=n:a.map=r,a}static createStrokeMaterial(e){let t=e.userData.style;return t.stroke===void 0||t.stroke===`none`?null:(ta.test(t.stroke)&&console.warn(`THREE.SVGLoader: Gradient strokes are not supported.`),new q({color:new R().setStyle(t.stroke,ui),opacity:t.strokeOpacity*(t.opacity||1),transparent:!0,side:2,depthWrite:!1}))}static createShapes(e){return console.warn(`SVGLoader: createShapes() is deprecated. Use shapePath.toShapes() instead.`),e.toShapes()}static getStrokeStyle(e,t,n,r,i){return e=e===void 0?1:e,t=t===void 0?`#000`:t,n=n===void 0?`miter`:n,r=r===void 0?`butt`:r,i=i===void 0?4:i,{strokeColor:t,strokeWidth:e,strokeLineJoin:n,strokeLineCap:r,strokeMiterLimit:i}}static pointsToStroke(t,n,r,i){let a=[],o=[],s=[];if(e.pointsToStrokeWithBuffers(t,n,r,i,a,o,s)===0)return null;let c=new N;return c.setAttribute(`position`,new d(a,3)),c.setAttribute(`normal`,new d(o,3)),c.setAttribute(`uv`,new d(s,2)),c}static pointsToStrokeWithBuffers(e,t,n,r,i,a,o,s){let c=new p,l=new p,u=new p,d=new p,f=new p,m=new p,h=new p,g=new p,_=new p,v=new p,y=new p,b=new p,x=new p,S=new p,C=new p,w=new p,T=new p;n=n===void 0?12:n,r=r===void 0?.001:r,s=s===void 0?0:s,((e=function(e){let t=!1;for(let n=1,i=e.length-1;n<i;n++)if(e[n].distanceTo(e[n+1])<r){t=!0;break}if(!t)return e;let n=[];n.push(e[0]);for(let t=1,i=e.length-1;t<i;t++)e[t].distanceTo(e[t+1])>=r&&n.push(e[t]);return n.push(e[e.length-1]),n}(e)).length===1||e.length===2&&e[0].distanceTo(e[1])<r)&&(t.strokeLineCap===`round`||t.strokeLineCap===`square`)&&(e=[e[0],new p(e[0].x+r,e[0].y)]);let E=e.length;if(E<2)return 0;let D=e[0].equals(e[E-1]),O,k=e[0],A,ee=t.strokeWidth/2,te=1/(E-1),j=0,M,N,P,ne,q=!1,re=0,I=s*3,L=s*2;ae(e[0],e[1],c).multiplyScalar(ee),g.copy(e[0]).sub(c),_.copy(e[0]).add(c),v.copy(g),y.copy(_);for(let n=1;n<E;n++){if(O=e[n],A=n===E-1?D?e[1]:void 0:e[n+1],ae(k,O,c),u.copy(c).multiplyScalar(ee),b.copy(O).sub(u),x.copy(O).add(u),M=j+te,N=!1,A!==void 0){ae(O,A,l),u.copy(l).multiplyScalar(ee),S.copy(O).sub(u),C.copy(O).add(u),P=!0,u.subVectors(A,k),c.dot(u)<0&&(P=!1),n===1&&(q=P),u.subVectors(A,O),u.normalize();let e=Math.abs(c.dot(u));if(e>2**-52){let n=ee/e;u.multiplyScalar(-n),d.subVectors(O,k),f.copy(d).setLength(n).add(u),w.copy(f).negate();let r=f.length(),i=d.length();d.divideScalar(i),m.subVectors(A,O);let a=m.length();if(m.divideScalar(a),-d.dot(w)<i&&m.dot(w)<a&&(N=!0),T.copy(f).add(O),w.add(O),N){let e=P?_:g,t=(T.x-e.x)*(w.y-e.y)-(T.y-e.y)*(w.x-e.x);(P&&t<0||!P&&t>0)&&w.copy(e)}switch(ne=!1,N?P?(C.copy(w),x.copy(w)):(S.copy(w),b.copy(w)):se(),t.strokeLineJoin){case`bevel`:ce(P,N,M);break;case`round`:le(P,N),P?oe(O,b,S,M,0):oe(O,C,x,M,1);break;default:let e=ee*t.strokeMiterLimit/r;if(e<1){if(t.strokeLineJoin!==`miter-clip`){ce(P,N,M);break}le(P,N),P?(m.subVectors(T,b).multiplyScalar(e).add(b),h.subVectors(T,S).multiplyScalar(e).add(S),R(b,M,0),R(m,M,0),R(O,M,.5),R(O,M,.5),R(m,M,0),R(h,M,0),R(O,M,.5),R(h,M,0),R(S,M,0)):(m.subVectors(T,x).multiplyScalar(e).add(x),h.subVectors(T,C).multiplyScalar(e).add(C),R(x,M,1),R(O,M,.5),R(m,M,1),R(O,M,.5),R(h,M,1),R(m,M,1),R(O,M,.5),R(C,M,1),R(h,M,1))}else N?(P?(R(_,j,1),R(g,j,0),R(T,M,0),R(_,j,1),R(T,M,0),R(w,M,1)):(R(_,j,1),R(g,j,0),R(T,M,1),R(g,j,0),R(w,M,0),R(T,M,1)),P?S.copy(T):C.copy(T)):P?(R(b,M,0),R(T,M,0),R(O,M,.5),R(O,M,.5),R(T,M,0),R(S,M,0)):(R(x,M,1),R(O,M,.5),R(T,M,1),R(O,M,.5),R(C,M,1),R(T,M,1)),ne=!0}}else se()}else se();!D&&n===E-1&&ue(e[0],v,y,P,!0,j),j=M,k=O,g.copy(S),_.copy(C)}if(!D)ue(O,b,x,P,!1,M);else if(N&&i){let e=T,t=w;q!==P&&(e=w,t=T),P?(ne||q)&&(t.toArray(i,0),t.toArray(i,9),ne&&e.toArray(i,3)):(ne||!q)&&(t.toArray(i,3),t.toArray(i,9),ne&&e.toArray(i,0))}if(i){let e=[new p,new p,new p],t=s*3;for(let n=t;n<I;n+=9)e[0].set(i[n],i[n+1]),e[1].set(i[n+3],i[n+4]),e[2].set(i[n+6],i[n+7]),ie.area(e)<0&&(i[n+3]=e[0].x,i[n+4]=e[0].y)}return re;function ae(e,t,n){return n.subVectors(t,e),n.set(-n.y,n.x).normalize()}function R(e,t,n){i&&(i[I]=e.x,i[I+1]=e.y,i[I+2]=0,a&&(a[I]=0,a[I+1]=0,a[I+2]=1),I+=3,o&&(o[L]=t,o[L+1]=n,L+=2)),re+=3}function oe(e,t,r,i,a){c.copy(t).sub(e).normalize(),l.copy(r).sub(e).normalize();let o=Math.PI,s=c.dot(l);Math.abs(s)<1&&(o=Math.abs(Math.acos(s))),o/=n,u.copy(t);for(let t=0,r=n-1;t<r;t++)d.copy(u).rotateAround(e,o),R(u,i,a),R(d,i,a),R(e,i,.5),u.copy(d);R(u,i,a),R(r,i,a),R(e,i,.5)}function se(){R(_,j,1),R(g,j,0),R(b,M,0),R(_,j,1),R(b,M,0),R(x,M,1)}function ce(e,t,n){t?e?(R(_,j,1),R(g,j,0),R(b,M,0),R(_,j,1),R(b,M,0),R(w,M,1),R(b,n,0),R(S,n,0),R(w,n,.5)):(R(_,j,1),R(g,j,0),R(x,M,1),R(g,j,0),R(w,M,0),R(x,M,1),R(x,n,1),R(w,n,0),R(C,n,1)):e?(R(b,n,0),R(S,n,0),R(O,n,.5)):(R(x,n,1),R(O,n,.5),R(C,n,1))}function le(e,t){t&&(e?(R(_,j,1),R(g,j,0),R(b,M,0),R(_,j,1),R(b,M,0),R(w,M,1),R(b,j,0),R(O,M,.5),R(w,M,1),R(O,M,.5),R(S,j,0),R(w,M,1)):(R(_,j,1),R(g,j,0),R(x,M,1),R(g,j,0),R(w,M,0),R(x,M,1),R(x,j,1),R(w,M,0),R(O,M,.5),R(O,M,.5),R(w,M,0),R(C,j,1)))}function ue(e,n,r,a,s,f){switch(t.strokeLineCap){case`round`:s?oe(e,r,n,f,.5):oe(e,n,r,f,.5);break;case`square`:if(s)c.subVectors(n,e),l.set(c.y,-c.x),u.addVectors(c,l).add(e),d.subVectors(l,c).add(e),a?(u.toArray(i,3),d.toArray(i,0),d.toArray(i,9)):(u.toArray(i,3),o[7]===1?d.toArray(i,9):u.toArray(i,9),d.toArray(i,0));else{c.subVectors(r,e),l.set(c.y,-c.x),u.addVectors(c,l).add(e),d.subVectors(l,c).add(e);let t=i.length;a?(u.toArray(i,t-3),d.toArray(i,t-6)):(d.toArray(i,t-6),u.toArray(i,t-3)),d.toArray(i,t-12)}}}}},ea=/^\s*currentcolor\s*$/i,ta=/^\s*url\(\s*(?:["']\s*)?#([^)'"\s]+)(?:\s*["'])?\s*\)\s*$/;function na(e,t,n=256){if(!e||!Array.isArray(e.stops)||e.stops.length===0)return null;let r=t.userData.transform,i=e.gradientUnits===`objectBoundingBox`,a=null;if(i&&(a=function(e,t){let n=t?t.clone().invert():null,r=new p,i=new I;for(let t of e.subPaths)for(let e of t.getPoints())r.copy(e),n&&r.applyMatrix3(n),i.expandByPoint(r);return i.isEmpty()?null:{minX:i.min.x,minY:i.min.y,width:i.max.x-i.min.x,height:i.max.y-i.min.y}}(t,r))===null)return null;function s(t,n,o){o.set(t,n,1),e.gradientTransform&&o.applyMatrix3(e.gradientTransform),i&&o.set(a.minX+o.x*a.width,a.minY+o.y*a.height,1),r&&o.applyMatrix3(r)}let c=document.createElement(`canvas`),l;if(e.type===`linearGradient`){c.width=n,c.height=1;let t=c.getContext(`2d`),r=t.createLinearGradient(0,0,n,0);ra(r,e.stops),t.fillStyle=r,t.fillRect(0,0,n,1);let i=new L,a=new L;s(e.x1,e.y1,i),s(e.x2,e.y2,a);let o=a.x-i.x,u=a.y-i.y,d=o*o+u*u||1e-20,f=o/d,p=u/d,m=-(f*i.x+p*i.y);l=new g().set(f,p,m,0,0,.5,0,0,1)}else{let{cx:t,cy:o,fx:s,fy:u,r:d}=e;if(d<=0)return null;c.width=n,c.height=n;let f=c.getContext(`2d`),p=t-d,m=o-d,h=2*d,_=n/h;f.setTransform(_,0,0,_,-p*_,-m*_);let v=f.createRadialGradient(s,u,0,t,o,d);ra(v,e.stops),f.fillStyle=v,f.fillRect(p,m,h,h);let y=r?r.clone():new g;if(i&&y.multiply(new g().set(a.width,0,a.minX,0,a.height,a.minY,0,0,1)),e.gradientTransform&&y.multiply(e.gradientTransform),y.determinant()===0)return null;l=new g().set(1/h,0,-p/h,0,1/h,-m/h,0,0,1).multiply(y.invert())}let u=new C(c);u.colorSpace=ui,u.flipY=!1,u.matrixAutoUpdate=!1,u.matrix=l;let d=e.spreadMethod===`reflect`?_:e.spreadMethod===`repeat`?v:ee;return u.wrapS=d,u.wrapT=d,e.type!==`linearGradient`&&(u.generateMipmaps=!1,u.minFilter=o),u}function ra(e,t){let n=new R;for(let r of t){let t=r.color;if(r.opacity<1){n.setStyle(r.color,ui);let e=/rgb\(([^)]+)\)/.exec(n.getStyle(ui));e&&(t=`rgba(${e[1]},${r.opacity})`)}e.addColorStop(Math.max(0,Math.min(1,r.offset)),t)}}var ia={github:`M9.025 23.105c0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61
    C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729
    1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998
    .108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93
    0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176
    0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405
    1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23
    .645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22
    0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22
    0 1.606-.015 2.896-.015 3.286 Q12 23.88 9.025 23.105 Z`,linkedin:`M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037
    -1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046
    c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286z
    M5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063
    1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065z
    M7.119 20.452H3.555V9h3.564v11.452z`},aa=`
  uniform mat3 toDisk;
  uniform mat4 lens;
  varying vec3 point, eye, surface, local, across, up;
  varying float finish;
  void main() {
    mat3 basis = toDisk * mat3(modelMatrix);
    across = normalize(basis[0]);
    up = normalize(basis[1]);
    surface = normalize(basis * normal);
    point = toDisk * (modelMatrix * vec4(position,1.)).xyz;
    eye = toDisk * cameraPosition - point;
    local = position;
    #ifdef EMBLEM
      finish = max(normal.z,0.);
    #else
      finish = color.r;
    #endif
    gl_Position = projectionMatrix * viewMatrix * lens * modelMatrix * vec4(position,1.);
  }
`,oa=`
  uniform sampler2D radiance, relief;
  uniform float markSize, descent, side;
  ${si}
  varying vec3 point, eye, surface, local, across, up;
  varying float finish;

  // Trace from the recessed face towards an emitting patch. Two heights
  // account for both the foot of the raised mark and its projecting edge.
  float visibility(vec2 uv, vec3 light, float incidence) {
    vec2 slope = vec2(dot(light,across),dot(light,up)) / max(.22,incidence);
    vec2 shift = .75 * .076 * slope;
    float base = textureLod(relief,uv+shift*.29,1.7).r;
    float top = textureLod(relief,uv+shift,2.5).r;
    return 1. - .92 * max(base,top);
  }

  // Trace the narrow reflection back to the rotating source. At grazing
  // angles, integrate a broader patch instead of flashing a single texel.
  float diskReflection(vec3 ray, float roughness) {
    if (point.y * ray.y >= 0. || abs(ray.y) < .001) return 0.;
    float distanceToPlane = -point.y / ray.y;
    vec3 hit = point + distanceToPlane*ray;
    float r = length(hit.xz);
    if (r < 4.6 || r > 20.) return 0.;
    float closest = clamp(-dot(point,ray),0.,distanceToPlane);
    float visible = smoothstep(3.8,4.2,length(point + closest*ray));
    float velocity = dot(vec3(hit.z,0.,-hit.x)/r,-ray)*sqrt(4./r);
    vec2 loc = vec2(atan(hit.z,hit.x)/6.2831853,(r-4.6)/15.4);
    float lod = log2(1.+roughness*distanceToPlane*3./max(.1,abs(ray.y)));
    float gas = textureLod(radiance,loc,lod).r;
    float edge = smoothstep(4.6,5.4,r) * (1.-smoothstep(16.,20.,r));
    return gas * visible * edge * exp2(1.72 * velocity) *
           smoothstep(.001,.14,abs(ray.y)) * smoothstep(.0,.65,distanceToPlane);
  }

  void main() {
    #ifdef EMBLEM
      float limit = releaseAt(local*markSize + vec3(0.,0.,.289),1.,side);
    #else
      float limit = releaseAt(local,0.,side);
    #endif
    if (descent >= limit) discard;
    vec3 n = normalize(surface);
    vec3 v = normalize(eye);
    vec2 uv = .5 + .75 * local.xy / markSize;
    #ifdef EMBLEM
      bool recessed = false;
      float rough = .038;
      // A very slight crown softens the moving reflection on the silver.
      n = normalize(n+.29*finish*(across*local.x + up*local.y));
    #else
      bool recessed = local.z > .28 && finish <= .049;
      float polish = smoothstep(.055,.38,finish);
      float rough = mix(.17,.016,polish);
    #endif
    vec3 reflection = reflect(-v,n);
    float diffuse = 0.;
    float specular = 0.;
    // Two staggered bands of extended emitters. Integrate over the hot
    // inner flow and the fainter outer disk on the camera side of the orbit.
    for (int i=0; i<32; i++) {
      bool inner = i<16;
      float s = (float(i) + (inner ? 0. : .5)) / 16.;
      float a = 6.2831853*s;
      float r = inner ? 6.2 : 12.7;
      vec3 radial = vec3(cos(a),0.,sin(a));
      vec3 d = r*radial - point;
      float d2 = max(.0001,dot(d,d));
      vec3 light = d * inversesqrt(d2);
      float incidence = dot(n,light);
      if (incidence <= 0.) continue;
      // Exclude rays intercepted by the central shadow. The finite patch
      // width gives a penumbra rather than a binary change in illumination.
      float impact = length(point+d*clamp(-dot(point,d)/d2,0.,1.));
      float visible = smoothstep(3.55,4.45,impact);
      if (recessed) visible *= visibility(uv,light,incidence);
      float gas = textureLod(radiance,vec2(s,(r-4.6)/15.4),2.).r;
      float velocity = dot(vec3(radial.z,0.,-radial.x),-light)*sqrt(4./r);
      float spread = inner ? 3. : 10.;
      float power = visible * incidence * gas * exp2(1.72 * velocity)
                    * (inner ? 8. : 13.) / (d2 + spread);
      // Broaden the specular lobe by the angular area of the emitter.
      float width = rough + .69 * spread / (d2 + spread);
      float gap = 1. - dot(reflection,light) + width;
      diffuse += power;
      specular += power * width / (gap*gap);
    }
    float mirror = diskReflection(reflection,rough);
    float fresnel = pow(1.-clamp(dot(n,v),0.,1.),5.);
    #ifdef EMBLEM
      float wall = (.035+.23*diffuse+.18*specular) * smoothstep(-.02,.06,local.z);
      float satin = .40 + .92*diffuse + .66*specular + 2.6*mirror;
      float energy = mix(wall,satin,finish) + .26*fresnel;
    #else
      float energy = .58 * finish * (.14 + .52*diffuse + (.13+1.32*polish)*specular
                            + (1. + 7.*polish)*mirror)
                   + (.025 + .35*polish)*fresnel;
      if (recessed) {
        float contact = textureLod(relief,uv,3.35).r;
        energy *= (1.-.78*contact)*.63;
      }
    #endif
    // Integrate a thin layer of the luminous midplane over the surface.
    // The shallow viewing angle lets the flow veil the low edge first.
    float radius = length(point.xz);
    float vel = dot(vec3(point.z,0.,-point.x)/radius,v)*sqrt(4./radius);
    vec2 loc = vec2(atan(point.z,point.x)/6.2831853,(radius-4.6)/15.4);
    float gas = textureLod(radiance,loc,0.).r * exp2(1.72*vel);
    float layer = exp(-2.25*abs(point.y));
    energy += gas * layer * (.20+.54*smoothstep(0.,.22,descent));
    energy += (.19+.42*smoothstep(.01,.18,descent))*(1.-smoothstep(0.,.013,limit-descent));
    float value = sqrt(energy/(1.+energy));
    // The exposure pass uses alpha to recover contrast through luminous gas.
    gl_FragColor = vec4(value);
  }
`;function sa(e,t,n,r){return new x({uniforms:{...e.uniforms,...t,markSize:{value:n},relief:{value:r??null}},defines:r?{}:{EMBLEM:1},vertexColors:!!r,vertexShader:aa,fragmentShader:oa,toneMapped:!1})}function ca(e,t){let n=e===`github`,r=n?1.65:1.48,{geometry:a,hull:c}=function(e){let t=e?1.22:1.12,n=e?t:.4,r=[],i=[],a=[],o=[],s=[],c=e?24:17,l=c*4;function u(o,u,d,f,p=!1){let m=r.length/3,h=Math.cos(f);for(let m=0;m<l;m++){let l=Math.floor(m/c),g=Math.PI/2*(l+m%c/(e?c:c-1)),_=Math.cos(g),v=Math.sin(g),y=(l===0||l===3?1:-1)*(t-n)+(n-o)*_,b=(l<2?1:-1)*(t-n)+(n-o)*v;r.push(y,b,u),i.push(h*_,h*v,Math.sin(f)),a.push(d,d,d),p&&m%4==0&&s.push(new L(y,b,u))}return m}for(let e=1;e<oi.length;e++){let[t,n,r]=oi[e],[i,a]=oi[e-1],s=Math.atan2(t-i,n-a),c=u(i,a,r,s,e===4||e===9),d=u(t,n,r,s);for(let e=0;e<l;e++){let t=(e+1)%l;o.push(c+e,c+t,d+e,c+t,d+t,d+e)}}for(let e of[!1,!0]){let[t,n]=oi[e?oi.length-1:0],s=e?1:-1,c=u(t,n,.018,s*Math.PI/2),d=r.length/3;r.push(0,0,n),i.push(0,0,s),a.push(.048,.048,.048);for(let t=0;t<l;t++){let n=(t+1)%l;e?o.push(d,c+t,c+n):o.push(d,c+n,c+t)}}let f=new N;return f.setIndex(o),f.setAttribute(`position`,new d(r,3)),f.setAttribute(`normal`,new d(i,3)),f.setAttribute(`color`,new d(a,3)),{geometry:f,hull:s}}(n),p=new u;p.name=e,p.userData.hull=c;let m=function(e){let t=new di().parse(`<svg xmlns="http://www.w3.org/2000/svg"><path d="${ia[e]}"/></svg>`),n=new f(t.paths.flatMap(e=>e.toShapes()),{curveSegments:8,steps:1,depth:.94,bevelEnabled:!0,bevelSegments:3,bevelThickness:.2,bevelSize:e===`github`?.12:.19});n.rotateX(Math.PI),n.center();let r=n.boundingBox?.getSize(new L);if(r){let e=1/Math.max(r.x,r.y);n.scale(e,e,.076/r.z),n.translate(0,0,.038)}return n}(e),h=function(e){let t=document.createElement(`canvas`);t.width=t.height=256;let n=t.getContext(`2d`),r=new Uint8Array(65536);if(n){let t=e.getAttribute(`position`),i=e.getIndex(),a=i?.count??t.count;e.boundingBox||e.computeBoundingBox();let o=(e.boundingBox?.max.z??0)-1e-6;n.setTransform(192,0,0,192,128,128),n.beginPath();for(let e=0;e<a;e+=3){let r=i?i.getX(e):e,a=i?i.getX(e+1):e+1,s=i?i.getX(e+2):e+2;t.getZ(r)<o||t.getZ(a)<o||t.getZ(s)<o||(n.moveTo(t.getX(r),t.getY(r)),n.lineTo(t.getX(a),t.getY(a)),n.lineTo(t.getX(s),t.getY(s)),n.closePath())}n.fill();let s=n.getImageData(0,0,256,256).data;for(let e=0;e<r.length;e++)r[e]=s[4*e+3]}let i=new se(r,256,256,re);return i.generateMipmaps=!0,i.minFilter=l,i.magFilter=o,i.needsUpdate=!0,i}(m),g=function(e){return{lens:{value:new i},descent:{value:0},side:{value:e}}}(n?1:-1),_=sa(t,g,r,h);_.addEventListener(`dispose`,()=>h.dispose());let v=new s(m,sa(t,g,r));return v.position.z=.289,v.scale.setScalar(r),p.add(new s(a,_),v),{model:p,debris:function(e,t,n,r,i,a){let o=i.side.value===1?9751:11351,s=()=>(o=Math.imul(o,1664525)+0x3c6ef35f>>>0)/4294967296,c=ci(t,6100,o),l=ci(n,3800,o+1),u=c.tones.length+l.tones.length,d=new N,f=new Float32Array(u*3),p=new Float32Array(u*3),m=new Float32Array(u*4),h=new Float32Array(u);f.set(c.positions),p.set(c.normals),p.set(l.normals,c.normals.length);for(let e=0;e<u;e++){let t=e-c.tones.length;t>=0&&(h[e]=1,f[3*e]=l.positions[3*t]*r,f[3*e+1]=l.positions[3*t+1]*r,f[3*e+2]=l.positions[3*t+2]*r+.289),m.set([s(),s(),s(),t<0?c.tones[e]:1],e*4)}d.setAttribute(`position`,new b(f,3)),d.setAttribute(`normal`,new b(p,3)),d.setAttribute(`grain`,new b(m,4)),d.setAttribute(`silver`,new b(h,1));let g=new x({uniforms:{...i,radiance:a.uniforms.radiance,body:{value:e.matrix},sourceSpeed:{value:0},time:{value:0},pixelRatio:{value:1}},vertexShader:$,fragmentShader:li,transparent:!0,depthWrite:!1,toneMapped:!1}),_=new S(d,g);return _.frustumCulled=!1,_.renderOrder=-1,_}(p,a,m,r,g,t),breakup:g}}var la=new i,ua=new i,da=new L,eo=new L,to=new L,no=1.195,ro=Array.from({length:8},(e,t)=>new L(t&1?no:-1.195,t&2?no:-1.195,t&4?no:-1.195));function io(e,t,n,r,i,a,o){let s=o?ua.multiplyMatrices(o,t.matrixWorld):t.matrixWorld;da.setFromMatrixPosition(n.matrixWorld),eo.setFromMatrixPosition(s).sub(da);let c=eo.length();eo.normalize();let l=-da.dot(eo),u=da.lengthSq()-l*l,d=l>0&&l<c&&u<a**2;if(e.classList.toggle(`eclipsed`,d),d){e.removeAttribute(`style`);return}la.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse).multiply(s);let f=1/0,p=-1/0,m=1/0,h=-1/0,g=t.userData.hull??ro;for(let e of g){if(to.copy(e).applyMatrix4(la),to.z<-1||to.z>1)continue;let t=(1+to.x)*r/2,n=(1-to.y)*i/2;f=Math.min(f,t),m=Math.min(m,n),p=Math.max(p,t),h=Math.max(h,n)}if(f>=r||m>=i||p<=0||h<=0){e.style.visibility=`hidden`;return}let _=(f+p)/2,v=(m+h)/2,y=Math.max(48,Math.ceil(h-m)),b=e.style;b.visibility=``,b.transform=`translate(${_}px,${v}px) translate(-50%,-50%)`,b.width=`${Math.max(48,Math.ceil(p-f))}px`,b.height=`${y}px`,b.zIndex=String(Math.max(1,Math.round(1e5/c)));let x=Math.min(42,r/2),S=Math.max(x,Math.min(r-x,_))-_,C=v+y/2+26>i?-y-26:0;b.setProperty(`--label-offset`,`${S}px ${C}px`)}function ao({canvas:e,context:t,section:n,github:r,linkedin:a,onReady:o}){let f=document.getElementById(`profile`),h=f?.querySelector(`.profile-layout`),_,C=0,w=new O;w.background=new R(0);let E=new M(75,1,.1,1e3);E.position.set(0,10.8,61).setLength(62);let D=new c({canvas:e,context:t,antialias:!1}),ee=function(e){let t=new A(1,1,{minFilter:l,generateMipmaps:!0,samples:2}),n=new T(-1,1,1,-1,0,1),r=new s(new k(2,2),new x({uniforms:{plate:{value:t.texture},level:{value:1},descent:{value:0},scale:{value:new p}},depthWrite:!1,depthTest:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = vec4(position.xy,0.,1.);
      }`,fragmentShader:`
      varying vec2 vUv;
      uniform sampler2D plate;
      uniform float level, descent;
      uniform vec2 scale;
      float glow(float lod) {
        vec2 t = vec2(exp2(lod) * .52) / vec2(textureSize(plate,0));
        return .25 * (
          textureLod(plate, vUv+t, lod).r +
          textureLod(plate, vUv-t, lod).r +
          textureLod(plate, vUv+vec2(t.x,-t.y), lod).r +
          textureLod(plate, vUv+vec2(-t.x,t.y), lod).r);
      }
      void main() {
        // Retain a translucent layer of foreground gas over each relief.
        // The rest of the sky has alpha one and passes through unchanged.
        vec4 raw = textureLod(plate,vUv,0.);
        float flux = min(raw.r, mix(raw.a,raw.r,.55+.45*smoothstep(.04,.24,descent)));
        float haze = glow(level)*.13 + glow(level+1.8)*.23 + glow(level+3.25)*.23;
        float throughput = 1.;
        if (descent > .25) {
          // Scatter a little light along the apparent orbit. The offset
          // follows the projected radius, including in a portrait viewport.
          vec2 p = (vUv - .5) * scale;
          float r = length(p);
          float sweep = smoothstep(.25,.8,descent);
          vec2 arc = vec2(-p.y,p.x) * (.03 * sweep) / scale;
          float light = textureLod(plate, vUv + arc, level-1.).r
                      + textureLod(plate, vUv + arc*2.6, level).r
                      + textureLod(plate, vUv - arc*.65, level-1.).r;
          haze += .078 * sweep * light * exp(-1.8*abs(r-1.));
          // The capture cone opens from the center, clearing the very last
          // light from the gas, the sensor bloom and any foreground stars.
          float capture = smoothstep(.55,1.,descent);
          throughput = mix(1.,smoothstep(capture-.16,capture+.08,r),capture);
          throughput *= 1. - smoothstep(.91,1.,descent);
        }
        haze *= mix(.42,1.,raw.a);
        float value = throughput * (1. - (1. - flux) * exp(-1.12*haze));
        gl_FragColor = vec4(vec3(value),1.);
      }`}));r.frustumCulled=!1;let i=new p;return{render(a,o,s,c){e.getDrawingBufferSize(i),t.setSize(i.x,i.y);let l=s*e.getPixelRatio();r.material.uniforms.descent.value=c,r.material.uniforms.scale.value.copy(i).divideScalar(l),r.material.uniforms.level.value=Math.max(1,Math.log2(l)-4.1),e.setRenderTarget(t),e.render(a,o),e.setRenderTarget(null),e.render(r,n)},dispose(){t.dispose(),r.material.dispose(),r.geometry.dispose()}}}(D),j=!1,P=!1;D.debug.onShaderError=(e,n)=>{console.warn(`Cannot render the black hole.`,t.getProgramInfoLog(n)),j=!0};let q=new u;w.add(q);let re=new oe(4,192,128),I=new x({uniforms:{time:{value:0},descent:{value:0}},vertexShader:cr,fragmentShader:`
      ${lr}
      void main() {
        gl_FragColor = vec4(vec3(photonLight(0.025)), 1.0);
      }
    `,toneMapped:!1}),ie=new s(re,I);q.add(ie);let ae=new s(new oe(5.6,96,64),new x({uniforms:{time:{value:0},descent:{value:0}},vertexShader:cr,fragmentShader:`
      ${lr}
      void main() {
        gl_FragColor = vec4(vec3(1.0), photonLight(0.09));
      }
    `,side:1,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1}));q.add(ae);let se=new y(4.6,20,384,128),le=sr(),ue=new s(se,le);ue.rotation.x=Math.PI/2;let de=new s(se,sr(`secondary`));de.rotation.x=Math.PI/2;let et=new s(se,sr(`winding`));et.rotation.x=Math.PI/2,q.add(et,ue,de),q.rotation.z=.175;let tt=function(e){let t=new A(128,32,{depthBuffer:!1,minFilter:l,generateMipmaps:!0,wrapS:v}),n=new T(-1,1,1,-1,0,1),r=new s(new k(2,2),new x({uniforms:{time:{value:0},descent:{value:0}},depthWrite:!1,depthTest:!1,vertexShader:`
        varying vec2 coord;
        void main() {
          coord = uv;
          gl_Position = vec4(position.xy,0.,1.);
        }
      `,fragmentShader:`
        uniform float time, descent;
        varying vec2 coord;
        ${ir}
        void main() {
          float a = coord.x * 6.2831853;
          float r = mix(1.15,5.,coord.y);
          float gas = diskEmission(r * vec2(cos(a), sin(a)), time);
          float heat = exp2(-3.*abs(r-1.31)) * smoothstep(1.15,1.27,r);
          gl_FragColor = vec4(vec3(1.-exp(-1.18*(gas+.16*heat))),1.);
        }
      `}));r.frustumCulled=!1;let a=new g().setFromMatrix4(new i().makeRotationFromQuaternion(e)).transpose();return{uniforms:{radiance:{value:t.texture},toDisk:{value:a}},update(e,i,a){r.material.uniforms.time.value=i,r.material.uniforms.descent.value=a;let o=e.getRenderTarget();e.setRenderTarget(t),e.render(r,n),e.setRenderTarget(o)},dispose(){r.material.dispose(),r.geometry.dispose(),t.dispose()}}}(q.quaternion),nt=ca(`github`,tt),z=ca(`linkedin`,tt),B=function(){let e=20391,t=()=>(e=Math.imul(e,1664525)+0x3c6ef35f>>>0)/4294967296,n=[],r=[];for(let e=0;e<420;e++){let e=5.45+t()**1.3*11.8,i=t()*Math.PI*2,a=(t()<.5?-1:1)*(.08+t()**2*.85);for(let o=0;o<21;o++){let o=t()-.5,s=i+o*.75,c=e+.4*o+.21*(t()-t()),l=a*(1-o)+.22*(t()-t());n.push(c*Math.cos(s),l,c*Math.sin(s)),r.push(t(),t()**8)}}let i=new N;i.setAttribute(`position`,new d(n,3)),i.setAttribute(`grain`,new d(r,2)),i.boundingSphere=new te(new L,19);let a=new x({uniforms:{time:{value:0},pixelRatio:{value:1},descent:{value:0}},transparent:!0,depthWrite:!1,blending:2,vertexShader:`
      uniform float time, pixelRatio, descent;
      attribute vec2 grain;
      varying float glow, trail, sizePx, widthPx;
      varying vec2 slope;

      ${dr}
      void main() {
        float r = length(position.xz);
        float freq = sourceSpeedAt(r);
        r *= inflow(descent);
        float phase = atan(position.z,position.x) - freq*time;
        float eddy = time * .56 + grain.x * 71.;
        float y = position.y + .055*sin(eddy) + .023*sin(eddy*2.74);
        vec3 radial = vec3(cos(phase),0.,sin(phase));
        vec3 p = (r+.035*sin(eddy*1.73))*radial + vec3(0.,y,0.);
        vec3 velocity = cross(vec3(0.,1.,0.),radial);
        float distanceToEye = length(modelViewMatrix[3].xyz);
        vec3 eye = -modelViewMatrix[3].xyz / distanceToEye;
        float scale = length(modelViewMatrix[0].xyz);
        vec4 current = projectDust(p,eye,distanceToEye,4.*scale);
        vec4 ahead = projectDust(p + .08*velocity,eye,distanceToEye,4.*scale);
        gl_Position = current;
        vec2 aspect = vec2(projectionMatrix[1][1]/projectionMatrix[0][0],-1.);
        vec2 screen = current.xy / max(.001,current.w) * aspect;
        vec2 d = ahead.xy / max(.001,ahead.w) * aspect - screen;
        // In the close image, compress radial motion into the limb. Keep
        // each grain's orbital direction, including on the receding side.
        float shadow = 4.*scale;
        float focus = sqrt(max(.01,distanceToEye*distanceToEye-shadow*shadow));
        float impact = length(screen)*focus/(projectionMatrix[1][1]*shadow);
        float sweep = smoothstep(.23,.87,descent);
        float limb = sweep*(1.-smoothstep(.0,.78,abs(impact-1.)));
        vec2 screenNormal = screen/max(.00001,length(screen));
        d -= .85*limb*screenNormal*dot(screenNormal,d);
        slope = d/max(.000001,length(d));
        float approach = dot(mat3(modelViewMatrix)*velocity,eye)/scale;
        float proximity = 1.-smoothstep(24.,65.,distanceToEye/scale);
        float taper = 1.-smoothstep(11.,17.8,r);
        float beam = exp2(1.8*approach*sqrt(4./r));
        glow = (.048 + .34*grain.y)*beam*taper*(.73 + .27*proximity);
        glow *= .89+.11*sin(eddy*1.6);
        glow *= smoothstep(2.01,4.8,current.w/scale);
        glow *= mix(1.,smoothstep(.78,1.05,impact),smoothstep(.44,.86,descent));
        widthPx = (.35+.21*grain.y+.16*proximity)*pixelRatio;
        trail = (1.1+1.6*proximity)*grain.y*grain.y*pixelRatio*sqrt(max(0.,1.-approach*approach));
        float smear = (.25*sweep+.75*limb)*(.5+9.*grain.y)*sqrt(max(0.,1.-approach*approach));
        trail += smear*pixelRatio;
        glow *= inversesqrt(1.+.48*smear);
        sizePx = 6. * widthPx + 2. * trail;
        gl_PointSize = sizePx;
      }
    `,fragmentShader:`
      uniform float descent;
      varying float glow, trail, sizePx, widthPx;
      varying vec2 slope;
      void main() {
        vec2 p = (gl_PointCoord-.5)*sizePx;
        vec2 d = (p-slope*clamp(dot(p,slope),-trail,trail)) / widthPx;
        float along = dot(p,slope)/(trail+widthPx);
        float taper = 1.-.86*smoothstep(.23,.87,descent)*smoothstep(.12,1.,abs(along));
        gl_FragColor = vec4(vec3(1.), glow*taper*exp(-.58*dot(d,d)));
      }
    `}),o=new S(i,a);return o.onBeforeRender=e=>{a.uniforms.pixelRatio.value=e.getPixelRatio()},o}(),V=[nt,z],rt=new L,at=new L,ot=new L,st=new L;for(let e of V)q.add(e.model,e.debris);q.add(B);let ct=function(){let e=32e3,t=new Float32Array(e*3),n=new Float32Array(e),r=251977,i=()=>(r=Math.imul(r,1664525)+0x3c6ef35f>>>0)/4294967296;for(let r=0;r<e;r++){let e=r<7500,a=r>=19e3,o=2*Math.PI*i(),s=e?r<840?7+18*i():24+56*i():100+130*i(),c=2*i()-1,l=.08+.92*i()**5;if(a){let e=Math.sin(7*o)+.48*Math.sin(17*o),t=(i()+i()+i()-1.5)*(.16+.046*e);c=-.31*Math.cos(o)+.08*Math.sin(o*2)+t,l*=(.38+.16*e)*(.3+.7*Math.min(1,Math.abs(t)*35))}else e&&(i()<.5&&(c*=.38),l*=.76);let u=s*Math.sqrt(1-c*c);t[3*r]=u*Math.cos(o),t[3*r+1]=s*c,t[3*r+2]=u*Math.sin(o),n[r]=l}let a=new Float32Array(4*e),o=new L,s=new L,c=new L;for(let n=0;n<e;n++){s.fromArray(t,n*3);let e=s.length(),r=n>=19e3?.055:n<7500?.74:.38;o.set(.31+r*(i()-i()),1,r*(i()-i())),c.crossVectors(o,s).setLength(e).toArray(a,n*4),a[4*n+3]=.00225*(115/e)**1.5}let l=new N;l.setAttribute(`orbit`,new b(a,4)),l.setAttribute(`position`,new b(t,3)),l.setAttribute(`power`,new b(n,1));let u=new x({uniforms:{time:{value:0},pixelRatio:{value:1},center:{value:new L},radius:{value:4},descent:{value:0},velocity:{value:0},exposure:{value:0},zoomExposure:{value:0},focalLength:{value:640}},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      attribute float power;
      uniform vec3 center;
      uniform float radius, pixelRatio, exposure, focalLength, descent, zoomExposure;
      ${ur}
      varying vec2 direction;
      varying float luminous, flare, sigma, span, trail, shear;

      // Resolve the outer image of a background star as we approach.
      // The lens equation uses the shadow radius as the unit of impact.
      float magnification(float angle, float z, float depth, float strength) {
        float behind = max(0., 1. - z / depth);
        float b = angle * z / max(radius,.01);
        float wide = 1.9 * behind / (.45 + b*b);
        if (strength == 0.) return 1. + wide;
        float einstein2 = .77 * behind * z / max(radius,.01);
        float outerScale = .5 * (sqrt(1. + 4. * einstein2 / (.0064 + b*b)) - 1.);
        return 1. + mix(wide, outerScale, strength);
      }

      void main() {
        vec4 p = modelViewMatrix * vec4(skyPosition(), 1.);
        vec3 lens = (viewMatrix * vec4(center, 1.)).xyz;
        float depth = max(1., -p.z);
        float z = max(1., -lens.z);
        vec2 delta = p.xy / depth - lens.xy / z;
        float d = length(delta);
        vec2 b = delta * z / max(radius, .01);
        float strength = .10 + .90*smoothstep(.04,.61,descent);
        float lensScale = magnification(d,z,depth,strength);
        p.xy += depth * delta * (lensScale - 1.);
        gl_Position = projectionMatrix * p;

        float nearWeight = 1. - smoothstep(7., 100., depth);
        float energy = power * (.84 + .48 * nearWeight);
        flare = smoothstep(.63, .93, energy);
        // A small, asynchronous change in exposure. The strongest variation
        // comes from alignment with the lens, especially in its outer image.
        float scintillation = sin(time*(.75+.59*power)+position.y)
                           + .43*sin(time*2.37+position.x);
        float gain = min(1.36, sqrt(lensScale));
        luminous = mix(.42,1.,smoothstep(.04,.46,energy)) * energy
                 * (.97 + .082*scintillation) * gain * smoothstep(2., 8., depth);
        // Fade nearby foreground specks over the dark horizon.
        luminous *= mix(smoothstep(.88,1.38,length(b)), 1., smoothstep(z,z+8.,depth));
        sigma = (.43 + .34*energy + .33*nearWeight*energy) * pixelRatio;
        // Aligned stars spread tangentially. Measure radial motion at both
        // ends of the shutter interval, including optical zoom and bending.
        shear = 1. + min(2.5, (.34+.29*strength) * (lensScale - 1.));
        float shift = 0.;
        if (abs(exposure) + abs(zoomExposure) > .00001) {
          float priorDepth = max(1.,depth + exposure);
          float priorAngle = d * depth / priorDepth;
          float priorScale = magnification(priorAngle,max(1.,z+exposure),priorDepth,strength);
          shift = focalLength * (d*lensScale - priorAngle*priorScale*(1.-zoomExposure));
        }
        direction = delta * vec2(1.,-1.) / max(.0001,d) * (shift < 0. ? -1. : 1.);
        trail = min(13.*pixelRatio, abs(shift));
        span = min(64., max(7. * sigma * shear, (6. + 11.*flare) * pixelRatio) + trail * 2.);
        gl_PointSize = span;
      }
    `,fragmentShader:`
      varying vec2 direction;
      varying float luminous, flare, sigma, span, trail, shear;
      void main() {
        vec2 p = (gl_PointCoord - .5) * span;
        float along = dot(p,direction);
        vec2 d = (p - direction * clamp(along, -trail, trail)) / sigma;
        vec2 tangent = vec2(-direction.y,direction.x);
        d -= tangent * dot(d,tangent) * (1.-1./shear);
        float r2 = dot(d,d);
        float core = exp(-.5*r2);
        float halo = .095*exp(-.074*r2);
        float rays = exp(-2.9*min(abs(d.x),abs(d.y)) - .026*r2);
        float shutter = .2 + 1.05*smoothstep(-trail-.01,trail+.01,along);
        float taper = mix(1.,shutter,smoothstep(.4,4.,trail));
        float alpha = luminous * taper * (core + halo + .38*flare*rays) / sqrt(1.+trail*.24);
        gl_FragColor = vec4(vec3(1.),alpha);
      }
    `}),d=new S(l,u),f=new p,h=0,g=0;return d.onBeforeRender=(e,t,n)=>{let r=u.uniforms;r.pixelRatio.value=e.getPixelRatio();let i=n.projectionMatrix.elements[5];r.focalLength.value=.5*e.getDrawingBufferSize(f).y*i;let a=r.time.value-h;if(a>0&&g&&r.descent.value>0){let e=m.clamp(r.velocity.value,-150,150),t=m.clamp((1-g/i)/a,-8,8);r.exposure.value=m.damp(r.exposure.value,e/105,24,a),r.zoomExposure.value=m.damp(r.zoomExposure.value,t/105,24,a)}else r.exposure.value=r.zoomExposure.value=0;h=r.time.value,g=i},d}(),lt=function(e){let t=new x({uniforms:{descent:{value:0},radiusPx:{value:1},time:e.material.uniforms.time,pixelRatio:{value:1}},transparent:!0,blending:2,depthWrite:!1,vertexShader:`
      uniform float descent, pixelRatio;
      ${ur}
      attribute float power;
      varying vec2 normal2;
      varying float energy, span, widthPx, arcLength;

      void main() {
        vec4 p = modelViewMatrix * vec4(skyPosition(), 1.);
        float z = -modelViewMatrix[3].z;
        float behind = -p.z - z;
        float offset = length(p.xy);
        if (behind < 35. || offset > behind * 1.4 || power < .28) {
          gl_Position = vec4(2.,2.,2.,1.);
          gl_PointSize = 1.;
          return;
        }

        float psi = atan(offset,behind);
        float fall = smoothstep(.34,.94,descent);
        float gap = (.024+.19*exp(-3.4*psi)) * (1.-.42*fall);
        // The closer a ray comes to the limb, the longer it winds around it.
        float turn = .19 * fall * log(.24/gap);
        vec2 n = mat2(cos(turn),sin(turn),-sin(turn),cos(turn)) * (-p.xy/max(.00001,offset));
        p.xy = n * (-p.z) * 4. * (1.+gap) / sqrt(z*z-16.);
        gl_Position = projectionMatrix * p;
        normal2 = n * vec2(1.,-1.);
        float magnitude = smoothstep(.28,.98,power);
        energy = .47 * magnitude * (1.-smoothstep(.32,.95,psi)) * smoothstep(.34,.64,descent);
        widthPx = (.37+.30*magnitude)*pixelRatio;
        arcLength = (1.+fall*(1.+7.*magnitude))*pixelRatio * (1.-.58*psi);
        span = 2.*arcLength + 6.*widthPx;
        gl_PointSize = span;
      }
    `,fragmentShader:`
      uniform float radiusPx;
      varying vec2 normal2;
      varying float energy, span, widthPx, arcLength;
      void main() {
        vec2 p = (gl_PointCoord-.5)*span;
        float along = dot(p,vec2(-normal2.y,normal2.x));
        float d = (dot(p,normal2) + .5*along*along/radiusPx)/widthPx;
        float arc = along/arcLength;
        float light = exp(-.64*d*d-2.5*arc*arc) * (1.+.74*arc);
        gl_FragColor = vec4(vec3(1.),energy * max(light,0.));
      }
    `});return new S(e.geometry,t)}(ct);w.add(ct,lt);let ut=[le,de.material,et.material,B.material,I,ae.material],H=new it(E,e);H.enableRotate=!0,H.enableZoom=!1,H.enablePan=!1,H.rotateSpeed=.46,H.autoRotate=!1,H.dampingFactor=.085,H.saveState(),e.style.touchAction=`pan-y pinch-zoom`;let dt=new L,en=new ne,tn=new L,nn=m.damp,rn=window.matchMedia(`(prefers-reduced-motion: reduce)`),U=rn.matches,ln=!1,un=!1,W=null,G=null,dn=-1,er=1,tr=0,rr=62,ar=!1,or=0,K=0,F=0,J=0,Y=0,ei=0,X=-.54,ti=0,Z=0,ni=m.clamp,Q=m.smoothstep;function ri(e){if(n.classList.contains(`static`)===e)return;let t=f?.getBoundingClientRect().top;n.classList.toggle(`static`,e),f&&t!==void 0&&t<window.innerHeight&&window.scrollBy({top:f.getBoundingClientRect().top-t,behavior:`instant`})}function ii(){_?.cancel(),_=void 0,P=!1,n.classList.remove(`live`,`dark`,`crossed`,`diving`),n.inert=!1,ri(!0),n.style.removeProperty(`--intro`);for(let e of[r,a])e.removeAttribute(`style`);ce(r,a,F,J,Math.min(F*1.3,J*1.32)),o(!1)}function oi(){let e=function(e,t){return e>=t-1}(window.scrollY,C)&&(rn.matches||n.classList.contains(`crossed`)&&!_);f?.classList.toggle(`landed`,e)}function si(){un||j||(oi(),(tr=rn.matches?0:ni(window.scrollY/er,0,1))===1&&n.classList.contains(`crossed`))||(ar||(Y=tr),$())}function ci(){if(F=Math.max(1,e.clientWidth),J=Math.max(1,e.clientHeight),un||j)return ii();let t=Math.min(devicePixelRatio,1.8,Math.sqrt(26e5/(F*J)));D.setDrawingBufferSize(F,J,t),E.aspect=F/J,er=f?Math.max(1,Number.parseFloat(getComputedStyle(f).marginTop)):J,C=f?f.getBoundingClientRect().top+window.scrollY:J+er;let n=on(E.aspect);E.fov=m.radToDeg(2*Math.atan(n/124)),si()}function $(){ti||un||j||document.hidden||(ti=requestAnimationFrame(li))}function li(t){ti=0;let i=tr===Y;if(!U&&!ln&&Z&&i&&t-Z<15){$();return}let s=Z?Math.min(.065,(t-Z)/1e3):0;if(Z=t,(Y=U||rn.matches?tr:function(e,t,n){let r=t-e;if(t===1&&e>=.99)return 1;if(Math.abs(r)<4e-4)return t;let i=.62+.74*Math.min(1,Math.max(0,(e-.26)/.18)),a=Math.min(Math.abs(r)*-Math.expm1(-19*n),i*n);return e+Math.sign(r)*a}(Y,tr,s))===1&&P&&tr===1){if(dn<0&&(dn=t,n.classList.add(`dark`),n.inert=!0,ta(),G=null),t-dn<80)$();else{if(!n.classList.contains(`crossed`)){let e=function(e,t,n){return n||e<=0||t<=0?null:{frames:[{opacity:0},{opacity:1}],timing:{duration:180+220*Math.min(1,e/t),easing:`cubic-bezier(.24,.15,.25,1)`}}}(window.scrollY-er,J,rn.matches);h&&e&&(_=h.animate(e.frames,e.timing),_.onfinish=e=>{e.target===_&&(_=void 0,oi())}),n.classList.add(`crossed`),oi()}Z=0}return}dn>=0&&(_?.cancel(),_=void 0,dn=-1,n.classList.remove(`dark`,`crossed`),n.inert=!1,!rn.matches&&f?.contains(document.activeElement)&&e.focus({preventScroll:!0}));let c=(W||G)&&Y<.22&&i;H.enableDamping=!U,H.update(s);let l=9.25+2.65*Q(E.aspect,.66,1.43);U||(ct.material.uniforms.time.value+=s),!U&&!c&&(ei+=s,X-=s*2*sn(l));let u=ei*2+3.8*Y**2+3.2*Q(Y,0,.62);for(let e of ut)e.uniforms.time.value=u,e.uniforms.descent.value=Y;et.material.uniforms.time.value=u-1.6,et.visible=Y>.26,ct.material.uniforms.descent.value=Y;let d=function(e,t){let r=function(e,t,n){let r=Math.min(1,Math.max(0,e)),i=248*n/(an*on(t/n)),a=(.54*Math.hypot(t,n)/i)**(r*(.76+.24*r)),o=i*a,s=(625+(an**4-625)/a**4)**.25;return{radius:o,distance:Math.sqrt(16+s*s),zoom:a*s/an}}(e*(.24+.76*Q(e,.09,.66)),F,J);ct.material.uniforms.velocity.value=ar&&t>0&&!U?(rr-r.distance)/t:0,rr=r.distance,E.position.setLength(rr),E.zoom=r.zoom,E.updateProjectionMatrix();let i=1-Q(e,0,.2);return n.style.setProperty(`--intro`,String(i)),n.classList.toggle(`diving`,e>=.2),ar=!0,r.radius}(Y,s);if(function(e,t,n){let i=Y,o=Q(i,.006,.33),s=n*(1-.26*Q(i,.01,.4))*Math.exp(-.145*Q(i,.035,.65)),c=ni(.67+7.2*on(E.aspect)/J,.84,1.21),l=sn(n),u=X-l*(t-ei*2),d=W===r||G===r,f=W===a||G===a;or=U?0:nn(or,+!!d,15,e),K=U?0:nn(K,+!!f,15,e),en.copy(q.quaternion).invert(),dt.copy(E.position).applyQuaternion(en),st.set(0,1,0).applyQuaternion(E.quaternion),tn.copy(st).applyQuaternion(en);for(let e of V){let{model:n,debris:r,breakup:a}=e;if(n.visible=i<.35,r.visible=i<.79,!r.visible)continue;let d=u+(e===nt?0:Math.PI),f=(e===nt?or:K)*(1-Q(i,.09,.24));cn(d,s,n.position,at),rt.copy(n.position).applyQuaternion(q.quaternion),ot.copy(at).applyQuaternion(q.quaternion);let p=ai(rt,ot,E.position,st,o,f,a.lens.value);nr(n,at,dt,tn,c*(1-.14*o),f,p),n.updateMatrix(),a.descent.value=i,r.material.uniforms.time.value=t,r.material.uniforms.sourceSpeed.value=l,r.material.uniforms.pixelRatio.value=D.getPixelRatio()}}(s,u,l),lt.visible=!P||Y>.34,lt.material.uniforms.descent.value=Y,lt.material.uniforms.radiusPx.value=d*D.getPixelRatio(),lt.material.uniforms.pixelRatio.value=D.getPixelRatio(),nt.debris.visible&&tt.update(D,u,Y),ee.render(w,E,d,Y),j)return ii();P||(P=!0,Y===1&&(n.classList.add(`dark`,`crossed`),n.inert=!0,dn=t-80),oi(),n.classList.add(`live`),o(!0)),Y<.22?(io(r,nt.model,E,F,J,4,nt.breakup.lens.value),io(a,z.model,E,F,J,4,z.breakup.lens.value)):r.style.visibility=a.style.visibility=`hidden`,U&&Y!==1||$()}let ui=()=>{ln=!0,$()},di=()=>{ln=!1,$()},ea=e=>{(e.pointerType!==`touch`||e.type===`pointerdown`)&&(W=e.currentTarget)instanceof HTMLAnchorElement&&W.classList.add(`engaged`)},ta=()=>{W instanceof HTMLAnchorElement&&W.classList.remove(`engaged`),W=null},na=e=>{(e.pointerType===`touch`||e.type===`pointercancel`)&&ta()},ra=e=>{G=e.currentTarget instanceof HTMLElement&&e.currentTarget.matches(`:focus-visible`)?e.currentTarget:null},ia=()=>{G=null},aa=()=>{document.hidden&&ta(),cancelAnimationFrame(ti),ti=Z=0,$()},oa=e=>{e.preventDefault(),dn=-1,un=!0,aa(),ii()},sa=()=>{U=rn.matches,Z=0,ci()},la=()=>{un=!1,ar=!1,ri(!1),ci()},ua=e=>{if(e.altKey||e.metaKey||e.ctrlKey)return;let t=Math.PI/16;switch(e.key){case`p`:case`P`:e.repeat||(U=!U),Z=0;break;case`r`:case`R`:H.reset(),X=-.54;break;case`ArrowUp`:H.rotateUp(t);break;case`ArrowDown`:H.rotateUp(-t);break;case`ArrowLeft`:H.rotateLeft(t);break;case`ArrowRight`:H.rotateLeft(-t);break;default:return}e.preventDefault(),$()};e.addEventListener(`keydown`,ua),H.addEventListener(`start`,ui),H.addEventListener(`end`,di),H.addEventListener(`change`,$);for(let e of[r,a])e.addEventListener(`pointermove`,ea),e.addEventListener(`pointerdown`,ea),e.addEventListener(`pointerup`,na),e.addEventListener(`pointercancel`,na),e.addEventListener(`pointerleave`,ta),e.addEventListener(`focus`,ra),e.addEventListener(`blur`,ia);window.addEventListener(`scroll`,si,{passive:!0}),document.addEventListener(`visibilitychange`,aa),e.addEventListener(`webglcontextlost`,oa),e.addEventListener(`webglcontextrestored`,la),rn.addEventListener(`change`,sa);let da=new ResizeObserver(ci);return da.observe(e),la(),{dispose(){_?.cancel(),f?.classList.remove(`landed`),cancelAnimationFrame(ti),da.disconnect(),rn.removeEventListener(`change`,sa),window.removeEventListener(`scroll`,si),document.removeEventListener(`visibilitychange`,aa),e.removeEventListener(`webglcontextlost`,oa),e.removeEventListener(`webglcontextrestored`,la);for(let e of[r,a])e.removeEventListener(`pointermove`,ea),e.removeEventListener(`pointerdown`,ea),e.removeEventListener(`pointerup`,na),e.removeEventListener(`pointercancel`,na),e.removeEventListener(`pointerleave`,ta),e.removeEventListener(`focus`,ra),e.removeEventListener(`blur`,ia);e.removeEventListener(`keydown`,ua),H.removeEventListener(`start`,ui),H.removeEventListener(`end`,di),H.removeEventListener(`change`,$),n.classList.remove(`live`,`diving`,`dark`,`crossed`,`static`),n.inert=!1,n.style.removeProperty(`--intro`),H.dispose(),ee.dispose(),tt.dispose();let t=new Set;w.traverse(e=>{if(e instanceof s||e instanceof S){t.add(e.geometry);for(let n of[e.material].flat())t.add(n)}});for(let e of t)e.dispose();D.dispose()}}}export{ao as startScene};