import{$ as e,$n as t,A as n,An as r,B as i,Bn as a,C as o,Cn as s,Ct as c,D as l,Dn as u,E as d,En as f,Et as p,F as m,Fn as h,G as g,Gn as _,H as v,Hn as y,I as b,J as x,Jn as S,K as C,Kn as w,L as T,Ln as E,M as D,Mn as O,Mt as k,N as A,Nn as ee,Nt as te,O as ne,On as re,Ot as j,P as M,Q as N,Qn as ie,R as ae,Rn as oe,S as se,Sn as ce,St as le,Tt as P,U as ue,Un as de,V as fe,Vn as F,W as pe,Wn as me,X as he,Xn as ge,Yn as _e,Z as ve,Zn as ye,_ as be,_t as xe,a as I,at as Se,bt as Ce,c as we,ct as Te,d as Ee,dn as De,dt as Oe,er as ke,f as L,fn as Ae,ft as je,g as Me,gn as Ne,gt as Pe,h as Fe,hn as Ie,ht as Le,i as R,ir as Re,it as z,j as ze,jn as B,k as V,kn as Be,l as H,ln as U,lt as W,m as Ve,mn as He,mt as Ue,nr as We,nt as Ge,o as G,ot as Ke,p as qe,pn as Je,pt as Ye,q as Xe,qn as Ze,r as Qe,rr as $e,rt as et,s as tt,st as nt,t as rt,tr as it,tt as at,u as ot,un as st,ut as ct,v as lt,vt as ut,w as dt,wn as K,wt as ft,x as pt,xn as mt,xt as ht,yt as gt,z as _t,zn as vt}from"./HandTrackingSession-BH120bIn.js";function yt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new V(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new V(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new V(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new V(0xffffff)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},xt={basic:{uniforms:it([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:q.meshbasic_vert,fragmentShader:q.meshbasic_frag},lambert:{uniforms:it([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},envMapIntensity:{value:1}}]),vertexShader:q.meshlambert_vert,fragmentShader:q.meshlambert_frag},phong:{uniforms:it([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new V(0)},specular:{value:new V(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:q.meshphong_vert,fragmentShader:q.meshphong_frag},standard:{uniforms:it([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new V(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag},toon:{uniforms:it([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new V(0)}}]),vertexShader:q.meshtoon_vert,fragmentShader:q.meshtoon_frag},matcap:{uniforms:it([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:q.meshmatcap_vert,fragmentShader:q.meshmatcap_frag},points:{uniforms:it([J.points,J.fog]),vertexShader:q.points_vert,fragmentShader:q.points_frag},dashed:{uniforms:it([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:q.linedashed_vert,fragmentShader:q.linedashed_frag},depth:{uniforms:it([J.common,J.displacementmap]),vertexShader:q.depth_vert,fragmentShader:q.depth_frag},normal:{uniforms:it([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:q.meshnormal_vert,fragmentShader:q.meshnormal_frag},sprite:{uniforms:it([J.sprite,J.fog]),vertexShader:q.sprite_vert,fragmentShader:q.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:q.background_vert,fragmentShader:q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:q.backgroundCube_vert,fragmentShader:q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:q.cube_vert,fragmentShader:q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:q.equirect_vert,fragmentShader:q.equirect_frag},distance:{uniforms:it([J.common,J.displacementmap,{referencePosition:{value:new y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:q.distance_vert,fragmentShader:q.distance_frag},shadow:{uniforms:it([J.lights,J.fog,{color:{value:new V(0)},opacity:{value:1}}]),vertexShader:q.shadow_vert,fragmentShader:q.shadow_frag}};xt.physical={uniforms:it([xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new V(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new V(0)},specularColor:{value:new V(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:q.meshphysical_vert,fragmentShader:q.meshphysical_frag};var St={r:0,b:0,g:0},Ct=new ct,wt=new W;wt.set(-1,0,0,0,1,0,0,0,1);function Tt(e,r,i,a,o,s){let l=new V(0),u=o===!0?0:1,d,f,p=null,m=0,h=null;function g(e){let t=e.isScene===!0?e.background:null;if(t&&t.isTexture){let n=e.backgroundBlurriness>0;t=r.get(t,n)}return t}function _(t){let n=!1,r=g(t);r===null?y(l,u):r&&r.isColor&&(y(r,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?i.buffers.color.setClear(0,0,0,1,s):a===`alpha-blend`&&i.buffers.color.setClear(0,0,0,0,s),(e.autoClear||n)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,r){let i=g(r);i&&i.isCubeTexture?(f===void 0&&(f=new Oe(new se(1,1,1),new K({name:`BackgroundCubeMaterial`,uniforms:Ze(xt.backgroundCube.uniforms),vertexShader:xt.backgroundCube.vertexShader,fragmentShader:xt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute(`normal`),f.geometry.deleteAttribute(`uv`),f.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(f)),f.material.uniforms.envMap.value=i,f.material.uniforms.backgroundBlurriness.value=r.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Ct.makeRotationFromEuler(r.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply(wt),f.material.toneMapped=n.getTransfer(i.colorSpace)!==ce,(p!==i||m!==i.version||h!==e.toneMapping)&&(f.material.needsUpdate=!0,p=i,m=i.version,h=e.toneMapping),f.layers.enableAll(),t.unshift(f,f.geometry,f.material,0,0,null)):i&&i.isTexture&&(d===void 0&&(d=new Oe(new c(2,2),new K({name:`BackgroundMaterial`,uniforms:Ze(xt.background.uniforms),vertexShader:xt.background.vertexShader,fragmentShader:xt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute(`normal`),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d)),d.material.uniforms.t2D.value=i,d.material.uniforms.backgroundIntensity.value=r.backgroundIntensity,d.material.toneMapped=n.getTransfer(i.colorSpace)!==ce,i.matrixAutoUpdate===!0&&i.updateMatrix(),d.material.uniforms.uvTransform.value.copy(i.matrix),(p!==i||m!==i.version||h!==e.toneMapping)&&(d.material.needsUpdate=!0,p=i,m=i.version,h=e.toneMapping),d.layers.enableAll(),t.unshift(d,d.geometry,d.material,0,0,null))}function y(n,r){n.getRGB(St,t(e)),i.buffers.color.setClear(St.r,St.g,St.b,r,s)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(e,t=1){l.set(e),u=t,y(l,u)},getClearAlpha:function(){return u},setClearAlpha:function(e){u=e,y(l,u)},render:_,addToRenderList:v,dispose:b}}function Et(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Dt(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Ot(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&($e(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&$e(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&$e(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function kt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new le,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var At=class extends _{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new A(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new se(5,5,5),i=new K({name:`CubemapFromEquirect`,uniforms:Ze(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Oe(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=z),new ze(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},jt=256,Mt=3,Nt=20,Pt=256,Ft=16,It=3,Lt=new y,Rt=new V,zt=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ze(1,10,null),this._boxMesh=new Oe(new se(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Lt}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Rt));let h=new ze(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kt(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Gt(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jt,ye(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?jt:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Bt(e,!1,!1),n=Math.log2(e)-Mt;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Bt(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kt()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Gt()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ht(),this._integrationMaterial=Ut());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Ft);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-It)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(Pt*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Wt());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Bt(e,t,n){return new At(e,{minFilter:Se,generateMipmaps:t,type:ve,colorSpace:nt,depthBuffer:n})}function Vt(e,t,n){return new K({name:e,uniforms:t,vertexShader:q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ht(){return Vt(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pt}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ut(){return Vt(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ft}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Wt(){return Vt(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Nt}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Gt(){return Vt(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Kt(){return Vt(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function qt(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new At(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new zt(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new zt(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Jt(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Re(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Yt(e,t,n,i){let a={},o=new WeakMap,s=new FinalizationRegistry(e=>delete a[e]);function c(e){l(e.target)}function l(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,c),delete a[e.id],s.unregister(e);let r=o.get(e);r&&(t.remove(r),o.delete(e)),i.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function u(e,t){return a[t.id]===void 0&&(t.addEventListener(`dispose`,c),a[t.id]=new WeakRef(t),s.register(t,t.id,t),n.memory.geometries++),t}function d(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function f(e){let n=e.index,i=e.attributes.position,a=0;if(i===void 0)return;let s=n===null?i.array.length/3-1:n.array.length,c=new(i.count>=65535?B:r)(Math.ceil(s/3)*6,1),l=c.array;if(n!==null){let e=n.array;a=n.version;for(let t=0,n=0;t<s;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];l[n++]=r,l[n++]=i,l[n++]=i,l[n++]=a,l[n++]=a,l[n++]=r}}else{a=i.version;for(let e=0,t=0;e<s;e+=3){let n=e+0,r=e+1,i=e+2;l[t++]=n,l[t++]=r,l[t++]=r,l[t++]=i,l[t++]=i,l[t++]=n}}c.version=a;let u=o.get(e);u&&t.remove(u),o.set(e,c)}function p(e){let t=o.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&f(e)}else f(e);return o.get(e)}function m(){for(let e in a){let t=a[e].deref();t!==void 0&&l(t)}}return{get:u,update:d,getWireframeAttribute:p,dispose:m}}function Xt(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Zt(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ge(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Qt(e,t,n){let r=new WeakMap,i=new de;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,h=1;p>t.maxTextureSize&&(h=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*h*4*u),_=new m(g,p,h,u);_.type=C,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*h*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new F(p,h)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function $t(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var en={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function tn(e,t,r,i,a,o){let s=new _(t,r,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),c=null,l=null,u=null,d=new dt;d.setAttribute(`position`,new g([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new g([0,2,0,0,2,0],2));let f=new De({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new Oe(d,f),m=new Ce(-1,1,1,-1,0,1),v=null,y=null,b=!1,x,S=null,C=[],w=!1;this.setSize=function(e,t){s.setSize(e,t),c!==null&&c.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=s.width,n=s.height;C.length>0&&c===null&&(c=new _(t,n,{type:ve,depthBuffer:!1,stencilBuffer:!1}),l=new _(t,n,{type:ve,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(s.depthTexture!==null)&&(r===!0&&u===null&&(u=new _t(t,n),o===!0&&(u.format=ae,u.type=h)),s.dispose(),s.depthTexture=r?u:null,s.resolveDepthBuffer=r,s.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(b||e.toneMapping===0&&C.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(s.width!==e||s.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(s),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e,t){e.toneMapping=x,b=!0;let r=s,i=c;for(let n=0;n<C.length;n++){let a=C[n];a.enabled!==!1&&(a.render(e,i,r,t),a.needsSwap!==!1&&(r=i,i=i===c?l:c))}if(v!==e.outputColorSpace||y!==e.toneMapping){v=e.outputColorSpace,y=e.toneMapping,f.defines={},n.getTransfer(v)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=en[y];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(S),e.render(p,m),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var nn=new re,rn=new _t(1,1),an=new D(1),on=new m,sn=new M,cn=new A,ln=[],un=[],dn=new Float32Array(16),fn=new Float32Array(9),pn=new Float32Array(4);function mn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=ln[i];if(a===void 0&&(a=new Float32Array(i),ln[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function hn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function gn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function _n(e,t){let n=un[t];n===void 0&&(n=new Int32Array(t),un[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function vn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hn(n,t))return;e.uniform2fv(this.addr,t),gn(n,t)}}function bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(hn(n,t))return;e.uniform3fv(this.addr,t),gn(n,t)}}function xn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hn(n,t))return;e.uniform4fv(this.addr,t),gn(n,t)}}function Sn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),gn(n,t)}else{if(hn(n,r))return;pn.set(r),e.uniformMatrix2fv(this.addr,!1,pn),gn(n,r)}}function Cn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),gn(n,t)}else{if(hn(n,r))return;fn.set(r),e.uniformMatrix3fv(this.addr,!1,fn),gn(n,r)}}function wn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(hn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),gn(n,t)}else{if(hn(n,r))return;dn.set(r),e.uniformMatrix4fv(this.addr,!1,dn),gn(n,r)}}function Tn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function En(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hn(n,t))return;e.uniform2iv(this.addr,t),gn(n,t)}}function Dn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hn(n,t))return;e.uniform3iv(this.addr,t),gn(n,t)}}function On(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hn(n,t))return;e.uniform4iv(this.addr,t),gn(n,t)}}function kn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function An(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(hn(n,t))return;e.uniform2uiv(this.addr,t),gn(n,t)}}function jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(hn(n,t))return;e.uniform3uiv(this.addr,t),gn(n,t)}}function Mn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(hn(n,t))return;e.uniform4uiv(this.addr,t),gn(n,t)}}function Nn(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Pn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Nn(rn):nn,n.setTexture2D(t||a,i)}function Fn(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||sn,i)}function In(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Nn(an):cn,n.setTextureCube(t||a,i)}function Ln(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||on,i)}function Rn(e){switch(e){case 5126:return vn;case 35664:return yn;case 35665:return bn;case 35666:return xn;case 35674:return Sn;case 35675:return Cn;case 35676:return wn;case 5124:case 35670:return Tn;case 35667:case 35671:return En;case 35668:case 35672:return Dn;case 35669:case 35673:return On;case 5125:return kn;case 36294:return An;case 36295:return jn;case 36296:return Mn;case 35678:case 36198:case 36298:case 36306:case 35682:return Pn;case 35679:case 36299:case 36307:return Fn;case 35680:case 36300:case 36308:case 36293:return In;case 36289:case 36303:case 36311:case 36292:return Ln}}function zn(e,t){e.uniform1fv(this.addr,t)}function Bn(e,t){let n=mn(t,this.size,2);e.uniform2fv(this.addr,n)}function Vn(e,t){let n=mn(t,this.size,3);e.uniform3fv(this.addr,n)}function Hn(e,t){let n=mn(t,this.size,4);e.uniform4fv(this.addr,n)}function Un(e,t){let n=mn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Wn(e,t){let n=mn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Gn(e,t){let n=mn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Kn(e,t){e.uniform1iv(this.addr,t)}function qn(e,t){e.uniform2iv(this.addr,t)}function Jn(e,t){e.uniform3iv(this.addr,t)}function Yn(e,t){e.uniform4iv(this.addr,t)}function Xn(e,t){e.uniform1uiv(this.addr,t)}function Zn(e,t){e.uniform2uiv(this.addr,t)}function Qn(e,t){e.uniform3uiv(this.addr,t)}function $n(e,t){e.uniform4uiv(this.addr,t)}function er(e,t,n){let r=this.cache,i=t.length,a=_n(n,i);hn(r,a)||(e.uniform1iv(this.addr,a),gn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Nn(rn):nn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function tr(e,t,n){let r=this.cache,i=t.length,a=_n(n,i);hn(r,a)||(e.uniform1iv(this.addr,a),gn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||sn,a[e])}function nr(e,t,n){let r=this.cache,i=t.length,a=_n(n,i);hn(r,a)||(e.uniform1iv(this.addr,a),gn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Nn(an):cn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function rr(e,t,n){let r=this.cache,i=t.length,a=_n(n,i);hn(r,a)||(e.uniform1iv(this.addr,a),gn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||on,a[e])}function ir(e){switch(e){case 5126:return zn;case 35664:return Bn;case 35665:return Vn;case 35666:return Hn;case 35674:return Un;case 35675:return Wn;case 35676:return Gn;case 5124:case 35670:return Kn;case 35667:case 35671:return qn;case 35668:case 35672:return Jn;case 35669:case 35673:return Yn;case 5125:return Xn;case 36294:return Zn;case 36295:return Qn;case 36296:return $n;case 35678:case 36198:case 36298:case 36306:case 35682:return er;case 35679:case 36299:case 36307:return tr;case 35680:case 36300:case 36308:case 36293:return nr;case 36289:case 36303:case 36311:case 36292:return rr}}var ar=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Rn(t.type)}},or=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ir(t.type)}},sr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},cr=/(\w+)(\])?(\[|\.)?/g;function lr(e,t){e.seq.push(t),e.map[t.id]=t}function ur(e,t,n){let r=e.name,i=r.length;for(cr.lastIndex=0;;){let a=cr.exec(r),o=cr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){lr(n,l===void 0?new ar(s,e,t):new or(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new sr(s),lr(n,e)),n=e}}}var dr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ur(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function fr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var pr=37297,mr=0;function hr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var gr=new W;function _r(e){n._getMatrix(gr,n.workingColorSpace,e);let t=`mat3( ${gr.elements.map(e=>e.toFixed(4))} )`;switch(n.getTransfer(e)){case Te:return[t,`LinearTransferOETF`];case ce:return[t,`sRGBTransferOETF`];default:return $e(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function vr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+hr(e.getShaderSource(t),r)}return i}function yr(e,t){let n=_r(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var br={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function xr(e,t){let n=br[t];return n===void 0?($e(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Sr=new y;function Cr(){return n.getLuminanceCoefficients(Sr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Sr.x.toFixed(4)}, ${Sr.y.toFixed(4)}, ${Sr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function wr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Dr).join(`
`)}function Tr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Er(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Dr(e){return e!==``}function Or(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function kr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ar=/^[ \t]*#include +<([\w\d./]+)>/gm;function jr(e){return e.replace(Ar,Mr)}function Mr(e,t){let n=q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return jr(n)}var Nr=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pr(e){return e.replace(Nr,Fr)}function Fr(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Ir(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Lr={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Rr(e){return Lr[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var zr={302:`ENVMAP_MODE_REFRACTION`};function Br(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:zr[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Vr={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function Hr(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Vr[e.combine]||`ENVMAP_BLENDING_NONE`}function Ur(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Rr(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Br(n),d=Hr(n),f=wr(n),p=Tr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Dr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Dr).join(`
`),g.length>0&&(g+=`
`)):(h=[Ir(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Dr).join(`
`),g=[Ir(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:q.tonemapping_pars_fragment,n.toneMapping===0?``:xr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,q.colorspace_pars_fragment,yr(`linearToOutputTexel`,n.outputColorSpace),Cr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Dr).join(`
`)),o=jr(o),o=Or(o,n),o=kr(o,n),s=jr(s),s=Or(s,n),s=kr(s,n),o=Pr(o),s=Pr(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=fr(i,i.VERTEX_SHADER,v),x=fr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=vr(i,b,`vertex`),n=vr(i,x,`fragment`);ge(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):$e(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new dr(i,m),w=Er(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,pr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=mr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Wr=0,Gr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Kr(e),t.set(e,n)),n}},Kr=class{constructor(e){this.id=Wr++,this.code=e,this.usedTimes=0}};function qr(e){return e===1030||e===37490||e===36285}function Jr(e,t,r,i,a,o){let s=new at,c=new Gr,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(a,s,u,d,h,g){let _=d.fog,v=h.geometry,y=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?d.environment:null,b=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,x=t.get(a.envMap||y,b),S=p[a.type],C=i.precision;a.precision!==null&&(C=i.getMaxPrecision(a.precision),C!==a.precision&&$e(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,k,A;if(S){let e=xt[S];D=e.vertexShader,O=e.fragmentShader}else{D=a.vertexShader,O=a.fragmentShader;let e=c.getVertexShaderStage(a),t=c.getFragmentShaderStage(a);c.update(a,e,t),k=e.id,A=t.id}let ee=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=h.isInstancedMesh===!0,re=h.isBatchedMesh===!0,j=!!a.map,M=!!a.matcap,N=!!x,ie=N&&x.isPMREMTexture===!0,ae=!!a.aoMap,oe=!!a.lightMap,se=!!a.bumpMap&&a.wireframe===!1,ce=!!a.normalMap,le=!!a.displacementMap,P=!!a.emissiveMap,ue=!!a.metalnessMap,de=!!a.roughnessMap,fe=a.anisotropy>0,F=a.clearcoat>0,pe=a.diffuseRoughness>0,me=a.dispersion>0,he=a.retroreflectivity>0,ge=a.iridescence>0,_e=a.sheen>0,ve=a.transmission>0,ye=fe&&!!a.anisotropyMap,be=F&&!!a.clearcoatMap,xe=F&&!!a.clearcoatNormalMap,I=F&&!!a.clearcoatRoughnessMap,Se=pe&&!!a.diffuseRoughnessMap,Ce=ge&&!!a.iridescenceMap,we=ge&&!!a.iridescenceThicknessMap,Te=_e&&!!a.sheenColorMap,Ee=_e&&!!a.sheenRoughnessMap,De=!!a.specularMap,Oe=!!a.specularColorMap,ke=!!a.specularIntensityMap,L=ve&&!!a.transmissionMap,Ae=ve&&!!a.thicknessMap,je=!!a.gradientMap,Me=!!a.alphaMap,Ne=a.alphaTest>0,Pe=!!a.alphaHash,Fe=!!a.extensions,Ie=0;a.toneMapped&&(ee===null||ee.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let Le=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,R={shaderID:S,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:C,batching:re,batchingColor:re&&h._colorsTexture!==null,instancing:ne,instancingColor:ne&&h.instanceColor!==null,instancingMorph:ne&&h.morphTexture!==null,outputColorSpace:ee===null?e.outputColorSpace:ee.isXRRenderTarget===!0?ee.texture.colorSpace:n.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:j,matcap:M,envMap:N,envMapMode:N&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?Le.length-1:null,envMapSize:ie?Le[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:le,emissiveMap:P,normalMapObjectSpace:ce&&a.normalMapType===1,normalMapTangentSpace:ce&&a.normalMapType===0,packedNormalMap:ce&&a.normalMapType===0&&qr(a.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:ye,clearcoat:F,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:I,diffuseRoughness:pe,diffuseRoughnessMap:Se,dispersion:me,retroreflection:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:ve,transmissionMap:L,thicknessMap:Ae,gradientMap:je,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:Me,alphaTest:Ne,alphaHash:Pe,combine:a.combine,mapUv:j&&m(a.map.channel),aoMapUv:ae&&m(a.aoMap.channel),lightMapUv:oe&&m(a.lightMap.channel),bumpMapUv:se&&m(a.bumpMap.channel),normalMapUv:ce&&m(a.normalMap.channel),displacementMapUv:le&&m(a.displacementMap.channel),emissiveMapUv:P&&m(a.emissiveMap.channel),metalnessMapUv:ue&&m(a.metalnessMap.channel),roughnessMapUv:de&&m(a.roughnessMap.channel),anisotropyMapUv:ye&&m(a.anisotropyMap.channel),clearcoatMapUv:be&&m(a.clearcoatMap.channel),clearcoatNormalMapUv:xe&&m(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:I&&m(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&m(a.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&m(a.iridescenceMap.channel),iridescenceThicknessMapUv:we&&m(a.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&m(a.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&m(a.sheenRoughnessMap.channel),specularMapUv:De&&m(a.specularMap.channel),specularColorMapUv:Oe&&m(a.specularColorMap.channel),specularIntensityMapUv:ke&&m(a.specularIntensityMap.channel),transmissionMapUv:L&&m(a.transmissionMap.channel),thicknessMapUv:Ae&&m(a.thicknessMap.channel),alphaMapUv:Me&&m(a.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||fe),vertexNormals:!!v.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(j||Me),fog:!!_,useFog:a.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:te,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:j&&a.map.isVideoTexture===!0&&n.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:P&&a.emissiveMap.isVideoTexture===!0&&n.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Fe&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&a.extensions.multiDraw===!0||re)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return R.vertexUv1s=l.has(1),R.vertexUv2s=l.has(2),R.vertexUv3s=l.has(3),l.clear(),R}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function y(e){let t=p[e.type],n;if(t){let e=xt[t];n=O.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=d.get(n);return r===void 0?(r=new Ur(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function Yr(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Xr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Zr(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Qr(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Xr),r.length>1&&r.sort(t||Zr),i.length>1&&i.sort(t||Zr)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function $r(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Qr,e.set(t,[i])):n>=r.length?(i=new Qr,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function ei(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new y,color:new V};break;case`SpotLight`:n={position:new y,direction:new y,color:new V,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new y,color:new V,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new y,skyColor:new V,groundColor:new V};break;case`RectAreaLight`:n={color:new V,position:new y,halfWidth:new y,halfHeight:new y}}return e[t.id]=n,n}}}function ti(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ni=0;function ri(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ii(e){let t=new ei,n=ti(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new y);let i=new y,a=new ct,o=new ct;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ri);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ni++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ai(e){let t=new ii(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function oi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ai(e),t.set(n,[a])):r>=i.length?(a=new ai(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var si=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ci=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,li=[new y(1,0,0),new y(-1,0,0),new y(0,1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1)],ui=[new y(0,-1,0),new y(0,-1,0),new y(0,0,1),new y(0,0,-1),new y(0,-1,0),new y(0,-1,0)],di=new ct,fi=new y,pi=new y;function mi(e,t,n){let r=new Xe,i=new F,a=new F,s=new de,c=new Ye,l=new Ue,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new K({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:si,fragmentShader:ci}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new dt;h.setAttribute(`position`,new o(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Oe(h,p),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,o){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&($e(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],u=l.shadow;if(u===void 0){$e(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;i.copy(u.mapSize);let m=u.getFrameExtents();i.multiply(m),a.copy(u.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/m.x),i.x=a.x*m.x,u.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/m.y),i.y=a.y*m.y,u.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=h,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){$e(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new _(i.x,i.y,{format:U,type:ve,minFilter:z,magFilter:z,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new _t(i.x,i.y,C),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=T,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=xe,u.map.depthTexture.magFilter=xe}else l.isPointLight?(u.map=new At(i.x),u.map.depthTexture=new D(i.x,E)):(u.map=new _(i.x,i.y),u.map.depthTexture=new _t(i.x,i.y,E)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=T,this.type===1?(u.map.depthTexture.compareFunction=h?518:515,u.map.depthTexture.minFilter=z,u.map.depthTexture.magFilter=z):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=xe,u.map.depthTexture.magFilter=xe);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==i.x||u.map.height!==i.y)&&u.map.setSize(i.x,i.y);let g=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,o);let v=u.camera.layers.mask&0xfffffffe?u.camera.layers:o.layers;for(let t=0;t<g;t++){let i=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fi.setFromMatrixPosition(l.matrixWorld),e.position.copy(fi),pi.copy(e.position),pi.add(li[t]),e.up.copy(ui[t]),e.lookAt(pi),e.updateMatrixWorld(),n.makeTranslation(-fi.x,-fi.y,-fi.z),di.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(di,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(s)}r=u.getFrustum(t),S(n,o,i,l,v,this.type)}u.isPointLightShadow!==!0&&this.type===3&&b(u,o),u.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,u)};function b(n,r){let a=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new _(i.x,i.y,{format:U,type:ve}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hi(e,t){function n(){let t=!1,n=new de,r=null,i=new de(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?P(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ne[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?P(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,re=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),ne=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(j)[1]),ne=re>=1);let M=null,N={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new de().fromArray(ie),se=new de().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),P(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),P(e.CULL_FACE),_e(0);function P(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function F(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(P(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ge(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ge(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ge(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ge(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?ue(e.CULL_FACE):P(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),I(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?P(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?ue(e.CULL_FACE):(P(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(ne&&e.lineWidth(t),k=t)}function I(t,n,r){t?(P(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function Se(t){t?P(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+te-1),M!==t&&(e.activeTexture(t),M=t)}function we(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+te-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Te(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){ge(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){ge(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){ge(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){ge(`WebGLState:`,e)}}function L(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ge(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ge(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){ge(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){ge(`WebGLState:`,e)}}function Pe(){try{e.texImage2D(...arguments)}catch(e){ge(`WebGLState:`,e)}}function Fe(){try{e.texImage3D(...arguments)}catch(e){ge(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function R(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Re(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function z(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function ze(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function B(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},M=null,N={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new V(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:P,disable:ue,bindFramebuffer:fe,drawBuffers:F,useProgram:pe,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:I,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:Pe,texImage3D:Fe,pixelStorei:Le,getParameter:Ie,updateUBOMapping:z,uniformBlockBinding:ze,texStorage2D:je,texStorage3D:Me,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:L,compressedTexSubImage3D:Ae,scissor:R,viewport:Re,reset:B}}function gi(e,t,r,i,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new F,d=new WeakMap,f=new Set,p,m=new WeakMap,h=new Set,g=new FinalizationRegistry(e=>h.delete(e)),_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,t){return _?new OffscreenCanvas(e,t):_e(`canvas`)}function y(e,t,n){let r=1,i=ke(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=v(n,a));let o=t?v(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),$e(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&$e(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(r,i,a,o,s,c=!1){if(r!==null){if(e[r]!==void 0)return e[r];$e(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+r+`'`)}let l;o&&(l=t.get(`EXT_texture_norm16`),l||$e(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=i;if(i===e.RED&&(a===e.FLOAT&&(u=e.R32F),a===e.HALF_FLOAT&&(u=e.R16F),a===e.UNSIGNED_BYTE&&(u=e.R8),a===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),i===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.R8UI),a===e.UNSIGNED_SHORT&&(u=e.R16UI),a===e.UNSIGNED_INT&&(u=e.R32UI),a===e.BYTE&&(u=e.R8I),a===e.SHORT&&(u=e.R16I),a===e.INT&&(u=e.R32I)),i===e.RG&&(a===e.FLOAT&&(u=e.RG32F),a===e.HALF_FLOAT&&(u=e.RG16F),a===e.UNSIGNED_BYTE&&(u=e.RG8),a===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),i===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RG8UI),a===e.UNSIGNED_SHORT&&(u=e.RG16UI),a===e.UNSIGNED_INT&&(u=e.RG32UI),a===e.BYTE&&(u=e.RG8I),a===e.SHORT&&(u=e.RG16I),a===e.INT&&(u=e.RG32I)),i===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGB8UI),a===e.UNSIGNED_SHORT&&(u=e.RGB16UI),a===e.UNSIGNED_INT&&(u=e.RGB32UI),a===e.BYTE&&(u=e.RGB8I),a===e.SHORT&&(u=e.RGB16I),a===e.INT&&(u=e.RGB32I)),i===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),a===e.UNSIGNED_INT&&(u=e.RGBA32UI),a===e.BYTE&&(u=e.RGBA8I),a===e.SHORT&&(u=e.RGBA16I),a===e.INT&&(u=e.RGBA32I)),i===e.RGB&&(a===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),i===e.RGBA){let t=c?Te:n.getTransfer(s);a===e.FLOAT&&(u=e.RGBA32F),a===e.HALF_FLOAT&&(u=e.RGBA16F),a===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),u}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,$e(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);i.get(e).__ref=t,h.add(t),g.register(e,t,t)}function D(e){let t=i.get(e).__ref;t!==void 0&&(h.delete(t),g.unregister(t))}function O(e){A(e.target)}function k(e){ee(e.target)}function A(e){e.removeEventListener(`dispose`,O),D(e),te(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function ee(e){e.removeEventListener(`dispose`,k),D(e),j(e)}function te(e){let t=i.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=m.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&re(e),Object.keys(r).length===0&&m.delete(n)}i.remove(e)}function re(t){let n=i.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,a=m.get(r);delete a[n.__cacheKey],s.memory.textures--}function j(t){let n=i.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&A(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=i.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),i.remove(a[t])}i.remove(t)}let M=0;function N(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(t,n){let a=i.get(t);if(t.isVideoTexture&&De(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)$e(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)$e(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(a,t,n);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);r.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+n)}function se(t,n){let a=i.get(t);t.version>0&&a.__version!==t.version?he(a,t,n):r.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+n)}let ce={[Ie]:e.REPEAT,[ne]:e.CLAMP_TO_EDGE,[Pe]:e.MIRRORED_REPEAT},le={[xe]:e.NEAREST,[gt]:e.NEAREST_MIPMAP_NEAREST,[ut]:e.NEAREST_MIPMAP_LINEAR,[z]:e.LINEAR,[Ke]:e.LINEAR_MIPMAP_NEAREST,[Se]:e.LINEAR_MIPMAP_LINEAR},P={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ue(n,r){if(r.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(r.magFilter===1006||r.magFilter===1007||r.magFilter===1005||r.magFilter===1008||r.minFilter===1006||r.minFilter===1007||r.minFilter===1005||r.minFilter===1008)&&$e(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,ce[r.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ce[r.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ce[r.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,le[r.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,le[r.minFilter]),r.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,P[r.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(r.magFilter===1003||r.minFilter!==1005&&r.minFilter!==1008||r.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(r.anisotropy>1||i.get(r).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(r.anisotropy,a.getMaxAnisotropy())),i.get(r).__currentAnisotropy=r.anisotropy}}}function de(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,O),E(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let o=N(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(t,n,i,a){let o=t.updateRanges;if(o.length===0)r.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,i,a,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=fe(r.start,n.width,4),c=fe(t.start,n.width,4);r.start<=i+1&&a===c&&fe(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=r.getParameter(e.UNPACK_ROW_LENGTH),l=r.getParameter(e.UNPACK_SKIP_PIXELS),u=r.getParameter(e.UNPACK_SKIP_ROWS);r.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;r.pixelStorei(e.UNPACK_SKIP_PIXELS,u),r.pixelStorei(e.UNPACK_SKIP_ROWS,d),r.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,n.data)}t.clearUpdateRanges(),r.pixelStorei(e.UNPACK_ROW_LENGTH,c),r.pixelStorei(e.UNPACK_SKIP_PIXELS,l),r.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function me(t,s,c){let l=e.TEXTURE_2D;(s.isDataArrayTexture||s.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),s.isData3DTexture&&(l=e.TEXTURE_3D);let u=de(t,s),d=s.source;r.bindTexture(l,t.__webglTexture,e.TEXTURE0+c);let p=i.get(d);if(d.version!==p.__version||u===!0){if(r.activeTexture(e.TEXTURE0+c),!(typeof ImageBitmap<`u`&&s.image instanceof ImageBitmap)){let t=n.getPrimaries(n.workingColorSpace),i=s.colorSpace===``?null:n.getPrimaries(s.colorSpace),a=s.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}r.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment);let t=y(s.image,!1,a.maxTextureSize);t=Oe(s,t);let i=o.convert(s.format,s.colorSpace),m=o.convert(s.type),h=C(s.internalFormat,i,m,s.normalized,s.colorSpace,s.isVideoTexture);ue(l,s);let g,_=s.mipmaps,v=s.isVideoTexture!==!0,S=p.__version===void 0||u===!0,E=d.dataReady,D=T(s,t);if(s.isDepthTexture)h=w(s.format===ae,s.type),S&&(v?r.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):r.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,m,null));else if(s.isDataTexture){if(_.length>0){v&&S&&r.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,n=_.length;t<n;t++)g=_[t],v?E&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,m,g.data):r.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,m,g.data);s.generateMipmaps=!1}else v?(S&&r.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height),E&&pe(s,t,i,m)):r.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,i,m,t.data)}else if(s.isCompressedTexture){if(s.isCompressedArrayTexture){v&&S&&r.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,t.depth);for(let n=0,a=_.length;n<a;n++)if(g=_[n],s.format!==1023){if(i!==null){if(v){if(E){if(s.layerUpdates.size>0){let t=ie(g.width,g.height,s.format,s.type);for(let a of s.layerUpdates){let o=g.data.subarray(a*t/g.data.BYTES_PER_ELEMENT,(a+1)*t/g.data.BYTES_PER_ELEMENT);r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,n,0,0,a,g.width,g.height,1,i,o)}}else r.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,n,0,0,0,g.width,g.height,t.depth,i,g.data)}}else r.compressedTexImage3D(e.TEXTURE_2D_ARRAY,n,h,g.width,g.height,t.depth,0,g.data,0,0)}else $e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?E&&r.texSubImage3D(e.TEXTURE_2D_ARRAY,n,0,0,0,g.width,g.height,t.depth,i,m,g.data):r.texImage3D(e.TEXTURE_2D_ARRAY,n,h,g.width,g.height,t.depth,0,i,m,g.data);s.layerUpdates.size>0&&s.clearLayerUpdates()}else{v&&S&&r.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,n=_.length;t<n;t++)g=_[t],s.format===1023?v?E&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,m,g.data):r.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,i,m,g.data):i===null?$e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?E&&r.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,i,g.data):r.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(s.isDataArrayTexture){if(v){if(S&&r.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,t.width,t.height,t.depth),E){if(s.layerUpdates.size>0){let n=ie(t.width,t.height,s.format,s.type);for(let a of s.layerUpdates){let o=t.data.subarray(a*n/t.data.BYTES_PER_ELEMENT,(a+1)*n/t.data.BYTES_PER_ELEMENT);r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,i,m,o)}s.clearLayerUpdates()}else r.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,i,m,t.data)}}else r.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,i,m,t.data)}else if(s.isData3DTexture)v?(S&&r.texStorage3D(e.TEXTURE_3D,D,h,t.width,t.height,t.depth),E&&r.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,i,m,t.data)):r.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,i,m,t.data);else if(s.isFramebufferTexture){if(S){if(v)r.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height);else{let n=t.width,a=t.height;for(let t=0;t<D;t++)r.texImage2D(e.TEXTURE_2D,t,h,n,a,0,i,m,null),n>>=1,a>>=1}}}else if(s.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(s),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&S){let t=ke(_[0]);r.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,n=_.length;t<n;t++)g=_[t],v?E&&r.texSubImage2D(e.TEXTURE_2D,t,0,0,i,m,g):r.texImage2D(e.TEXTURE_2D,t,h,i,m,g);s.generateMipmaps=!1}else if(v){if(S){let n=ke(t);r.texStorage2D(e.TEXTURE_2D,D,h,n.width,n.height)}E&&r.texSubImage2D(e.TEXTURE_2D,0,0,0,i,m,t)}else r.texImage2D(e.TEXTURE_2D,0,h,i,m,t);b(s)&&s.mipmapsAutoUpdate===!0&&x(l),p.__version=d.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function he(t,s,c){if(s.image.length!==6)return;let l=de(t,s),u=s.source;r.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+c);let d=i.get(u);if(u.version!==d.__version||l===!0){r.activeTexture(e.TEXTURE0+c);let t=n.getPrimaries(n.workingColorSpace),i=s.colorSpace===``?null:n.getPrimaries(s.colorSpace),f=s.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;r.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,s.flipY),r.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,s.premultiplyAlpha),r.pixelStorei(e.UNPACK_ALIGNMENT,s.unpackAlignment),r.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=s.isCompressedTexture||s.image[0].isCompressedTexture,m=s.image[0]&&s.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=y(s.image[e],!0,a.maxCubemapSize):h[e]=m?s.image[e].image:s.image[e],h[e]=Oe(s,h[e]);let g=h[0],_=o.convert(s.format,s.colorSpace),v=o.convert(s.type),S=C(s.internalFormat,_,v,s.normalized,s.colorSpace),E=s.isVideoTexture!==!0,D=d.__version===void 0||l===!0,O=u.dataReady,k=T(s,g);ue(e.TEXTURE_CUBE_MAP,s);let A;if(s.isDepthTexture){if(S=w(s.format===ae,s.type),D){if(E)r.texStorage2D(e.TEXTURE_CUBE_MAP,1,S,g.width,g.height);else for(let t=0;t<6;t++)r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,g.width,g.height,0,_,v,null)}}else if(p){E&&D&&r.texStorage2D(e.TEXTURE_CUBE_MAP,k,S,g.width,g.height);for(let t=0;t<6;t++){A=h[t].mipmaps;for(let n=0;n<A.length;n++){let i=A[n];s.format===1023?E?O&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,0,0,i.width,i.height,_,v,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,S,i.width,i.height,0,_,v,i.data):_===null?$e(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):E?O&&r.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,0,0,i.width,i.height,_,i.data):r.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n,S,i.width,i.height,0,i.data)}}}else{if(A=s.mipmaps,E&&D){A.length>0&&k++;let t=ke(h[0]);r.texStorage2D(e.TEXTURE_CUBE_MAP,k,S,t.width,t.height)}for(let t=0;t<6;t++)if(m){E?O&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,h[t].width,h[t].height,0,_,v,h[t].data);for(let n=0;n<A.length;n++){let i=A[n].image[t].image;E?O&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,i.width,i.height,_,v,i.data):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,S,i.width,i.height,0,_,v,i.data)}}else{E?O&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,S,_,v,h[t]);for(let n=0;n<A.length;n++){let i=A[n];E?O&&r.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,_,v,i.image[t]):r.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,S,_,v,i.image[t])}}}b(s)&&s.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),d.__version=u.version,s.onUpdate&&s.onUpdate(s)}t.__version=s.version}function ve(t,n,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=C(a.internalFormat,d,f,a.normalized,a.colorSpace),m=i.get(n),h=i.get(a);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>u),i=Math.max(1,n.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?r.texImage3D(l,u,p,t,i,n.depth,0,d,f,null):r.texImage2D(l,u,p,t,i,0,d,f,null)}r.bindFramebuffer(e.FRAMEBUFFER,t),Ee(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,we(n)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),r.bindFramebuffer(e.FRAMEBUFFER,null)}function ye(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ee(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=C(a.internalFormat,s,l,a.normalized,a.colorSpace);Ee(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function be(t,n,a){let o=n.isWebGLCubeRenderTarget===!0;if(r.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=i.get(n.depthTexture);s.__renderTarget=n;let l=o?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&l.width===n.width&&l.height===n.height||(l.width=n.width,l.height=n.height,n.depthTexture.needsUpdate=!0),o?se(n.depthTexture,0):oe(n.depthTexture,0);let u=s.__webglTexture,d=we(n),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)Ee(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(n.depthTexture.format===1027)Ee(n)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function I(t){let n=i.get(t),a=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)be(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?be(n.__webglFramebuffer[0],t,0):be(n.__webglFramebuffer,t,0)}else if(a){n.__webglDepthbuffer=[];for(let i=0;i<6;i++)if(r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[i]),n.__webglDepthbuffer[i]===void 0)n.__webglDepthbuffer[i]=e.createRenderbuffer(),ye(n.__webglDepthbuffer[i],t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[i];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):r.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),ye(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}r.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(a.maxSamples,e.samples)}function Ee(e){let n=i.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function De(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Oe(e,t){let r=e.colorSpace,i=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||r!==`srgb-linear`&&r!==``&&(n.getTransfer(r)===`srgb`?(i!==1023||a!==1009)&&$e(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ge(`WebGLTextures: Unsupported texture color space:`,r)),t}function ke(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=function(){let e=M;return e>=a.maxTextures&&$e(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),M+=1,e},this.resetTextureUnits=function(){M=0},this.getTextureUnits=function(){return M},this.setTextureUnits=function(e){M=e},this.setTexture2D=oe,this.setTexture2DArray=function(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,n):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),r.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+n))},this.setTexture3D=function(t,n){let a=i.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?me(a,t,n):r.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+n)},this.setTextureCube=se,this.rebindTextures=function(t,n,r){let a=i.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&I(t)},this.setupRenderTarget=function(t){let n=t.texture,a=i.get(t),c=i.get(n);t.addEventListener(`dispose`,k),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=n.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let r=0;r<n.mipmaps.length;r++)a.__webglFramebuffer[t][r]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=i.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&Ee(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],r.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=C(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),ye(a.__webglDepthRenderbuffer,t,!0)),r.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){r.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ue(e.TEXTURE_CUBE_MAP,n);for(let r=0;r<6;r++)if(n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)ve(a.__webglFramebuffer[r][i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ve(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);b(n)?x(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}else if(d){for(let n=0,o=l.length;n<o;n++){let o=l[n],s=i.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(c,s.__webglTexture),ue(c,o),ve(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+n,c,0),b(o)&&x(c)}r.unbindTexture()}else{let i=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(i=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),r.bindTexture(i,c.__webglTexture),ue(i,n),n.mipmaps.length>0)for(let r=0;r<n.mipmaps.length;r++)ve(a.__webglFramebuffer[r],t,n,e.COLOR_ATTACHMENT0,i,r);else ve(a.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,i,0);b(n)?x(i):n.mipmaps.length>0&&e.texParameteri(i,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),r.unbindTexture()}t.depthBuffer&&I(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,a=t.length;n<a;n++){let a=t[n];if(b(a)&&a.mipmapsAutoUpdate===!0){let t=S(e),n=i.get(a).__webglTexture;r.bindTexture(t,n),x(t),r.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ee(t)===!1){let n=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=i.get(t),d=n.length>1;if(d)for(let t=0;t<n.length;t++)r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);r.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let r=0;r<n.length;r++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[r]);let t=i.get(n[r]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+r),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(r.bindFramebuffer(e.READ_FRAMEBUFFER,null),r.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<n.length;t++){r.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=i.get(n[t]).__webglTexture;r.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}r.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=I,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ee,this.dispose=function(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ee(t):A(t))}h.clear(),f.clear()}}function _i(e,t){function r(r,i=``){let a,o=n.getTransfer(i);if(r===1009)return e.UNSIGNED_BYTE;if(r===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(r===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(r===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(r===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(r===1010)return e.BYTE;if(r===1011)return e.SHORT;if(r===1012)return e.UNSIGNED_SHORT;if(r===1013)return e.INT;if(r===1014)return e.UNSIGNED_INT;if(r===1015)return e.FLOAT;if(r===1016)return e.HALF_FLOAT;if(r===1021)return e.ALPHA;if(r===1022)return e.RGB;if(r===1023)return e.RGBA;if(r===1026)return e.DEPTH_COMPONENT;if(r===1027)return e.DEPTH_STENCIL;if(r===1028)return e.RED;if(r===1029)return e.RED_INTEGER;if(r===1030)return e.RG;if(r===1031)return e.RG_INTEGER;if(r===1033)return e.RGBA_INTEGER;if(r===33776||r===33777||r===33778||r===33779){if(o===`srgb`){if(a=t.get(`WEBGL_compressed_texture_s3tc_srgb`),a!==null){if(r===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(a=t.get(`WEBGL_compressed_texture_s3tc`),a!==null){if(r===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(r===35840||r===35841||r===35842||r===35843){if(a=t.get(`WEBGL_compressed_texture_pvrtc`),a!==null){if(r===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(r===36196||r===37492||r===37496||r===37488||r===37489||r===37490||r===37491){if(a=t.get(`WEBGL_compressed_texture_etc`),a!==null){if(r===36196||r===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(r===37488)return a.COMPRESSED_R11_EAC;if(r===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(r===37490)return a.COMPRESSED_RG11_EAC;if(r===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null}if(r===37808||r===37809||r===37810||r===37811||r===37812||r===37813||r===37814||r===37815||r===37816||r===37817||r===37818||r===37819||r===37820||r===37821){if(a=t.get(`WEBGL_compressed_texture_astc`),a!==null){if(r===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(r===36492||r===36494||r===36495){if(a=t.get(`EXT_texture_compression_bptc`),a!==null){if(r===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(r===36283||r===36284||r===36285||r===36286){if(a=t.get(`EXT_texture_compression_rgtc`),a!==null){if(r===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(r===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return r===1020?e.UNSIGNED_INT_24_8:e[r]===void 0?null:e[r]}return{convert:r}}var vi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yi=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new pe(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new K({vertexShader:vi,fragmentShader:yi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Oe(new c(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xi=class extends ue{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,g=new bi,v={},y=t.getContextAttributes(),b=null,x=null,S=[],C=[],D=new F,O=null,A=null,te=new ht;te.viewport=new de;let ne=new ht;ne.viewport=new de;let re=[te,ne],M=new pt,N=null,ie=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=S[e];return t===void 0&&(t=new w,S[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=S[e];return t===void 0&&(t=new w,S[e]=t),t.getGripSpace()},this.getHand=function(e){let t=S[e];return t===void 0&&(t=new w,S[e]=t),t.getHandSpace()};function oe(e){let t=C.indexOf(e.inputSource);if(t===-1)return;let n=S[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function se(){r.removeEventListener(`select`,oe),r.removeEventListener(`selectstart`,oe),r.removeEventListener(`selectend`,oe),r.removeEventListener(`squeeze`,oe),r.removeEventListener(`squeezestart`,oe),r.removeEventListener(`squeezeend`,oe),r.removeEventListener(`end`,se),r.removeEventListener(`inputsourceschange`,ce);for(let e=0;e<S.length;e++){let t=C[e];t!==null&&(C[e]=null,S[e].disconnect(t))}N=null,ie=null,g.reset();for(let e in v)delete v[e];if(e.setRenderTarget(b),f=null,d=null,u=null,r=null,x=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&$e(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&$e(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(b=e.getRenderTarget(),r.addEventListener(`select`,oe),r.addEventListener(`selectstart`,oe),r.addEventListener(`selectend`,oe),r.addEventListener(`squeeze`,oe),r.addEventListener(`squeezestart`,oe),r.addEventListener(`squeezeend`,oe),r.addEventListener(`end`,se),r.addEventListener(`inputsourceschange`,ce),y.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?ae:T,a=y.stencil?h:E);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new _(d.textureWidth,d.textureHeight,{format:k,type:ee,depthTexture:new _t(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new _(f.framebufferWidth,f.framebufferHeight,{format:k,type:ee,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),me.setContext(r),me.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ce(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=C.indexOf(n);r>=0&&(C[r]=null,S[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=C.indexOf(n);if(r===-1){for(let e=0;e<S.length;e++)if(e>=C.length){C.push(n),r=e;break}else if(C[e]===null){C[e]=n,r=e;break}if(r===-1)break}let i=S[r];i&&i.connect(n)}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;g.texture!==null&&(g.depthNear>0&&(t=g.depthNear),g.depthFar>0&&(n=g.depthFar)),M.near=ne.near=te.near=t,M.far=ne.far=te.far=n,(N!==M.near||ie!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),N=M.near,ie=M.far),M.layers.mask=e.layers.mask|6,te.layers.mask=M.layers.mask&-5,ne.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;le(M,i);for(let e=0;e<a.length;e++)le(a[e],i);M.projectionMatrix.copy(te.projectionMatrix),M.projectionMatrixInverse.copy(te.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),P(e,M,i)};function P(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=j*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ue=null;function fe(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(x,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(x))}let o=re[n];o===void 0&&(o=new ht,o.layers.enable(n),o.viewport=new de,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&g.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new pe,v[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<S.length;e++){let t=C[e],n=S[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ue&&ue(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let me=new yt;me.setAnimationLoop(fe),this.setAnimationLoop=function(e){ue=e},this.dispose=function(){}}},Si=new ct,Ci=new W;Ci.set(-1,0,0,0,1,0,0,0,1);function wi(e,n){function r(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function i(n,r){r.color.getRGB(n.fogColor.value,t(e)),r.isFog?(n.fogNear.value=r.near,n.fogFar.value=r.far):r.isFogExp2&&(n.fogDensity.value=r.density)}function a(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?o(e,t):t.isMeshLambertMaterial?(o(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(o(e,t),f(e,t)):t.isMeshPhongMaterial?(o(e,t),d(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(o(e,t),p(e,t),t.isMeshPhysicalMaterial&&m(e,t,i)):t.isMeshMatcapMaterial?(o(e,t),h(e,t)):t.isMeshDepthMaterial?o(e,t):t.isMeshDistanceMaterial?(o(e,t),g(e,t)):t.isMeshNormalMaterial?o(e,t):t.isLineBasicMaterial?(s(e,t),t.isLineDashedMaterial&&c(e,t)):t.isPointsMaterial?l(e,t,n,r):t.isSpriteMaterial?u(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function o(e,t){e.opacity.value=t.opacity,t.color&&e.diffuse.value.copy(t.color),t.emissive&&e.emissive.value.copy(t.emissive).multiplyScalar(t.emissiveIntensity),t.map&&(e.map.value=t.map,r(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,r(t.alphaMap,e.alphaMapTransform)),t.bumpMap&&(e.bumpMap.value=t.bumpMap,r(t.bumpMap,e.bumpMapTransform),e.bumpScale.value=t.bumpScale,t.side===1&&(e.bumpScale.value*=-1)),t.normalMap&&(e.normalMap.value=t.normalMap,r(t.normalMap,e.normalMapTransform),e.normalScale.value.copy(t.normalScale),t.side===1&&e.normalScale.value.negate()),t.displacementMap&&(e.displacementMap.value=t.displacementMap,r(t.displacementMap,e.displacementMapTransform),e.displacementScale.value=t.displacementScale,e.displacementBias.value=t.displacementBias),t.emissiveMap&&(e.emissiveMap.value=t.emissiveMap,r(t.emissiveMap,e.emissiveMapTransform)),t.specularMap&&(e.specularMap.value=t.specularMap,r(t.specularMap,e.specularMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest);let i=n.get(t),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Si.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Ci),e.reflectivity.value=t.reflectivity,e.ior.value=t.ior,e.refractionRatio.value=t.refractionRatio),t.lightMap&&(e.lightMap.value=t.lightMap,e.lightMapIntensity.value=t.lightMapIntensity,r(t.lightMap,e.lightMapTransform)),t.aoMap&&(e.aoMap.value=t.aoMap,e.aoMapIntensity.value=t.aoMapIntensity,r(t.aoMap,e.aoMapTransform))}function s(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,r(t.map,e.mapTransform))}function c(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function l(e,t,n,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*n,e.scale.value=i*.5,t.map&&(e.map.value=t.map,r(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,r(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,r(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,r(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function d(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function f(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function p(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,r(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,r(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function m(e,t,n){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,r(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,r(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,r(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,r(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,r(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,r(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,r(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,r(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=n.texture,e.transmissionSamplerSize.value.set(n.width,n.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,r(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,r(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,r(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,r(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,r(t.specularIntensityMap,e.specularIntensityMapTransform))}function h(e,t){t.matcap&&(e.matcap.value=t.matcap)}function g(e,t){let r=n.get(t).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:a}}function Ti(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?$e(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):$e(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ei=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Di=null;function Oi(){return Di===null&&(Di=new b(Ei,16,16,U,ve),Di.name=`DFG_LUT`,Di.minFilter=z,Di.magFilter=z,Di.wrapS=ne,Di.wrapT=ne,Di.generateMipmaps=!1,Di.needsUpdate=!0),Di}var ki=class{constructor(e={}){let{canvas:t=S(),context:r=null,depth:i=!0,stencil:o=!1,alpha:s=!1,antialias:c=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1,outputBufferType:m=ee}=e;this.isWebGLRenderer=!0;let g;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=r.getContextAttributes().alpha}else g=s;let v=m,b=new Set([te,st,He]),C=new Set([ee,E,a,h,oe,vt]),w=new Uint32Array(4),T=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},O=null,k=null,A=[],ne=[],re=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let j=this,M=!1,N=null,ie=null,ae=null,se=null;this._outputColorSpace=mt;let ce=0,le=0,P=null,ue=-1,fe=null,F=new de,pe=new de,he=null,_e=new V(0),ye=0,be=t.width,xe=t.height,I=1,Ce=null,we=null,Te=new de(0,0,be,xe),Ee=new de(0,0,be,xe),De=!1,Oe=new Xe,L=new x,Ae=!1,je=!1,Me=new ct,Ne=new y,Pe=new de,Fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ie=!1;function Le(){return P===null?I:1}let R=r;function Re(e,n){return t.getContext(e,n)}let z,ze,B,Be,H,U,W,Ve,Ue,Ge,G,Ke,qe,Je,Ye,Ze,Qe,et,tt,nt,rt,it,at;try{let e={alpha:!0,depth:i,stencil:o,antialias:c,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ut,!1),t.addEventListener(`webglcontextrestored`,dt,!1),t.addEventListener(`webglcontextcreationerror`,K,!1),R===null){let t=`webgl2`;if(R=Re(t,e),R===null)throw Re(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ot()}catch(e){throw t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,K,!1),ge(`WebGLRenderer: `+e.message),e}function ot(){z=new Jt(R),z.init(),rt=new _i(R,z),ze=new Ot(R,z,e,rt),B=new hi(R,z),ze.reversedDepthBuffer&&p&&B.buffers.depth.setReversed(!0),ie=R.createFramebuffer(),ae=R.createFramebuffer(),se=R.createFramebuffer(),Be=new Zt(R),H=new Yr,U=new gi(R,z,B,H,ze,rt,Be),W=new qt(j),Ve=new bt(R),it=new Et(R,Ve),Ue=new Yt(R,Ve,Be,it),Ge=new $t(R,Ue,Ve,it,Be),et=new Qt(R,ze,U),Ye=new kt(H),G=new Jr(j,W,z,ze,it,Ye),Ke=new wi(j,H),qe=new $r,Je=new oi(z),Qe=new Tt(j,W,B,Ge,g,l),Ze=new mi(j,Ge,ze),at=new Ti(R,Be,ze,B),tt=new Dt(R,z,Be),nt=new Xt(R,z,Be),Be.programs=G.programs,j.capabilities=ze,j.extensions=z,j.properties=H,j.renderLists=qe,j.shadowMap=Ze,j.state=B,j.info=Be}v!==1009&&(re=new tn(v,t.width,t.height,c,i,o));let lt=new xi(j,R);this.xr=lt,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=z.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=z.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return I},this.setPixelRatio=function(e){e!==void 0&&(I=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){lt.isPresenting?$e(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*I),t.height=Math.floor(n*I),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),re!==null&&re.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*I,xe*I).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,I=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(v===1009)ge(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){$e(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}re.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(F)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),B.viewport(F.copy(Te).multiplyScalar(Le()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),B.scissor(pe.copy(Ee).multiplyScalar(Le()).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(e){B.setScissorTest(De=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(Qe.getClearColor())},this.setClearColor=function(){Qe.setClearColor(...arguments)},this.getClearAlpha=function(){return Qe.getClearAlpha()},this.setClearAlpha=function(){Qe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=b.has(t)}if(e){let e=P.texture.type,t=C.has(e),n=Qe.getClearColor(),r=Qe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(w[0]=i,w[1]=a,w[2]=o,w[3]=r,R.clearBufferuiv(R.COLOR,0,w)):(T[0]=i,T[1]=a,T[2]=o,T[3]=r,R.clearBufferiv(R.COLOR,0,T))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ut,!1),t.removeEventListener(`webglcontextrestored`,dt,!1),t.removeEventListener(`webglcontextcreationerror`,K,!1),Qe.dispose(),qe.dispose(),Je.dispose(),U.dispose(),H.dispose(),W.dispose(),Ge.dispose(),Ue.dispose(),it.dispose(),at.dispose(),G.dispose(),lt.dispose(),lt.removeEventListener(`sessionstart`,J),lt.removeEventListener(`sessionend`,xt),St.stop()};function ut(e){e.preventDefault(),ke(`WebGLRenderer: Context Lost.`),M=!0}function dt(){ke(`WebGLRenderer: Context Restored.`),M=!1;let e=Be.autoReset,t=Ze.enabled,n=Ze.autoUpdate,r=Ze.needsUpdate,i=Ze.type;ot(),Be.autoReset=e,Ze.enabled=t,Ze.autoUpdate=n,Ze.needsUpdate=r,Ze.type=i}function K(e){ge(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){ht(e),H.remove(e)}function ht(e){let t=H.get(e).programs;t!==void 0&&(t.forEach(function(e){G.releaseProgram(e)}),e.isShaderMaterial&&G.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Fe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Rt(e,t,n,r,i);B.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ue.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;it.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=Ve.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(B.setLineWidth(r.wireframeLinewidth*Le()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),B.setLineWidth(e*Le()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(z.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ve.get(c).bytesPerElement:1,o=H.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function gt(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Ae===!0&&Ye.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Pt(e,t,r),e.side=0,e.needsUpdate=!0,Pt(e,t,r),e.side=2):Pt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),k=Je.get(n),k.init(t),ne.push(k),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(k.pushLight(e),e.castShadow&&k.pushShadow(e))}),k.setupLights(),N!==null&&N.updateLights(k.state.lightsArray),je=this.localClippingEnabled,Ae=Ye.init(this.clippingPlanes,je),Ae===!0&&Ye.setGlobalState(this.clippingPlanes,t),N!==null&&Ze.render(k.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];gt(o,n,t,e),r.add(o)}else gt(i,n,t,e),r.add(i)}}),k=ne.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=H.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}z.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _t=null;function q(e){_t&&_t(e)}function J(){St.stop()}function xt(){St.start()}let St=new yt;St.setAnimationLoop(q),typeof self<`u`&&St.setContext(self),this.setAnimationLoop=function(e){_t=e,lt.setAnimationLoop(e),e===null?St.stop():St.start()},lt.addEventListener(`sessionstart`,J),lt.addEventListener(`sessionend`,xt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ge(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(M===!0)return;N!==null&&N.renderStart(e,t);let n=lt.enabled===!0&&lt.isPresenting===!0,r=re!==null&&(P===null||n)&&re.begin(j,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(re===null||re.isCompositing()===!1)&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(t),t=lt.getCamera()),e.isScene===!0&&e.onBeforeRender(j,e,t,P),k=Je.get(e,ne.length),k.init(t),k.state.textureUnits=U.getTextureUnits(),ne.push(k),Me.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?L.setFromArrayCamera(t):Oe.setFromProjectionMatrix(Me,me,t.reversedDepth),je=this.localClippingEnabled,Ae=Ye.init(this.clippingPlanes,je),O=qe.get(e,A.length),O.init(),A.push(O),this.info.render.frame++,lt.enabled===!0&&lt.isPresenting===!0){let e=j.xr.getDepthSensingMesh();e!==null&&Ct(e,t,-1/0,j.sortObjects)}Ct(e,t,0,j.sortObjects),O.finish(),N!==null&&N.updateLights(k.state.lightsArray),j.sortObjects===!0&&O.sort(Ce,we),Ie=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,Ie&&Qe.addToRenderList(O,e),this.info.autoReset===!0&&this.info.reset(),Ae===!0&&Ye.beginShadows();let i=k.state.shadowsArray;if(Ze.render(i,e,t),Ae===!0&&Ye.endShadows(),(r&&re.hasRenderPass())===!1){let n=O.opaque,r=O.transmissive;if(k.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)At(n,r,e,i[t]);Ie&&Qe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];wt(O,e,n,n.viewport)}}else r.length>0&&At(n,r,e,t),Ie&&Qe.render(e),wt(O,e,t)}P!==null&&le===0&&(U.updateMultisampleRenderTarget(P),U.updateRenderTargetMipmap(P)),r&&re.end(j),e.isScene===!0&&e.onAfterRender(j,e,t),it.resetDefaultState(),ue=-1,fe=null,ne.pop(),ne.length>0?(k=ne[ne.length-1],U.setTextureUnits(k.state.textureUnits),Ae===!0&&Ye.setGlobalState(j.clippingPlanes,k.state.camera)):k=null,A.pop(),O=A.length>0?A[A.length-1]:null,N!==null&&N.renderEnd()};function Ct(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)k.pushLight(e),e.castShadow&&k.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?L:Oe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Pe.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Me);let i=Ge.update(e),a=e.material;a.visible&&O.push(e,i,a,n,Pe.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?L:Oe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Pe.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Pe.copy(e.boundingSphere.center)),Pe.applyMatrix4(e.matrixWorld).applyMatrix4(Me)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&O.push(e,i,c,n,Pe.z,s,t)}}else a.visible&&O.push(e,i,a,n,Pe.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Ct(i[e],t,n,r)}function wt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;k.setupLightsView(n),Ae===!0&&Ye.setGlobalState(j.clippingPlanes,n),r&&B.viewport(F.copy(r)),i.length>0&&jt(i,t,n),a.length>0&&jt(a,t,n),o.length>0&&jt(o,t,n),B.buffers.depth.setTest(!0),B.buffers.depth.setMask(!0),B.buffers.color.setMask(!0),B.setPolygonOffset(!1)}function At(e,t,r,i){if((r.isScene===!0?r.overrideMaterial:null)!==null)return;if(k.state.transmissionRenderTarget[i.id]===void 0){let e=z.has(`EXT_color_buffer_half_float`)||z.has(`EXT_color_buffer_float`);k.state.transmissionRenderTarget[i.id]=new _(1,1,{generateMipmaps:!0,type:e?ve:ee,minFilter:Se,samples:Math.max(4,ze.samples),stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:n.workingColorSpace})}let a=k.state.transmissionRenderTarget[i.id],s=i.viewport||F;a.setSize(s.z*j.transmissionResolutionScale,s.w*j.transmissionResolutionScale);let c=j.getRenderTarget(),l=j.getActiveCubeFace(),u=j.getActiveMipmapLevel();j.setRenderTarget(a),j.getClearColor(_e),ye=j.getClearAlpha(),ye<1&&j.setClearColor(0xffffff,.5),j.clear(),Ie&&Qe.render(r);let d=j.toneMapping;j.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),k.setupLightsView(i),Ae===!0&&Ye.setGlobalState(j.clippingPlanes,i),jt(e,r,i),U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a),z.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let n=0,a=t.length;n<a;n++){let{object:a,geometry:o,material:s,group:c}=t[n];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Mt(a,r,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(U.updateMultisampleRenderTarget(a),U.updateRenderTargetMipmap(a))}j.setRenderTarget(c,l,u),j.setClearColor(_e,ye),f!==void 0&&(i.viewport=f),j.toneMapping=d}function jt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Mt(o,t,n,s,l,c)}}function Mt(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(j,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(j,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,j.renderBufferDirect(n,t,r,i,e,a),i.side=2):j.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(j,t,n,r,i,a)}function Nt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Pt(e,t,n){t.isScene!==!0&&(t=Fe);let r=H.get(e),i=k.state.lights,a=k.state.shadowsArray,o=i.state.version,s=G.getParameters(e,i.state,a,t,n,k.state.lightProbeGridArray),c=G.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=W.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Lt(e,s),d}else s.uniforms=G.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,j),d=G.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ye.uniform),Lt(e,s),r.needsLights=Bt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Nt(k.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ft(e,t,n,r,i){let a=H.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Pt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function It(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=dr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Lt(e,t){let n=H.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Rt(e,t,r,i,a){t.isScene!==!0&&(t=Fe),U.resetTextureUnits();let o=t.fog,s=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?t.environment:null,c=P===null?j.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:n.workingColorSpace,l=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,u=W.get(i.envMap||s,l),d=i.vertexColors===!0&&!!r.attributes.color&&r.attributes.color.itemSize===4,f=!!r.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),p=!!r.morphAttributes.position,m=!!r.morphAttributes.normal,h=!!r.morphAttributes.color,g=0;i.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(g=j.toneMapping);let _=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,v=_===void 0?0:_.length,y=H.get(i),b=k.state.lights;if(Ae===!0&&(je===!0||e!==fe)){let t=e===fe&&i.id===ue;Ye.setState(i,e,t)}let x=!1,S=!1;i.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version||a.isBatchedMesh&&y.batching===!1||!a.isBatchedMesh&&y.batching===!0||a.isBatchedMesh&&y.batchingColor===!0&&a._colorsTexture===null||a.isBatchedMesh&&y.batchingColor===!1&&a._colorsTexture!==null||a.isInstancedMesh&&y.instancing===!1||!a.isInstancedMesh&&y.instancing===!0||a.isSkinnedMesh&&y.skinning===!1||!a.isSkinnedMesh&&y.skinning===!0||a.isInstancedMesh&&y.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&y.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&y.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&y.instancingMorph===!1&&a.morphTexture!==null?x=!0:y.envMap===u?i.fog===!0&&y.fog!==o||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==Ye.numPlanes||y.numIntersection!==Ye.numIntersection)?x=!0:y.vertexAlphas===d&&y.vertexTangents===f&&y.morphTargets===p&&y.morphNormals===m&&y.morphColors===h&&y.morphTargetsCount===v&&y.numLightProbeGrids===Nt(k.state.lightProbeGridArray)?(y.outputColorSpace!==c||y.toneMapping!==g)&&(S=!0):x=!0:x=!0:(x=!0,y.__version=i.version);let C=y.currentProgram;(x===!0||S===!0)&&(C=S===!0?Ft(i,t,a,c,g):Pt(i,t,a),N&&i.isNodeMaterial&&N.onUpdateProgram(i,C,y));let w=!1,T=!1,E=!1,O=C.getUniforms(),A=y.uniforms;if(B.useProgram(C.program)&&(w=!0,T=!0,E=!0),i.id!==ue&&(ue=i.id,T=!0),w||fe!==e){B.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,Ne.setFromMatrixPosition(e.matrixWorld)),ze.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,T=!0,E=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,b.state.sunShadowMap,U),b.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,U),b.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,b.state.spotShadowMap,U),b.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,b.state.pointShadowMap,U)),a.isSkinnedMesh){O.setOptional(R,a,`bindMatrix`),O.setOptional(R,a,`bindMatrixInverse`);let e=a.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,U))}a.isBatchedMesh&&(O.setOptional(R,a,`batchingTexture`),O.setValue(R,`batchingTexture`,a._matricesTexture,U),O.setOptional(R,a,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,a._indirectTexture,U),O.setOptional(R,a,`batchingColorTexture`),a._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,a._colorsTexture,U));let ee=r.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&et.update(a,r,C),(T||y.receiveShadow!==a.receiveShadow)&&(y.receiveShadow=a.receiveShadow,O.setValue(R,`receiveShadow`,a.receiveShadow)),(i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial)&&i.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=Oi()),T){if(O.setValue(R,`toneMappingExposure`,j.toneMappingExposure),y.needsLights&&zt(A,E),o&&i.fog===!0&&Ke.refreshFogUniforms(A,o),Ke.refreshMaterialUniforms(A,i,I,xe,k.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=D,t=0;for(let n of k.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution}dr.upload(R,It(y),A,U)}if(i.isShaderMaterial&&i.uniformsNeedUpdate===!0&&(dr.upload(R,It(y),A,U),i.uniformsNeedUpdate=!1),i.isSpriteMaterial&&O.setValue(R,`center`,a.center),O.setValue(R,`modelViewMatrix`,a.modelViewMatrix),O.setValue(R,`normalMatrix`,a.normalMatrix),O.setValue(R,`modelMatrix`,a.matrixWorld),i.uniformsGroups!==void 0){let e=i.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];at.update(n,C),at.bind(n,C)}}return C}function zt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Bt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=H.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),H.get(e.texture).__webglTexture=t,H.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=H.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=H.get(e);if(o.__useDefaultFramebuffer!==void 0){B.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),F.copy(e.viewport),pe.copy(e.scissor),he=e.scissorTest,B.viewport(F),B.scissor(pe),B.setScissorTest(he),ue=-1;return}if(o.__webglFramebuffer===void 0)U.setupRenderTarget(e);else if(o.__hasExternalTextures)U.rebindTextures(e,H.get(e.texture).__webglTexture,H.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&H.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);U.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=H.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&U.useMultisampledRTT(e)===!1?H.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,F.copy(e.viewport),pe.copy(e.scissor),he=e.scissorTest}else F.copy(Te).multiplyScalar(I).floor(),pe.copy(Ee).multiplyScalar(I).floor(),he=De;if(n!==0&&(r=ie),B.bindFramebuffer(R.FRAMEBUFFER,r)&&B.drawBuffers(e,r),B.viewport(F),B.scissor(pe),B.setScissorTest(he),i){let r=H.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=H.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=H.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ue=-1};function Vt(e){let t=H.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=ze.textureFormatReadable(e.format),t.__typeReadable=ze.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ge(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){B.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=Vt(o);if(u.__formatReadable===!1){ge(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ge(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a)}finally{let e=P===null?null:H.get(P).__webglFramebuffer;B.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=H.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){B.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=Vt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=P===null?null:H.get(P).__webglFramebuffer;B.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await We(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;U.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),B.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(U.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(U.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(U.setTexture2D(t,0),v=R.TEXTURE_2D),B.activeTexture(R.TEXTURE0),B.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),B.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),B.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=B.getParameter(R.UNPACK_ROW_LENGTH),b=B.getParameter(R.UNPACK_IMAGE_HEIGHT),x=B.getParameter(R.UNPACK_SKIP_PIXELS),S=B.getParameter(R.UNPACK_SKIP_ROWS),C=B.getParameter(R.UNPACK_SKIP_IMAGES);B.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),B.pixelStorei(R.UNPACK_SKIP_PIXELS,l),B.pixelStorei(R.UNPACK_SKIP_ROWS,u),B.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=H.get(e),r=H.get(t),h=H.get(n.__renderTarget),g=H.get(r.__renderTarget);B.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,H.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,H.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||H.has(e)){let n=H.get(e),r=H.get(t);B.bindFramebuffer(R.READ_FRAMEBUFFER,ae),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);B.bindFramebuffer(R.READ_FRAMEBUFFER,null),B.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);B.pixelStorei(R.UNPACK_ROW_LENGTH,y),B.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),B.pixelStorei(R.UNPACK_SKIP_PIXELS,x),B.pixelStorei(R.UNPACK_SKIP_ROWS,S),B.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),B.unbindTexture()},this.initRenderTarget=function(e){H.get(e).__webglFramebuffer===void 0&&U.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?U.setTextureCube(e,0):e.isData3DTexture?U.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?U.setTexture2DArray(e,0):U.setTexture2D(e,0),B.unbindTexture()},this.resetState=function(){ce=0,le=0,P=null,B.reset(),it.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return me}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=n._getDrawingBufferColorSpace(e),t.unpackColorSpace=n._getUnpackColorSpace()}},Ai=.5,ji=.5,Mi=.4,Ni=40,Pi=67,Fi=72,Ii=74,Li=76,Ri=77,zi=79,Bi=[[0,Li,.5],[.5,Li,.5],[1,Li,1.6],[2,Li,.5],[2.5,Li,.5],[3,Li,1.6],[4,Li,.5],[4.5,zi,1],[5.5,Fi,.5],[6,Ii,.5],[6.5,Li,2.6],[8,Ri,.5],[8.5,Ri,.5],[9,Ri,.5],[9.5,Ri,.5],[10,Ri,.5],[10.5,Li,.5],[11,Li,.5],[11.5,Li,.45],[12,Li,.5],[12.5,Ii,.5],[13,Ii,.5],[13.5,Li,.45],[14,Ii,1.2],[15,Pi,.45],[16,Li,.5],[16.5,Li,.5],[17,Li,1.6],[18,Li,.5],[18.5,Li,.5],[19,Li,1.6],[20,Li,.5],[20.5,zi,1],[21.5,Fi,.5],[22,Ii,.5],[22.5,Li,2.6],[24,Ri,.5],[24.5,Ri,.5],[25,Ri,.5],[25.5,Ri,.5],[26,Ri,.5],[26.5,Li,.5],[27,Li,.5],[27.5,Li,.45],[28,Li,.5],[28.5,Ii,.5],[29,Ii,.5],[29.5,Li,.45],[30,Ii,1.2],[31,Pi,.45],[32,zi,.5],[32.5,zi,.5],[33,Ri,.5],[33.5,Ii,.5],[34,Fi,3.2]],Vi=[{beat:0,beats:8,notes:[60,64,67,72],root:36},{beat:8,beats:2.5,notes:[62,65,69,74],root:38},{beat:10.5,beats:1.5,notes:[60,64,67,72],root:36},{beat:12,beats:2,notes:[59,62,65,67],root:43},{beat:14,beats:2,notes:[55,59,62,67],root:43},{beat:16,beats:8,notes:[60,64,67,72],root:36},{beat:24,beats:2.5,notes:[62,65,69,74],root:38},{beat:26.5,beats:1.5,notes:[60,64,67,72],root:36},{beat:28,beats:2,notes:[59,62,65,67],root:43},{beat:30,beats:2,notes:[55,59,62,67],root:43},{beat:32,beats:2,notes:[59,62,65,67],root:43},{beat:34,beats:6,notes:[60,64,67,72],root:36}],Hi=e=>440*2**((e-69)/12),Ui=class{ctx=null;master=null;bus=null;noiseBuffer=null;timer=0;originTime=0;scheduledBeat=0;enabled=!1;get playing(){return this.enabled}async enable(){if(this.enabled)return;this.ctx||=this.createContext(),await this.ctx.resume(),this.enabled=!0;let e=this.ctx.currentTime;this.master?.gain.cancelScheduledValues(e),this.master?.gain.setTargetAtTime(.9,e,.5),this.originTime=e+.12,this.scheduledBeat=0,this.timer=window.setInterval(()=>this.schedule(),80),this.schedule()}disable(){if(!this.ctx||!this.enabled)return;this.enabled=!1,window.clearInterval(this.timer);let e=this.ctx.currentTime;this.master?.gain.cancelScheduledValues(e),this.master?.gain.setTargetAtTime(0,e,.18),window.setTimeout(()=>{this.enabled||this.ctx?.suspend()},800)}async toggle(){return this.enabled?this.disable():await this.enable(),this.enabled}burst(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;this.impact(e,.8),this.whoosh(e,1.5),[Li,zi,84,88].forEach((t,n)=>this.bell(e+.08+n*.07,t,.1,1.6))}chime(){if(!this.enabled||!this.ctx)return;let e=this.ctx.currentTime;[zi,84].forEach((t,n)=>this.bell(e+n*.09,t,.06,1.2))}dispose(){window.clearInterval(this.timer),this.enabled=!1,this.ctx?.close(),this.ctx=null}schedule(){let e=this.ctx;if(!e||!this.enabled)return;let t=(e.currentTime+Mi-this.originTime)/Ai;for(;this.scheduledBeat<Math.max(0,t);){let e=this.scheduledBeat%Ni,t=this.originTime+this.scheduledBeat*Ai;this.scheduledBeat>=0&&this.scheduleStep(e,t),this.scheduledBeat+=ji}}scheduleStep(e,t){let n=Math.round(e/ji);for(let[e,r,i]of Bi)if(Math.round(e/ji)===n){let e=i>=1.5?.2:.15;this.bell(t,r,e,.9+i*.45)}for(let e of Vi)Math.round(e.beat/ji)===n&&(this.pad(t,e.notes,e.beats),this.bass(t,e.root,1.6),e.beats>=2.5&&this.bass(t+2*Ai,e.root,1.4));this.sleigh(t,n%2==1?.05:.028)}createContext(){let e=new AudioContext,t=e.createGain();t.gain.value=0;let n=e.createDynamicsCompressor();n.threshold.value=-20,n.ratio.value=3;let r=e.createGain(),i=e.createGain();i.gain.value=.8;let a=e.createGain();a.gain.value=.45;let o=e.createConvolver();o.buffer=this.createImpulse(e,2.6),r.connect(i).connect(t),r.connect(o).connect(a).connect(t),t.connect(n).connect(e.destination),this.master=t,this.bus=r;let s=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=s.getChannelData(0);for(let e=0;e<c.length;e++)c[e]=Math.random()*2-1;return this.noiseBuffer=s,e}createImpulse(e,t){let n=Math.floor(e.sampleRate*t),r=e.createBuffer(2,n,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e),i=0;for(let e=0;e<n;e++){let r=e/n,a=Math.random()*2-1;i+=(a-i)*(.35-.27*r),t[e]=i*(1-r)**2.4}}return r}noiseSource(e,t){if(!this.ctx||!this.noiseBuffer)return null;let n=this.ctx.createBufferSource();return n.buffer=this.noiseBuffer,n.loop=!0,n.start(e),n.stop(e+t+.05),n}bell(e,t,n,r=1.3){let i=this.ctx,a=this.bus;if(!i||!a)return;let o=Hi(t);for(let[t,s,c]of[[1,1,1],[2.01,.42,.62],[3.01,.2,.4]]){let l=i.createOscillator();l.type=`sine`,l.frequency.value=o*t;let u=i.createGain();u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(n*s,e+.006),u.gain.exponentialRampToValueAtTime(4e-4,e+r*c),l.connect(u).connect(a),l.start(e),l.stop(e+r*c+.05)}}pad(e,t,n){let r=this.ctx,i=this.bus;if(!r||!i)return;let a=n*Ai,o=r.createBiquadFilter();o.type=`lowpass`,o.frequency.value=1e3,o.Q.value=.4;let s=r.createGain();s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.028,e+Math.min(.7,a*.3)),s.gain.setValueAtTime(.028,e+Math.max(.7,a-.6)),s.gain.linearRampToValueAtTime(0,e+a+.5),o.connect(s).connect(i);for(let n of t)for(let t of[-6,6]){let i=r.createOscillator();i.type=`triangle`,i.frequency.value=Hi(n),i.detune.value=t,i.connect(o),i.start(e),i.stop(e+a+.6)}}bass(e,t,n){let r=this.ctx,i=this.bus;if(!r||!i)return;let a=r.createGain();a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.2,e+.02),a.gain.exponentialRampToValueAtTime(6e-4,e+n),a.connect(i);let o=r.createOscillator();o.type=`sine`,o.frequency.value=Hi(t);let s=r.createOscillator();s.type=`triangle`,s.frequency.value=Hi(t);let c=r.createGain();c.gain.value=.18,o.connect(a),s.connect(c).connect(a),o.start(e),s.start(e),o.stop(e+n+.05),s.stop(e+n+.05)}sleigh(e,t){let n=this.ctx,r=this.bus,i=this.noiseSource(e,.16);if(!n||!r||!i)return;let a=n.createBiquadFilter();a.type=`bandpass`,a.frequency.value=7200+Math.random()*1800,a.Q.value=1.4;let o=n.createGain();o.gain.setValueAtTime(t,e),o.gain.exponentialRampToValueAtTime(4e-4,e+.15),i.connect(a).connect(o).connect(r)}impact(e,t){let n=this.ctx,r=this.bus;if(!n||!r)return;let i=n.createOscillator();i.type=`sine`,i.frequency.setValueAtTime(95,e),i.frequency.exponentialRampToValueAtTime(30,e+.55);let a=n.createGain();a.gain.setValueAtTime(t,e),a.gain.exponentialRampToValueAtTime(6e-4,e+1.3),i.connect(a).connect(r),i.start(e),i.stop(e+1.4)}whoosh(e,t){let n=this.ctx,r=this.bus,i=this.noiseSource(e,t);if(!n||!r||!i)return;let a=n.createBiquadFilter();a.type=`bandpass`,a.Q.value=.9,a.frequency.setValueAtTime(320,e),a.frequency.exponentialRampToValueAtTime(5200,e+t*.42),a.frequency.exponentialRampToValueAtTime(700,e+t);let o=n.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.22,e+t*.35),o.gain.exponentialRampToValueAtTime(4e-4,e+t),i.connect(a).connect(o).connect(r)}},Wi=60,Gi=220,Ki=1.4,qi=8,Ji=1e3,Yi=240,Xi=400,Zi=class{times=[];xs=[];ys=[];intervals=[];delay=Wi;get delayMs(){return this.delay}get size(){return this.times.length}push(e,t,n){if(!Number.isFinite(e)||!Number.isFinite(t)||!Number.isFinite(n))return;let r=this.times.length>0?this.times[this.times.length-1]:NaN;if(Number.isFinite(r)){let t=e-r;t<=0?this.reset():t<=Xi&&(this.intervals.push(t),this.intervals.length>qi&&this.intervals.shift(),this.delay=Qi($i(this.intervals)*Ki))}for(this.times.push(e),this.xs.push(t),this.ys.push(n);this.times.length>2&&e-this.times[0]>Ji;)this.times.shift(),this.xs.shift(),this.ys.shift();for(;this.times.length>Yi;)this.times.shift(),this.xs.shift(),this.ys.shift()}sample(e,t){let n=this.times.length;if(n===0)return!1;if(n===1)return t.x=this.xs[0],t.y=this.ys[0],!0;let r=e-this.delay;if(r<=this.times[0])return t.x=this.xs[0],t.y=this.ys[0],!0;if(r>=this.times[n-1])return t.x=this.xs[n-1],t.y=this.ys[n-1],!0;let i=this.lastIndex;for((i<0||i>=n-1)&&(i=0);i>0&&this.times[i]>r;)i--;for(;i<n-2&&this.times[i+1]<r;)i++;this.lastIndex=i;let a=this.times[i],o=this.times[i+1]-a,s=o>0?(r-a)/o:0;return t.x=this.xs[i]+(this.xs[i+1]-this.xs[i])*s,t.y=this.ys[i]+(this.ys[i+1]-this.ys[i])*s,!0}reset(){this.times.length=0,this.xs.length=0,this.ys.length=0,this.intervals.length=0,this.delay=Wi,this.lastIndex=-1}lastIndex=-1};function Qi(e){return Math.min(Gi,Math.max(Wi,e))}function $i(e){if(e.length===0)return 0;let t=[...e].sort((e,t)=>e-t),n=t.length>>1;return t.length%2?t[n]:(t[n-1]+t[n])/2}var ea={high:{tier:`high`,treeParticles:48e3,spiralParticles:6e3,stars:7e3,snow:4500,auroraLayers:4,pixelRatioCap:1.75,bloom:!0,bloomResolution:.5,depthOfField:!0},medium:{tier:`medium`,treeParticles:26e3,spiralParticles:3500,stars:4500,snow:2800,auroraLayers:3,pixelRatioCap:1.25,bloom:!0,bloomResolution:.35,depthOfField:!1},low:{tier:`low`,treeParticles:12e3,spiralParticles:1500,stars:2400,snow:1200,auroraLayers:2,pixelRatioCap:1,bloom:!0,bloomResolution:.25,depthOfField:!1}},ta=[`low`,`medium`,`high`];function na(e,t){let n=ta.indexOf(e);return ta[Math.min(ta.length-1,Math.max(0,n+t))]}function ra(){let e=``;try{let t=document.createElement(`canvas`),n=t.getContext(`webgl2`)??t.getContext(`webgl`);if(!n)return`low`;let r=n.getExtension(`WEBGL_debug_renderer_info`);e=String(r?n.getParameter(r.UNMASKED_RENDERER_WEBGL):n.getParameter(n.RENDERER)),n.getExtension(`WEBGL_lose_context`)?.loseContext()}catch{return`low`}let t=e.toLowerCase();if(/swiftshader|llvmpipe|softpipe|software|basic render|microsoft basic/.test(t))return`low`;let n=navigator.hardwareConcurrency||4,r=navigator.deviceMemory??8;return/radeon/.test(t)&&!/(rx|pro)\s?\d{3,}|hd\s?\d{3,}/.test(t)?n>=8&&r>=8?`medium`:`low`:/nvidia|geforce|rtx|radeon|\bfx\b|apple m\d|arc/.test(t)&&n>=8?`high`:/intel|iris|uhd|adreno|mali|apple gpu/.test(t)?n>=8&&r>=8?`medium`:`low`:n>=12?`high`:n>=6?`medium`:`low`}var Y={spaceZenith:132111,spaceHorizon:662850,mountain:462114,mountainRim:2841999,ground:396060,auroraGreen:4063152,auroraTeal:2614984,auroraCyan:3524863,auroraBlue:4029439,auroraViolet:0x9a6bff,silverWhite:0xf4f8ff,iceBlue:9425919,deepIce:4890600,gold:0xffd27a,amber:0xffa53d,ornamentGold:0xffbe4d,ornamentRed:0xff5a5f,ornamentIce:0xbfeaff,starWarm:0xfff3c4,ringIce:8377599,ringTeal:5238992},ia=420,aa=4,oa=Math.PI/180,sa=(e,t)=>`
  float ${e}(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    for (int k = 0; k < ${t}; k++) {
      v += a * envNoise(p);
      p = ENV_ROT * p * 2.03 + 19.19;
      a *= 0.5;
    }
    return v / ${(1-.5**t).toFixed(5)};
  }`,ca=`
  const mat2 ENV_ROT = mat2(0.80, 0.60, -0.60, 0.80);

  float envHash(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * 0.1031);
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.x + p3.y) * p3.z);
  }

  float envNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = envHash(i);
    float b = envHash(i + vec2(1.0, 0.0));
    float c = envHash(i + vec2(0.0, 1.0));
    float d = envHash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }
${[2,3,4,5].map(e=>sa(`envFbm${e}`,e)).join(`
`)}
`,la=`
  float envAuroraBase(vec2 c, float fi, float t, float base, float amp) {
    vec2 p = c * (1.6 + 0.2 * fi) + vec2(t * (0.021 + 0.006 * fi), -t * 0.013) + fi * 37.0;
    return base + amp * (envFbm3(p) * 2.0 - 1.0);
  }
`,ua=[[.12],[.085,.22],[.085,.19,.46],[.085,.175,.315,.5]];function da(e){let t=ua[Math.max(1,Math.min(aa,Math.round(e)))-1],n=[];for(let e=0;e<aa;e++){let r=t[Math.min(e,t.length-1)];n.push({base:r,amp:.02+.36*r,scale:.07+.3*r})}return n}var fa=(()=>{let e=-118*oa,t=30*oa,n=new y(Math.cos(e),0,Math.sin(e)),r=new y(Math.cos(t)*Math.cos(e+Math.PI/2),Math.sin(t),Math.cos(t)*Math.sin(e+Math.PI/2));return{t0:n,t1:r,normal:new y().crossVectors(n,r).normalize()}})(),pa=`
  varying vec3 vDir;
  void main() {
    // 穹顶球心在原点，局部坐标即世界方向
    vDir = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,ma=`
  uniform float uTime;
  uniform float uPulse;
  uniform float uLayers;
  uniform float uBaseH[${aa}];
  uniform float uAmp[${aa}];
  uniform float uScale[${aa}];
  uniform vec3 uZenith;
  uniform vec3 uHorizon;
  uniform vec3 uFog;
  uniform vec3 uGreen;
  uniform vec3 uTeal;
  uniform vec3 uCyan;
  uniform vec3 uBlue;
  uniform vec3 uViolet;
  uniform vec3 uSilver;
  uniform vec3 uWarm;
  uniform vec3 uMwT0;
  uniform vec3 uMwT1;
  uniform vec3 uMwNormal;
  uniform vec3 uBack;
  varying vec3 vDir;

  ${ca}
  ${la}

  // 各层亮度：最低的一层最亮，越高的越淡
  const float ENV_PEAK[${aa}] = float[${aa}](1.0, 0.78, 0.6, 0.46);

  vec2 envRot(vec2 p, float a) {
    float c = cos(a);
    float s = sin(a);
    return vec2(c * p.x - s * p.y, s * p.x + c * p.y);
  }

  /** 亮丝的开关曲线：噪声和从中位值里挑出清楚的亮丝，其余压成暗缝 */
  float envRayMask(float s) {
    return smoothstep(0.34, 0.84, s);
  }

  /**
   * 极光帘幕。亮度刻意压在 Bloom 阈值（0.80）以下：这条管线里超过阈值的像素
   * 会被整体放大约 5 倍，大面积越线就会发白、并把光晕糊到地面上。
   * 所以只有下缘的少数波峰接近阈值，主体靠饱和度而不是亮度取胜。
   */
  vec3 envAurora(vec2 c, float e, float t, float gain) {
    vec3 sum = vec3(0.0);
    // 「主角扇区」与层无关，只算一次：以正后方为中心，越靠近中心帘幕越亮
    float arc = acos(clamp(dot(c, uBack.xz), -1.0, 1.0));
    float hero = exp(-arc * arc * 1.8);

    for (int i = 0; i < ${aa}; i++) {
      if (float(i) >= uLayers) break;
      float fi = float(i);
      float base = uBaseH[i];
      float amp = uAmp[i];
      float h = envAuroraBase(c, fi, t, base, amp);
      float p = (e - h) / uScale[i];
      // 离这一层的带子太远就不必再算（p < 0 表示下缘以下）
      if (p > 7.0 || p < -1.2) continue;

      // 褶皱：下缘在某处越陡，说明帘幕在那里折向视线，看到的「厚度」更大 → 更亮。
      // 只在下缘附近有意义，光尾远处不算。褶皱足够亮，一条带才会断成一串明亮的「帘角」而不是平直的一条。
      float fold = 0.0;
      if (p > -0.8 && p < 2.5) {
        float h2 = envAuroraBase(envRot(c, 0.035), fi, t, base, amp);
        fold = min(abs(h2 - h) / (amp * 0.14), 1.5);
      }

      // 竖直条纹：三个尺度叠加，细尺度权重更大 → 多而细的垂丝。
      // 整层沿方位角缓慢横移（相邻层方向相反，层间有相对运动），同时在原地慢慢生灭；
      // p 的那一项让条纹随高度略微倾斜，避免呆板。
      float ang = (fi - 1.5) * 0.010 * t + (0.012 + 0.006 * fi) * max(p, 0.0);
      // 光丝的边缘顺着高度慢慢摆一点：否则每条光丝都是一条笔直的竖线，放大看像折痕。
      // 摆动量取「水平方向」的噪声（沿整圈连续），与极光下缘用同一套无缝采样。
      float sway = (envNoise(vec2(dot(c, vec2(7.0, 5.0)), p * 0.9 + fi * 5.0 + t * 0.03)) - 0.5)
        * 0.014 * clamp(p + 0.6, 0.0, 2.0);
      vec2 rc = envRot(c, ang + sway);
      vec2 q = rc * (21.0 + 5.0 * fi) + fi * 23.0;
      float r1 = envNoise(q + vec2(t * 0.050, -t * 0.030));
      float r2 = envNoise(q * 2.3 + vec2(-t * 0.040, t * 0.060) + 11.0);
      float r3 = envNoise(q * 4.9 + vec2(-t * 0.030, t * 0.050) + 29.0);
      // 亮丝：smoothstep 把中位值压成暗缝，只剩下清楚的竖丝
      float ray = envRayMask(r1 * 0.40 + r2 * 0.32 + r3 * 0.28);
      // 帘幕本体：只看粗尺度的两个倍频（没有细缝），作为亮丝的下限。
      // 亮丝团里的缝如果全黑，一条 4px 宽、笔直的缝在画面上就是一道划痕（管线的景深只暗不亮，不会把它填掉）；
      // 而粗尺度本来就暗的区域里，稀疏的光丝仍然清楚。不多花一次噪声采样。
      float glow = smoothstep(0.30, 0.75, (r1 * 0.40 + r2 * 0.32) * (1.0 / 0.72));
      ray = max(ray, glow * 0.4);

      // 沿方位角的明暗包络：宽包络决定「哪一段帘幕亮」，中等尺度再拆成几束
      float broad = envFbm2(c * 1.7 + fi * 11.0 + vec2(t * 0.004, -t * 0.003));
      float bundle = envNoise(rc * 6.5 + fi * 5.0 + vec2(-t * 0.010, t * 0.008));
      float env = smoothstep(0.22, 0.78, broad * 0.62 + bundle * 0.38);
      env = (0.12 + 0.88 * env) * (0.55 + 0.45 * hero);

      // 竖直剖面：下缘以下很锐利地熄灭；以上拖出光尾，强条纹拖得更长
      float below = exp(-p * p * 30.0);
      float above = exp(-p * 1.7 / (0.45 + 1.15 * ray));
      float profile = p < 0.0 ? below : above;
      // 下缘的亮边：极光照片里最亮、最清楚的一条线
      float rim = exp(-p * p * 220.0);
      // 光尾上部是蓝紫色，亮度感低，这里补回去，否则顶端看起来是黑的
      float lift = 1.0 + 1.3 * smoothstep(0.3, 1.2, p);
      float k = gain * env * ENV_PEAK[i]
        * (profile * (0.04 + 0.46 * ray) * (1.0 + 0.9 * fold) * lift + rim * (0.10 + 0.38 * ray));

      // 颜色随高度：下缘青绿 → 中部青蓝 → 上部蓝紫；高层的配色整体更靠蓝
      float cp = p + fi * 0.08;
      vec3 col = mix(uGreen, uTeal, r2);
      col = mix(col, uCyan, smoothstep(0.0, 0.45, cp));
      col = mix(col, uBlue, smoothstep(0.40, 1.1, cp));
      col = mix(col, uViolet, smoothstep(1.0, 2.2, cp));
      sum += col * k;
    }
    return sum;
  }

  vec3 envMilkyWay(vec3 d) {
    float dist = dot(d, uMwNormal);            // 到大圆的角距离（弧度）
    float band = exp(-dist * dist * 700.0);    // 半宽约 2.2°
    if (band < 0.01) return vec3(0.0);
    vec2 q = vec2(dot(d, uMwT0), dot(d, uMwT1));
    float along = dot(d, uMwT0);
    float bulge = exp(-pow((along - 0.9) / 0.25, 2.0));             // 靠近升交点的那段更亮更宽
    float clouds = envFbm4(q * 12.0 + 3.0);
    float dust = smoothstep(0.42, 0.70, envFbm3(q * 26.0 + 31.0));
    float lane = exp(-dist * dist * 2200.0) * dust;                 // 中缝的尘埃带
    float k = band * (0.25 + clouds * clouds) * (0.55 + 0.45 * bulge) * (1.0 - 0.85 * lane);
    return mix(uSilver, uWarm, 0.25 + 0.5 * bulge) * k * 0.05;
  }

  void main() {
    vec3 d = normalize(vDir);
    float e = d.y;
    float t = uTime;

    // 1) 垂直渐变：地平线的深蓝按指数向天顶的近黑收敛
    vec3 color = mix(uZenith, uHorizon, exp(-max(e, 0.0) / 0.16));
    // 地平线以下：地面圆盘之外可能露出穹顶，向雾色收敛，避免出现一条亮缝
    color = mix(color, uFog, smoothstep(0.0, -0.09, e));

    if (e > -0.03) {
      vec2 c = d.xz * inversesqrt(max(dot(d.xz, d.xz), 1e-5));
      // 树的后方（-Z）最强，前方收敛到约 0.4
      float gain = mix(0.4, 1.0, smoothstep(0.4, -0.4, d.z));

      // 2) 地平线辉光：很淡的青绿色一圈
      float glow = exp(-pow((e - 0.05) / 0.04, 2.0));
      float glowAz = 0.7 + 0.3 * envNoise(c * 4.0 + 7.0);
      color += mix(uTeal, uGreen, 0.45) * glow * glowAz * (0.012 + 0.022 * gain);

      // 3) 极光帘幕（爆发时整体上浮）
      color += envAurora(c, e, t, gain) * (1.0 + uPulse);

      // 4) 银河
      color += envMilkyWay(d);
    }

    gl_FragColor = vec4(color, 1.0);
  }
`,ha=class{object3D;geometry;material;pulseLevel=0;constructor(e){this.geometry=new u(ia,64,40),this.material=new K({uniforms:{uTime:{value:0},uPulse:{value:0},uLayers:{value:e.auroraLayers},uBaseH:{value:Array(aa).fill(.1)},uAmp:{value:Array(aa).fill(.03)},uScale:{value:Array(aa).fill(.1)},uZenith:{value:new V(Y.spaceZenith)},uHorizon:{value:new V(Y.spaceHorizon).lerp(new V(Y.auroraTeal),.06)},uFog:{value:new V(Y.spaceHorizon).lerp(new V(Y.spaceZenith),.25)},uGreen:{value:new V(Y.auroraGreen)},uTeal:{value:new V(Y.auroraTeal)},uCyan:{value:new V(Y.auroraCyan)},uBlue:{value:new V(Y.auroraBlue)},uViolet:{value:new V(Y.auroraViolet)},uSilver:{value:new V(Y.silverWhite)},uWarm:{value:new V(Y.starWarm)},uMwT0:{value:fa.t0},uMwT1:{value:fa.t1},uMwNormal:{value:fa.normal},uBack:{value:new y(0,0,-1)}},vertexShader:pa,fragmentShader:ma,side:1,depthWrite:!1}),this.object3D=new Oe(this.geometry,this.material),this.object3D.renderOrder=-1e3,this.object3D.frustumCulled=!1,this.object3D.matrixAutoUpdate=!1,this.setQuality(e)}update(e,t){let n=this.material.uniforms;n.uTime.value=t,this.pulseLevel=this.pulseLevel>4e-4?tt(this.pulseLevel,0,3.2,e):0,n.uPulse.value=this.pulseLevel}pulse(e){this.pulseLevel=Math.max(this.pulseLevel,.3*G(e))}setQuality(e){let t=this.material.uniforms;t.uLayers.value=e.auroraLayers;let n=da(e.auroraLayers);for(let e=0;e<aa;e++)t.uBaseH.value[e]=n[e].base,t.uAmp.value[e]=n[e].amp,t.uScale.value[e]=n[e].scale}dispose(){this.geometry.dispose(),this.material.dispose()}},ga=160,_a=6.5,va=-20,ya=`
  varying vec3 vWorld;
  void main() {
    vWorld = (modelMatrix * vec4(position, 1.0)).xyz;
    gl_Position = projectionMatrix * viewMatrix * vec4(vWorld, 1.0);
  }
`,ba=`
  uniform float uTime;
  uniform float uPulse;
  uniform vec3 uSnow;
  uniform vec3 uIce;
  uniform vec3 uTeal;
  uniform vec3 uGreen;
  uniform vec3 uHorizon;
  uniform vec3 uZenith;
  uniform vec3 uFog;
  // 最低一层极光的 (基准高度, 波幅, 尺度高度)：与天空保持一致，倒影才对得上
  uniform vec3 uAuroraLayer0;
  varying vec3 vWorld;

  ${ca}
  ${la}

  // 地平线附近的天空色，只供地面反射采样：渐变 + 辉光 + 最低一层极光的模糊像。
  // 粗糙的冰面会把像摊开，所以极光只取大尺度的下缘、剖面放宽两倍多，不画细条纹。
  vec3 envSkyReflection(vec3 dir, float t) {
    float e = max(dir.y, 0.0);
    vec3 c = mix(uZenith, uHorizon, exp(-e / 0.16));
    vec2 h = dir.xz * inversesqrt(max(dot(dir.xz, dir.xz), 1e-5));
    float gain = mix(0.4, 1.0, smoothstep(0.4, -0.4, dir.z));
    c += mix(uTeal, uGreen, 0.45) * exp(-pow((dir.y - 0.05) / 0.05, 2.0)) * (0.010 + 0.016 * gain);
    float base = envAuroraBase(h, 0.0, t, uAuroraLayer0.x, uAuroraLayer0.y);
    float p = (dir.y - base) / (uAuroraLayer0.z * 2.4);
    float body = p < 0.0 ? exp(-p * p * 26.0) : exp(-p * 1.6);
    c += mix(uGreen, uTeal, 0.5) * body * 0.14 * gain;
    return c;
  }

  void main() {
    vec2 xz = vWorld.xz;
    float r = length(xz);
    vec3 V = normalize(cameraPosition - vWorld);
    float grazing = 1.0 - clamp(V.y, 0.0, 1.0);

    // ---- 雪丘的柔和明暗：对一张低频高度场做有限差分求坡度 ----
    float d0 = envFbm3(xz * 0.075);
    float dX = envFbm3(xz * 0.075 + vec2(0.09, 0.0));
    float dZ = envFbm3(xz * 0.075 + vec2(0.0, 0.09));
    vec2 slope = vec2(dX - d0, dZ - d0) * 9.0;
    vec3 L = normalize(vec3(-0.15, 0.55, -0.82));
    float ndl = clamp(dot(normalize(vec3(-slope.x, 1.0, -slope.y)), L), 0.0, 1.0);
    float shading = 0.45 + 1.1 * ndl;
    float grain = envNoise(xz * 2.3);
    float broad = envFbm2(xz * 0.02 + 9.0);
    // 风吹出来的雪堆：中等尺度的明暗斑，俯视时地面不至于是一张平涂的色块
    float drifts = envFbm3(xz * 0.5 + 23.0);

    // ---- 冰面：树下一片光滑的冰，向外被噪声打碎地过渡成雪原 ----
    float iceMask = max(smoothstep(14.0, 6.0, r), smoothstep(0.6, 0.76, envFbm3(xz * 0.045 + 41.0)) * 0.7);

    // 雪原是深蓝底色带柔和的坡向明暗与细颗粒；冰面的漫反射压得很低，亮度让给镜面——
    // 这样树的倒影（由粒子树模块以镜像点云画出）落在近黑的冰上才够醒目
    vec3 color = uSnow * (0.85 + 0.3 * broad) * (0.88 + 0.24 * drifts) * shading * (0.84 + 0.32 * grain);
    color *= 1.0 - 0.72 * iceMask;

    // ---- 天空与极光的微弱倒影：只有掠射角才明显 ----
    vec3 R = vec3(-V.x, V.y, -V.z);
    float g2 = grazing * grazing;
    float fresnel = 0.03 + 0.97 * g2 * g2 * grazing;
    color += envSkyReflection(R, uTime) * fresnel * mix(0.08, 0.36, iceMask);

    // ---- 树下光池：淡暖金光晕（与地面金色环带同色系），峰值远低于 Bloom 阈值 ----
    float pool = exp(-pow(r / ${_a.toFixed(1)}, 2.2));
    float breathe = 0.9 + 0.1 * envNoise(xz * 0.35 + vec2(uTime * 0.03, -uTime * 0.02));
    color += (uIce * 0.1 + vec3(1.0, 0.72, 0.38) * 0.05 * pool) * pool * breathe * (1.0 + 1.6 * uPulse);

    // ---- 雪面微闪：每个格子掷一次骰子，约 6% 的格子会闪，其余永远不闪 ----
    // 亮点做成约 3px 的高斯（而不是亚像素的尖点）：管线的景深会把远景柔化约 3.7px，
    // 自带柔化的光点柔化前后形状一致，不会在周围留下一圈圆形折痕。
    // 峰值封顶在 0.38（线性亮度）：远低于 Bloom 阈值 0.80，微闪只是雪面的细节，不该抢戏。
    // 树下 3 以内不闪（留给树的倒影）；远处格子不足一个像素时淡出，免得变成闪烁的噪点。
    // 掠射角下地面沿视线方向被透视压扁，亮点会被拉成横线：沿视线方向的距离按 sqrt(1/V.y) 补偿一半
    // （全部补偿会让亮点跨出格子、被格边切断），太平视时干脆不闪。
    vec2 sc = xz * 2.6;
    vec2 cell = floor(sc);
    float hs = envHash(cell);
    // 亮点放在格子中央一带，给拉长后的光斑留出边距
    vec2 spot = 0.35 + 0.3 * vec2(envHash(cell + 7.1), envHash(cell + 3.7));
    vec2 toCam = xz - cameraPosition.xz;
    toCam *= inversesqrt(max(dot(toCam, toCam), 1e-4));
    vec2 delta = fract(sc) - spot;
    vec2 bent = vec2(dot(delta, toCam) * inversesqrt(max(V.y, 0.05)), dot(delta, vec2(-toCam.y, toCam.x)));
    float d = length(bent);
    float flash = pow(max(sin(uTime * (1.2 + 2.6 * hs) + hs * 43.0), 0.0), 8.0);
    float sparkle = exp(-d * d * 36.0) * smoothstep(0.94, 0.995, hs) * flash * 0.38
      * smoothstep(3.0, 7.0, r)
      * smoothstep(0.3, 0.5, V.y)
      * (1.0 - smoothstep(20.0, 45.0, distance(cameraPosition.xz, xz)));
    color += vec3(0.8, 0.9, 1.0) * sparkle;

    // ---- 远处渐隐到地平线雾色 ----
    color = mix(color, uFog, smoothstep(60.0, 150.0, r));

    gl_FragColor = vec4(color, 1.0);
  }
`,xa=class{renderOrder=va;object3D;geometry;material;pulseLevel=0;constructor(e){this.geometry=new l(ga,128),this.geometry.rotateX(-Math.PI/2),this.material=new K({uniforms:{uTime:{value:0},uPulse:{value:0},uSnow:{value:new V(Y.ground).multiplyScalar(2).lerp(new V(Y.iceBlue),.03)},uIce:{value:new V(Y.iceBlue)},uTeal:{value:new V(Y.auroraTeal)},uGreen:{value:new V(Y.auroraGreen)},uHorizon:{value:new V(Y.spaceHorizon).lerp(new V(Y.auroraTeal),.06)},uZenith:{value:new V(Y.spaceZenith)},uFog:{value:new V(Y.spaceHorizon).lerp(new V(Y.spaceZenith),.25)},uAuroraLayer0:{value:new y(.085,.029,.0955)}},vertexShader:ya,fragmentShader:ba,transparent:!0,depthWrite:!1,depthTest:!0}),this.object3D=new Oe(this.geometry,this.material),this.object3D.renderOrder=this.renderOrder,this.object3D.frustumCulled=!1,this.setQuality(e)}update(e,t){let n=this.material.uniforms;n.uTime.value=t,this.pulseLevel=this.pulseLevel>4e-4?tt(this.pulseLevel,0,3.6,e):0,n.uPulse.value=this.pulseLevel}pulse(e){this.pulseLevel=Math.max(this.pulseLevel,G(e))}setQuality(e){let t=da(e.auroraLayers)[0];this.material.uniforms.uAuroraLayer0.value.set(t.base,t.amp,t.scale)}dispose(){this.geometry.dispose(),this.material.dispose()}},Sa={charge:.55,hold:.12,flight:2.6,regather:1.4},Ca=Sa.charge+Sa.hold+Sa.flight+Sa.regather,wa=`
  const float BURST_CHARGE = ${Sa.charge.toFixed(3)};
  const float BURST_HOLD = ${Sa.hold.toFixed(3)};
  const float BURST_FLIGHT = ${Sa.flight.toFixed(3)};
  const float BURST_REGATHER = ${Sa.regather.toFixed(3)};
  const float BURST_TOTAL = BURST_CHARGE + BURST_HOLD + BURST_FLIGHT + BURST_REGATHER;
  const float BURST_LIFTOFF = BURST_CHARGE + BURST_HOLD;
  const float BURST_RECALL = BURST_LIFTOFF + BURST_FLIGHT;

  // t < 0 表示没有爆发
  float burstCharge(float t) { return t < 0.0 ? 0.0 : clamp(t / BURST_CHARGE, 0.0, 1.0); }
  float burstFlight(float t) { return t < BURST_LIFTOFF ? 0.0 : clamp((t - BURST_LIFTOFF) / BURST_FLIGHT, 0.0, 1.0); }
  float burstRecall(float t) { return t < BURST_RECALL ? 0.0 : clamp((t - BURST_RECALL) / BURST_REGATHER, 0.0, 1.0); }
  // 爆发开始瞬间的闪光强度（0..1，在 hold 结束时最大，随后快速衰减）
  float burstFlash(float t) {
    if (t < BURST_CHARGE) return 0.0;
    return exp(-(t - BURST_CHARGE) * 9.0);
  }
`,Ta=`
  varying vec2 vP;
  void main() {
    vP = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ea=`
  uniform float uTime;
  uniform float uReveal;
  uniform float uShock;
  uniform float uFlash;
  uniform float uStrength;
  varying vec2 vP;

  void main() {
    float r = length(vP);
    float a = atan(vP.y, vP.x);
    vec3 c = vec3(0.0);

    // 六层同心光环：各有不同速度、不同方向的亮弧与流动刻度。
    // 金色系（参考图：由内到外的金色粒子环带），环上叠一层沿圆周的「颗粒」调制，
    // 让环读起来是无数金色小点串成的，而不是光滑的霓虹管。
    for (int i = 0; i < 6; i++) {
      float fi = float(i);
      float local = clamp((uReveal - fi * 0.11) / 0.3, 0.0, 1.0);
      if (local <= 0.0) continue;
      float baseR = 3.3 + fi * 0.8;
      float R = baseR * mix(0.25, 1.0, 1.0 - pow(1.0 - local, 3.0));
      float w = 0.085 - fi * 0.007;
      float ring = smoothstep(w, 0.0, abs(r - R));
      float dir = mod(fi, 2.0) < 1.0 ? 1.0 : -1.0;
      float arcs = pow(max(0.0, cos(a * (2.0 + mod(fi, 3.0)) - uTime * (0.35 + fi * 0.08) * dir * 6.2831853)), 48.0);
      float ticks = smoothstep(0.72, 1.0, sin(a * (30.0 + fi * 9.0) + uTime * 0.5 * dir));
      // 沿圆周的高频颗粒：密而细碎，随时间缓慢流动，像环带上的金色沙粒
      float beads = 0.55 + 0.45 * pow(0.5 + 0.5 * sin(a * (90.0 + fi * 34.0) + uTime * 0.9 * dir), 1.6);
      float fade = 1.0 - smoothstep(7.6, 10.5, r);
      vec3 tint = mix(vec3(1.0, 0.8, 0.42), vec3(1.0, 0.62, 0.22), mod(fi, 2.0));
      c += tint * ring * (0.2 + arcs * 1.5 + ticks * 0.28) * beads * local * fade;
    }

    // 树下的淡光晕（暖金，与环带同色系）
    c += vec3(1.0, 0.72, 0.38) * exp(-r * 0.85) * 0.12 * uReveal;

    // 爆发冲击波：一圈从中心扩散到外围并衰减（暖白金色）
    if (uShock > 0.0 && uShock < 1.0) {
      float R = uShock * 9.5;
      float w = 0.5 * (1.0 - uShock) + 0.04;
      float wave = smoothstep(w, 0.0, abs(r - R));
      c += vec3(1.0, 0.85, 0.58) * wave * pow(1.0 - uShock, 1.6) * 2.6 * uStrength;
    }

    c *= 1.0 + uFlash * 1.4;
    gl_FragColor = vec4(c, 1.0);
  }
`,Da=class{object3D=new he;mesh;uniforms;revealTarget=1;time=-1;strength=1;flash=0;constructor(e){this.uniforms={uTime:{value:0},uReveal:{value:1},uShock:{value:-1},uFlash:{value:0},uStrength:{value:1}};let t=new K({uniforms:this.uniforms,vertexShader:Ta,fragmentShader:Ea,transparent:!0,depthWrite:!1,blending:2});this.mesh=new Oe(new c(22,22),t),this.mesh.rotation.x=-Math.PI/2,this.mesh.position.y=.02,this.mesh.renderOrder=3,this.mesh.frustumCulled=!1,this.object3D.add(this.mesh)}get burstTime(){return this.time}setReveal(e){this.revealTarget=G(e)}burst(e,t=1){this.time=0,this.strength=t}pulse(e){this.flash=Math.max(this.flash,e)}update(e,t){this.time>=0&&(this.time+=e,this.time>3&&(this.time=-1)),this.flash*=Math.exp(-4.5*e);let n=Sa.charge+Sa.hold,r=this.time-n;this.uniforms.uTime.value=t,this.uniforms.uReveal.value=this.revealTarget<=0?0:tt(this.uniforms.uReveal.value,this.revealTarget,7,e),this.uniforms.uShock.value=r>=0&&r<1.3?r/1.3:-1,this.uniforms.uFlash.value=this.flash,this.uniforms.uStrength.value=this.strength}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Oa=1024,ka=10,Aa=.3,ja=new y(0,0,-1),Ma=Math.PI/2,Na=[{seed:2046556,ridgeRadius:140,footRadius:128.5,minHeight:5,maxHeight:20,summits:[{azimuth:-Ma-.26,height:.94,width:.075},{azimuth:-Ma+.3,height:.82,width:.062}],ribCycles:[14,31,67],haze:.26,snowLine:.74,snowAmount:.6},{seed:8072593,ridgeRadius:104,footRadius:95.5,minHeight:2.5,maxHeight:11,summits:[{azimuth:-Ma-.91,height:.92,width:.08},{azimuth:-Ma+1.05,height:.84,width:.07}],ribCycles:[16,37,79],haze:.08,snowLine:.8,snowAmount:.42}];function Pa(e,t){let n=new Float32Array(t);for(let r=0;r<t;r++)n[r]=e();return e=>{let r=(e/R*t%t+t)%t,i=Math.floor(r),a=r-i,o=a*a*(3-2*a);return n[i]*(1-o)+n[(i+1)%t]*o}}function Fa(e,t){return((e-t+Math.PI)%R+R)%R-Math.PI}function Ia(e){let t=Ve(e.seed),n=Pa(t,3),r=e.ribCycles.map(e=>Pa(t,e)),i=Pa(t,191),a=new Float32Array(Oa);for(let t=0;t<Oa;t++){let o=t/Oa*R,s=be(.15,.85,n(o)),c=0,l=1,u=0;for(let e of r)c+=(1-Math.abs(e(o)*2-1))*l,u+=l,l*=.55;let d=.08+.72*(.3+.7*s)*(c/u)**1.15;for(let t of e.summits){let e=Math.abs(Fa(o,t.azimuth))/t.width,n=.78+c/u*.22;d=Math.max(d,t.height*Math.exp(-(e**1.35))*n)}a[t]=e.minHeight+(e.maxHeight-e.minHeight)*G(d+(i(o)-.5)*.035*s)}return a}function La(e){let t=Ia(e),n=Ve(e.seed^0x9e3779b9),r=Pa(n,37),i=Pa(n,89),a=Pa(n,53),s=Oa*ka,c=new Float32Array(s*3),l=new Float32Array(s*2),u=new Float32Array(s),d=e.ridgeRadius-e.footRadius;for(let n=0;n<Oa;n++){let o=n/Oa*R,s=Math.cos(o),f=Math.sin(o),p=t[n];for(let t=0;t<ka;t++){let m=t/9,h=m*(1-m)*4,g=o+(m-.5)*.03,_=(r(g)-.5)*1.6+(i(g)-.5)*.6,v=e.footRadius+d*m-_*h*1.6,y=m**1.45,b=p*y+(a(g)-.5)*h*.5,x=n*ka+t;c[x*3]=s*v,c[x*3+1]=Aa+b,c[x*3+2]=f*v,l[x*2]=o*e.ridgeRadius,l[x*2+1]=b,u[x]=y}}let f=[];for(let e=0;e<Oa;e++){let t=(e+1)%Oa;for(let n=0;n<9;n++){let r=e*ka+n,i=t*ka+n,a=r+1,o=i+1;f.push(r,i,o,r,o,a)}}let p=new dt;return p.setAttribute(`position`,new o(c,3)),p.setAttribute(`aUv`,new o(l,2)),p.setAttribute(`aH`,new o(u,1)),p.setIndex(f),p.computeVertexNormals(),p}var Ra=`
  attribute vec2 aUv;
  attribute float aH;
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying float vH;

  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vUv = aUv;
    vH = aH;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,za=`
  uniform vec3 uBody;
  uniform vec3 uRim;
  uniform vec3 uFog;
  uniform vec3 uAurora;
  uniform vec3 uBack;
  uniform float uHaze;
  uniform float uSnowLine;
  uniform float uSnowAmount;
  varying vec3 vWorld;
  varying vec3 vNormal;
  varying vec2 vUv;
  varying float vH;

  ${ca}

  void main() {
    vec2 radial = vWorld.xz * inversesqrt(max(dot(vWorld.xz, vWorld.xz), 1e-4));
    vec3 n = normalize(vNormal);
    // 只画朝向场内（相机一侧）的面：法线朝外就翻回来
    if (dot(n.xz, radial) > 0.0) n = -n;

    // 伪光照：朝上的面接到更多来自极光与天顶的冷光。只做温和的明暗，
    // 法线来自坡面的凹凸，对比太强会在坡面上留下像「眼睛」一样的暗斑
    float up = clamp(n.y * 2.0, 0.0, 1.0);
    // 纹理噪声在展开的坡面上各向同性（不在坡向上拉长）：拉长的沟槽会在峰顶变成划痕
    float folds = envFbm2(vUv * 0.45);
    float grain = envNoise(vUv * 3.1);
    // 山体：越靠山脊越亮（高处接到更多天光）
    float lift = 0.4 + 2.0 * pow(vH, 1.25);
    vec3 color = uBody * lift * (0.82 + 0.36 * up) * (0.8 + 0.3 * folds) * (0.88 + 0.24 * grain);

    // 雪线：上部积雪，下缘被噪声打碎
    float sn = envNoise(vUv * 0.7) * 0.6 + envNoise(vUv * 2.3) * 0.4;
    float line = uSnowLine - (sn - 0.5) * 0.3;
    float snow = smoothstep(line - 0.07, line + 0.1, vH);
    color = mix(color, uRim, snow * uSnowAmount * (0.75 + 0.25 * up));

    // 山脚向地平线雾色渐隐，再叠整圈的空气透视（远圈更雾 → 与近圈分出层次）
    float fog = smoothstep(0.55, 0.08, vH);
    color = mix(color, uFog, fog);
    color = mix(color, uFog, uHaze);

    // 山脊背后的极光把峰顶勾出一线冷光（正后方最明显）
    float back = clamp(dot(radial, uBack.xz), 0.0, 1.0);
    color += uAurora * smoothstep(0.955, 1.0, vH) * (0.3 + 0.7 * back) * 0.06;

    gl_FragColor = vec4(color, 1.0);
  }
`,Ba=class{object3D;geometries=[];materials=[];constructor(e){this.object3D=new he,this.object3D.name=`mountains`;for(let e of Na){let t=La(e),n=new K({uniforms:{uBody:{value:new V(Y.mountain)},uRim:{value:new V(Y.mountainRim).lerp(new V(Y.auroraTeal),.18)},uFog:{value:new V(Y.spaceHorizon).lerp(new V(Y.spaceZenith),.25)},uAurora:{value:new V(Y.auroraTeal).lerp(new V(Y.auroraGreen),.4)},uBack:{value:ja},uHaze:{value:e.haze},uSnowLine:{value:e.snowLine},uSnowAmount:{value:e.snowAmount}},vertexShader:Ra,fragmentShader:za,side:2}),r=new Oe(t,n);r.frustumCulled=!1,this.object3D.add(r),this.geometries.push(t),this.materials.push(n)}}update(e,t){}setQuality(e){}dispose(){for(let e of this.geometries)e.dispose();for(let e of this.materials)e.dispose();this.geometries.length=0,this.materials.length=0}},Va=class{object3D=new he;count;positions;colors;geometry;material;lines;start=new y;dir=new y;head=new y;rng=Ve(20261225);state=[];constructor(e){this.count=e.tier===`low`?4:7,this.positions=new Float32Array(this.count*2*3),this.colors=new Float32Array(this.count*2*3);for(let e=0;e<this.count;e++)this.state.push({age:0,duration:1,delay:1.5+this.rng()*7.5,speed:0,trail:0});this.geometry=new dt,this.geometry.setAttribute(`position`,new o(this.positions,3)),this.geometry.setAttribute(`color`,new o(this.colors,3)),this.material=new Ge({vertexColors:!0,blending:2,transparent:!0,depthWrite:!1}),this.lines=new et(this.geometry,this.material),this.lines.frustumCulled=!1,this.lines.renderOrder=4,this.object3D.add(this.lines)}respawn(e){let t=this.rng,n=t()*R,r=24+t()*18;this.start.set(Math.cos(n)*r,14+t()*10,Math.sin(n)*r);let i=Math.atan2(-this.start.z,-this.start.x),a=(t()-.5)*1.1;this.dir.set(Math.cos(i+a)*(.25+t()*.3),-(.5+t()*.25),Math.sin(i+a)*(.25+t()*.3)).normalize();let o=this.state[e];o.age=0,o.duration=.9+t()*.7,o.speed=26+t()*14,o.trail=3.5+t()*2.5,o.delay=0}update(e,t){for(let t=0;t<this.count;t++){let n=this.state[t],r=t*6;if(n.delay>0){if(n.delay-=e,n.delay>0){this.colors[r]=this.colors[r+1]=this.colors[r+2]=0,this.colors[r+3]=this.colors[r+4]=this.colors[r+5]=0;continue}this.respawn(t)}n.age+=e;let i=n.age/n.duration;if(i>=1){n.delay=3+this.rng()*8,this.colors[r]=this.colors[r+1]=this.colors[r+2]=0,this.colors[r+3]=this.colors[r+4]=this.colors[r+5]=0;continue}let a=Math.min(1,n.age/.18),o=1-Math.max(0,(i-.6)/.4),s=a*o*o;this.head.copy(this.start).addScaledVector(this.dir,n.speed*n.age),this.positions[r]=this.head.x,this.positions[r+1]=this.head.y,this.positions[r+2]=this.head.z,this.positions[r+3]=this.head.x-this.dir.x*n.trail,this.positions[r+4]=this.head.y-this.dir.y*n.trail,this.positions[r+5]=this.head.z-this.dir.z*n.trail,this.colors[r]=+s,this.colors[r+1]=.94*s,this.colors[r+2]=.82*s,this.colors[r+3]=.9*s*.1,this.colors[r+4]=.8*s*.1,this.colors[r+5]=.62*s*.1}this.geometry.attributes.position.needsUpdate=!0,this.geometry.attributes.color.needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}},Ha=22,Ua=18,Wa=900,Ga=`
  attribute vec4 aSeed;    // x 随机相位  y 速度与尺寸的公共因子  z 摆动频率  w 摆动相位
  attribute float aSize;
  uniform float uTime;
  uniform float uViewportHeight;
  uniform vec3 uIce;
  uniform vec3 uWhite;
  uniform float uBrightness;
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSigma;    // 高斯 σ 占精灵半宽的比例

  void main() {
    float t = uTime;
    float speed = mix(0.3, 0.9, aSeed.y);
    // 连续的下落相位（可为负；fract 对负数同样正确）
    float cycle = (position.y - t * speed) / ${Ua.toFixed(1)};
    float fall = fract(cycle);
    float y = fall * ${Ua.toFixed(1)};

    // 落程内的摇摆：频率取 cycle 的整数倍 → 从底部回到顶部时位移连续
    float ph = cycle * 6.2831853 + aSeed.w * 6.2831853;
    float driftX = sin(ph) * 0.5 + sin(ph * 2.0 + aSeed.x * 6.2831853) * 0.16;
    float driftZ = cos(ph * 2.0 + aSeed.x * 6.2831853) * 0.32;

    // 更快的轻摆：只与时间有关，与循环无关
    float swayX = sin(t * (0.45 + aSeed.z * 0.8) + aSeed.w * 6.2831853) * 0.14
                + sin(t * (1.1 + aSeed.z * 1.3) + aSeed.x * 6.2831853) * 0.05;
    float swayZ = cos(t * (0.38 + aSeed.z * 0.7) + aSeed.x * 6.2831853) * 0.13;

    // 缓慢变向的横风：方向绕着圈慢慢转，落得越久漂得越远
    vec2 windDir = vec2(cos(t * 0.05 + 1.0), sin(t * 0.043 + 0.3));
    float windStrength = 2.0 + 0.8 * sin(t * 0.07 + 0.4);
    vec2 wind = windDir * fall * windStrength;

    vec3 p = vec3(position.x + driftX + swayX + wind.x, y, position.z + driftZ + swayZ + wind.y);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float dist = max(-mv.z, 0.05);

    // 世界尺寸 → 视口像素：用投影矩阵的纵轴尺度，竖屏放大视场时仍然正确
    float size = mix(0.02, 0.06, aSize);
    float px = size * uViewportHeight * 0.5 * projectionMatrix[1][1] / dist;
    // 近处的大颗用自己的尺寸（略模糊的大圆点），远处的小颗不小于 MIN_SIGMA
    float sigma = max(px * 0.3, ${2.6.toFixed(1)});
    float sprite = min(max(px, sigma * 6.0), ${30 .toFixed(1)});
    gl_PointSize = max(sprite, 1.0);
    vSigma = sigma / sprite;

    // 顶部淡入、落地前淡出；离镜头太近的雪片会占满画面，尽早淡出；
    // 远处的雪片在透视下全都挤到地平线附近，密密地排成一条点带，所以离镜头远了也淡出
    float edge = smoothstep(0.0, 1.4, y) * (1.0 - smoothstep(${Ua.toFixed(1)} - 2.2, ${Ua.toFixed(1)}, y));
    vAlpha = edge * smoothstep(3.0, 8.0, dist) * (1.0 - smoothstep(24.0, 34.0, dist));
    // 淡白偏蓝；大片略亮一点
    vColor = mix(uIce, uWhite, 0.35 + 0.65 * aSeed.x) * uBrightness * (0.6 + 0.8 * aSize);
    gl_Position = projectionMatrix * mv;
  }
`,Ka=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vSigma;

  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float r2 = dot(q, q) * 4.0;
    // 高斯圆点；末端再用一段平滑窗口收掉，精灵边界处不可见
    float a = exp(-r2 / (8.0 * vSigma * vSigma)) * (1.0 - smoothstep(0.55, 1.0, r2));
    gl_FragColor = vec4(vColor, a * vAlpha);
  }
`;function qa(e){let t=Ve(20976),n=new Float32Array(e*3),r=new Float32Array(e*4),i=new Float32Array(e);for(let a=0;a<e;a++){let e=Ha*Math.sqrt(t()),o=t()*R;n[a*3]=Math.cos(o)*e,n[a*3+1]=t()*Ua,n[a*3+2]=Math.sin(o)*e;let s=t();r[a*4]=t(),r[a*4+1]=s,r[a*4+2]=t(),r[a*4+3]=t(),i[a]=G(s*.55+t()*.5)}let a=new dt;return a.setAttribute(`position`,new o(n,3)),a.setAttribute(`aSeed`,new o(r,4)),a.setAttribute(`aSize`,new o(i,1)),a}var Ja=class{object3D;material;geometry;count;constructor(e){this.material=new K({uniforms:{uTime:{value:0},uViewportHeight:{value:Wa*Math.min(1.75,window.devicePixelRatio||1)},uIce:{value:new V(Y.iceBlue)},uWhite:{value:new V(Y.silverWhite)},uBrightness:{value:.16}},vertexShader:Ga,fragmentShader:Ka,transparent:!0,depthWrite:!1,depthTest:!0,blending:2}),this.count=e.snow,this.geometry=qa(this.count),this.object3D=new P(this.geometry,this.material),this.object3D.frustumCulled=!1}update(e,t){this.material.uniforms.uTime.value=t}resize(e,t,n){this.material.uniforms.uViewportHeight.value=Math.max(1,t*n)}setQuality(e){e.snow!==this.count&&(this.count=e.snow,this.geometry.dispose(),this.geometry=qa(this.count),this.object3D.geometry=this.geometry)}dispose(){this.geometry.dispose(),this.material.dispose()}},Ya=380,Xa=900,Za=-30,Qa=.006,$a=.003,eo=14,to=20,no=48,ro=.75,io=1.7,ao=1.9,oo=`
  attribute float aSize;
  attribute vec3 aColor;
  attribute vec4 aTwinkle;   // x 频率(Hz)  y 相位  z 幅度  w 第二分量相位
  attribute float aKind;     // 0 圆点  1 带衍射尖
  uniform float uTime;
  uniform float uViewportHeight;
  uniform float uIntensity;
  varying vec3 vColor;
  varying float vKind;

  void main() {
    // 两个不成整数比的频率叠加，闪烁不至于像规则的心跳
    float w1 = sin(uTime * aTwinkle.x * 6.2831853 + aTwinkle.y);
    float w2 = sin(uTime * (aTwinkle.x * 2.37 + 0.7) * 6.2831853 + aTwinkle.w * 6.2831853);
    float tw = 1.0 - aTwinkle.z * (0.22 + 0.17 * w1 + 0.11 * w2);
    // 大小只随亮度小幅变化：闪烁主要体现为明暗，而不是忽大忽小
    gl_PointSize = aSize * (0.9 + 0.1 * tw) * uViewportHeight / ${Xa.toFixed(1)};
    vColor = aColor * tw * uIntensity;
    vKind = aKind;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,so=`
  varying vec3 vColor;
  varying float vKind;

  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float r2 = dot(q, q) * 4.0;                 // 0 圆心 → 1 外缘
    float light;
    if (vKind > 0.5) {
      // 亮星：宽光晕（本身就跟柔化核同尺度）+ 紧致的核心 + 四条细长的衍射尖（到精灵边缘平滑收尾）
      float halo = exp(-r2 * 13.6);
      float core = exp(-r2 * 112.5);
      float ax = exp(-abs(q.x) * 36.9) * pow(max(0.0, 1.0 - abs(q.y) * 2.0), 1.5);
      float ay = exp(-abs(q.y) * 36.9) * pow(max(0.0, 1.0 - abs(q.x) * 2.0), 1.5);
      light = halo * ${ro.toFixed(2)} + core * ${io.toFixed(2)} + (ax + ay) * ${ao.toFixed(2)};
    } else {
      light = exp(-r2 * 4.88) * (1.0 - smoothstep(0.7, 1.0, r2));
    }
    gl_FragColor = vec4(vColor * light, 1.0);
  }
`,co=new V(Y.silverWhite).lerp(new V(Y.iceBlue),.6),lo=new V(Y.silverWhite).lerp(new V(Y.starWarm),.12),uo=new V(Y.starWarm);function fo(e){let t=Ve(22434),n=new Float32Array(e*3),r=new Float32Array(e*3),i=new Float32Array(e),a=new Float32Array(e*4),o=new Float32Array(e),{t0:s,t1:c,normal:l}=fa,u=new V,d=(1-Math.min(.5,Math.max(eo/Math.max(1,e),$a)))**2.4;for(let f=0;f<e;f++){let e=t(),p,m,h;if(e<.46){let e=Qa+t()*.994,n=t()*R,r=Math.sqrt(Math.max(0,1-e*e));p=r*Math.cos(n),m=e,h=r*Math.sin(n)}else if(e<.82){let e=Qa+t()*.33,n=t()*R,r=Math.sqrt(Math.max(0,1-e*e));p=r*Math.cos(n),m=e,h=r*Math.sin(n)}else{let e=t()*R,n=L(t)*.075,r=Math.cos(e)*Math.cos(n),i=Math.sin(e)*Math.cos(n),a=Math.sin(n);p=r*s.x+i*c.x+a*l.x,m=Math.abs(r*s.y+i*c.y+a*l.y)+Qa,h=r*s.z+i*c.z+a*l.z;let o=1/Math.hypot(p,m,h);p*=o,m*=o,h*=o}n[f*3]=p*Ya,n[f*3+1]=m*Ya,n[f*3+2]=h*Ya;let g=t()**2.4,_;if(g>d){let e=(g-d)/Math.max(1e-4,1-d);i[f]=no*(.85+.15*e),o[f]=1,_=.75+.25*e}else i[f]=to,o[f]=0,_=.015+.5*g**2.4;let v=t();v<.3?u.copy(co):v<.75?u.copy(lo):u.copy(uo),r[f*3]=u.r*_,r[f*3+1]=u.g*_,r[f*3+2]=u.b*_,a[f*4]=.8+3.2*t(),a[f*4+1]=t()*R,a[f*4+2]=o[f]>.5?.08+.08*t():.16+.5*(1-g)**.7*t(),a[f*4+3]=t()}return{positions:n,colors:r,sizes:i,twinkle:a,kinds:o}}function po(e){let t=new dt;return t.setAttribute(`position`,new o(e.positions,3)),t.setAttribute(`aColor`,new o(e.colors,3)),t.setAttribute(`aSize`,new o(e.sizes,1)),t.setAttribute(`aTwinkle`,new o(e.twinkle,4)),t.setAttribute(`aKind`,new o(e.kinds,1)),t}var mo=class{object3D;material;geometry;count;constructor(e){this.material=new K({uniforms:{uTime:{value:0},uViewportHeight:{value:Xa*Math.min(1.75,window.devicePixelRatio||1)},uIntensity:{value:1}},vertexShader:oo,fragmentShader:so,transparent:!0,depthWrite:!1,depthTest:!0,blending:2}),this.count=e.stars,this.geometry=po(fo(this.count)),this.object3D=new P(this.geometry,this.material),this.object3D.renderOrder=Za,this.object3D.frustumCulled=!1}update(e,t){this.material.uniforms.uTime.value=t}resize(e,t,n){this.material.uniforms.uViewportHeight.value=Math.max(1,t*n)}setQuality(e){e.stars!==this.count&&(this.count=e.stars,this.geometry.dispose(),this.geometry=po(fo(this.count)),this.object3D.geometry=this.geometry)}setIntensity(e){this.material.uniforms.uIntensity.value=G(e)}dispose(){this.geometry.dispose(),this.material.dispose()}},X={baseY:.75,topY:7,baseRadius:3,tiers:9,trunkHeight:.95,trunkRadius:.2,starY:7.5},ho=new y(0,3.7,0),go=e=>qe(X.baseY,X.topY,G(e));function _o(e){let t=G(e);return X.baseRadius*(1-t)**.92+.06}function vo(e){let t=Math.min(X.tiers-1,Math.max(0,Math.floor(G(e)*X.tiers)));return[t/X.tiers,(t+1)/X.tiers]}function yo(e,t,n,r=new y){let[i,a]=vo((e+.5)/X.tiers),o=G(n),s=_o(i)*o,c=qe(go(a),go(i),o**2.1);return r.set(Math.cos(t)*s,c,Math.sin(t)*s)}var bo=5.5,xo=[.1,.17,.24],So=.56,Co=e=>e/3*R;function wo(e,t){return G((t-xo[e%3])/So)}function To(e,t,n=new y){let r=G(t),i=_o(r)*.97+.14,a=Co(e)+R*bo*r;return n.set(Math.cos(a)*i,go(r),Math.sin(a)*i)}var Eo={genesis:[0,.08],streak:[.07,.1],strands:[.1,.8],starIgnite:[.8,.9],ornaments:[.82,.98],rings:[.86,1]},Do=e=>e.toFixed(5),Oo=`
  const float TAU_G = 6.28318530718;
  const float TREE_BASE_Y = ${Do(X.baseY)};
  const float TREE_TOP_Y = ${Do(X.topY)};
  const float TREE_BASE_R = ${Do(X.baseRadius)};
  const float SPIRAL_TURNS_G = ${Do(bo)};
  const float STRAND_SPAN_G = ${Do(So)};
  const vec3 STRAND_START_G = vec3(${xo.map(Do).join(`, `)});

  float treeHeightG(float h) {
    return mix(TREE_BASE_Y, TREE_TOP_Y, clamp(h, 0.0, 1.0));
  }

  float envelopeRadiusG(float h) {
    float t = clamp(h, 0.0, 1.0);
    return TREE_BASE_R * pow(1.0 - t, 0.92) + 0.06;
  }

  float strandPhaseG(float strand) {
    return strand / ${Do(3)} * TAU_G;
  }

  vec3 spiralPointG(float strand, float t) {
    float r = envelopeRadiusG(t) * 0.97 + 0.14;
    float phi = strandPhaseG(strand) + TAU_G * SPIRAL_TURNS_G * t;
    return vec3(cos(phi) * r, treeHeightG(t), sin(phi) * r);
  }

  float strandCometTG(float strand, float build) {
    float start = strand < 0.5 ? STRAND_START_G.x : (strand < 1.5 ? STRAND_START_G.y : STRAND_START_G.z);
    return clamp((build - start) / STRAND_SPAN_G, 0.0, 1.0);
  }
`,ko=`
  // centerView 为物体中心在视空间中的位置，corner ∈ [-0.5, 0.5]
  vec4 billboard(vec4 centerView, vec2 corner, float size) {
    centerView.xy += corner * size;
    return projectionMatrix * centerView;
  }
`,Ao=`
  uniform float uSize;
  varying vec2 vUv;
  ${ko}
  void main() {
    vUv = uv;
    vec4 center = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    gl_Position = billboard(center, uv - 0.5, uSize);
  }
`,jo=`
  uniform float uTime;
  uniform float uBurstTime;
  uniform float uGenesis;
  uniform float uStrength;
  varying vec2 vUv;
  ${wa}

  void main() {
    vec2 q = (vUv - 0.5) * 2.0;
    float r = length(q);
    float a = atan(q.y, q.x);
    vec3 c = vec3(0.0);
    float alpha = 0.0;

    // ---- 爆发：聚能球膨胀变亮 + 向内收缩的涡环 + 起爆闪光 ----
    if (uBurstTime >= 0.0) {
      float charge = burstCharge(uBurstTime);
      float radius = 0.1 + 0.42 * charge;
      float glow = exp(-pow(r / max(radius, 0.02), 2.0) * 2.2) * (0.5 + 3.2 * charge * charge);
      // 涡环：半径随聚能收缩，带六个旋转的亮瓣
      float ringR = 0.62 - 0.5 * charge;
      float lobes = 0.55 + 0.45 * sin(a * 6.0 - uTime * 9.0);
      float ring = exp(-pow((r - ringR) / 0.035, 2.0)) * lobes * charge * uStrength;
      c += vec3(0.62, 0.86, 1.0) * glow + vec3(0.45, 0.95, 1.0) * ring * 1.6;
      alpha += glow * 0.8 + ring * 0.9;
      // 起爆闪光
      float flash = burstFlash(uBurstTime);
      c += vec3(1.0, 0.97, 0.9) * flash * (exp(-r * 2.4) * 3.4 + exp(-r * 9.0) * 4.0);
      alpha += flash * (exp(-r * 2.4) + exp(-r * 9.0));
    }

    // ---- 片头：场景中心先出现一颗高亮星 ----
    if (uGenesis > 0.0 && uGenesis < 1.0) {
      float grow = smoothstep(0.0, 0.55, uGenesis);
      float fade = 1.0 - smoothstep(0.8, 1.0, uGenesis);
      float k = grow * fade;
      float core = exp(-r * 17.0);
      vec2 qd = vec2(q.x + q.y, q.y - q.x) * 0.7071;
      float rays = pow(max(0.0, 1.0 - abs(q.x) * 1.2), 5.0) + pow(max(0.0, 1.0 - abs(q.y) * 1.2), 5.0)
                 + 0.5 * (pow(max(0.0, 1.0 - abs(qd.x) * 2.4), 5.0) + pow(max(0.0, 1.0 - abs(qd.y) * 2.4), 5.0));
      rays *= 1.0 - smoothstep(0.1, 1.0, r);
      float twinkle = 0.8 + 0.2 * sin(uTime * 7.0);
      c += (vec3(0.85, 0.95, 1.0) * core * 2.0 + vec3(0.75, 0.9, 1.0) * rays * 0.95 * twinkle) * k;
      alpha += (core * 0.9 + rays * 0.75) * k;
    }

    gl_FragColor = vec4(c, min(alpha, 1.5));
  }
`,Mo=`
  attribute float aS;
  attribute float aW;
  uniform vec3 uStart;
  uniform vec3 uEnd;
  uniform float uWidth;
  varying float vS;
  varying float vW;
  void main() {
    vS = aS;
    vW = aW;
    vec3 s = (modelViewMatrix * vec4(uStart, 1.0)).xyz;
    vec3 e = (modelViewMatrix * vec4(uEnd, 1.0)).xyz;
    // 在视空间里让光束始终以正面朝向相机
    vec3 side = normalize(cross(vec3(0.0, 0.0, 1.0), e - s));
    vec3 p = mix(s, e, aS) + side * aW * uWidth;
    gl_Position = projectionMatrix * vec4(p, 1.0);
  }
`,No=`
  uniform float uHead;
  varying float vS;
  varying float vW;
  void main() {
    if (uHead <= 0.0 || vS > uHead) discard;
    // 头部最亮，拖出一条渐隐的尾迹
    float tail = smoothstep(uHead, uHead - 0.4, vS);
    float head = exp(-(uHead - vS) * 40.0);
    float across = 1.0 - abs(vW);
    vec3 c = vec3(0.6, 0.92, 1.0) * (tail * 0.9 + head * 2.6) * across;
    gl_FragColor = vec4(c, across * (tail + head));
  }
`,Po=class{object3D=new he;core;beam;uniforms;beamUniforms;time=-1;strength=1;genesis=0;constructor(e){this.object3D.position.copy(ho),this.uniforms={uTime:{value:0},uSize:{value:5},uBurstTime:{value:-1},uGenesis:{value:0},uStrength:{value:1}};let t=new K({uniforms:this.uniforms,vertexShader:Ao,fragmentShader:jo,transparent:!0,depthWrite:!1,depthTest:!1,side:2,blending:2});this.core=new Oe(new c(1,1),t),this.core.frustumCulled=!1,this.core.renderOrder=14;let n=new Float32Array(50),r=new Float32Array(50),i=new Float32Array(150),a=[];for(let e=0;e<=24;e++)if(n[e*2]=n[e*2+1]=e/24,r[e*2]=-1,r[e*2+1]=1,e<24){let t=e*2;a.push(t,t+1,t+2,t+1,t+3,t+2)}let s=new dt;s.setAttribute(`position`,new o(i,3)),s.setAttribute(`aS`,new o(n,1)),s.setAttribute(`aW`,new o(r,1)),s.setIndex(a),this.beamUniforms={uStart:{value:new y(0,0,0)},uEnd:{value:To(0,0).sub(ho)},uWidth:{value:.05},uHead:{value:0}};let l=new K({uniforms:this.beamUniforms,vertexShader:Mo,fragmentShader:No,transparent:!0,depthWrite:!1,side:2,blending:2});this.beam=new Oe(s,l),this.beam.frustumCulled=!1,this.beam.renderOrder=14,this.object3D.add(this.core,this.beam),this.object3D.visible=!1}get burstTime(){return this.time}burst(e,t=1){this.time=0,this.strength=t}setGenesis(e){this.genesis=G(e)}update(e,t){this.time>=0&&(this.time+=e,this.time>=1.4&&(this.time=-1)),this.uniforms.uTime.value=t,this.uniforms.uBurstTime.value=this.time,this.uniforms.uStrength.value=this.strength;let n=1+.65*(1-Math.exp(-Math.max(0,this.time-.55)*3));this.uniforms.uSize.value=(this.time>=0?3.4:2.4)*n;let r=this.genesis;this.uniforms.uGenesis.value=r,this.beamUniforms.uHead.value=G((r-.8)/.2),this.beam.visible=r>.8&&r<1,this.core.visible=this.time>=0||r>0&&r<1,this.object3D.visible=this.core.visible||this.beam.visible}dispose(){this.core.geometry.dispose(),this.core.material.dispose(),this.beam.geometry.dispose(),this.beam.material.dispose()}},Fo=600;function Io(e,t){Fo=.5*Math.max(1,e)/Math.tan(t.fov*Math.PI/360)}function Lo(){return Fo}var Ro=28,zo=[{color:Y.ornamentGold,emissive:0xff9a1f,share:.46},{color:Y.ornamentRed,emissive:0xff2d33,share:.3},{color:Y.ornamentIce,emissive:6736127,share:.24}],Bo=`
  attribute float aScale;
  attribute float aReveal;
  attribute vec3 aColor;
  uniform float uViewScale;
  uniform float uFlash;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    float s = max(aReveal, 0.0001);
    gl_PointSize = clamp(aScale * 5.2 * s * uViewScale / -mv.z, 0.0, 120.0);
    vColor = aColor * (0.9 + uFlash * 1.6);
    vAlpha = 0.5 * s;
    gl_Position = projectionMatrix * mv;
  }
`,Vo=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = smoothstep(0.5, 0.0, d);
    gl_FragColor = vec4(vColor * a * a, a * a * vAlpha);
  }
`,Ho=class{object3D=new he;items=[];meshes=[];materials=[];glow;glowReveal;glowUniforms;dummy=new ct;geometry=new u(1,20,14);revealTarget=1;presence=1;presenceTarget=1;flash=0;constructor(t){let n=Ve(7123),r=[0,0,0];for(let e=0;e<Ro;e++){let e=n()**1.35,t=yo(Math.min(X.tiers-1,Math.floor(e*X.tiers)),n()*Math.PI*2,.7+n()*.22);t.y-=.11+n()*.07;let i=n(),a=0,o=0;for(let e=0;e<zo.length;e++)if(o+=zo[e].share,i<=o){a=e;break}let s=(t.y-X.baseY)/(X.topY-X.baseY);this.items.push({kind:a,position:t,scale:.115+n()*.055,order:G(s*.62+n()*.38),shown:1,indexInKind:r[a]++})}for(let t of zo){let n=r[zo.indexOf(t)],i=new Le({color:t.color,emissive:t.emissive,emissiveIntensity:.85,metalness:.6,roughness:.32}),a=new e(this.geometry,i,Math.max(1,n));a.instanceMatrix.setUsage(fe),a.frustumCulled=!1,this.materials.push(i),this.meshes.push(a),this.object3D.add(a)}let i=new dt,a=new Float32Array(84),s=new Float32Array(Ro),c=new Float32Array(Ro),l=new Float32Array(84),u=new V;this.items.forEach((e,t)=>{a.set([e.position.x,e.position.y,e.position.z],t*3),s[t]=e.scale,u.setHex(zo[e.kind].emissive),l.set([u.r,u.g,u.b],t*3)}),this.glowReveal=new o(c,1),i.setAttribute(`position`,new o(a,3)),i.setAttribute(`aScale`,new o(s,1)),i.setAttribute(`aReveal`,this.glowReveal),i.setAttribute(`aColor`,new o(l,3)),this.glowUniforms={uViewScale:{value:600},uFlash:{value:0}},this.glow=new P(i,new K({uniforms:this.glowUniforms,vertexShader:Bo,fragmentShader:Vo,transparent:!0,depthWrite:!1,blending:2})),this.glow.frustumCulled=!1,this.glow.renderOrder=6,this.object3D.add(this.glow)}get count(){return Ro}setReveal(e){this.revealTarget=G(e)}setPresence(e){this.presenceTarget=G(e)}pulse(e){this.flash=Math.max(this.flash,e)}update(e){this.flash*=Math.exp(-4.5*e),this.presence+=(this.presenceTarget-this.presence)*(1-Math.exp(-11*e));for(let e of this.materials)e.emissiveIntensity=.85*(1+this.flash*2.2);this.glowUniforms.uFlash.value=this.flash,this.glowUniforms.uViewScale.value=Lo();let t=this.glowReveal.array;this.items.forEach((n,r)=>{let i=G((this.revealTarget-n.order*.88)/.12);this.revealTarget<=0?n.shown=0:n.shown+=(i-n.shown)*(1-Math.exp(-9*e));let a=n.shown<=0?0:ot(n.shown),o=G((this.presence-n.order*.25)/.75),s=Math.max(1e-4,n.scale*a*o);this.dummy.makeScale(s,s,s).setPosition(n.position),this.meshes[n.kind].setMatrixAt(n.indexInKind,this.dummy),t[r]=n.shown*o});for(let e of this.meshes)e.instanceMatrix.needsUpdate=!0;this.glowReveal.needsUpdate=!0}dispose(){this.geometry.dispose();for(let e of this.meshes)e.dispose();for(let e of this.materials)e.dispose();this.glow.geometry.dispose(),this.glow.material.dispose()}},Uo=335479,Wo={dust:0,bright:1,star:2,ember:3},Go={[Wo.dust]:[.024,.052],[Wo.bright]:[.036,.066],[Wo.star]:[.1,.16],[Wo.ember]:[.042,.075]},Ko={surface:.7,volume:.18,trunk:.06},qo={dust:[.26,.62],bright:[.55,.95],star:[.85,1.35],ember:[.55,.95],volume:[.2,.45],volumeBright:[.3,.55],bark:[1.2,2.2],trunkEmber:[.5,.85],tipDust:[.3,.7],tipBright:[.6,1],tipStar:[.85,1.35]},Jo={surface:0,volume:1,trunk:2,tip:3},Yo=.9,Xo={arms:3,innerRadius:3.5,outerRadius:14,sweep:.75*R,pitch:Math.log(4)/(.75*R),coreRadius:2,haloRadius:12,tilt:14*Math.PI/180},Zo=new V(Y.silverWhite),Qo=new V(Y.iceBlue),$o=new V(Y.deepIce),es=new V(Y.gold),ts=new V(Y.amber),ns=new V(8014374);function rs(e){let t=e();return t<.4?{color:ps(Zo,Qo,e()*.3),ice:0}:t<.8?{color:ps(Qo,$o,e()*.55),ice:1}:{color:ps(es,ts,e()*.5),ice:0}}var is=Array.from({length:Xo.arms},(e,t)=>t/Xo.arms*R),as=Array.from({length:X.tiers},(e,t)=>_o(t/X.tiers)),os=(()=>{let e=[],t=0;for(let n of as)t+=n**2.2,e.push(t);return e.map(e=>e/t)})(),ss=e=>Math.max(4,Math.round(as[e]*10)),cs=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233)*43758.5453;return n-Math.floor(n)};function ls(e){let t=e();for(let e=0;e<X.tiers;e++)if(t<os[e])return e;return X.tiers-1}var us=e=>(e%R+R)%R,ds=R*bo;function fs(e,t,n){let r=G((t-X.baseY)/(X.topY-X.baseY)),i=Math.atan2(n,e),a=0,o=1/0;for(let e=0;e<3;e++){let t=us(i-Co(e)-ds*r+Math.PI)-Math.PI;Math.abs(t)<Math.abs(o)&&(o=t,a=e)}return[I(r+o/ds,0,Yo),a]}var ps=(e,t,n)=>e.clone().lerp(t,G(n)),ms=e=>ps(es,ts,.15+.45*e()),hs=(e,t)=>(.9+.1*Math.cos(e*2+.7))*(.92+.16*t),gs=new y,_s=new y,vs=new y,ys=new y,bs=new y;function xs(e,t,n,r,i,a,o,s){let c=0,l=0,u=0,d=r===Jo.trunk?.8:r===Jo.volume?n<.5?.75:.03:.05,f=n>.95?.36:.13,p=e+.85*Math.min(n,1.2)+.55*(1-t);if(a()<d){Me(a,gs);let e=Math.abs(L(a))*1.05+a()*.18;c=gs.x*e,u=gs.z*e,l=gs.y*e*.62}else if(i!==Wo.dust&&a()<.5){let e=0,t=-1;for(let n=0;n<Xo.arms;n++){let r=us(p-is[n]);r>t&&(t=r,e=n)}let n=Xo.outerRadius+a()**1.6*4.6,r=is[e]+t+Math.log(n/Xo.outerRadius)/Xo.pitch+L(a)*.04;c=Math.cos(r)*n,u=Math.sin(r)*n,l=L(a)*(.3+.1*(n-Xo.outerRadius))}else if(a()<f){let e=Math.min(Xo.haloRadius,1.6-Math.log(1-a())*2.3),n=(t-.5)*1.4+L(a)*.25,r=Math.abs(n)>1?Math.sign(n)*(2-Math.abs(n)):n,i=Math.sqrt(Math.max(0,1-r*r));c=Math.cos(p)*i*e,u=Math.sin(p)*i*e,l=r*e*.7}else{let e=Math.min(15,3*(12.5/3)**Math.min(n,1.05)**2.2*Math.exp(L(a)*.22)),t=e,r=1/0;for(let n=0;n<Xo.arms;n++){let i=us(p-is[n]);if(i>Xo.sweep)continue;let a=Xo.innerRadius*Math.exp(Xo.pitch*i),o=Math.abs(Math.log(e/a));o<r&&(r=o,t=a)}let i=G((t-Xo.innerRadius)/(Xo.outerRadius-Xo.innerRadius)),o=a()<.88,s;if(o){let n=I(1-Math.abs(L(a))*.32,.2,1);s=t+(e-t)*(1-n)*.3+L(a)*qe(.14,.5,i)}else s=Math.max(.8,t+(e-t)*(.45+.55*a())+L(a)*.5);let d=.12+.4*i+(o?0:.2)+.5*Math.exp(-s/2),f=o?.12:.3;c=Math.cos(p)*s+L(a)*f,u=Math.sin(p)*s+L(a)*f,l=L(a)*d}let m=Math.cos(Xo.tilt),h=Math.sin(Xo.tilt);o[s]=ho.x+c,o[s+1]=ho.y+l*m-u*h,o[s+2]=ho.z+l*h+u*m}function Ss(e,t=Uo){let n=Math.max(0,Math.floor(Number.isFinite(e)?e:0)),r=Ve(t),i={count:n,tree:new Float32Array(n*3),galaxy:new Float32Array(n*3),seed:new Float32Array(n*4),color:new Float32Array(n*3),size:new Float32Array(n),kind:new Float32Array(n),build:new Float32Array(n*2)};if(n===0)return i;let{tree:a,galaxy:o,seed:s,color:c,size:l,kind:u,build:d}=i,f=0,p=(e,t,n,i,p,m,h,g=1.6)=>{let _=f++,v=_*3,y=_*4;s[y]=r(),s[y+1]=r(),s[y+2]=r(),s[y+3]=r(),a[v]=n,a[v+1]=i,a[v+2]=p,c[v]=m.r*h,c[v+1]=m.g*h,c[v+2]=m.b*h;let b=Go[e];l[_]=qe(b[0],b[1],r()**+g),u[_]=e;let x=fs(n,i,p);d[_*2]=x[0],d[_*2+1]=x[1];let S=G((i-X.baseY)/(X.topY-X.baseY)),C=S>=.999?1:Math.hypot(n,p)/_o(S);xs(Math.atan2(p,n),S,C,t,e,r,o,v)},m=Math.min(Math.round(n*Ko.surface),n),h=Math.min(Math.round(n*Ko.volume),n-m),g=Math.min(Math.round(n*Ko.trunk),n-m-h),_=n-m-h-g;for(;f<m;){let e=Math.min(6+Math.floor(r()*9),m-f),t=ls(r),[n,i]=vo((t+.5)/X.tiers),a=_o(n),o=go(i)-go(n),s=ss(t),c=r()<.1?1+r()*.09:.52+.56*r()**.62,l=Math.min(c,1),u=r(),d=0,h=0,g=a*l;if(u<.5){let e=Math.floor(r()*s);d=(e+.2+.6*cs(e,t))/s*R,h=d+L(r)*(.1*R/s)}else if(u<.74){let e=Math.floor(r()*s),n=(e+.2+.6*cs(e,t))/s*R,i=.45+r()*.35;d=n+(.35+r()*.35)*(r()<.5?1:-1);let o=a*(1.05-i)*.75*(.2+.8*l),c=Math.cos(n)*a*i+Math.cos(d)*o,u=Math.sin(n)*a*i+Math.sin(d)*o;g=Math.hypot(c,u),h=Math.atan2(u,c)}else h=r()*R,d=h;let _=g/a;if(yo(t,h,Math.min(_,1),_s),g>a){let e=g-a;_s.x+=Math.cos(d)*e,_s.z+=Math.sin(d)*e,_s.y-=e*o*2.1/Math.max(a,.2)}let v=.11*Math.sin(h*3+t*1.9)+.07*Math.sin(h*7-t*2.6+1.3);_s.y+=v*(.4+.6*Math.min(_,1));let y=-o*2.1*l**1.1/Math.max(a,.2),b=Math.cos(d),x=Math.sin(d);vs.set(b,y,x).normalize(),ys.set(-x,0,b),bs.crossVectors(ys,vs).normalize();let S=G((_s.y-X.baseY)/(X.topY-X.baseY)),C=hs(h,S)*Fe(r,.8,1.15),w=.6+.8*Math.min(_,1),T=.13*w,E=.065*w,D=E*.45;for(let t=0;t<e;t++){let e=r(),t=e<.945?Wo.dust:e<.98?Wo.bright:e<.987?Wo.star:Wo.ember;if(t===Wo.ember){let e=.15+r()*.45,n=L(r)*.25,i=L(r)*.2;p(t,Jo.surface,_s.x+bs.x*e+ys.x*n+vs.x*i,_s.y+bs.y*e+ys.y*n+vs.y*i+Fe(r,-.1,.4),_s.z+bs.z*e+ys.z*n+vs.z*i,ms(r),Fe(r,qo.ember[0],qo.ember[1]),1);continue}let n=r()<.22?2.4:1,i=L(r)*T*n,a=L(r)*E*n,o=L(r)*D*n,s=_s.x+vs.x*i+ys.x*a+bs.x*o,c=_s.y+vs.y*i+ys.y*a+bs.y*o,l=_s.z+vs.z*i+ys.z*a+bs.z*o,u,d;if(t===Wo.dust){let e=rs(r);u=e.color;let t=qe(1,1.35,e.ice);d=C*Fe(r,qo.dust[0],qo.dust[1])*t}else if(t===Wo.bright){let e=r();u=e<.25?ms(r):e<.55?ps(Zo,Qo,r()*.3):ps(Qo,$o,r()*.45),d=C*Fe(r,qo.bright[0],qo.bright[1])*(e>=.55?1.25:1)}else u=ps(Zo,r()<.5?es:Qo,.5),d=C*Fe(r,qo.star[0],qo.star[1]);p(t,Jo.surface,s,c,l,u,d)}}let v=f+h;for(;f<v;){let e=1-(1-r())**.35,t=_o(e)*.93*Math.sqrt(r()),n=r()*R,i=go(e)+L(r)*.05,a=r()>=.9,o=a?qo.volumeBright:qo.volume,s=Fe(r,o[0],o[1])*(.85+.3*e);p(a?Wo.bright:Wo.dust,Jo.volume,Math.cos(n)*t,i,Math.sin(n)*t,a?Qo:$o,s,3)}let y=f+g;for(;f<y;){let e=r()>=.82?X.trunkHeight+r()*.6:r()*X.trunkHeight,t=1-.25*(e/X.trunkHeight),n=r()*R,i=r()<.1,a=X.trunkRadius*t*(i?1.25+r()*.9:.86+.14*r());p(i?Wo.ember:Wo.dust,Jo.trunk,Math.cos(n)*a,e,Math.sin(n)*a,i?ms(r):ns,i?Fe(r,qo.trunkEmber[0],qo.trunkEmber[1]):Fe(r,qo.bark[0],qo.bark[1])*(.8+.2*Math.sin(n*9+e*3)),i?1:1.4)}let b=f+_;for(;f<b;){let e=ls(r),t=r()*R,n=.9+r()*.12,i=_o(vo((e+.5)/X.tiers)[0]);yo(e,t,Math.min(n,1),_s),n>1&&(_s.x+=Math.cos(t)*(n-1)*i*.9,_s.z+=Math.sin(t)*(n-1)*i*.9);let a=r()<.14?r()*.22:0,o=Math.cos(t),s=Math.sin(t),c=L(r)*.045,l=L(r)*.03,u=_s.x-s*c+o*l,d=_s.z+o*c+s*l,f=_s.y+L(r)*.03-a,m=hs(t,G((f-X.baseY)/(X.topY-X.baseY)))*Fe(r,.7,1.25),h=r(),g=h<.62?Wo.dust:h<.92?Wo.bright:Wo.star,_,v,y=g===Wo.bright?qo.tipBright:g===Wo.star?qo.tipStar:qo.tipDust,b=r();if(g===Wo.bright)_=b<.1?ms(r):b<.4?ps(Zo,Qo,r()*.3):ps(Qo,$o,r()*.45),v=m*Fe(r,y[0],y[1])*(b>=.4?1.25:1);else if(g===Wo.star)_=ps(Zo,r()<.4?es:Qo,.5),v=m*Fe(r,y[0],y[1]);else{let e=rs(r);_=e.color,v=m*Fe(r,y[0],y[1])*qe(1,1.35,e.ice)}p(g,Jo.tip,u,f,d,_,v,g===Wo.star?1:1.5)}return i}var Cs=e=>e.toFixed(6),ws=`
  attribute vec3 aTree;
  attribute vec3 aGalaxy;
  attribute vec4 aSeed;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aKind;
  attribute vec2 aBuild;

  uniform float uTime;
  uniform float uMorph;
  uniform float uBuild;
  uniform float uBurstTime;
  uniform vec3 uBurstDir;
  uniform float uBurstStrength;
  // 上一次爆发被新一次打断时冻结的时刻：新的聚能从它的末态平滑接管，避免位置跳变
  uniform float uPrevTime;
  uniform vec3 uPrevDir;
  uniform float uPrevStrength;
  uniform float uViewScale;
  uniform float uFocusDistance;
  uniform float uReflection;
  uniform float uOpacity;
  uniform float uSizeBoost;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vKind;
  varying float vBokeh;
  varying float vPx;

  
  const float PI = ${Cs(Math.PI)};
  const float TAU = ${Cs(R)};
  const vec3 TREE_CENTER = vec3(${Cs(ho.x)}, ${Cs(ho.y)}, ${Cs(ho.z)});
  const float TREE_BASE_Y = ${Cs(X.baseY)};
  const float TREE_HEIGHT_SPAN = ${Cs(X.topY-X.baseY)};
  const float TREE_BASE_RADIUS = ${Cs(X.baseRadius)};
  const float SPIRAL_STRANDS = ${Cs(3)};
  const float SPIRAL_TURNS = ${Cs(bo)};
  const float STRAND_SPAN = ${Cs(So)};

  float envelopeRadius(float h) {
    float t = clamp(h, 0.0, 1.0);
    return TREE_BASE_RADIUS * pow(1.0 - t, ${Cs(.92)}) + ${Cs(.06)};
  }

  float treeHeight(float h) {
    return TREE_BASE_Y + TREE_HEIGHT_SPAN * clamp(h, 0.0, 1.0);
  }

  float strandPhase(float strand) {
    return strand / SPIRAL_STRANDS * TAU;
  }

  float strandStart(float strand) {
    return strand < 0.5 ? ${Cs(xo[0])} : (strand < 1.5 ? ${Cs(xo[1])} : ${Cs(xo[2])});
  }

  // 第 strand 条光带在全局构建进度 build 时的彗星头部参数（1 = 已走完）
  float strandCometT(float strand, float build) {
    return clamp((build - strandStart(strand)) / STRAND_SPAN, 0.0, 1.0);
  }

  // 螺旋光带上参数 t 处的空间位置，贴着枝梢外包络
  vec3 spiralPoint(float strand, float t) {
    float tt = clamp(t, 0.0, 1.0);
    float r = envelopeRadius(tt) * ${Cs(.97)} + ${Cs(.14)};
    float phi = strandPhase(strand) + TAU * SPIRAL_TURNS * tt;
    return vec3(cos(phi) * r, treeHeight(tt), sin(phi) * r);
  }

  // 星河的盘面坐标 ↔ 世界坐标：盘面绕 X 轴倾斜 GALAXY_TILT，与 treeLayout.ts 的盘面 → 世界完全一致
  vec3 galaxyToWorld(vec3 disk) {
    return TREE_CENTER + vec3(
      disk.x,
      disk.y * ${Cs(Math.cos(Xo.tilt))} - disk.z * ${Cs(Math.sin(Xo.tilt))},
      disk.y * ${Cs(Math.sin(Xo.tilt))} + disk.z * ${Cs(Math.cos(Xo.tilt))}
    );
  }

  vec3 worldToGalaxy(vec3 world) {
    vec3 g = world - TREE_CENTER;
    return vec3(
      g.x,
      g.y * ${Cs(Math.cos(Xo.tilt))} + g.z * ${Cs(Math.sin(Xo.tilt))},
      -g.y * ${Cs(Math.sin(Xo.tilt))} + g.z * ${Cs(Math.cos(Xo.tilt))}
    );
  }


  ${wa}

  
  vec3 rotateAxis(vec3 v, vec3 k, float a) {
    float c = cos(a);
    return v * c + cross(k, v) * sin(a) + k * dot(k, v) * (1.0 - c);
  }

  // 聚能收拢到极致时的位置：绕树心转了 (2.4 + 2.4·seed) 弧度后贴在树心附近。
  // 不收成一个点，而是留出半径约 0.7 的一团：能量球要有体积，才不至于每像素叠上成千上万颗粒子。
  vec3 gatheredPosition(vec3 rel, vec3 jitter, float squeeze) {
    float ang = 2.4 + 2.4 * aSeed.x;
    float ca = cos(ang);
    float sa = sin(ang);
    vec2 xz = vec2(ca * rel.x - sa * rel.z, sa * rel.x + ca * rel.z) * 0.22;
    vec3 end = TREE_CENTER + vec3(xz.x, rel.y * 0.12, xz.y);
    return mix(end, TREE_CENTER, squeeze * 0.7) + jitter * (0.07 * smoothstep(0.0, 0.4, squeeze));
  }

  // 把一次爆发施加到基础位置 base 上。t < 0 或已结束 → 原样返回（各个系数为 1）。
  //
  // 能量的分配原则与树形态一样：48k 颗粒子聚到一起时密度会成倍增加，如果每颗还同时变亮，
  // 总能量会高出平时几个数量级，Bloom 直接把整屏刷白。所以各阶段都遵循「靠密度发光、
  // 透明度大幅下调」，整个爆发期间画面的总能量大致控制在平时的 0.1 ~ 1.5 倍。
  void burstApply(vec3 base, float t, vec3 axis, float strength,
                  out vec3 pos, out float glow, out float size, out float alpha) {
    pos = base;
    glow = 1.0;
    size = 1.0;
    alpha = 1.0;
    if (t < 0.0 || t >= BURST_TOTAL) return;

    vec3 rel = base - TREE_CENTER;
    vec3 jitter = vec3(
      sin(uTime * 61.0 + aSeed.x * 91.0),
      sin(uTime * 73.0 + aSeed.y * 77.0),
      sin(uTime * 67.0 + aSeed.z * 83.0)
    );

    // ---- charge：螺旋吸入树心，角速度随进度加快 ----
    if (t < BURST_CHARGE) {
      float c = burstCharge(t);
      float e = c * c * c;                                  // easeIn：先慢后快，蓄力的感觉
      float pull = e * e * e;                               // 收拢集中在最后：前半段树形还在，只是被点亮、开始加速旋转
      float ang = (2.4 + 2.4 * aSeed.x) * e * e;            // 角度随 e² 增长 → 角速度 ∝ e，越近越快
      float ca = cos(ang);
      float sa = sin(ang);
      vec2 xz = vec2(ca * rel.x - sa * rel.z, sa * rel.x + ca * rel.z) * (1.0 - 0.78 * pull);
      pos = TREE_CENTER + vec3(xz.x, rel.y * (1.0 - 0.88 * pull), xz.y);
      glow = 1.0 + 1.1 * e;                                   // 越聚越亮：密度与亮度同时上升，树心先亮起来
      size = 1.0 - 0.3 * e;
      alpha = 1.0 - 0.75 * e;                                 // 聚拢后密度成倍增加，透明度要降得更多才不会糊成白团
      return;
    }

    // ---- hold：在树心高频抖动，单颗粒子的亮度在这里到顶 ----
    if (t < BURST_LIFTOFF) {
      float squeeze = smoothstep(0.0, 1.0, (t - BURST_CHARGE) / BURST_HOLD);
      pos = gatheredPosition(rel, jitter, squeeze);
      glow = 1.7 + 0.6 * squeeze;                           // 2.3：单颗粒子的亮度在整个爆发里到顶
      size = 0.7 + 0.4 * squeeze;
      alpha = 0.28 - 0.1 * squeeze;                         // 透明度很低：能量球靠密度发光，而不是把每颗粒子推亮
      return;
    }

    // ---- flight：高速定向扩散 ----
    float tau = t - BURST_LIFTOFF;
    // 扩散是一个朝挥动方向的「锥」：近处张开得宽（像炸开的一团），飞得越远方向越集中，
    // 最远的那一成半收成一条细长的喷流——这样才看得出「往哪个方向挥的」，
    // 而不是一次各向同性的球形爆炸。
    vec3 radialDir = rel / (length(rel) + 0.15);
    // 距离是长尾分布：多数 4~9；约 14% 的粒子接着往外飞到 9~24，越远越稀。
    // 远飞的距离按平方增长：近端与主云连成一片，远端自然地稀疏下去、淡出——
    // 均匀分布的话喷流的两端都是硬边，看上去像一根长方块。
    float reach = fract(aSeed.x * 13.7);
    float far = step(0.86, aSeed.y);
    float dist = mix(4.0, 9.0, aSeed.w);
    float cone = mix(0.9, 0.2, aSeed.w);
    if (far > 0.5) {
      dist = 9.0 + 15.0 * reach * reach;
      cone = mix(0.22, 0.06, reach);
    }
    // 粒子原来的径向方向决定它在锥的哪一侧：树上相邻的粒子仍然挨在一起飞出去，
    // 喷流里保留着树的结构，不是被打乱后的噪点。
    vec3 side = radialDir - axis * dot(radialDir, axis) + (aSeed.xyz - 0.5) * 0.45 + vec3(0.0, 0.0, 1e-3);
    side = normalize(side);
    vec3 dir = axis * cos(cone) + side * sin(cone);
    dist *= strength;
    float travel = 1.0 - exp(-1.4 * tau);             // 先快后慢
    vec3 offset = dir * (dist * travel);
    // 绕爆发轴的旋转漂移，左右各异
    float spin = tau * (0.15 + 0.35 * aSeed.z) * (aSeed.x > 0.5 ? 1.0 : -1.0);
    offset = rotateAxis(offset, axis, spin);
    // 轻微上浮
    float lift = min(tau, 3.2);
    offset.y += lift * lift * 0.1;
    // 漂浮时的湍流
    float drift = smoothstep(0.3, 2.0, tau) * 0.55;
    offset += vec3(
      sin(uTime * 1.31 + aSeed.x * 43.0 + tau),
      sin(uTime * 1.07 + aSeed.y * 57.0 + 2.0),
      cos(uTime * 1.19 + aSeed.z * 39.0)
    ) * drift;

    // 从蓄势末态平滑接到飞行轨迹上（tau = 0 时两者重合）
    vec3 holdEnd = gatheredPosition(rel, jitter, 1.0);
    pos = mix(holdEnd, TREE_CENTER + offset, smoothstep(0.0, 0.08, tau));

    // 刚冲出来时是炽热的金白色（tau = 0 时与蓄势末态完全一致），一两秒内冷却回常态：
    // 漂浮阶段的粒子恢复银白 / 冰蓝 / 金的本色，而不是一团白光。
    // 透明度回升得慢一些：粒子还挤在中心附近时保持偏淡，中心的星团才不会糊成白团。
    float open = 1.0 - exp(-tau * 20.0);
    glow = 1.0 + 1.2 * exp(-tau * 1.1) + 0.4 * open * exp(-tau * 9.0);
    size = 1.0 + 0.1 * exp(-tau * 2.4) + 0.45 * open * exp(-tau * 3.5);
    alpha = 1.0 - 0.82 * exp(-tau * 1.6);

    // ---- regather：平滑混回基础位置 ----
    float rc = burstRecall(t);
    if (rc > 0.0) {
      float rs = rc * rc * (3.0 - 2.0 * rc);
      float arc = sin(rs * PI);                       // 两端为 0：接得上飞行末态，也接得上基础位置
      vec3 rr = pos - TREE_CENTER;
      float cb = cos(arc * 1.1);
      float sb = sin(arc * 1.1);
      rr.xz = vec2(cb * rr.x - sb * rr.z, sb * rr.x + cb * rr.z) * (1.0 + arc * 0.12);
      rr.y += arc * (aSeed.w - 0.5) * 0.3;
      pos = TREE_CENTER + mix(rr, base - TREE_CENTER, rs);
      glow = mix(glow, 1.0, rs);
      size = mix(size, 1.0, rs);
      alpha = mix(alpha, 1.0, rs);
    }
  }


  void main() {
    float isStar = step(1.5, aKind) * step(aKind, 2.5);
    float isBright = step(0.5, aKind) * step(aKind, 1.5);
    float isEmber = step(2.5, aKind);

    // ---------- 1. 树形态：细微流动 + 沿树面向上循环漂移的流光 ----------
    vec3 p = aTree;
    float f1 = aSeed.x * 61.0;
    float f2 = aSeed.y * 73.0;
    float f3 = aSeed.z * 47.0;
    vec3 flow = vec3(
      sin(uTime * 0.83 + f1) + 0.6 * sin(uTime * 1.71 + f2),
      sin(uTime * 0.61 + f3) + 0.5 * sin(uTime * 1.37 + aSeed.w * 91.0),
      cos(uTime * 0.71 + f2) + 0.6 * cos(uTime * 1.53 + f3)
    );
    // 金色余烬是漂浮在枝叶外面的，游动幅度比贴在枝层上的尘埃大得多
    p += flow * (0.016 + 0.05 * isEmber);

    float hN = clamp((aTree.y - TREE_BASE_Y) / TREE_HEIGHT_SPAN, 0.0, 1.0);
    float rise = fract(aSeed.w + uTime * 0.04);
    // 尘埃沿锥面缓缓上升；余烬则在原地上下游弋
    float riseDy = rise * 0.07 * (1.0 - isEmber) + sin(uTime * 0.37 + aSeed.x * TAU) * 0.25 * isEmber;
    // 沿树面上升时半径要跟着外包络收窄（外包络 ∝ (1 - h)^0.92）
    float taper = 1.0 - 0.92 * riseDy / max(TREE_HEIGHT_SPAN * (1.0 - hN), 0.35);
    p.y += riseDy;
    p.xz *= taper;
    // 流光：刚从下方「冒出来」重新上升的尘埃略亮一些。幅度压着 Bloom 阈值——细尘任何时候都不该发光
    float streamGlow = 1.0 + 0.5 * exp(-rise * 7.0);
    // 沿高度向上传播的亮带：整棵树有缓慢上行的光波
    float wave = pow(0.5 + 0.5 * sin(hN * 7.0 - uTime * 0.75 + aSeed.w * 0.9), 10.0);

    // ---------- 2. 星河形态：较差自转 + 轻微湍流（在盘面坐标里做，粒子不会飘出盘面） ----------
    vec3 g = worldToGalaxy(aGalaxy);
    float rg = length(g.xz);
    float ga = uTime * (0.028 + 0.05 * exp(-rg * 0.35));     // 核球转得快，外侧近似刚体以保住旋臂
    float cg = cos(ga);
    float sg = sin(ga);
    g.xz = vec2(cg * g.x - sg * g.z, sg * g.x + cg * g.z);
    g += vec3(
      sin(g.z * 0.9 + uTime * 0.31) * cos(g.x * 0.6 - uTime * 0.23),
      sin(g.x * 0.8 + uTime * 0.27) * cos(g.z * 0.7 + uTime * 0.19),
      cos(g.x * 0.7 - uTime * 0.29) * sin(g.z * 0.8 + uTime * 0.21)
    ) * (0.05 + 0.012 * rg);
    vec3 galaxyPos = galaxyToWorld(g);

    // ---------- 3. 形态插值：错峰 + 旋涡式的弯曲路径 ----------
    float m = smoothstep(0.0, 1.0, clamp(uMorph * 1.35 - aSeed.z * 0.35, 0.0, 1.0));
    float w = m * (1.0 - m) * 4.0;                            // 过程中最强，两端为 0
    vec3 rel = p - TREE_CENTER;
    // 绕树轴的旋涡：多数同向，少数被卷向反方向，像被气流卷走再舒展
    float swirl = w * (1.0 + 0.9 * aSeed.y) * (aSeed.x < 0.07 ? -1.5 : 1.0);
    float cs = cos(swirl);
    float ss = sin(swirl);
    rel.xz = vec2(cs * rel.x - ss * rel.z, ss * rel.x + cs * rel.z);
    rel.xz *= 1.0 + w * (0.1 + 0.28 * aSeed.x);               // 径向鼓出
    rel.y += sin(m * PI) * (aSeed.w - 0.35) * 0.9;            // 有的上扬、有的下沉
    vec3 pos = mix(TREE_CENTER + rel, galaxyPos, m);

    // 星河状态下点明显放大、透明度只略降、亮度小幅抬升：
    // 散开成银河是这棵树的高光时刻，必须一眼就能看到旋臂的轮廓，而不是一团若有若无的噪点
    float sizeMul = 1.0 + 0.5 * m;
    float alphaMul = 1.0 - 0.12 * m;
    float glowMul = 1.0;

    // ---------- 颜色：星河按半径换成「核球金白 → 臂内冰蓝 → 臂外蓝紫」，保留原有的明暗 ----------
    float rg0 = length(worldToGalaxy(aGalaxy).xz);
    // 色调取得比色板更饱和一些：高亮度的颜色经过 ACES 会被推向白色，不饱和就只剩一片白
    vec3 tint = mix(vec3(1.0, 0.78, 0.46), vec3(0.4, 0.72, 1.0), smoothstep(1.2, 5.5, rg0));
    tint = mix(tint, vec3(0.34, 0.4, 1.0), smoothstep(6.0, 13.0, rg0));
    float lum = dot(aColor, vec3(0.2126, 0.7152, 0.0722));
    // 核球里的粒子（多为树干颗粒，原本很暗）抬到统一的金白亮度——但要克制：
    // 几千颗粒子以加色混合挤在中心，亮度给高了就是一团过曝的白斑，核球的形反而看不见。
    // 四芒星不吃这份提亮：它的面积大，基础亮度一高就会被 Bloom 晕成灰蒙蒙的圆斑——它只在自己闪烁时发光。
    float lumG = mix(0.32 + 0.38 * aSeed.y, lum * 1.1 + 0.03, smoothstep(1.0, 4.0, rg0));
    lumG *= 1.0 - 0.4 * isStar;
    // 正中心再压一档：越靠中心粒子越密，叠加越亮，不压的话核就是一坨白
    lumG *= 1.0 - 0.45 * (1.0 - smoothstep(0.5, 2.6, rg0));
    // 越靠外越暗：视线收在核球与内臂上，外缘只是渐隐的蓝紫
    lumG *= 1.02 - 0.5 * smoothstep(4.0, 14.0, rg0);
    // 散开态整体小幅提亮：银河要亮过夜晚的背景星空才看得出形态，但中心不能跟着再加亮
    lumG *= 1.0 + 0.2 * m * smoothstep(0.8, 3.0, rg0);
    vec3 color = mix(aColor, tint * lumG, m * (1.0 - 0.75 * isEmber));

    // ---------- 4. 螺旋构建：粒子顺着彗星扫过的位置依次从光带飞入 ----------
    if (uBuild < 1.0) {
      float comet = strandCometT(aBuild.y, uBuild);
      float k = clamp((comet - aBuild.x) / 0.10, 0.0, 1.0);
      float e = 1.0 - pow(1.0 - k, 3.0);                      // easeOutCubic
      vec3 origin = spiralPoint(aBuild.y, aBuild.x) + (aSeed.xyz - 0.5) * 0.14;
      vec3 arc = origin - pos;
      vec3 side = vec3(-arc.z, 0.0, arc.x);
      float sideLen = length(side);
      // 飞入时沿切向甩出一点弧线，而不是直线落到终点
      vec3 sideDir = sideLen > 1e-4 ? side / sideLen : vec3(0.0, 0.0, 1.0);
      pos = mix(origin, pos, e) + sideDir * sin(e * PI) * 0.12;
      alphaMul *= k;
      // 余温：刚被点亮时是炽金白色，就位之后在彗星接下来的约四分之一圈里冷却回本色。
      // 彗星身后因此拖着一条看得见的螺旋热痕——「沿螺旋光带依次浮现」靠它才读得出来，
      // 否则粒子一落地就恢复本色，看上去只是树在一层层长高。
      // 热痕的亮度压在 Bloom 阈值附近：发光的主角是螺旋模块的彗星，粒子只做它的尾迹。
      float heat = exp(-max(comet - aBuild.x - 0.10, 0.0) / 0.05);
      color = mix(color, vec3(1.0, 0.84, 0.6) * (0.7 + 0.4 * aSeed.y), heat);
    }

    // ---------- 5. 能量爆发 ----------
    vec3 bPos;
    float bGlow;
    float bSize;
    float bAlpha;
    burstApply(pos, uBurstTime, uBurstDir, uBurstStrength, bPos, bGlow, bSize, bAlpha);
    if (uPrevTime >= 0.0) {
      vec3 pPos;
      float pGlow;
      float pSize;
      float pAlpha;
      burstApply(pos, uPrevTime, uPrevDir, uPrevStrength, pPos, pGlow, pSize, pAlpha);
      float blend = smoothstep(0.0, 0.28, uBurstTime);
      bPos = mix(pPos, bPos, blend);
      bGlow = mix(pGlow, bGlow, blend);
      bSize = mix(pSize, bSize, blend);
      bAlpha = mix(pAlpha, bAlpha, blend);
    }
    pos = bPos;
    // 聚能与扩散初的余晖是暖的：能量球读起来是金白色的，而不是一团冷白
    color = mix(color, color * vec3(1.35, 1.0, 0.6), smoothstep(1.5, 2.3, bGlow));
    // 四芒星安静时的底色不跟着爆发变亮：它的面积大，只要被推过 Bloom 阈值就会晕成一团灰雾。
    // 爆发里星星的亮点来自它自己的闪烁，而不是整体提亮。
    bGlow = mix(bGlow, 1.0 + (bGlow - 1.0) * 0.35, isStar);

    // ---------- 6. 闪烁 / 呼吸 / 点大小 ----------
    // 两个不成公约的正弦相乘 → 不规则的明灭，而不是整齐的呼吸
    float tw = 0.74 + 0.26 * sin(uTime * (1.1 + aSeed.y * 2.2) + aSeed.x * TAU * 13.0)
                    * sin(uTime * (0.7 + aSeed.z * 1.7) + 1.7 + aSeed.w * 6.0);
    float breath = 1.0 + 0.05 * sin(uTime * 1.26);
    glowMul *= 0.8 + 0.45 * (tw - 0.48) / 0.52;
    if (isBright > 0.5) {
      // 亮尘：平时是一颗安静的彩色小点（低于 Bloom 阈值），偶尔猛地一闪越过阈值。
      // 闪烁曲线的底部用 smoothstep 截掉：粒子要么安静、要么干脆地亮起来。
      // 不截的话，任意时刻约有一成的粒子正卡在「略高于阈值」的上升 / 下降沿上，
      // 被 Bloom 晕成一枚枚灰色的小软斑——看上去就像画面发糊。
      float pulse = pow(0.5 + 0.5 * sin(uTime * (0.7 + aSeed.y * 1.5) + aSeed.x * 43.0), 9.0);
      glowMul *= 0.4 + 2.9 * smoothstep(0.5, 1.0, pulse);
    }
    if (isStar > 0.5) {
      // 四芒闪光：大部分时间只是一枚安静的十字星芒，偶尔猛地一闪。
      // 安雷电平要压得足够低：星芒的面积大，只要略微过线（流光、呼吸、核球提亮叠在一起时很容易），
      // 整颗就会被 Bloom 晕成一团灰雾。
      float pulse = pow(0.5 + 0.5 * sin(uTime * (0.8 + aSeed.y * 1.6) + aSeed.x * 50.0), 8.0);
      float spark = smoothstep(0.45, 1.0, pulse);
      tw *= 0.72 + 0.85 * spark;
      glowMul *= 0.34 + 3.2 * spark;
    }
    if (isEmber > 0.5) {
      // 金色余烬缓慢地明灭，像还没熄的炭火
      glowMul *= 0.75 + 0.35 * sin(uTime * (0.5 + aSeed.y) + aSeed.x * TAU);
    }

    vec3 outColor = color * (bGlow * glowMul * breath * streamGlow * (1.0 + 0.3 * wave * (1.0 - m)));
    float outAlpha = uOpacity * bAlpha * alphaMul;
    float worldSize = aSize * uSizeBoost * bSize * sizeMul * tw;

    // ---------- 7. 地面倒影：更暗、更大更软，并且只在贴近地面的一层里 ----------
    // y 方向的镜像不在这里做：倒影对象的世界矩阵本身就是「关于 y = 0 平面的镜像 × 主粒子的世界矩阵」。
    if (uReflection > 0.5) {
      // 镜像后的世界 y 是负的，取反即粒子离地的高度 = 倒影的「深度」
      float depth = max(-(modelMatrix * vec4(pos, 1.0)).y, 0.0);
      // 地面微糙带来的横向扰动：越高（越深）的倒影越散
      float rip = 0.012 * min(depth, 6.0);
      pos.x += sin(pos.z * 2.3 + uTime * 0.9) * rip;
      pos.z += cos(pos.x * 2.1 + uTime * 0.7) * rip;
      // 贴地处的亮度约为主体的 20% ~ 25%，随离地高度指数淡出，到 y ≈ -2.5 只剩约 1%：
      // 看起来是「贴着地面的一层微弱倒影」，而不是一棵完整的倒树
      outAlpha *= 0.5 * exp(-max(depth - 0.6, 0.0) * 0.9);
      worldSize *= 1.8;
      outColor *= vec3(0.85, 0.95, 1.15);                     // 地面反光偏冷
    }

    vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
    float viewDist = max(-mvPosition.z, 0.01);

    // 近景虚化：视距小于对焦距离的一半时点变大、变淡，模拟焦外光斑
    float near = 1.0 - smoothstep(0.12 * uFocusDistance, 0.5 * uFocusDistance, viewDist);
    float bokeh = 1.0 + 1.5 * near;
    float px = worldSize * uViewScale / viewDist * bokeh;
    gl_PointSize = clamp(px, 1.0, 90.0);
    outAlpha /= bokeh * bokeh;                                // 面积变大 → 同比例变淡
    if (px < 1.0) outAlpha *= px * px;                        // 被钳到最小 1 像素的小点按面积补回
    vPx = px;                                                 // 片元据此决定画法（小点实心 / 大点白核彩边）
    vBokeh = near;

    vColor = outColor;
    vAlpha = outAlpha;
    vKind = aKind;
    gl_Position = projectionMatrix * mvPosition;
  }
`,Ts=`
  uniform float uReflection;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vKind;
  varying float vBokeh;
  varying float vPx;

  void main() {
    if (vAlpha < 0.003) discard;
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float d = length(p);
    if (d > 1.0) discard;

    float shape;
    if (uReflection > 0.5) {
      // 倒影是一团柔光，没有清晰的边
      shape = exp(-d * d * 3.5) * (1.0 - smoothstep(0.6, 1.0, d));
    } else {
      // 实心小点：中心是平坦的圆盘，边缘只在最外圈收掉——既没有方块感，也不是一团软光斑。
      // 光晕交给 Bloom 去画，片元自己画得越宽，48k 颗叠起来越容易糊成一片。
      float disc = 1.0 - smoothstep(0.62, 1.0, d);
      float halo = exp(-d * 3.2) * 0.06;
      shape = disc + halo * (1.0 - disc);

      if (vKind > 1.5 && vKind < 2.5) {
        // 四芒星：小的亮核 + 沿坐标轴的四条细长光芒。|x|·|y| 的等值线是双曲线，
        // 靠中心宽、到末端尖，正是镜头星芒的形状。系数不能太大：6 ~ 12 像素的点里
        // 光芒的根部只有一两个像素宽，再细就被光栅化吃掉，只剩一个圆点。
        float core = 1.0 - smoothstep(0.22, 0.5, d);
        float rays = pow(clamp(1.0 - abs(p.x * p.y) * 12.0, 0.0, 1.0), 1.6) * (1.0 - smoothstep(0.75, 1.0, d));
        shape = max(core, rays * 0.85);
      }
    }

    if (vBokeh > 0.001) {
      // 焦外光斑：边缘略亮的柔和圆盘
      float bokehDisc = (1.0 - smoothstep(0.55, 1.0, d)) * (0.6 + 0.4 * smoothstep(0.1, 0.8, d));
      shape = mix(shape, bokehDisc * 0.3, vBokeh);
    }

    // 输出线性 HDR。只有个头大、而且确实很亮（正在闪烁）的点才做「白核 + 彩边」：
    // 中心偏白、向外过渡回本色。安静时的大点（十字星芒、亮尘、余烬）保持本色——
    // 高亮度的颜色经过色调映射会整个变白，而如果每颗粒子都带白心，金和冰蓝就只剩边上一圈，
    // 整棵树看起来仍然是白的。
    vec3 col = vColor;
    if (vPx > 3.0) {
      float peak = max(max(vColor.r, vColor.g), vColor.b);
      float hot = smoothstep(1.2, 2.4, peak);
      if (hot > 0.0) {
        float luma = dot(vColor, vec3(0.2126, 0.7152, 0.0722));
        float core = 1.0 - smoothstep(0.0, 0.6, d + max(0.0, 6.0 - vPx) * 0.12);
        col = mix(vColor, vec3(luma), hot * core);
      }
    }
    float a = shape * vAlpha;
    gl_FragColor = vec4(col * a, a);
  }
`,Es=3.2,Ds=15.5,Os=ea.high.treeParticles,ks=new ct().makeScale(1,-1,1),As=class{object3D;reflection;uniforms;material;reflectionMaterial;geometry;quality;countValue=0;morphTarget=0;morphValue=0;buildValue=1;burstClock=-1;burstDirWorld=new y(0,.25,1);burstStrengthValue=1;prevClock=-1;prevDirWorld=new y(0,.25,1);prevStrengthValue=1;listeners={burstPeak:new Set,burstEnd:new Set};bufferSize=new F;worldQuat=new p;mirrorMatrix=new ct;parentInverse=new ct;projectionScale=1/Math.tan(42*Math.PI/180/2);bufferHeight=900;constructor(e){this.quality=e,this.uniforms={uTime:{value:0},uMorph:{value:0},uBuild:{value:1},uBurstTime:{value:-1},uBurstDir:{value:new y(0,.25,1)},uBurstStrength:{value:1},uPrevTime:{value:-1},uPrevDir:{value:new y(0,.25,1)},uPrevStrength:{value:1},uViewScale:{value:.5*this.bufferHeight*this.projectionScale},uFocusDistance:{value:Ds},uReflection:{value:0},uOpacity:{value:1},uSizeBoost:{value:1}};let t={vertexShader:ws,fragmentShader:Ts,transparent:!0,depthWrite:!1,depthTest:!0,blending:2};this.material=new K({...t,uniforms:this.uniforms}),this.reflectionMaterial=new K({...t,uniforms:{...this.uniforms,uReflection:{value:1}}}),this.geometry=new dt,this.object3D=new P(this.geometry,this.material),this.reflection=new P(this.geometry,this.reflectionMaterial),this.reflection.matrixAutoUpdate=!1,this.reflection.matrix.copy(ks),this.object3D.frustumCulled=!1,this.reflection.frustumCulled=!1,this.reflection.renderOrder=1,this.object3D.renderOrder=3,this.object3D.onBeforeRender=(e,t,n)=>{let r=e.getDrawingBufferSize(this.bufferSize),i=n.projectionMatrix.elements[5];(r.y!==this.bufferHeight||i!==this.projectionScale)&&(this.bufferHeight=r.y,this.projectionScale=i,this.applyViewScale())},this.rebuild()}get count(){return this.countValue}setMorphTarget(e){this.morphTarget=I(Number.isFinite(e)?e:0,0,1)}get morph(){return this.morphValue}setBuild(e){this.buildValue=I(Number.isFinite(e)?e:1,0,1),this.uniforms.uBuild.value=this.buildValue}get build(){return this.buildValue}burst(e,t=1){let n=Number.isFinite(t)?I(t,.2,1.8):1;this.burstClock>=0&&(this.prevClock=this.burstClock,this.prevDirWorld.copy(this.burstDirWorld),this.prevStrengthValue=this.burstStrengthValue),this.burstClock=0,this.burstStrengthValue=n,this.burstDirWorld.copy(e),this.burstDirWorld.lengthSq()<1e-8&&this.burstDirWorld.set(0,1,0),this.burstDirWorld.normalize(),this.uniforms.uBurstTime.value=0,this.uniforms.uBurstStrength.value=n,this.refreshBurstDirections()}get burstTime(){return this.burstClock}on(e,t){return this.listeners[e].add(t),()=>{this.listeners[e].delete(t)}}setFocusDistance(e){this.uniforms.uFocusDistance.value=Number.isFinite(e)&&e>.01?e:Ds}update(e,t){let n=this.uniforms;if(n.uTime.value=t,this.morphValue=tt(this.morphValue,this.morphTarget,Es,e),n.uMorph.value=this.morphValue,this.burstClock>=0){let t=this.burstClock;this.burstClock+=Math.max(0,e);let r=Sa.charge+Sa.hold;t<r&&this.burstClock>=r&&this.emit(`burstPeak`),this.burstClock>=Ca&&(this.burstClock=-1,this.emit(`burstEnd`)),n.uBurstTime.value=this.burstClock}this.prevClock>=0&&(this.prevClock+=Math.max(0,e),this.prevClock>=Ca&&(this.prevClock=-1),n.uPrevTime.value=this.prevClock),(this.burstClock>=0||this.prevClock>=0)&&this.refreshBurstDirections(),this.object3D.updateWorldMatrix(!0,!1),this.mirrorMatrix.multiplyMatrices(ks,this.object3D.matrixWorld),this.reflection.parent&&(this.reflection.parent.updateWorldMatrix(!0,!1),this.parentInverse.copy(this.reflection.parent.matrixWorld).invert(),this.mirrorMatrix.premultiply(this.parentInverse)),this.reflection.matrix.copy(this.mirrorMatrix)}resize(e,t,n){this.bufferHeight=Math.max(1,t*n),this.applyViewScale()}setQuality(e){this.quality=e,e.treeParticles===this.countValue?this.uniforms.uSizeBoost.value=this.sizeBoost(e.treeParticles):this.rebuild()}dispose(){this.geometry.dispose(),this.material.dispose(),this.reflectionMaterial.dispose(),this.listeners.burstPeak.clear(),this.listeners.burstEnd.clear()}rebuild(){let e=Math.max(0,Math.floor(this.quality.treeParticles)),t=Ss(e),n=new dt,r=new o(t.tree,3);n.setAttribute(`position`,r),n.setAttribute(`aTree`,r),n.setAttribute(`aGalaxy`,new o(t.galaxy,3)),n.setAttribute(`aSeed`,new o(t.seed,4)),n.setAttribute(`aColor`,new o(t.color,3)),n.setAttribute(`aSize`,new o(t.size,1)),n.setAttribute(`aKind`,new o(t.kind,1)),n.setAttribute(`aBuild`,new o(t.build,2)),n.boundingSphere=new f(ho.clone(),32);let i=this.geometry;this.geometry=n,this.object3D.geometry=n,this.reflection.geometry=n,i.dispose(),this.countValue=e,this.uniforms.uSizeBoost.value=this.sizeBoost(e)}sizeBoost(e){return I(Math.sqrt(Os/Math.max(1,e)),1,1.5)}applyViewScale(){this.uniforms.uViewScale.value=.5*this.bufferHeight*this.projectionScale}refreshBurstDirections(){let e=this.object3D.getWorldQuaternion(this.worldQuat).invert();this.uniforms.uBurstDir.value.copy(this.burstDirWorld).applyQuaternion(e),this.uniforms.uPrevDir.value.copy(this.prevDirWorld).applyQuaternion(e),this.uniforms.uPrevStrength.value=this.prevStrengthValue}emit(e){this.listeners[e].forEach(e=>e())}},js=480,Ms=[Y.gold,Y.iceBlue,Y.ringTeal],Ns=`
  attribute float aT;
  attribute float aSide;
  varying float vT;
  varying float vSide;
  void main() {
    vT = aT;
    vSide = aSide;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ps=`
  uniform float uProgress;
  uniform float uTime;
  uniform float uIntensity;
  uniform vec3 uColor;
  varying float vT;
  varying float vSide;

  void main() {
    // 彗星还没扫到的部分不显示
    float front = uProgress - vT;
    if (front < 0.0) discard;

    float edge = pow(1.0 - abs(vSide), 0.7);
    // 彗星头部白热，往尾部渐变
    float head = exp(-front * 26.0);
    float tail = 0.35 + 0.65 * exp(-front * 2.2);
    // 构建完成后：常驻光带，带内有两道向上流动的能量脉冲
    float done = smoothstep(0.94, 1.0, uProgress);
    float pulse = pow(0.5 + 0.5 * sin(vT * 18.85 - uTime * 2.4), 8.0);
    float base = mix(tail, uIntensity * (0.4 + 0.8 * pulse), done);
    float alpha = edge * base;

    vec3 c = mix(uColor, vec3(1.0, 0.98, 0.92), head * 0.8) * (0.9 + head * 3.2);
    gl_FragColor = vec4(c * alpha, alpha);
  }
`,Fs=`
  uniform float uSize;
  varying vec2 vUv;
  ${ko}
  void main() {
    vUv = uv;
    vec4 center = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    gl_Position = billboard(center, uv - 0.5, uSize);
  }
`,Is=`
  uniform float uAlpha;
  uniform float uTime;
  uniform vec3 uColor;
  varying vec2 vUv;
  void main() {
    vec2 q = (vUv - 0.5) * 2.0;
    float r = length(q);
    float core = exp(-r * 9.0);
    float glow = exp(-r * 3.2) * 0.4;
    vec2 qd = vec2(q.x + q.y, q.y - q.x) * 0.7071;
    float spikes = pow(max(0.0, 1.0 - abs(q.x) * 1.6), 5.0) + pow(max(0.0, 1.0 - abs(q.y) * 1.6), 5.0)
                 + 0.5 * (pow(max(0.0, 1.0 - abs(qd.x) * 3.0), 5.0) + pow(max(0.0, 1.0 - abs(qd.y) * 3.0), 5.0));
    spikes *= 1.0 - smoothstep(0.2, 1.0, r);
    float twinkle = 0.85 + 0.15 * sin(uTime * 18.0);
    vec3 c = mix(uColor, vec3(1.0), 0.7) * core * 1.7 + uColor * glow + vec3(1.0, 0.98, 0.92) * spikes * 0.75 * twinkle;
    gl_FragColor = vec4(c, (core + glow + spikes * 0.8) * uAlpha);
  }
`,Ls=`
  attribute float aStrand;
  attribute float aPhase;
  attribute vec3 aOffset;
  attribute float aSize;
  attribute vec4 aSeed;
  uniform float uTime;
  uniform float uBuild;
  uniform float uViewScale;
  uniform float uIntensity;
  varying vec3 vColor;
  varying float vAlpha;
  ${Oo}

  void main() {
    // 每颗粒子沿自己那条光带向上流动，速度略有差异
    float speed = 0.028 + aSeed.x * 0.022;
    float t = fract(aPhase + uTime * speed);
    float prog = strandCometTG(aStrand, uBuild);
    vec3 p = spiralPointG(aStrand, t) + aOffset * (0.5 + 0.5 * sin(uTime * 2.0 + aSeed.y * 6.2831853));

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float twinkle = 0.7 + 0.3 * sin(uTime * (3.0 + aSeed.z * 4.0) + aSeed.w * 6.2831853);
    gl_PointSize = clamp(aSize * twinkle * uViewScale / -mv.z, 1.0, 24.0);

    // 只在彗星已经扫过的区段可见；紧贴头部处更亮
    float visible = step(t, prog) * step(0.001, prog);
    float nearHead = exp(-max(prog - t, 0.0) * 30.0);
    vec3 tint = aStrand < 0.5 ? vec3(1.0, 0.74, 0.36) : (aStrand < 1.5 ? vec3(0.5, 0.8, 1.0) : vec3(0.28, 0.95, 0.8));
    vColor = mix(tint, vec3(1.0, 0.98, 0.92), nearHead) * (1.1 + nearHead * 2.4);
    // 整体亮度随光带一起退让：成型后只剩稀疏的流动微光
    vAlpha = visible * (0.75 + 0.25 * twinkle) * min(uIntensity, 1.0);
    gl_Position = projectionMatrix * mv;
  }
`,Rs=`
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    if (d > 0.5) discard;
    float a = smoothstep(0.5, 0.05, d);
    gl_FragColor = vec4(vColor * a, a * vAlpha);
  }
`,zs=class{object3D=new he;strands=[];flow;flowUniforms;cometPosition=new y;buildValue=1;intensity=1;completeFired=!0;listeners=[];constructor(e){for(let e=0;e<3;e++){let t=new V(Ms[e]),n=this.buildRibbon(e),r=new K({uniforms:{uProgress:{value:1},uTime:{value:0},uIntensity:{value:1},uColor:{value:t}},vertexShader:Ns,fragmentShader:Ps,transparent:!0,depthWrite:!1,side:2,blending:2}),i=new Oe(n,r);i.frustumCulled=!1,i.renderOrder=8;let a=new K({uniforms:{uSize:{value:.5},uAlpha:{value:0},uTime:{value:0},uColor:{value:t.clone()}},vertexShader:Fs,fragmentShader:Is,transparent:!0,depthWrite:!1,side:2,blending:2}),o=new Oe(new c(1,1),a);o.frustumCulled=!1,o.renderOrder=13,o.visible=!1,this.strands.push({mesh:i,comet:o}),this.object3D.add(i,o)}let t=Math.max(1,e.spiralParticles),n=Ve(4242),r=new Float32Array(t),i=new Float32Array(t),a=new Float32Array(t*3),s=new Float32Array(t),l=new Float32Array(t*4),u=new Float32Array(t*3);for(let e=0;e<t;e++){let t=e%3;r[e]=t,i[e]=n(),a[e*3]=(n()-.5)*.16,a[e*3+1]=(n()-.5)*.12,a[e*3+2]=(n()-.5)*.16,s[e]=.022+n()**2*.04;for(let t=0;t<4;t++)l[e*4+t]=n();let o=To(t,0);u.set([o.x,o.y,o.z],e*3)}let d=new dt;d.setAttribute(`position`,new o(u,3)),d.setAttribute(`aStrand`,new o(r,1)),d.setAttribute(`aPhase`,new o(i,1)),d.setAttribute(`aOffset`,new o(a,3)),d.setAttribute(`aSize`,new o(s,1)),d.setAttribute(`aSeed`,new o(l,4)),this.flowUniforms={uTime:{value:0},uBuild:{value:1},uViewScale:{value:600},uIntensity:{value:1}},this.flow=new P(d,new K({uniforms:this.flowUniforms,vertexShader:Ls,fragmentShader:Rs,transparent:!0,depthWrite:!1,blending:2})),this.flow.frustumCulled=!1,this.flow.renderOrder=7,this.object3D.add(this.flow)}get build(){return this.buildValue}on(e,t){return e===`buildComplete`?(this.listeners.push(t),()=>{let e=this.listeners.indexOf(t);e>=0&&this.listeners.splice(e,1)}):()=>void 0}setBuild(e){let t=G(e);if(t>=1&&this.buildValue<1&&!this.completeFired){this.completeFired=!0;for(let e of this.listeners)e()}t<1&&(this.completeFired=!1),this.buildValue=t}setIntensity(e){this.intensity=Math.max(0,e)}buildRibbon(e){let t=new Float32Array(5772),n=new Float32Array(1924),r=new Float32Array(1924),i=[],a=new y,s=.075;for(let o=0;o<2;o++)for(let c=0;c<=js;c++){let l=c/js;To(e,l,a);let u=Co(e)+R*bo*l,d=o===0?Math.cos(u)*s:0,f=o===0?Math.sin(u)*s:0,p=o===0?.3*s:s,m=o*962+c*2;t[m*3]=a.x-d,t[m*3+1]=a.y-p,t[m*3+2]=a.z-f,t[(m+1)*3]=a.x+d,t[(m+1)*3+1]=a.y+p,t[(m+1)*3+2]=a.z+f,n[m]=n[m+1]=l,r[m]=-1,r[m+1]=1,c<js&&i.push(m,m+1,m+2,m+1,m+3,m+2)}let c=new dt;return c.setAttribute(`position`,new o(t,3)),c.setAttribute(`aT`,new o(n,1)),c.setAttribute(`aSide`,new o(r,1)),c.setIndex(i),c}update(e,t){this.flowUniforms.uTime.value=t,this.flowUniforms.uBuild.value=this.buildValue,this.flowUniforms.uViewScale.value=Lo(),this.flowUniforms.uIntensity.value=this.intensity;for(let e=0;e<this.strands.length;e++){let{mesh:n,comet:r}=this.strands[e],i=n.material.uniforms,a=wo(e,this.buildValue);i.uProgress.value=a,i.uTime.value=t,i.uIntensity.value=this.intensity;let o=a>0&&a<1;if(r.visible=o,o){To(e,a,this.cometPosition),r.position.copy(this.cometPosition);let n=r.material.uniforms;n.uAlpha.value=Math.min(1,a*12,(1-a)*12),n.uTime.value=t}}}dispose(){for(let{mesh:e,comet:t}of this.strands)e.geometry.dispose(),e.material.dispose(),t.geometry.dispose(),t.material.dispose();this.flow.geometry.dispose(),this.flow.material.dispose()}},Bs=`
  uniform float uSize;
  varying vec2 vUv;
  ${ko}
  void main() {
    vUv = uv;
    vec4 center = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
    gl_Position = billboard(center, uv - 0.5, uSize);
  }
`,Vs=`
  uniform float uTime;
  uniform float uIgnite;
  uniform float uFlash;
  uniform vec3 uColor;
  varying vec2 vUv;

  void main() {
    vec2 q = (vUv - 0.5) * 2.0;
    float r = length(q);
    float a = atan(q.y, q.x);

    // 五角星轮廓：五个瓣，尖端朝上
    float lobes = 0.5 + 0.5 * cos(a * 5.0 - 1.5708);
    float starR = 0.11 + 0.17 * pow(lobes, 2.6);
    float body = 1.0 - smoothstep(starR - 0.045, starR + 0.012, r);

    // 六道衍射光芒：水平与竖直最长，对角线较短（幅度压低：光芒只做点缀，不能盖过星体轮廓）
    vec2 qd = vec2(q.x + q.y, q.y - q.x) * 0.7071;
    float rays = pow(max(0.0, 1.0 - abs(q.x) * 1.1), 6.0)
               + pow(max(0.0, 1.0 - abs(q.y) * 1.1), 6.0)
               + 0.42 * (pow(max(0.0, 1.0 - abs(qd.x) * 2.2), 6.0) + pow(max(0.0, 1.0 - abs(qd.y) * 2.2), 6.0));
    rays *= 1.0 - smoothstep(0.15, 1.0, r);
    float shimmer = 0.72 + 0.28 * sin(uTime * 0.9 + a * 3.0);

    float core = exp(-r * 9.5);
    float halo = exp(-r * 2.6) * 0.045;

    // 亮度整体压低：核心与光芒过亮时整颗星晕成一团白雾，五角星的形状反而看不清
    vec3 c = uColor * (body * 0.32 + core * 0.62 + halo) + vec3(1.0, 0.96, 0.86) * rays * 0.26 * shimmer;
    c *= 1.0 + uFlash * 1.6;
    float alpha = (body * 0.6 + core * 0.45 + halo + rays * 0.38) * uIgnite;
    gl_FragColor = vec4(c, alpha);
  }
`,Hs=class{object3D=new he;mesh;uniforms;igniteTarget=1;shown=1;flash=0;constructor(e){this.object3D.position.set(0,X.starY,0),this.uniforms={uTime:{value:0},uSize:{value:1.9},uIgnite:{value:1},uFlash:{value:0},uColor:{value:new V(Y.starWarm)}};let t=new K({uniforms:this.uniforms,vertexShader:Bs,fragmentShader:Vs,transparent:!0,depthWrite:!1,blending:2});this.mesh=new Oe(new c(1,1),t),this.mesh.frustumCulled=!1,this.mesh.renderOrder=12,this.object3D.add(this.mesh)}setIgnite(e){this.igniteTarget=Math.min(1,Math.max(0,e))}pulse(e){this.flash=Math.max(this.flash,e)}update(e,t){this.shown=this.igniteTarget<=0?0:tt(this.shown,this.igniteTarget,5,e),this.flash*=Math.exp(-4.5*e);let n=Math.sin(Math.PI*Math.min(1,this.shown))*.35;this.uniforms.uTime.value=t,this.uniforms.uSize.value=1.9*(1+.035*Math.sin(t*1.6))*(this.shown+n),this.uniforms.uIgnite.value=Math.min(1,this.shown*1.6),this.uniforms.uFlash.value=this.flash+5*this.shown*(1-this.shown),this.object3D.visible=this.shown>.004}dispose(){this.mesh.geometry.dispose(),this.mesh.material.dispose()}},Z=900,Us=(e,t)=>`rgba(${e[0]|0},${e[1]|0},${e[2]|0},${t})`,Ws=(e,t,n)=>[e[0]+(t[0]-e[0])*n,e[1]+(t[1]-e[1])*n,e[2]+(t[2]-e[2])*n];function Q(e,t,n,r,i,a){let o=e.createLinearGradient(t,n,r,i);for(let[e,t]of a)o.addColorStop(e,t);return o}function Gs(e,t,n,r,i,a){let o=e.createRadialGradient(t,n,0,t,n,r);return o.addColorStop(0,i),o.addColorStop(1,a),o}function Ks(e,t,n,r,i,a){e.fillStyle=Q(e,t,n,r,i,a),e.fillRect(0,0,Z,Z)}function qs(e,t){e.beginPath(),t.forEach(([t,n],r)=>r===0?e.moveTo(t,n):e.lineTo(t,n)),e.closePath()}function Js(e,t,n){qs(e,t),e.fillStyle=n,e.fill()}function Ys(e,t){qs(e,t),e.clip()}function Xs(e,t,n,r,i){e.fillStyle=i,e.beginPath(),e.arc(t,n,r,0,R),e.fill()}function Zs(e,t,n,r,i,a,o,s=2.4,c=`lighter`){e.save(),e.globalCompositeOperation=c,e.translate(t,n),e.scale(r,i);let l=e.createRadialGradient(0,0,0,0,0,1);for(let e=0;e<=14;e++){let t=e/14;l.addColorStop(t,Us(a,o*(1-t)**s))}e.fillStyle=l,e.fillRect(-1,-1,2,2),e.restore()}var Qs=new Map;function $s(e,t){let n=`${e.join(`,`)}|${t}`,r=Qs.get(n);if(!r){r=document.createElement(`canvas`),r.width=r.height=64;let i=r.getContext(`2d`);if(i){let n=i.createRadialGradient(32,32,0,32,32,32);for(let r=0;r<=16;r++){let i=r/16;n.addColorStop(i,Us(e,(1-i)**t))}i.fillStyle=n,i.fillRect(0,0,64,64)}Qs.set(n,r)}return r}function ec(e,t,n,r,i,a,o=2.2){let s=e.globalAlpha;e.globalAlpha=a,e.drawImage($s(i,o),t-r,n-r,r*2,r*2),e.globalAlpha=s}function tc(e,t,n,r,i,a=1){let o=e.globalAlpha;e.globalAlpha=a,e.fillStyle=Us(i,1),e.beginPath(),e.arc(t,n,r,0,R),e.fill(),e.globalAlpha=o}function nc(e,t,n,r,i,a){let o=e.createRadialGradient(t,n,0,t,n,r);o.addColorStop(0,Us(i,a*.82)),o.addColorStop(.7,Us(i,a)),o.addColorStop(.9,Us(i,a*1.08)),o.addColorStop(.965,Us(i,a*.42)),o.addColorStop(1,Us(i,0)),e.fillStyle=o,e.beginPath(),e.arc(t,n,r,0,R),e.fill()}function rc(e,t,n,r,i,a){for(let o=0;o<n;o++){let n=t()*Z,o=t()**1.25*r,s=.45+t()**2.2*i,c=.22+t()*a*(1-o/r*.45);e.fillStyle=t()<.16?`rgba(255,240,214,${c})`:`rgba(226,238,255,${c})`,e.beginPath(),e.arc(n,o,s,0,R),e.fill(),s>i*.8&&Zs(e,n,o,s*7,s*7,[190,220,255],c*.5,2.6)}}function ic(e,t,n){let{width:r,height:i}=e.canvas,a=e.getImageData(0,0,r,i),o=a.data;for(let e=0;e<o.length;e+=4){let r=(t()-.5)*n;o[e]+=r,o[e+1]+=r,o[e+2]+=r}e.putImageData(a,0,0)}function ac(e,t){let n=e.createRadialGradient(Z/2,Z/2,250,Z/2,Z/2,700);n.addColorStop(0,`rgba(2,4,12,0)`),n.addColorStop(1,`rgba(2,4,12,${t})`),e.fillStyle=n,e.fillRect(0,0,Z,Z)}function oc(e,t,n,r,i,a){e.save(),e.translate(t,n);for(let[t,n]of[[0,1],[Math.PI/4,.55]]){e.save(),e.rotate(t);let o=e.createLinearGradient(0,-r*n,0,r*n);o.addColorStop(0,Us(i,0)),o.addColorStop(.5,Us(i,a)),o.addColorStop(1,Us(i,0)),Js(e,[[0,-r*n],[r*.11,0],[0,r*n],[-r*.11,0]],o),e.restore()}e.restore()}function sc(e,t,n,r){Zs(e,t,n,540,4,[200,222,255],.34*r,1.4);for(let[i,a,o,s]of[[.55,26,[120,200,255],.1],[1.2,17,[255,196,150],.08],[1.7,36,[150,140,255],.05]])Zs(e,Z/2-(t-Z/2)*i,Z/2-(n-Z/2)*i,a,a,o,s*r,2)}function cc(e,t){let n=e=>{let n=.5+.5*Math.sin(e*t.freq+t.seed),r=.5+.5*Math.sin(e*t.freq*.43+t.seed*1.7),i=.5+.5*Math.sin(e*t.freq*2.31+t.seed*2.9),a=1-Math.abs(2*n-1)**1.3,o=.5+.5*Math.sin(e*t.freq*2.13+t.seed*3.7),s=(1-Math.abs(2*o-1))*.66;return(t.sharp*Math.max(a,s)+(1-t.sharp)*n)*(.6+.4*r)+.1*i},r=e=>Math.min(1,n(e)+.05*(.5+.5*Math.sin(e*t.freq*5.13+t.seed*4.3))+.02*(.5+.5*Math.sin(e*t.freq*11.7+t.seed*6.1))),i=t.snowLit??[236,246,255],a=t.snowShade??[150,180,222];for(let o=-4;o<=904;o+=1){let s=r(o),c=n(o+18)-n(o-18),l=be(.22,.78,.5-c*9),u=be(t.snowLine-.1,t.snowLine+.24,s);e.fillStyle=Us(Ws(Ws(t.foot,t.lit,l),Ws(a,i,l),u),1),e.fillRect(o,t.baseY-t.height*s,1,t.height*s+6)}}function lc(e,t,n,r){let i=1-r;return[i*i*e[0]+2*i*r*t[0]+r*r*n[0],i*i*e[1]+2*i*r*t[1]+r*r*n[1]]}function uc(e,t,n,r,i,a,o){let s=r-i,c=Math.max(6,Math.round(i/9)),l=[],u=[];for(let e=0;e<c;e++){let r=e/(c-1),o=s+i*.04+i*.92*r,d=Math.max(1.2,a*.5*r**.82);for(let e of[-1,1]){let i=d*(.86+t()*.28),a=i*(.22+t()*.16),s=[n,o],c=[n+e*i/2,o-a*.25],f=[n+e*i,o+a];l.push({from:s,ctrl:c,tip:f,t:r}),u.push(f)}}e.save(),e.lineCap=`round`,o.trunk&&(e.fillStyle=o.trunk,e.fillRect(n-a*.028,s+i*.3,a*.056,i*.72)),e.fillStyle=o.boughs,e.beginPath(),e.moveTo(n,s);for(let t=1;t<u.length;t+=2)e.lineTo(u[t][0],u[t][1]);e.lineTo(n+a*.03,r),e.lineTo(n-a*.03,r);for(let t=u.length-2;t>=0;t-=2)e.lineTo(u[t][0],u[t][1]);e.closePath(),e.fill(),e.strokeStyle=o.boughs;for(let{from:r,ctrl:i,tip:a,t:o}of l){let s=Math.hypot(a[0]-r[0],a[1]-r[1]),c=Math.sign(a[0]-n),l=3+Math.round(s/9);e.lineWidth=.9+o*.9;for(let n=0;n<l;n++){let[o,u]=lc(r,i,a,.28+n/l*.72+t()*.03),d=(3+s*.14)*(1-n/l*.3)*(.7+t()*.6);e.beginPath(),e.moveTo(o,u),e.lineTo(o+c*d*.18,u+d),e.stroke()}e.beginPath(),e.moveTo(a[0],a[1]),e.lineTo(a[0]+c*s*.04,a[1]+s*.14+2),e.stroke()}if(o.snow){e.strokeStyle=o.snow;for(let n=0;n<c;n++){let r=.2+t()*.7+n/c*.2;for(let i of[0,1]){let{from:a,ctrl:o,tip:s,t:c}=l[n*2+i],u=Math.min(1,r*(.7+t()*.5));if(u<.5)continue;e.lineWidth=(.9+c*1.6)*(.6+u*.9);let d=.86/9,f=Math.floor(t()*2);for(;f<9;){let n=Math.min(9-f,1+Math.floor(t()*(2+u*4))),r=.1+f*d,[i,c]=lc(a,o,s,r),[l,p]=lc(a,o,s,r+n*d);e.beginPath(),e.moveTo(i,c-.8),e.lineTo(l,p-.8),e.stroke(),f+=n+(t()<.25+u*.5?0:1)}}}}e.restore()}function dc(e,t,n,r,i,a){e.beginPath();for(let o=0;o<a;o++){let s=o/a,c=(o+1)/a,l=i*.5*(.2+.8*c);e.moveTo(t,n-r*(1-s*.84)),e.lineTo(t+l,n-r*(1-c*.84)),e.lineTo(t-l,n-r*(1-c*.84)),e.closePath()}e.fill()}function fc(e,t,n,r,i,a,o,s){e.save(),e.globalAlpha=s,e.strokeStyle=o,e.lineCap=`round`,e.lineWidth=3.4,e.beginPath(),e.moveTo(n[0],n[1]),e.quadraticCurveTo(r[0],r[1],i[0],i[1]),e.stroke(),e.lineWidth=1.5;for(let o=.06;o<1;o+=.042){let[s,c]=lc(n,r,i,o),[l,u]=lc(n,r,i,o+.02),d=l-s,f=u-c,p=Math.hypot(d,f)||1;d/=p,f/=p;let m=-f>0?1:-1,h=a*(1-o*.55)*(.7+t()*.6),g=-f*m*.86+d*.5,_=d*m*.86+f*.5;e.beginPath(),e.moveTo(s,c),e.lineTo(s+g*h,c+_*h),e.stroke();for(let n=0;n<3;n++){let r=.35+n*.25,i=s+g*h*r,a=c+_*h*r;e.beginPath(),e.moveTo(i,a),e.lineTo(i+g*h*.34+d*h*(t()-.5)*.7,a+_*h*.34+h*.22),e.stroke()}}e.restore()}function pc(e,t){let n=t.x0??-20,r=t.x1??920,i=e=>t.baseY+t.ampA*Math.sin(e*t.freqA+t.phase)+t.ampB*Math.sin(e*t.freqB+t.phase*1.7),a=e=>5*Math.sin(e*.19+t.phase*3)+3.2*Math.sin(e*.41+1.3)+1.8*Math.sin(e*.83+2.1),o=e=>.22+.78*(.5+.5*Math.sin(e*.071+2.2*Math.sin(e*.013+t.phase)+t.phase*5))**3,s=e=>be(n,n+120,e)*be(r,r-120,e),c=e=>t.length*(.45+.75*(.5+.5*Math.sin(e*.0043+t.phase*2.3)))*(.7+.5*o(e));e.save(),e.globalCompositeOperation=`lighter`;for(let l=n;l<=r;l+=1.5){let n=i(l)+a(l),r=t.alpha*o(l)*s(l);if(r<.002)continue;let u=c(l),d=e.createLinearGradient(0,n,0,n-u);d.addColorStop(0,Us(t.bottom,r*1.25)),d.addColorStop(.03,Us(t.bottom,r)),d.addColorStop(.22,Us(t.mid,r*.62)),d.addColorStop(.6,Us(t.mid,r*.24)),d.addColorStop(1,Us(t.top,0)),e.fillStyle=d,e.fillRect(l,n-u,1.8,u)}for(let a=n;a<r;a+=26)Zs(e,a,i(a)-t.length*.26,74,t.length*.36,t.mid,t.alpha*1.5*o(a)*s(a),2.2);for(let c=n;c<r;c+=13)Zs(e,c,i(c)+a(c),24,13,t.bottom,t.alpha*1.9*o(c)*s(c),2);e.restore()}function mc(e,t,n,r){let i=e=>Math.sin(r+e*2.1);e.beginPath(),e.moveTo(-10,910),e.lineTo(-10,t+n*i(0)),e.bezierCurveTo(Z*.16,t-n*(1.3+i(1)*.5),Z*.36,t+n*(1.1+i(2)*.4),Z*.56,t+n*i(3)),e.bezierCurveTo(Z*.72,t-n*(.9+i(4)*.4),Z*.9,t+n*(1.2+i(5)*.3),910,t-n*i(6)*.6),e.lineTo(910,910),e.closePath()}function hc(e,t,n){for(let[r,i,a,o,s]of n)for(let n=0;n<r;n++){let n=t()*Z,r=t()*Z,c=i+t()*(a-i),l=o+t()*(s-o);e.fillStyle=c>3?Gs(e,n,r,c,`rgba(255,255,255,${l})`,`rgba(240,246,255,0)`):`rgba(255,255,255,${l})`,e.beginPath(),e.arc(n,r,c,0,R),e.fill()}}var gc=[[255,176,76],[255,96,92],[110,214,255],[255,224,168],[255,140,60]];function _c(e,t,n,r,i,a,o,s){let c=(e,t,n,r)=>(1-r)*(1-r)*e+2*(1-r)*r*t+r*r*n,l=[];for(let e=1;e<i;e++){let o=e/i;l.push([c(t[0],n[0],r[0],o),c(t[1],n[1],r[1],o)+a*2.6,gc[s[e%s.length]]])}e.save(),e.strokeStyle=`rgba(24,15,15,0.9)`,e.lineWidth=Math.max(1.4,a*.26),e.beginPath(),e.moveTo(t[0],t[1]),e.quadraticCurveTo(n[0],n[1],r[0],r[1]),e.stroke(),e.fillStyle=`#1b1210`;for(let[t,n]of l)e.fillRect(t-a*.45,n-a*2.3,a*.9,a*1.6);e.globalCompositeOperation=`lighter`;for(let[t,n,r]of l)Zs(e,t,n,a*6.5,a*6.5,r,o,2.4),tc(e,t,n,a,r,1),tc(e,t,n,a*.5,[255,250,236],.95);e.restore()}function vc(e,t){Ks(e,0,0,0,Z,[[0,`#01030f`],[.4,`#040d26`],[.7,`#08203f`],[.86,`#0d3450`],[1,`#071a2e`]]),Zs(e,450,640,700,150,[40,120,140],.22,2.2),rc(e,t,300,600,1.6,1),pc(e,{baseY:215,ampA:34,freqA:.0038,ampB:14,freqB:.0105,phase:3.1,length:190,alpha:.07,bottom:[120,235,255],mid:[110,200,235],top:[170,120,255],x0:110,x1:900}),pc(e,{baseY:335,ampA:42,freqA:.0047,ampB:17,freqB:.0121,phase:1.9,length:250,alpha:.12,bottom:[110,255,215],mid:[80,240,190],top:[150,120,255],x0:-40,x1:940}),pc(e,{baseY:478,ampA:58,freqA:.0058,ampB:22,freqB:.0143,phase:.4,length:320,alpha:.2,bottom:[160,255,190],mid:[70,250,165],top:[140,110,255],x0:-40,x1:940}),cc(e,{baseY:660,height:150,freq:.0062,sharp:.5,seed:.7,foot:[14,40,78],lit:[96,206,172],snowLine:.5,snowLit:[196,240,226],snowShade:[70,150,140]}),e.fillStyle=Q(e,0,590,0,700,[[0,`rgba(30,110,120,0)`],[1,`rgba(30,110,120,0.28)`]]),e.fillRect(0,580,Z,130),cc(e,{baseY:728,height:230,freq:.0041,sharp:.6,seed:2.3,foot:[5,18,46],lit:[44,124,132],snowLine:.62,snowLit:[120,190,190],snowShade:[30,90,100]}),cc(e,{baseY:806,height:150,freq:.0036,sharp:.7,seed:4.1,foot:[2,7,22],lit:[18,54,84],snowLine:1.5}),e.fillStyle=Q(e,0,786,0,830,[[0,`rgba(2,7,22,0)`],[1,`#020716`]]),e.fillRect(0,786,Z,114),mc(e,830,20,.8),e.fillStyle=Q(e,0,806,0,Z,[[0,`#0a1a34`],[1,`#030814`]]),e.fill();for(let[t,n,r,i]of[[150,16,46,.1],[330,22,60,.14],[560,14,40,.09],[716,19,52,.11]])Zs(e,t,870,n,r,[90,255,190],i,1.8);uc(e,t,792,892,250,150,{boughs:`#01040c`}),uc(e,t,684,904,150,96,{boughs:`#020710`}),uc(e,t,64,908,132,86,{boughs:`#01040c`}),ic(e,t,3),ac(e,.5)}function yc(e,t){Ks(e,0,0,0,Z,[[0,`#101f44`],[.4,`#264776`],[.68,`#52729f`],[.84,`#8aa3c6`],[1,`#a4b8d4`]]),rc(e,t,60,300,.9,.5),Zs(e,660,182,320,320,[214,228,255],.42,2.6),Zs(e,660,182,170,170,[236,242,255],.32,2.2),Xs(e,660,182,64,Q(e,602,130,720,234,[[0,`#fffef8`],[.7,`#f6f3e4`],[1,`#e4e0cf`]])),e.save(),e.beginPath(),e.arc(660,182,64,0,R),e.clip();for(let[t,n,r,i]of[[642,196,30,.3],[680,166,24,.24],[670,214,18,.2],[634,160,14,.18],[692,196,11,.18]])e.fillStyle=Gs(e,t,n,r,`rgba(166,164,144,${i})`,`rgba(166,164,144,0)`),e.fillRect(t-r,n-r,r*2,r*2);e.fillStyle=Q(e,660,118,660,246,[[0,`rgba(255,255,245,0.28)`],[1,`rgba(150,150,140,0.12)`]]),e.fillRect(590,110,140,150),e.restore(),sc(e,660,182,1);for(let[t,n,r,i,a]of[[610,226,230,14,.32],[712,142,180,9,.24],[486,172,160,7,.18],[790,250,150,6,.16]])Zs(e,t,n,r,i,[226,234,250],a,1.7,`source-over`);cc(e,{baseY:598,height:112,freq:.0062,sharp:.5,seed:1.4,foot:[92,114,154],lit:[128,150,190],snowLine:.82,snowLit:[232,240,252],snowShade:[150,170,206]}),e.fillStyle=Q(e,0,526,0,628,[[0,`rgba(172,192,224,0)`],[1,`rgba(180,198,226,0.72)`]]),e.fillRect(0,500,Z,140),cc(e,{baseY:646,height:150,freq:.0046,sharp:.6,seed:3.6,foot:[58,82,124],lit:[104,130,172],snowLine:.84,snowLit:[232,240,252],snowShade:[150,170,206]}),e.fillStyle=Q(e,0,566,0,672,[[0,`rgba(172,192,224,0)`],[1,`rgba(182,200,228,0.6)`]]),e.fillRect(0,540,Z,140);for(let[t,n,r,i]of[[684,26,.4,[[0,`#b9cbe6`],[1,`#cbd9ee`]]],[752,34,2.1,[[0,`#d5e0f3`],[1,`#e2eaf8`]]],[838,30,4,[[0,`#e9effb`],[1,`#f7faff`]]]])mc(e,t,n,r),e.fillStyle=Q(e,0,t-n*1.5,0,Z,i),e.fill(),e.save(),mc(e,t,n,r),e.clip(),Zs(e,200+r*60,t+34,280,44,[108,136,190],.4,1.7,`source-over`),Zs(e,720-r*30,t+60,320,50,[112,140,194],.32,1.7,`source-over`),e.restore();e.save(),e.lineCap=`round`;for(let n=0;n<9;n++){let n=770+t()*120,r=60+t()*700,i=90+t()*190;e.strokeStyle=`rgba(255,255,255,${.2+t()*.25})`,e.lineWidth=1.6,e.beginPath(),e.moveTo(r,n),e.quadraticCurveTo(r+i*.5,n-5-t()*4,r+i,n+1),e.stroke(),e.strokeStyle=`rgba(124,152,204,0.26)`,e.beginPath(),e.moveTo(r,n+2.4),e.quadraticCurveTo(r+i*.5,n-2.6,r+i,n+3.4),e.stroke()}e.restore(),Js(e,[[352,782],[366,804],[66,882],[190,838]],Q(e,340,786,70,866,[[0,`rgba(92,118,174,0.55)`],[1,`rgba(92,118,174,0)`]])),uc(e,t,330,794,474,272,{boughs:Q(e,0,320,0,794,[[0,`#0a1530`],[1,`#172b52`]]),snow:`rgba(238,244,255,0.95)`,trunk:`#0a1228`}),hc(e,t,[[170,.7,1.5,.3,.6],[90,1.5,2.6,.6,.95],[24,3.2,6.5,.45,.9]]),ic(e,t,2.5),ac(e,.28)}function bc(e,t){Ks(e,0,0,0,Z,[[0,`#1d1319`],[.6,`#140c10`],[1,`#090508`]]),Zs(e,420,380,640,560,[130,70,48],.62,2.2),Zs(e,700,240,420,380,[90,50,40],.36,2.2);let n=[0,0,0,3,0,4,2,3],r=()=>gc[n[Math.floor(t()*n.length)]];e.save(),e.globalCompositeOperation=`lighter`;for(let n=0;n<84;n++)nc(e,t()*Z,t()*Z*.96,7+t()*15,r(),.14+t()*.22);e.restore(),_c(e,[-30,236],[450,560],[930,186],26,8,.42,[0,1,0,3,0,2]),_c(e,[110,-24],[380,300],[900,56],22,4.5,.26,[3,0,4,0]),_c(e,[-40,420],[300,640],[700,330],16,3.2,.18,[4,0,3,0]);let i=[];for(let e=0;e<24;e++)i.push([t()*Z,t()*Z*.92,30+t()*38,r()]);e.save(),e.globalCompositeOperation=`lighter`;for(let[n,r,a,o]of i)nc(e,n,r,a,o,.26+t()*.24);e.restore(),e.fillStyle=Q(e,0,650,0,Z,[[0,`rgba(9,5,8,0)`],[.3,`rgba(9,5,8,0.74)`],[1,`rgba(6,3,6,0.96)`]]),e.fillRect(0,640,Z,260),e.save(),e.globalCompositeOperation=`lighter`;let a=[[214,20,78,gc[0],.2],[426,26,98,gc[1],.17],[642,18,70,gc[2],.15],[792,22,88,gc[3],.19]];for(let[t,n,r,i,o]of a)Zs(e,t,766,n,r,i,o,1.8);for(let[t,n,r]of i.slice(0,6))tc(e,t,n,r*.11,[255,250,240],.9*Math.min(1,r/50));for(let n=0;n<7;n++)nc(e,t()*Z,t()*Z,96+t()*70,r(),.07+t()*.08);e.restore(),e.save(),e.globalCompositeOperation=`lighter`,nc(e,190,850,150,gc[0],.2),nc(e,60,780,96,gc[1],.12),e.restore(),fc(e,t,[-30,912],[150,790],[440,716],44,`#6a4230`,.34),fc(e,t,[-30,916],[150,794],[440,720],44,`#2a1c1a`,.3),fc(e,t,[-30,912],[150,790],[440,716],44,`#0a0608`,.92),ic(e,t,4),ac(e,.52)}function xc(e,t){Ks(e,0,0,0,Z,[[0,`#13264e`],[.55,`#0b1a3a`],[1,`#040b1f`]]),Zs(e,450,260,540,340,[60,110,190],.28,2.2),e.save(),e.globalCompositeOperation=`lighter`,_c(e,[-40,120],[420,300],[940,96],24,5,.24,[0,1,3,0,2]);for(let n=0;n<18;n++)nc(e,t()*Z,t()*520,22+t()*46,n%5==2?gc[2]:gc[n%2],.07+t()*.09);for(let n=0;n<50;n++)ec(e,t()*Z,t()*Z,3+t()*5,[255,226,170],.3+t()*.5,2.6);e.restore(),e.fillStyle=Q(e,0,560,0,Z,[[0,`rgba(14,27,58,0)`],[.5,`rgba(13,25,54,0.72)`],[1,`#050d24`]]),e.fillRect(0,560,Z,340),Zs(e,450,760,440,90,[255,120,120],.14,2.2);let n=(e,t,n)=>[450+(e-t)*.866,418+(e+t)*.5-(n-268)],r=[[0,`#a87318`],[.12,`#d8a83e`],[.46,`#f6d472`],[.5,`#fff0b4`],[.54,`#f6d472`],[.88,`#d8a83e`],[1,`#a87318`]],i=[[0,`#8a5f14`],[.12,`#b8882c`],[.46,`#dcb558`],[.5,`#f3d684`],[.54,`#dcb558`],[.88,`#b8882c`],[1,`#8a5f14`]],a=(t,n,r)=>Q(e,t[0],t[1],n[0],n[1],r),o=(e,t,n)=>a(e,t,n.map((e,t)=>[t/Math.max(1,n.length-1),e])),s={front:[`#d2334c`,`#a81c31`],side:[`#8e1526`,`#670c1b`],lidFront:[`#aa1f35`,`#8a1426`],lidSide:[`#70101f`,`#540a15`],top:[`#f2586e`,`#c92a42`]},c=(n,r)=>{let i=n.reduce((e,t)=>e+t[0],0)/n.length,a=n.reduce((e,t)=>e+t[1],0)/n.length,o=Math.max(...n.map(e=>Math.hypot(e[0]-i,e[1]-a)));e.save(),Ys(e,n),e.fillStyle=Gs(e,i,a,o,`rgba(255,205,200,${.1*r})`,`rgba(30,2,10,${.5*r})`),e.fillRect(0,0,Z,Z);let s=[[`rgba(255,214,206,${.07*r})`,900],[`rgba(36,2,12,${.09*r})`,900]];for(let[n,r]of s){e.fillStyle=n;for(let n=0;n<r;n++)e.fillRect(i+(t()-.5)*o*2,a+(t()-.5)*o*2,1.4,1.4)}e.restore()};e.save(),e.translate(450,674),e.transform(.866,.5,-.866,.5,0,0),e.scale(240,162),e.fillStyle=Gs(e,0,0,1,`rgba(0,0,0,0.7)`,`rgba(0,0,0,0)`),e.fillRect(-1,-1,2,2),e.restore();let l=[n(-200,122,0),n(200,122,0),n(200,122,268),n(-200,122,268)],u=[n(200,122,0),n(200,-122,0),n(200,-122,268),n(200,122,268)];Js(e,u,o(n(200,122,0),n(200,-122,268),s.side)),Js(e,l,o(n(-200,122,268),n(200,122,0),s.front)),c(u,1),c(l,.7),Js(e,[n(-31,122,0),n(31,122,0),n(31,122,268),n(-31,122,268)],a(n(-31,122,0),n(31,122,0),r)),Js(e,[n(200,31,0),n(200,-31,0),n(200,-31,268),n(200,31,268)],a(n(200,31,0),n(200,-31,0),i));let d=(t,n,r,i)=>{let a=-(n[1]-t[1]),o=n[0]-t[0],s=Math.hypot(a,o)||1,c=o>0?1:-1,l=(t[0]+n[0])/2,u=(t[1]+n[1])/2;return Q(e,l,u,l+a/s*r*c,u+o/s*r*c,[[0,`rgba(24,3,9,${i})`],[1,`rgba(24,3,9,0)`]])};for(let[t,r,i,a]of[[l,n(-200,122,268),n(200,122,268),.46],[u,n(200,122,268),n(200,-122,268),.55]])e.save(),Ys(e,t),e.fillStyle=d(r,i,34,a),e.fillRect(0,0,Z,Z),e.restore();let f=[n(-216,138,268),n(216,138,268),n(216,138,294),n(-216,138,294)],p=[n(216,138,268),n(216,-138,268),n(216,-138,294),n(216,138,294)],m=[n(-216,-138,294),n(216,-138,294),n(216,138,294),n(-216,138,294)];Js(e,f,o(n(-216,138,268),n(216,138,294),s.lidFront)),Js(e,p,o(n(216,138,268),n(216,-138,294),s.lidSide)),Js(e,m,o(n(-216,-138,294),n(216,138,294),s.top)),c(m,.9),Js(e,[n(-31,138,268),n(31,138,268),n(31,138,294),n(-31,138,294)],a(n(-31,138,268),n(31,138,268),r)),Js(e,[n(216,31,268),n(216,-31,268),n(216,-31,294),n(216,31,294)],a(n(216,31,268),n(216,-31,268),i)),Js(e,[n(-31,-138,294),n(31,-138,294),n(31,138,294),n(-31,138,294)],a(n(31,-138,294),n(-31,138,294),i)),Js(e,[n(-216,-31,294),n(216,-31,294),n(216,31,294),n(-216,31,294)],a(n(-216,31,294),n(216,-31,294),r));let h=(t,n,r,i)=>{e.beginPath(),e.moveTo(t[0],t[1]),e.lineTo(n[0],n[1]),e.strokeStyle=r,e.lineWidth=i,e.stroke()};h(n(-216,-31,294),n(216,-31,294),`rgba(110,70,10,0.55)`,1.4),h(n(-216,31,294),n(216,31,294),`rgba(110,70,10,0.55)`,1.4),h(n(-31,-138,294),n(-31,138,294),`rgba(110,70,10,0.5)`,1.4),h(n(31,-138,294),n(31,138,294),`rgba(110,70,10,0.5)`,1.4),e.save(),Ys(e,m),e.globalCompositeOperation=`lighter`,e.fillStyle=Q(e,260,150,660,430,[[0,`rgba(255,225,220,0.26)`],[.5,`rgba(255,225,220,0.04)`],[1,`rgba(255,225,220,0)`]]),e.fillRect(0,0,Z,Z),e.restore(),h(n(216,138,294),n(216,-138,294),`rgba(150,232,255,0.5)`,2.2),h(n(200,-122,0),n(200,-122,268),`rgba(150,232,255,0.34)`,2),h(n(200,122,0),n(200,122,268),`rgba(40,4,10,0.5)`,1.2),h(n(-216,138,268),n(-216,-138,294),`rgba(40,4,10,0.5)`,1.2),h(n(216,-138,268),n(216,-138,294),`rgba(40,4,10,0.5)`,1.2);let[g,_]=n(0,0,294),v=(e,t,n,r,i)=>{let a=[],o=[];for(let s=0;s<=22;s++){let c=s/22,[l,u]=lc(e,t,n,c),d=2*(1-c)*(t[0]-e[0])+2*c*(n[0]-t[0]),f=2*(1-c)*(t[1]-e[1])+2*c*(n[1]-t[1]),p=Math.hypot(d,f)||1,m=(r+(i-r)*c)/2;a.push([l-f/p*m,u+d/p*m]),o.push([l+f/p*m,u-d/p*m])}let s=lc(e,t,n,.86);return{outline:[...a,s,...o.reverse()],edges:[a,o]}};for(let t of[-1,1]){let n=[g+t*6,_-6],r=[g+t*30,_+70],i=[g+t*80,_+128],{outline:a,edges:o}=v(n,r,i,34,50);for(let[t,n,r]of[[7,9,.13],[3,4,.2]])Js(e,a.map(([e,r])=>[e+t,r+n]),`rgba(40,4,10,${r})`);Js(e,a,Q(e,n[0],n[1],i[0],i[1],[[0,`#8a5f14`],[.45,`#c89a34`],[1,`#f0d47c`]])),e.save(),e.lineCap=`round`,e.strokeStyle=`rgba(255,244,190,0.62)`,e.lineWidth=5,e.beginPath();let s=lc(n,r,i,.2);e.moveTo(s[0]-t*4,s[1]),e.quadraticCurveTo(r[0]-t*5,r[1],i[0]-t*9,i[1]-12),e.stroke(),e.strokeStyle=`rgba(96,58,8,0.5)`,e.lineWidth=1.6;for(let t of o)e.beginPath(),t.forEach(([t,n],r)=>r===0?e.moveTo(t,n):e.lineTo(t,n)),e.stroke();e.restore()}let y=t=>{e.save(),e.translate(g,_-14),e.rotate(t*.6),e.scale(t,1),e.fillStyle=Q(e,0,-52,0,44,[[0,`#ffefa6`],[.34,`#eec458`],[.62,`#c48f2a`],[1,`#8f6017`]]),e.beginPath(),e.moveTo(-6,-9),e.bezierCurveTo(-34,-52,-104,-58,-130,-14),e.bezierCurveTo(-142,8,-112,34,-66,30),e.bezierCurveTo(-34,27,-12,16,-6,9),e.closePath(),e.fill(),e.fillStyle=`#6e0f20`,e.beginPath(),e.ellipse(-82,-8,30,8,-.12,0,R),e.fill(),e.strokeStyle=`rgba(70,42,6,0.55)`,e.lineWidth=5,e.beginPath(),e.ellipse(-82,-7,30,9,-.12,.1,Math.PI-.1),e.stroke(),e.strokeStyle=`rgba(255,250,218,0.8)`,e.lineWidth=6,e.lineCap=`round`,e.beginPath(),e.moveTo(-20,-20),e.bezierCurveTo(-46,-44,-98,-48,-122,-18),e.stroke(),e.fillStyle=`rgba(90,54,8,0.26)`,e.beginPath(),e.moveTo(-14,14),e.bezierCurveTo(-44,32,-104,36,-124,12),e.bezierCurveTo(-100,30,-44,26,-14,14),e.closePath(),e.fill(),e.strokeStyle=`rgba(120,76,14,0.42)`,e.lineWidth=2;for(let[t,n,r,i]of[[-12,-8,-48,-14],[-12,0,-52,2],[-12,8,-46,16]])e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo((t+r)/2,(n+i)/2-4,r,i),e.stroke();e.restore()};y(-1),y(1),e.fillStyle=Q(e,g-20,_-42,g+20,_+4,[[0,`#fff0ae`],[.5,`#e6b848`],[1,`#a8751c`]]),e.beginPath(),e.ellipse(g,_-14,21,27,0,0,R),e.fill(),e.strokeStyle=`rgba(255,250,220,0.7)`,e.lineWidth=4,e.beginPath(),e.ellipse(g,_-16,13,18,0,Math.PI*1.1,Math.PI*1.9),e.stroke(),e.save(),e.globalCompositeOperation=`lighter`;let b=[[n(-160,150,110),16],[n(216,-60,281),13],[n(31,138,294),11]];for(let[[t,n],r]of b)oc(e,t,n,r,[255,244,214],.85);for(let r=0;r<18;r++){let r=t()<.5?n(-200+t()*400,122,t()*268):n(200,-122+t()*244,t()*268);ec(e,r[0],r[1],4+t()*4,[255,236,190],.35+t()*.4,2.6)}e.restore(),ic(e,t,3),ac(e,.46)}function Sc(e,t){Ks(e,0,0,0,Z,[[0,`#050c24`],[.55,`#0a1a44`],[1,`#060e28`]]),Zs(e,450,520,520,560,[50,110,200],.32,2.2),e.save(),e.translate(450,400),e.rotate(-.5),Zs(e,0,0,620,120,[96,124,200],.2,2),Zs(e,0,0,420,60,[150,170,230],.1,2),e.restore(),rc(e,t,150,Z,1.2,.7);let n=e=>292*(1-e)**.92+8,r=[244,248,255],i=[150,212,255],a=[96,164,255],o=[255,210,122],s=[90,255,215];e.fillStyle=Q(e,428,0,472,0,[[0,`#2e1c10`],[.5,`#62412a`],[1,`#2e1c10`]]),e.fillRect(430,738,40,62),e.save(),e.globalCompositeOperation=`lighter`;for(let r=0;r<800;r++){let r=t(),o=n(r)*Math.sqrt(t())*.92;ec(e,450+(t()*2-1)*o,122+620*r,1.6+t()*2.4,t()<.6?a:i,.12+t()*.24,2.6)}for(let a=0;a<7;a++){let s=a/7,c=(a+1)/7,l=122+620*s,u=122+620*c,d=n(s);for(let n=0;n<340;n++){let n=.4+.6*t()**.3,a=450+(t()*2-1)*d*n,s=qe(u,l,n**2.1)+(t()-.5)*7,c=t(),f=c<.05?o:c<.5?r:i;ec(e,a,s,2.2+t()*4.6,f,.4+t()*.6,2.3)}for(let n of[-1,1]){let r=450+n*d*(.62+t()*.3),i=qe(u,l,.72);ec(e,r,i,22,o,.75,2),tc(e,r,i,4.6,[255,240,200])}}for(let t=0;t<3;t++){let r=t/3*R;for(let t=0;t<150;t++){let i=.1+.7*t/149,a=r+R*5.5*i,o=450+Math.cos(a)*(n(i)*.97+6),c=122+620*i,l=.5+.5*Math.sin(a);ec(e,o,c,3.4+l*3,s,.26+l*.5,2.2)}}Zs(e,450,804,340,46,[130,220,255],.36,2);for(let r=0;r<50;r++){let r=.08+t()*.86;ec(e,450+(t()<.5?-1:1)*(n(r)+24+t()*120),122+620*r+(t()-.5)*60,3+t()*4.5,t()<.6?o:s,.3+t()*.45,2.6)}for(let n=0;n<10;n++)ec(e,450+(n%2==0?-1:1)*(250+t()*220),620+t()*280,60+t()*60,i,.08+t()*.05,2);ec(e,450,92,210,o,.34,2.6),ec(e,450,92,92,[255,240,200],.8,2.2);for(let[t,n,r,i]of[[0,150,3.2,1],[Math.PI/2,112,2.8,.95],[Math.PI/4,50,2,.8],[-Math.PI/4,50,2,.8]]){e.save(),e.translate(450,92),e.rotate(t);let a=e.createLinearGradient(0,-n,0,n);a.addColorStop(0,Us([255,246,214],0)),a.addColorStop(.5,Us([255,248,224],i)),a.addColorStop(1,Us([255,246,214],0)),Js(e,[[0,-n],[r,0],[0,n],[-r,0]],a),e.restore()}tc(e,450,92,9,[255,253,244]),e.restore(),ic(e,t,3),ac(e,.46)}function Cc(e,t){Ks(e,0,0,0,Z,[[0,`#071332`],[.35,`#15325f`],[.6,`#2f5685`],[.72,`#6f8fb6`],[616/Z,`#a2b6d0`],[1,`#a2b6d0`]]),pc(e,{baseY:262,ampA:34,freqA:.0044,ampB:13,freqB:.0117,phase:2.2,length:200,alpha:.075,bottom:[120,255,210],mid:[80,220,190],top:[140,120,255],x0:60,x1:900}),rc(e,t,90,360,1,.6),cc(e,{baseY:622,height:130,freq:.0052,sharp:.45,seed:1.1,foot:[40,62,100],lit:[110,140,176],snowLine:.25}),e.fillStyle=Q(e,0,548,0,624,[[0,`rgba(176,196,222,0)`],[1,`rgba(182,200,226,0.82)`]]),e.fillRect(0,530,Z,100),e.fillStyle=`#2a4469`;for(let n=-14;n<914;n+=17+t()*20){let r=36+t()*28;dc(e,n,626+t()*6,r,r*.62,4)}e.fillStyle=`#182e54`;for(let n=-14;n<914;n+=22+t()*26){let r=60+t()*48;dc(e,n,646+t()*8,r,r*.6,4)}e.fillStyle=Q(e,0,634,0,Z,[[0,`#9fb5d3`],[.3,`#bcd0e7`],[.7,`#dbe7f5`],[1,`#eef4fc`]]),e.fillRect(0,634,Z,266),Zs(e,250,730,300,40,[120,150,200],.28,2,`source-over`),Zs(e,760,800,320,44,[118,148,198],.24,2,`source-over`);let n=[[248,498],[632,498],[632,728],[248,728]];for(let t=498,n=0;t<728;t+=18,n++)e.fillStyle=n%2==0?`#6b4a33`:`#5e402c`,e.fillRect(248,t,384,18),e.fillStyle=`rgba(255,222,184,0.12)`,e.fillRect(248,t,384,3),e.fillStyle=`rgba(20,10,6,0.46)`,e.fillRect(248,t+16,384,2),Xs(e,248,t+9,8.4,`#8d6648`),Xs(e,248,t+9,4.4,`#664732`);e.save(),Ys(e,n),e.fillStyle=Q(e,0,498,0,728,[[0,`rgba(190,215,255,0.2)`],[.5,`rgba(0,0,0,0)`],[1,`rgba(10,6,20,0.34)`]]),e.fillRect(248,498,384,230),e.restore(),e.save(),Ys(e,[[248,498],[632,498],[440,318]]),e.fillStyle=`#4e3524`,e.fillRect(200,300,480,210),e.strokeStyle=`rgba(20,10,6,0.3)`,e.lineWidth=1.5;for(let t=216;t<676;t+=14)e.beginPath(),e.moveTo(t,300),e.lineTo(t,498),e.stroke();e.fillStyle=Q(e,0,318,0,498,[[0,`rgba(190,215,255,0.16)`],[1,`rgba(0,0,0,0.2)`]]),e.fillRect(200,300,480,210),e.restore(),Xs(e,440,440,27,`#2b1c11`),Xs(e,440,440,21,Gs(e,434,433,26,`#fff6cc`,`#ffad4e`)),e.fillStyle=`#2b1c11`,e.fillRect(438.5,419,3,42),e.fillRect(419,438.5,42,3);for(let[t,n,r,i,a]of[[566,318,24,17,.3],[582,282,32,22,.24],[606,240,43,28,.17],[640,196,58,36,.11],[684,150,76,44,.06]])Zs(e,t,n,r,i,[226,230,240],a,1.8,`source-over`);e.fillStyle=Q(e,540,0,586,0,[[0,`#6d4a44`],[1,`#4a2f2b`]]),e.fillRect(540,328,46,96),e.fillStyle=`rgba(0,0,0,0.24)`;for(let t=340,n=0;t<424;t+=12,n++)e.fillRect(540,t,46,1.5),e.fillRect(540+(n%2==0?23:11),t-12,1.5,12);e.fillStyle=`#3d2622`,e.fillRect(534,320,58,9),e.fillStyle=Q(e,0,309,0,322,[[0,`#ffffff`],[1,`#dfe9f7`]]),e.beginPath(),e.moveTo(532,322),e.quadraticCurveTo(530,309,542,309),e.lineTo(574,309),e.quadraticCurveTo(588,309,594,322),e.closePath(),e.fill();let r=(t,n,r,i)=>{e.fillStyle=`#2b1c11`,e.fillRect(t-8,n-8,r+16,i+16),e.fillStyle=Q(e,t,n,t+r,n+i,[[0,`#fff4c4`],[.5,`#ffc565`],[1,`#f39236`]]),e.fillRect(t,n,r,i),Js(e,[[t+r*.12,n],[t+r*.44,n],[t+r*.1,n+i],[t-r*.22,n+i]],`rgba(255,255,255,0.22)`),e.fillStyle=`#2b1c11`,e.fillRect(t+r/2-3,n,6,i),e.fillRect(t,n+i*.46-3,r,6),e.fillStyle=`#3a2718`,e.fillRect(t-14,n+i+8,r+28,7),e.fillStyle=`#f6f9ff`,e.beginPath(),e.moveTo(t-14,n+i+10),e.quadraticCurveTo(t+r*.3,n+i+1,t+r*.55,n+i+7),e.quadraticCurveTo(t+r*.9,n+i+2,t+r+14,n+i+10),e.closePath(),e.fill()};r(280,570,82,96),r(520,570,82,96),e.fillStyle=`#2b1c11`,e.fillRect(396,562,88,166),e.fillStyle=Q(e,404,0,476,0,[[0,`#4c311d`],[1,`#341f12`]]),e.fillRect(404,570,72,158),e.strokeStyle=`rgba(0,0,0,0.32)`,e.lineWidth=1.6,e.strokeRect(413,632,54,82),Xs(e,465,682,3.6,`#d8b45a`),e.strokeStyle=`#2f6b3a`,e.lineWidth=8,e.beginPath(),e.arc(440,602,18,0,R),e.stroke(),e.setLineDash([3,3]),e.strokeStyle=`#1c4a27`,e.lineWidth=6,e.beginPath(),e.arc(440,602,18,0,R),e.stroke(),e.setLineDash([]),Xs(e,428,592,3,`#e03c46`),Xs(e,454,596,3,`#e03c46`),Xs(e,444,617,3,`#e03c46`),Js(e,[[440,582],[429,575],[429,589]],`#d8303c`),Js(e,[[440,582],[451,575],[451,589]],`#d8303c`);let i=[440,310],a=Q(e,0,290,0,524,[[0,`#ffffff`],[.55,`#f3f7fd`],[1,`#d3e0f2`]]);for(let t of[-1,1]){let n=[440+t*200,504],r=Math.hypot(n[0]-i[0],n[1]-i[1]),o=(n[0]-i[0])/r,s=(n[1]-i[1])/r*t,c=-o*t,l=(e,t)=>[i[0]+(n[0]-i[0])*e+s*t,i[1]+(n[1]-i[1])*e+c*t],u=(e,t)=>{let n=[];for(let t=0;t<=30;t++)n.push(l(t/30,e(t/30)));for(let e=30;e>=0;e--)n.push(l(e/30,t(e/30)));return n};Js(e,u(()=>-36,()=>-8),Q(e,i[0]-s*8,i[1]-c*8,i[0]-s*36,i[1]-c*36,[[0,`rgba(20,10,6,0.34)`],[1,`rgba(20,10,6,0)`]])),Js(e,u(()=>-8,()=>2),`#2a1a12`);let d=e=>14+16*e+5*Math.sin(Math.PI*e),f=e=>Math.abs(Math.sin(e*Math.PI*8.5))**1.4*13,p=e=>3+f(e);Js(e,u(p,d),a),Js(e,u(p,e=>p(e)+7),`rgba(132,162,212,0.36)`),Xs(e,...l(.94,10),13,a),Xs(e,440-t*3,302,13,a);for(let[t,n]of[[.294,18],[.412,12],[.529,24],[.647,14],[.765,20],[.882,11]]){let[r,i]=l(t,p(t)-1);Js(e,[[r-3.2,i],[r+3.2,i],[r,i+n]],`rgba(240,247,255,0.94)`)}}e.save(),e.globalCompositeOperation=`lighter`;for(let t of[321,561])Zs(e,t,618,150,128,[255,178,92],.44,2.4),Js(e,[[t-46,676],[t+46,676],[t+104,800],[t-104,800]],Q(e,0,676,0,800,[[0,`rgba(255,184,104,0.42)`],[1,`rgba(255,184,104,0)`]]));Zs(e,440,440,70,70,[255,190,110],.42,2.4),Zs(e,500,612,46,46,[255,200,120],.5,2.2),e.restore(),e.fillStyle=`#2b1c11`,e.fillRect(497,598,6,16),Xs(e,500,612,5.4,`#fff0b8`),Js(e,[[632,728],[248,728],[208,780],[702,792]],Q(e,632,0,852,0,[[0,`rgba(96,126,180,0.44)`],[1,`rgba(96,126,180,0)`]])),uc(e,t,748,772,262,184,{boughs:Q(e,0,510,0,772,[[0,`#1a4232`],[1,`#0c2219`]]),snow:`rgba(238,246,255,0.9)`,trunk:`#2e1c10`}),e.save(),e.globalCompositeOperation=`lighter`;let o=[[255,96,96],[255,208,104],[112,222,255]];for(let n=0;n<16;n++){let r=.1+t()*.82,i=748+(t()<.5?-1:1)*92*r**.8*(.35+t()*.55),a=523.1+235.8*r+t()*8;ec(e,i,a,13,o[n%3],.9,2),tc(e,i,a,2.4,[255,252,240])}ec(e,748,484,30,[255,226,150],.95,2),oc(e,748,484,30,[255,246,214],.9),tc(e,748,484,3.6,[255,252,236]),e.restore();let s=[[0,`#ffffff`],[1,`#ccdaeb`]];Xs(e,170,760,44,Q(e,140,726,200,798,s)),Xs(e,172,698,31,Q(e,150,676,194,724,s)),e.fillStyle=`#c8323c`,e.fillRect(146,716,52,11),e.beginPath(),e.moveTo(188,720),e.lineTo(206,724),e.lineTo(200,764),e.lineTo(186,758),e.closePath(),e.fill(),Xs(e,162,690,3.2,`#1a1a22`),Xs(e,182,690,3.2,`#1a1a22`),Js(e,[[172,697],[192,702],[172,705]],`#f08a2e`),Xs(e,170,748,3,`#1a1a22`),Xs(e,170,764,3,`#1a1a22`),e.strokeStyle=`#4a3322`,e.lineWidth=3.4,e.lineCap=`round`,e.beginPath(),e.moveTo(204,740),e.lineTo(232,704),e.moveTo(208,736),e.lineTo(228,738),e.stroke(),mc(e,866,14,1.2),e.fillStyle=Q(e,0,848,0,Z,[[0,`#f2f6fd`],[1,`#ffffff`]]),e.fill(),e.fillStyle=`#1b3157`,dc(e,84,908,118,86,5),dc(e,866,908,96,70,5),e.fillStyle=`#223962`,dc(e,142,912,82,60,4),hc(e,t,[[90,1,2,.4,.7],[30,2.2,4,.6,.95]]),ic(e,t,2.5),ac(e,.3)}var wc=[{id:`aurora-night`,caption:`Aurora Night`,date:`12 · 20`,paint:vc},{id:`first-snow`,caption:`First Snow`,date:`12 · 21`,paint:yc},{id:`cozy-lights`,caption:`Cozy Lights`,date:`12 · 22`,paint:bc},{id:`gift-box`,caption:`Gift Box`,date:`12 · 23`,paint:xc},{id:`starry-tree`,caption:`Starry Tree`,date:`12 · 24`,paint:Sc},{id:`winter-cabin`,caption:`Winter Cabin`,date:`12 · 25`,paint:Cc}];function Tc(e){let t=0x811c9dc5;for(let n of e)t^=n.charCodeAt(0),t=Math.imul(t,16777619);return t>>>0}function Ec(e,t=900){let n=document.createElement(`canvas`);n.width=t,n.height=t;let r=n.getContext(`2d`,{willReadFrequently:!0});return r&&(r.scale(t/Z,t/Z),e.paint(r,Ve(Tc(e.id)))),n}var Dc={width:1024,height:1229,frame:62,footer:267,image:900},Oc=`"Playfair Display", Georgia, "Times New Roman", serif`,kc=`#3a3f4a`,Ac=`#8d93a0`,jc=Dc.image-28,Mc=e=>`italic 500 ${e}px ${Oc}`,Nc=null;function Pc(){if(!Nc){let e=typeof document<`u`&&`fonts`in document?document.fonts.load(Mc(64),`Aurora Night 12 · 24`).then(()=>void 0,()=>void 0):Promise.resolve(),t=new Promise(e=>{setTimeout(e,2500)});Nc=Promise.race([e,t])}return Nc}function Fc(e,t,n,r,i,a){let o=e.createLinearGradient(t,n,r,i);for(let[e,t]of a)o.addColorStop(e,t);return o}function Ic(e,t,n,r,i){let a=e.createRadialGradient(t,n,0,t,n,r);for(let[e,t]of i)a.addColorStop(e,t);return a}function Lc(e,t,n,r,i,a,o){e.save(),e.beginPath(),e.rect(t,n,r,i),e.clip(),e.shadowColor=o,e.shadowBlur=a,e.lineWidth=a*2,e.strokeStyle=`#000`,e.strokeRect(t-a,n-a,r+a*2,i+a*2),e.restore()}function Rc(e,t){let{width:n,height:r,frame:i,image:a}=Dc,o=e.getImageData(0,0,n,r),s=o.data,c=i,l=i+a,u=0;for(let e=0;e<r;e++){let r=e>=c&&e<l;for(let e=0;e<n;e++,u+=4){let n=(t()-.5)*(r&&e>=c&&e<l?9:7);s[u]+=n,s[u+1]+=n,s[u+2]+=n}}e.putImageData(o,0,0)}function zc(e){let{width:t,height:n}=Dc;e.fillStyle=Fc(e,0,0,t,n,[[0,`#fdfcf8`],[.55,`#f8f5ee`],[1,`#efebe1`]]),e.fillRect(0,0,t,n),e.fillStyle=Ic(e,t*.26,n*.14,n*.95,[[0,`rgba(255,236,205,0.16)`],[1,`rgba(255,236,205,0)`]]),e.fillRect(0,0,t,n),e.fillStyle=Ic(e,t*1.04,n*1.06,n*.85,[[0,`rgba(118,132,170,0.11)`],[1,`rgba(118,132,170,0)`]]),e.fillRect(0,0,t,n),e.fillStyle=Fc(e,0,0,t*.9,n*.9,[[0,`rgba(255,255,255,0)`],[.42,`rgba(255,255,255,0.07)`],[.56,`rgba(255,255,255,0.07)`],[1,`rgba(255,255,255,0)`]]),e.fillRect(0,0,t,n),Lc(e,0,0,t,n,22,`rgba(62,52,40,0.13)`)}function Bc(e){let t=e;return{width:t.naturalWidth||t.width||0,height:t.naturalHeight||t.height||0}}function Vc(e,t,n,r,i){let{width:a,height:o}=Bc(t);if(!(a>0)||!(o>0))return;let s=Math.max(i/a,i/o),c=i/s,l=i/s,u=o>a*1.15?.4:.5;e.drawImage(t,(a-c)/2,(o-l)*u,c,l,n,r,i,i)}function Hc(e,t,n,r,i){let a=r;for(e.font=Mc(a);a>i&&e.measureText(t).width>n;a-=2)e.font=Mc(a);let o=t;if(e.measureText(o).width>n){for(;o.length>1&&e.measureText(`${o.trimEnd()}…`).width>n;)o=o.slice(0,-1);o=`${o.trimEnd()}…`}return{text:o,size:a}}function Uc(e,t,n,r,i,a){let o=[...t],s=o.map(t=>e.measureText(t).width),c=s.reduce((e,t)=>e+t,0)+i*Math.max(0,o.length-1),l=a===`left`?n:a===`center`?n-c/2:n-c;o.forEach((t,n)=>{e.fillText(t,l,r),l+=s[n]+i})}function Wc(e,t){let{width:n,height:r,frame:i}=Dc,a=Dc.image,o=i+a,s=document.createElement(`canvas`);s.width=n,s.height=r;let c=s.getContext(`2d`,{willReadFrequently:!0});if(!c)return s;let l=Ve(t.seed??24301);zc(c),c.fillStyle=`#0b1020`,c.fillRect(i,i,a,a),Vc(c,e,i,i,a),Lc(c,i,i,a,a,9,`rgba(20,16,12,0.34)`),c.save(),c.beginPath(),c.rect(i,i,a,a),c.clip(),c.fillStyle=Fc(c,i,i,i+a,i+a,[[0,`rgba(255,255,255,0.05)`],[.5,`rgba(255,255,255,0)`],[1,`rgba(0,0,0,0.05)`]]),c.fillRect(i,i,a,a),c.restore(),c.strokeStyle=`rgba(0,0,0,0.16)`,c.lineWidth=1,c.strokeRect(i+.5,i+.5,a-1,a-1);let u=Hc(c,t.caption,jc,60,30);return c.save(),c.translate(i+16,o+96),c.rotate(-.012),c.font=Mc(u.size),c.fillStyle=kc,c.textBaseline=`alphabetic`,c.shadowColor=`rgba(58,63,74,0.35)`,c.shadowBlur=1.2,c.fillText(u.text,0,0),c.restore(),t.date&&(c.save(),c.font=Mc(25),c.fillStyle=Ac,c.textBaseline=`alphabetic`,Uc(c,t.date,n-i-6,r-36,2.4,`right`),c.restore()),Rc(c,l),s}function Gc(e){let t=new d(e);return t.colorSpace=mt,t.anisotropy=8,t}function Kc(e,t){return Gc(Wc(e,t))}function qc(){let{width:e,height:t}=Dc,n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`,{willReadFrequently:!0});if(!r)return n;r.fillStyle=Fc(r,0,0,e,t,[[0,`#f2ecdf`],[.6,`#ece5d5`],[1,`#e2d9c6`]]),r.fillRect(0,0,e,t),r.fillStyle=Ic(r,e*.72,t*.2,+t,[[0,`rgba(255,238,210,0.2)`],[1,`rgba(255,238,210,0)`]]),r.fillRect(0,0,e,t),r.fillStyle=Ic(r,e*.1,t*.95,t*.8,[[0,`rgba(104,98,112,0.13)`],[1,`rgba(104,98,112,0)`]]),r.fillRect(0,0,e,t);let i=e/2,a=t/2;r.strokeStyle=`rgba(150,138,112,0.2)`,r.lineWidth=2,r.beginPath(),r.arc(i,a,168,0,Math.PI*2),r.stroke(),r.strokeStyle=`rgba(150,138,112,0.12)`,r.beginPath(),r.arc(i,a,152,0,Math.PI*2),r.stroke(),r.fillStyle=`rgba(150,138,112,0.5)`,r.beginPath();for(let e=0;e<8;e++){let t=e/8*Math.PI*2-Math.PI/2,n=e%2==0?13:4.68,o=i+Math.cos(t)*n,s=a-92+Math.sin(t)*n;e===0?r.moveTo(o,s):r.lineTo(o,s)}return r.closePath(),r.fill(),r.fillStyle=`#8f8674`,r.font=`italic 500 31px ${Oc}`,r.textBaseline=`middle`,Uc(r,`AURORA TREE · 2026`,i,a+6,7,`center`),Lc(r,0,0,e,t,24,`rgba(70,58,42,0.16)`),Rc(r,Ve(47820)),n}var Jc=null,Yc=0;function Xc(){return Jc||=Gc(qc()),Yc+=1,Jc}function Zc(){Yc=Math.max(0,Yc-1),Yc===0&&Jc&&(Jc.dispose(),Jc=null)}var Qc={width:1.5,height:1.8,depth:.02},$c=1.35,el=.03,tl=.28,nl=.25,rl=.4,il=.3,al=.3,ol=.5,sl=new V(0xf3efe4),cl=.46,ll=new V(Y.iceBlue).multiplyScalar(1.9),ul=new V(Y.gold).multiplyScalar(2.4),dl=new y(0,1,0),fl=0xfff3e6,pl=.66,ml=.15;function hl(e){e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`outgoingLight = min(outgoingLight, vec3(${pl.toFixed(3)})) + max(outgoingLight - vec3(${pl.toFixed(3)}), vec3(0.0)) * ${ml.toFixed(3)};
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`photo-soft-knee`}var gl={hidden:0,orbit:5,hover:11,grabbed:12,focused:26},_l=()=>({position:new y,quaternion:new p,scale:1}),vl=class{running=!1;elapsed=0;duration=1;delay=0;ease=H;progress=0;fromPosition=new y;fromQuaternion=new p;control=new y;fromScale=1;get active(){return this.running}get waiting(){return this.running&&this.elapsed<this.delay}begin(e,t,n,r=0,i=H){this.fromPosition.copy(e.position),this.fromQuaternion.copy(e.quaternion),this.fromScale=e.scale,this.control.copy(t),this.duration=Math.max(.001,n),this.delay=Math.max(0,r),this.ease=i,this.elapsed=0,this.progress=0,this.running=!0}cancel(){this.running=!1}advance(e){return this.running?(this.elapsed+=e,this.elapsed<this.delay||(this.progress=this.ease((this.elapsed-this.delay)/this.duration),this.progress>=1?(this.progress=1,this.running=!1,!1):!0)):!1}apply(e,t){let n=this.progress,r=1-n;t.position.copy(this.fromPosition).multiplyScalar(r*r).addScaledVector(this.control,2*r*n).addScaledVector(e.position,n*n),t.quaternion.slerpQuaternions(this.fromQuaternion,e.quaternion,n),t.scale=this.fromScale+(e.scale-this.fromScale)*n}},yl=null,bl=0;function xl(){if(!yl){let e=new se(Qc.width,Qc.height,Qc.depth);e.clearGroups(),e.addGroup(0,24,0),e.addGroup(24,6,1),e.addGroup(30,6,2);let t=Qc.width+tl*2,n=Qc.height+tl*2,r=Qc.width+nl*2,i=Qc.height+nl*2;yl={box:e,glow:new c(t,n),shadow:new c(r,i),hit:new c(Qc.width*$c,Qc.height*$c),hitMaterial:new je({visible:!1,side:2})}}return bl+=1,yl}function Sl(){bl=Math.max(0,bl-1),bl===0&&yl&&(yl.box.dispose(),yl.glow.dispose(),yl.shadow.dispose(),yl.hit.dispose(),yl.hitMaterial.dispose(),yl=null)}var Cl=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,wl=`
  uniform vec2 uCardHalf;
  uniform float uAspect;
  varying vec2 vUv;
  float sdRoundBox(vec2 p, vec2 b, float r) {
    vec2 q = abs(p) - b + r;
    return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
  }
  // 到卡片边缘的有符号距离：以「面片半高」为单位，换算时抵消掉面片的宽高比
  float cardDistance() {
    vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0) * 2.0;
    return sdRoundBox(p, uCardHalf, 0.012);
  }
`,Tl=`
  uniform vec3 uColor;
  uniform float uStrength;
  ${wl}
  void main() {
    float d = cardDistance();
    float line = exp(-abs(d) * 42.0);
    float halo = d > 0.0 ? exp(-d * 13.0) * smoothstep(0.236, 0.09, d) : 0.0;
    gl_FragColor = vec4(uColor * (uStrength * (line * 0.8 + halo * 0.5)), 1.0);
  }
`,El=`
  uniform float uStrength;
  ${wl}
  void main() {
    float d = cardDistance();
    float a = d > 0.0 ? 1.0 - smoothstep(0.0, 0.2, d) : 1.0;
    gl_FragColor = vec4(0.0, 0.0, 0.0, a * uStrength);
  }
`;function Dl(e,t){let n=t/2;return{uCardHalf:{value:new F(Qc.width/2/n,Qc.height/2/n)},uAspect:{value:e/t}}}var Ol=class{id;label;source;state=`hidden`;zoom=1;orbit;object3D=new he;pose=_l();tween=new vl;dimTarget=0;camera;front;frontMaterial;backMaterial;edgeMaterial;glowMaterial;shadowMaterial;glowMesh;shadowMesh;hitMesh;dim=0;glowStrength=0;lift=0;glowColor=new V;matrix=new ct;euler=new v;tilt=new p;normal=new y;toCamera=new y;constructor(e,t,n){this.id=e.id,this.label=e.label,this.source=e.source,this.orbit=t,this.camera=n,this.front=e.front;let r=xl(),i=Xc();this.frontMaterial=new Le({map:this.front,roughness:.55,metalness:0,emissive:fl,emissiveMap:this.front,emissiveIntensity:rl}),this.backMaterial=new Le({map:i,roughness:.78,metalness:0,emissive:fl,emissiveMap:i,emissiveIntensity:il}),this.edgeMaterial=new Le({color:sl.clone(),roughness:.82,metalness:0,emissive:0xfff4e0,emissiveIntensity:al});for(let e of[this.frontMaterial,this.backMaterial,this.edgeMaterial])hl(e);this.glowMaterial=new K({uniforms:{uColor:{value:new V},uStrength:{value:0},...Dl(Qc.width+tl*2,Qc.height+tl*2)},vertexShader:Cl,fragmentShader:Tl,transparent:!0,blending:2,depthWrite:!1,side:2}),this.shadowMaterial=new K({uniforms:{uStrength:{value:0},...Dl(Qc.width+nl*2,Qc.height+nl*2)},vertexShader:Cl,fragmentShader:El,transparent:!0,blending:1,depthWrite:!1,side:2});let a=new Oe(r.box,[this.edgeMaterial,this.frontMaterial,this.backMaterial]);this.shadowMesh=new Oe(r.shadow,this.shadowMaterial),this.shadowMesh.position.z=-(Qc.depth/2+el),this.shadowMesh.renderOrder=-1,this.glowMesh=new Oe(r.glow,this.glowMaterial),this.glowMesh.position.z=-(Qc.depth/2+.012),this.hitMesh=new Oe(r.hit,r.hitMaterial),this.hitMesh.userData.card=this,this.object3D.name=`photo:${e.id}`,this.object3D.add(this.shadowMesh,this.glowMesh,a,this.hitMesh),this.object3D.visible=!1}get visible(){return this.state!==`hidden`&&!this.tween.waiting}get pickable(){return this.visible}get dimmed(){return this.dim}faceCamera(e,t){this.matrix.lookAt(this.camera.position,e,dl),t.setFromRotationMatrix(this.matrix),t.slerp(this.camera.quaternion,.4)}orbitPose(e,t,n){let r=this.orbit;n.position.set(Math.cos(r.angle)*r.radius,r.height+Math.sin(e*R/r.bobPeriod+r.bobPhase)*r.bobAmp,Math.sin(r.angle)*r.radius),this.faceCamera(n.position,n.quaternion);let i=Math.sin(e*.31+r.swayPhase)*r.swayAmp;this.euler.set(r.tiltPitch*t,r.tiltYaw*t+i,r.tiltRoll*t+i*.35),n.quaternion.multiply(this.tilt.setFromEuler(this.euler)),n.scale=1}advance(e,t){if(this.tween.active){this.tween.advance(e),this.tween.waiting||this.tween.apply(t,this.pose);return}let n=1-Math.exp(-gl[this.state]*e);this.pose.position.lerp(t.position,n),this.pose.quaternion.slerp(t.quaternion,n),this.pose.scale=qe(this.pose.scale,t.scale,1-Math.exp(-11*e))}updateEffects(e){let t=this.state===`grabbed`,n=this.state===`hover`;this.glowStrength=tt(this.glowStrength,t?1:n?.8:0,12,e),this.glowColor.lerp(t?ul:ll,1-Math.exp(-12*e)),this.lift=tt(this.lift,t||n?1:0,10,e),this.dim=tt(this.dim,this.dimTarget,5,e);let r=this.glowMaterial.uniforms;r.uColor.value.copy(this.glowColor),r.uStrength.value=this.glowStrength,this.glowMesh.visible=this.glowStrength>.004;let i=1-.8*this.dim;this.frontMaterial.color.setScalar(i),this.backMaterial.color.setScalar(i),this.edgeMaterial.color.copy(sl).multiplyScalar(i);let a=1-.78*this.dim;this.frontMaterial.emissiveIntensity=rl*a*(1+ol*this.lift),this.backMaterial.emissiveIntensity=il*a,this.edgeMaterial.emissiveIntensity=al*a,this.normal.set(0,0,1).applyQuaternion(this.pose.quaternion),this.toCamera.copy(this.camera.position).sub(this.pose.position).normalize();let o=1-Math.abs(this.normal.dot(this.toCamera)),s=be(.05,.45,o)*(1-Math.min(1,this.glowStrength/.8))*i*cl;this.shadowMaterial.uniforms.uStrength.value=s,this.shadowMesh.visible=s>.004}applyToWorld(e,t){let n=this.object3D;n.visible=this.visible,n.position.copy(this.pose.position).applyMatrix4(e),n.visible&&(n.quaternion.copy(t).multiply(this.pose.quaternion),n.scale.setScalar(Math.max(1e-4,this.pose.scale)))}dispose(){this.frontMaterial.dispose(),this.backMaterial.dispose(),this.edgeMaterial.dispose(),this.glowMaterial.dispose(),this.shadowMaterial.dispose(),this.front.dispose(),Zc(),Sl(),this.object3D.removeFromParent()}},kl=[{radius:5.4,heights:[2.6,2.75,2.7,2.85],speed:.075,phase:Math.PI/4,step:Math.PI/2},{radius:6.4,heights:[5.75,6],speed:-.06,phase:.175,step:Math.PI}],Al={reveal:1.6,launch:1.3,release:.9,focus:.85,unfocus:.95,retire:.45},jl=1.5,Ml={focusMin:.8,focusMax:3.2,focusClose:.95,grabMin:.6,grabMax:2.2,grabFocus:1.45,grabDrop:.7},Nl={heightShare:.6,widthShare:.82},Pl={duration:1.5,pushShare:.2,distanceMin:3,distanceMax:6,spin:.85},Fl=0,Il=[[0,0],[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5],[-.5,0],[.5,0],[0,-.5],[0,.5]],Ll=8,Rl=.9;function zl(e,t){let n=t.y-e.y,r=0,i=1;if(Math.abs(n)>1e-6){let t=(X.baseY-e.y)/n,a=(X.topY-e.y)/n;r=Math.max(0,Math.min(t,a)),i=Math.min(1,Math.max(t,a))}else if(e.y<X.baseY||e.y>X.topY)return!1;if(r>i)return!1;let a=X.topY-X.baseY;for(let o=0;o<=32;o++){let s=r+(i-r)*o/32,c=e.y+n*s,l=G((c-X.baseY)/a),u=e.x+(t.x-e.x)*s,d=e.z+(t.z-e.z)*s;if(Math.hypot(u,d)<_o(l)*Rl)return!0}return!1}function Bl(){return new Promise(e=>{setTimeout(e,0)})}var Vl=class{object3D=new he;list=[];camera;maxCards;raycaster=new Ae;listeners=new Map;scatters=new Map;launching=new Set;retiring=[];clock=0;rng=Ve(0x51ed2026);defaultsLoaded=!1;disposed=!1;revealRequested=!1;loadingCount=0;serial=0;revealCount=0;focusCard=null;grabCard=null;grabDepth=6;grabOffset=new F;pointer=new F;pointerVel=new F;prevPointer=new F;viewport={width:0,height:0,pixelRatio:1};target=_l();invMatrix=new ct;parentQuatInv=new p;forward=new y;v1=new y;v2=new y;q1=new p;euler=new v;ndc=new F;ndcCenter=new y;scaleScratch=new y;coverPoint=new y;camPos=new y;constructor(e){this.camera=e.camera,this.maxCards=Math.max(1,Math.floor(e.maxCards??10)),this.object3D.name=`photo-manager`}get cards(){return this.list}get isDisposed(){return this.disposed}get isLoading(){return this.loadingCount>0}beginLoading(){this.loadingCount+=1}endLoading(){this.loadingCount=Math.max(0,this.loadingCount-1)}get focused(){return this.focusCard}get grabbed(){return this.grabCard}get hovered(){return this.list.find(e=>e.state===`hover`)??null}hasSelection(){return this.focusCard!==null||this.grabCard!==null}async loadDefaults(){if(this.defaultsLoaded)return;this.defaultsLoaded=!0,await Pc();let e=[];for(let t=0;t<wc.length;t++){let n=wc[t];if(e.push(Kc(Ec(n),{caption:n.caption,date:n.date,seed:24301+t*97})),await Bl(),this.disposed){for(let t of e)t.dispose();return}}let t=this.rng,n=null;for(let r=0;r<wc.length;r++){let i=wc[r],a=new Ol({id:`default-${i.id}`,label:i.caption,source:`default`,front:e[r]},this.assignOrbit(this.serial++),this.camera);this.mount(a),n=a,this.revealRequested&&this.launch(a,r*.045,Al.reveal,t)}this.emit(`cardsChanged`,n)}async addFiles(e){let t=Array.isArray(e)?e:Array.from(e),n=[];for(let e of t)if(!e.type||e.type.startsWith(`image/`))try{let t=await Gl(e);if(this.disposed)return`close`in t&&t.close(),n;let r=this.addImage(t,Ul(e.name,this.serial),Wl(e));`close`in t&&t.close(),n.push(r)}catch{}return n}addImage(e,t,n=``,r=!0){this.ensureCapacity();let i=this.serial++,a=Kc(e,{caption:t,date:n,seed:40503+i*131}),o=new Ol({id:`upload-${i}`,label:t,source:`upload`,front:a},this.assignOrbit(i),this.camera);return this.mount(o),(r||this.revealRequested)&&this.launch(o,0,Al.launch,this.rng),this.emit(`cardsChanged`,o),o}reveal(e=0){this.revealRequested=!0,this.grabCard&&this.release(),this.unfocus(),this.scatters.clear();let t=Ve(42270+this.revealCount*7919);this.revealCount+=1;let n=0;for(let r of this.list)this.launching.has(r)||(this.launch(r,e+n*.045+t()*.05,Al.reveal*(.9+t()*.2),t),n+=1)}scatter(e,t=1){let n=I(t,0,4);if(n<=0)return;this.v1.copy(e),this.v1.lengthSq()<1e-8&&this.v1.set(0,.25,1),this.v1.normalize();let r=this.rng;for(let e of this.list){if(e.state!==`orbit`&&e.state!==`hover`)continue;let t=Me(r,new y).multiplyScalar(.55).addScaledVector(this.v1,1.1+r()*.5);t.normalize(),t.y=I(t.y*1.4,-.3,.85),t.normalize(),this.scatters.set(e,{time:0,duration:Pl.duration*(.9+r()*.2),dir:t,distance:(Pl.distanceMin+r()*(Pl.distanceMax-Pl.distanceMin))*n,axis:Me(r,new y),spin:(r()*2-1)*Pl.spin*Math.min(n,1.6)})}}isCovered(e){this.camera.getWorldPosition(this.camPos);let{position:t,quaternion:n}=e.pose,r=0;for(let[e,i]of Il)this.coverPoint.set(e*Qc.width,i*Qc.height,0).applyQuaternion(n).add(t),zl(this.camPos,this.coverPoint)&&r++;return r>=Ll}pick(e,t){this.object3D.updateMatrixWorld(!0),this.camera.updateMatrixWorld(),this.ndc.set(e,t),this.raycaster.setFromCamera(this.ndc,this.camera);let n=this.focusCard;if(n)return n.pickable&&this.raycaster.intersectObject(n.hitMesh,!1).length>0?n:null;let r=[];for(let e of this.list)e.pickable&&r.push(e.hitMesh);let i=this.raycaster.intersectObjects(r,!1);for(let e of i){let t=e.object.userData.card;if(t&&!this.isCovered(t))return t}return null}setHovered(e){e&&this.isCovered(e)&&(e=null);let t=this.hovered;t!==e&&(t&&(t.state=`orbit`),e&&e.state===`orbit`&&(e.state=`hover`))}grab(e,t,n){if(!e.pickable)return;if(this.grabCard===e){this.dragTo(t,n);return}this.grabCard&&this.release(),this.focusCard&&this.focusCard!==e&&this.unfocus();let r=this.focusCard===e;this.focusCard=null,this.grabCard=e,this.launching.delete(e),e.state=`grabbed`,e.tween.cancel(),this.pointer.set(t,n),this.prevPointer.copy(this.pointer),this.pointerVel.set(0,0),this.ndcCenter.copy(e.pose.position).project(this.camera),this.grabOffset.set(this.ndcCenter.x-t,this.ndcCenter.y-n),this.forward.set(0,0,-1).applyQuaternion(this.camera.quaternion),this.grabDepth=this.v1.copy(e.pose.position).sub(this.camera.position).dot(this.forward),r&&this.emit(`unfocus`,e),this.emit(`grab`,e)}dragTo(e,t){this.grabCard&&this.pointer.set(e,t)}release(){let e=this.grabCard;e&&(this.grabCard=null,e.zoom=1,this.glide(e,`orbit`,Al.release,.22),this.emit(`release`,e))}focus(e){if(e.state===`hidden`||this.focusCard===e)return;this.grabCard&&this.grabCard!==e&&this.release();let t=this.focusCard;this.grabCard=null,this.focusCard=e,e.zoom=1,this.glide(e,`focused`,Al.focus,.16),t&&t!==e&&(t.zoom=1,this.glide(t,`orbit`,Al.unfocus,.22),this.emit(`unfocus`,t)),this.emit(`focus`,e)}unfocus(){let e=this.focusCard;e&&(this.focusCard=null,e.zoom=1,this.glide(e,`orbit`,Al.unfocus,.22),this.emit(`unfocus`,e))}applyZoom(e){if(!(e>0)||!Number.isFinite(e))return;let t=this.focusCard??this.grabCard;t&&(t===this.focusCard?(t.zoom=I(t.zoom*e,Ml.focusMin,Ml.focusMax),t.zoom<Ml.focusClose&&this.unfocus()):(t.zoom=I(t.zoom*e,Ml.grabMin,Ml.grabMax),t.zoom>Ml.grabFocus?this.focus(t):t.zoom<Ml.grabDrop&&this.release()))}on(e,t){let n=this.listeners.get(e);return n||(n=new Set,this.listeners.set(e,n)),n.add(t),()=>{n.delete(t)}}get focusDistance(){let e=Math.tan(this.camera.fov*Math.PI/360),{width:t,height:n}=this.viewport,r=t>0&&n>0?t/n:this.camera.aspect,i=r>.05?r:1;return Math.max(Qc.height*.5/(e*Nl.heightShare),Qc.width*.5/(e*i*Nl.widthShare))}update(e,t){let n=I(e,0,.05);this.clock=t,this.object3D.updateWorldMatrix(!0,!1),this.invMatrix.copy(this.object3D.matrixWorld).invert(),this.invMatrix.decompose(this.v1,this.parentQuatInv,this.scaleScratch);for(let e of this.list)e.orbit.angle+=e.orbit.speed*n;let r=this.hovered;r&&this.isCovered(r)&&(r.state=`orbit`);let i=1-Math.exp(-9*n);this.grabCard&&n>0?(this.pointerVel.x+=((this.pointer.x-this.prevPointer.x)/n-this.pointerVel.x)*i,this.pointerVel.y+=((this.pointer.y-this.prevPointer.y)/n-this.pointerVel.y)*i):this.pointerVel.multiplyScalar(1-i),this.prevPointer.copy(this.pointer);for(let e of this.list)e.dimTarget=this.focusCard&&e!==this.focusCard?1:0,this.computeTarget(e,this.target),e.advance(n,this.target),e.tween.active||this.launching.delete(e),this.applyScatter(e,n),e.updateEffects(n),e.applyToWorld(this.invMatrix,this.parentQuatInv);this.updateRetiring(n)}resize(e,t,n){this.viewport.width=Math.max(0,e),this.viewport.height=Math.max(0,t),this.viewport.pixelRatio=n}dispose(){this.disposed=!0;for(let e of this.list)e.dispose();for(let e of this.retiring)e.card.dispose();this.list.length=0,this.retiring.length=0,this.scatters.clear(),this.launching.clear(),this.listeners.clear(),this.focusCard=null,this.grabCard=null,this.object3D.removeFromParent()}restPose(e,t,n=1){e.orbitPose(this.clock,n,t);let r=e.dimmed;r>.001&&(this.v1.copy(this.camera.position).sub(t.position).normalize(),t.position.addScaledVector(this.v1,-.8*r))}computeTarget(e,t){let n=this.camera;switch(e.state){case`hover`:this.restPose(e,t,.4),this.v1.copy(n.position).sub(t.position).normalize(),t.position.addScaledVector(this.v1,.22),t.scale=1.06;break;case`grabbed`:{let r=Math.max(1.4,this.grabDepth-jl),i=Math.tan(n.fov*Math.PI/360)*r;this.v1.set((this.pointer.x+this.grabOffset.x)*i*n.aspect,(this.pointer.y+this.grabOffset.y)*i,-r).applyQuaternion(n.quaternion).add(n.position),t.position.copy(this.v1);let a=I(this.pointerVel.x*.26,-.34,.34),o=I(-this.pointerVel.y*.26,-.3,.3),s=I(-this.pointerVel.x*.08,-.12,.12);t.quaternion.copy(n.quaternion).multiply(this.q1.setFromEuler(this.euler.set(o,a,s))),t.scale=e.zoom;break}case`focused`:{let r=this.clock;this.v1.set(Math.sin(r*.9)*.012,Math.cos(r*.7)*.014,-this.focusDistance).applyQuaternion(n.quaternion).add(n.position),t.position.copy(this.v1),t.quaternion.copy(n.quaternion).multiply(this.q1.setFromEuler(this.euler.set(Math.sin(r*.8)*.006,Math.cos(r*.6)*.008,0))),t.scale=e.zoom;break}default:this.restPose(e,t)}return t}glide(e,t,n,r){this.launching.delete(e),e.state=t;let i=this.computeTarget(e,this.target),a=e.pose.position,o=this.v1.copy(a).lerp(i.position,.5),s=i.position;this.v2.set(s.z-a.z,0,-(s.x-a.x)),this.v2.lengthSq()<1e-6&&this.v2.set(1,0,0);let c=a.distanceTo(s);o.addScaledVector(this.v2.normalize(),c*r*(e.orbit.tiltYaw>=0?1:-1)),o.y+=c*.06,e.tween.begin(e.pose,o,n,0,H)}launch(e,t,n,r){this.restPose(e,this.target),e.pose.position.copy(ho).addScaledVector(Me(r,this.v1),.15);let i=Me(r,this.v2);i.y*=.35,i.normalize();let a=(r()<.5?-1:1)*(1.5+r());e.pose.quaternion.copy(this.target.quaternion).multiply(this.q1.setFromAxisAngle(i,a)),e.pose.scale=.28;let o=this.v2.copy(ho).lerp(this.target.position,.5);Me(r,this.v1),o.addScaledVector(this.v1.set(this.v1.x,this.v1.y*.6,this.v1.z),.5+r()*1.1),e.tween.begin(e.pose,o,n,t,Ee),e.state=`orbit`,this.launching.add(e)}applyScatter(e,t){let n=this.scatters.get(e);if(!n)return;n.time+=t;let r=G(n.time/n.duration),i=r<Pl.pushShare?Ee(r/Pl.pushShare):1-H((r-Pl.pushShare)/(1-Pl.pushShare));i>0&&(e.pose.position.addScaledVector(n.dir,n.distance*i),e.pose.quaternion.premultiply(this.q1.setFromAxisAngle(n.axis,n.spin*i)),e.pose.position.y<.95&&(e.pose.position.y=.95)),r>=1&&this.scatters.delete(e)}updateRetiring(e){for(let t=this.retiring.length-1;t>=0;t--){let n=this.retiring[t],r=G((n.time+e)/Al.retire);n.time+=e;let i=we(r),a=n.card.pose;a.position.lerpVectors(n.fromPosition,ho,i),a.quaternion.copy(n.fromQuaternion).multiply(this.q1.setFromAxisAngle(this.v2.set(.3,1,.2).normalize(),i*1.4)),a.scale=n.fromScale+(.03-n.fromScale)*i,r>=1?(this.retiring.splice(t,1),n.card.dispose()):(n.card.updateEffects(e),n.card.applyToWorld(this.invMatrix,this.parentQuatInv))}}assignOrbit(e){let t=this.rng,n=()=>t()<.5?-1:1,r=kl[Fl].heights.length,i=r+kl[1].heights.length,a=e%i,o=Math.floor(e/i),s=kl[a<r?Fl:1],c=a<r?a:a-r;return{radius:s.radius+(t()-.5)*.12,height:s.heights[c]+(t()-.5)*.12,angle:s.phase+s.step*c+o*(s.step/2),speed:s.speed,bobAmp:.11+t()*.07,bobPeriod:6+t()*3,bobPhase:t()*R,swayAmp:.02+t()*.025,swayPhase:t()*R,tiltYaw:(.17+t()*.145)*n(),tiltPitch:(.07+t()*.17)*n(),tiltRoll:(.026+t()*.045)*n()}}mount(e){e.pose.position.copy(ho),e.pose.scale=.2,e.object3D.traverse(e=>e.layers.enable(1)),this.object3D.add(e.object3D),this.list.push(e)}ensureCapacity(){if(this.list.length<this.maxCards)return;let e=this.list.find(e=>e.source===`upload`)??this.list[0];e&&this.retire(e)}retire(e){let t=this.list.indexOf(e);t<0||(this.focusCard===e&&(this.focusCard=null,this.emit(`unfocus`,e)),this.grabCard===e&&(this.grabCard=null,this.emit(`release`,e)),this.list.splice(t,1),this.scatters.delete(e),this.launching.delete(e),e.tween.cancel(),e.state=`orbit`,e.dimTarget=0,this.retiring.push({card:e,time:0,fromPosition:e.pose.position.clone(),fromQuaternion:e.pose.quaternion.clone(),fromScale:e.pose.scale}))}emit(e,t){let n=this.listeners.get(e);if(n)for(let e of[...n])e(t)}},Hl=[`A Quiet Night`,`Little Joy`,`Warm Winter`,`Together`,`Snow Day`,`By the Tree`,`Golden Hour`,`Dear December`];function Ul(e,t){let n=e.replace(/\.[^.]+$/,``).replace(/_+/g,` `).replace(/\s+/g,` `).trim();return n.length>0&&!/^(img|dscn?|dsc|pxl|pic|wp|mvimg|photo|image|screenshot|wechat|微信图片)[- ]?\d*$/i.test(n)&&!/^\d+$/.test(n)?n:Hl[t%Hl.length]??`A Memory`}function Wl(e){let t=e.name.match(/(20\d{2})[-_]?(\d{2})[-_]?(\d{2})/),n=new Date(e.lastModified),r=t?Number(t[2]):n.getMonth()+1,i=t?Number(t[3]):n.getDate();return r>=1&&r<=12&&i>=1&&i<=31?`${String(r).padStart(2,`0`)} · ${String(i).padStart(2,`0`)}`:``}async function Gl(e){if(typeof createImageBitmap==`function`){try{return await createImageBitmap(e,{imageOrientation:`from-image`})}catch{}try{return await createImageBitmap(e)}catch{}}let t=URL.createObjectURL(e);try{return await new Promise((e,n)=>{let r=new Image;r.onload=()=>e(r),r.onerror=()=>n(Error(`image decode failed`)),r.src=t})}finally{URL.revokeObjectURL(t)}}var Kl=`user-photos`,ql=`/api/photos`,Jl=`/${Kl}`;function Yl(e,t=`/`){return`${t.endsWith(`/`)?t:`${t}/`}${e.replace(/^\/+/,``)}`}function Xl(e,t=`/`){return Yl(`${Kl}/${encodeURIComponent(e)}`,t)}function Zl(e){let t=e.lastIndexOf(`.`);return(t>0?e.slice(0,t):e).replace(/^[\s._-]+|[\s._-]+$/g,``).slice(0,40)||`A Memory`}function Ql(e){return!!e&&typeof e==`object`&&Array.isArray(e.files)&&e.files.every(e=>e&&typeof e.name==`string`&&typeof e.url==`string`)}async function $l(e=`/`,t=!0){try{let t=await fetch(Yl(`${ql}/list`,e),{cache:`no-store`});if(t.ok){let e=await t.json();if(Ql(e))return e.files}}catch{}if(!t)return[];try{let t=await fetch(Yl(`${Jl}/manifest.json`,e),{cache:`no-store`});if(!t.ok)return[];let n=await t.json();return Ql(n)?n.files.map(t=>({...t,url:Xl(t.name,e)})):[]}catch{return[]}}async function eu(e,t=`/`){let n=new FormData;for(let t of e)n.append(`files`,t,t.name);let r=await fetch(Yl(`${ql}/upload`,t),{method:`POST`,body:n});if(!r.ok)throw Error(`上传失败：HTTP ${r.status}`);let i=await r.json();return Ql(i)?i.files:[]}var tu=class{onTick=null;onResume=null;elapsed=0;running=!1;maxFps=0;vsyncMs=0;frame=0;last=0;lastRaf=0;tick=e=>{if(!this.running)return;this.measureVsync(e);let t=this.maxFps>0?1e3/this.maxFps:0;if(t>0&&this.last!==0){let n=Math.min(this.vsyncMs*.5,t*.25);if(e-this.last<t-n){this.frame=requestAnimationFrame(this.tick);return}}let n=this.last===0?1/60:Math.min(.05,Math.max(0,(e-this.last)/1e3));this.last=e,this.elapsed+=n,this.onTick?.(n,this.elapsed),this.frame=requestAnimationFrame(this.tick)};measureVsync(e){if(this.lastRaf===0){this.lastRaf=e;return}let t=e-this.lastRaf;this.lastRaf=e,t<=0||t>100||(this.vsyncMs=this.vsyncMs===0?t:this.vsyncMs+(t-this.vsyncMs)*.1)}start(){this.running||(this.running=!0,this.last=0,this.lastRaf=0,this.frame=requestAnimationFrame(this.tick))}stop(){this.running=!1,cancelAnimationFrame(this.frame)}advance(e,t=1/60){let n=Math.max(0,Math.min(3600,Math.round(e/t)));for(let e=0;e<n;e++)this.elapsed+=t,this.onTick?.(t,this.elapsed)}},nu=34,ru=57,iu=.82,au=class{fps=60;frameMs=16.7;minFps=1/0;onTierChange=null;lowFps=nu;highFps=ru;samples=[];lowSince=-1;highSince=-1;lastChangeAt=-1;cappedTier=null;upgradedAt=-1;now=0;auto;_preset;constructor(e,t={}){this._preset=e,this.auto=t.auto!==!1}get preset(){return this._preset}get tier(){return this._preset.tier}get isAuto(){return this.auto}get capped(){return this.cappedTier}setPreset(e,t=!1){this._preset=e,this.auto=t,this.lowSince=this.highSince=-1,this.lastChangeAt=this.now}setAuto(){this.auto=!0,this.lastChangeAt=this.now}sample(e,t=0){let n=e*1e3;this.now+=e,this.frameMs+=(n-this.frameMs)*.06,this.fps=1e3/Math.max(.01,this.frameMs),this.now>2&&(this.minFps=Math.min(this.minFps,this.fps)),this.applyThresholds(t),this.samples.push(this.fps),this.samples.length>30&&this.samples.shift();let r=this.samples.reduce((e,t)=>e+t,0)/this.samples.length;if(!(this.samples.length<30)&&!(this.now-this.lastChangeAt<4)){if(r<this.lowFps)this.lowSince<0&&(this.lowSince=this.now),this.highSince=-1,this.auto&&this.now-this.lowSince>3.5&&this._preset.tier!==`low`&&(this.upgradedAt>=0&&this.now-this.upgradedAt<20&&(this.cappedTier=this._preset.tier),this.switchTo(na(this._preset.tier,-1)));else if(r>this.highFps){this.highSince<0&&(this.highSince=this.now),this.lowSince=-1;let e=na(this._preset.tier,1);this.auto&&this.now-this.highSince>8&&e!==this._preset.tier&&e!==this.cappedTier&&(this.upgradedAt=this.now,this.switchTo(e))}else this.lowSince=this.highSince=-1}}applyThresholds(e){e>0?(this.lowFps=Math.min(nu,e*iu),this.highFps=Math.max(this.lowFps+1,Math.min(ru,e*.95))):(this.lowFps=nu,this.highFps=ru)}switchTo(e){this._preset=ea[e],this.samples.length=0,this.lowSince=this.highSince=-1,this.lastChangeAt=this.now,this.onTierChange?.(e)}},ou=class{enabled=!0;onHover=null;onTap=null;capture=null;canvas;rig;pointers=new Map;captured=!1;lastPinchDistance=0;bound={down:e=>this.onPointerDown(e),move:e=>this.onPointerMove(e),up:e=>this.onPointerUp(e),cancel:e=>this.onPointerUp(e),wheel:e=>this.onWheel(e)};constructor(e,t){this.canvas=e,this.rig=t}attach(){let e=this.canvas;e.addEventListener(`pointerdown`,this.bound.down),e.addEventListener(`pointermove`,this.bound.move),e.addEventListener(`pointerup`,this.bound.up),e.addEventListener(`pointercancel`,this.bound.cancel),e.addEventListener(`wheel`,this.bound.wheel,{passive:!1}),e.style.touchAction=`none`}detach(){let e=this.canvas;e.removeEventListener(`pointerdown`,this.bound.down),e.removeEventListener(`pointermove`,this.bound.move),e.removeEventListener(`pointerup`,this.bound.up),e.removeEventListener(`pointercancel`,this.bound.cancel),e.removeEventListener(`wheel`,this.bound.wheel),this.pointers.clear()}toNdc(e){let t=this.canvas.getBoundingClientRect();return{x:(e.clientX-t.left)/Math.max(1,t.width)*2-1,y:-((e.clientY-t.top)/Math.max(1,t.height)*2-1)}}pinchDistance(){let[e,t]=[...this.pointers.values()];return Math.hypot(e.x-t.x,e.y-t.y)}onPointerDown(e){let t=this.toNdc(e);this.capture&&this.capture(t,`start`)?(this.captured=!0,this.canvas.classList.add(`dragging`),this.canvas.setPointerCapture?.(e.pointerId)):this.enabled&&(this.pointers.set(e.pointerId,{...t,startX:t.x,startY:t.y}),this.rig.dragging=!0,this.rig.idleTimeReset(),this.pointers.size===2&&(this.lastPinchDistance=this.pinchDistance()),this.canvas.classList.add(`dragging`),this.canvas.setPointerCapture?.(e.pointerId))}onPointerMove(e){let t=this.toNdc(e);if(this.captured){this.capture?.(t,`move`);return}this.onHover?.(t);let n=this.pointers.get(e.pointerId);if(n&&this.enabled){if(this.pointers.size>=2){n.x=t.x,n.y=t.y;let e=this.pinchDistance();this.lastPinchDistance>0&&this.rig.zoom(e/this.lastPinchDistance),this.lastPinchDistance=e}else this.rig.orbit(t.x-n.x,t.y-n.y),n.x=t.x,n.y=t.y}}onPointerUp(e){if(this.captured){this.capture?.(this.toNdc(e),`end`),this.captured=!1,this.canvas.classList.remove(`dragging`);return}let t=this.pointers.get(e.pointerId);this.pointers.delete(e.pointerId),t&&(this.pointers.size===0?(this.rig.dragging=!1,this.canvas.classList.remove(`dragging`),Math.hypot(t.x-t.startX,t.y-t.startY)<.012&&this.onTap?.(this.toNdc(e))):this.pointers.size===1&&(this.lastPinchDistance=0))}onWheel(e){this.enabled&&(e.preventDefault(),this.rig.zoom(Math.exp(-e.deltaY*.0012)))}},su={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},cu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},lu=new Ce(-1,1,1,-1,0,1),uu=new class extends dt{constructor(){super(),this.setAttribute(`position`,new g([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new g([0,2,0,0,2,0],2))}},du=class{constructor(e){this._mesh=new Oe(uu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,lu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},fu=class extends cu{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof K?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=O.clone(e.uniforms),this.material=new K({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new du(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},pu=class extends cu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},mu=class extends cu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},hu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new F);this._width=n.width,this._height=n.height,t=new _(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ve}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new fu(su),this.copyPass.material.blending=0,this.timer=new Be}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}pu!==void 0&&(r instanceof pu?n=!0:r instanceof mu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new F);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},gu={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},_u=class extends cu{constructor(){super(),this.isOutputPass=!0,this.uniforms=O.clone(gu.uniforms),this.material=new De({name:gu.name,uniforms:this.uniforms,vertexShader:gu.vertexShader,fragmentShader:gu.fragmentShader}),this._fsQuad=new du(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},n.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},vu=class extends cu{constructor(e,t=1){super();let n=su;this.map=e,this.opacity=t,this.needsSwap=!1,this.uniforms=O.clone(n.uniforms),this.material=new K({uniforms:this.uniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0}),this._fsQuad=new du(null)}render(e,t,n){let r=e.autoClear;e.autoClear=!1,this._fsQuad.material=this.material,this.uniforms.opacity.value=this.opacity,this.uniforms.tDiffuse.value=this.map,this.material.transparent=this.opacity<1,e.setRenderTarget(this.renderToScreen?null:n),this.clear&&e.clear(),this._fsQuad.render(e),e.autoClear=r}dispose(){this.material.dispose(),this._fsQuad.dispose()}},yu={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},bu=class e extends cu{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new F(256,256):new F(e.x,e.y),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new _(i,a,{type:ve,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new _(i,a,{type:ve,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new _(i,a,{type:ve,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=yu;this.highPassUniforms=O.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new K({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new F(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1),new y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=O.clone(su.uniforms),this.blendMaterial=new K({uniforms:this.copyUniforms,vertexShader:su.vertexShader,fragmentShader:su.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new je,this._fsQuad=new du(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new F(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new K({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new F(.5,.5)},direction:{value:new F(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new K({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};bu.BlurDirectionX=new F(1,0),bu.BlurDirectionY=new F(0,1);var xu=class{camera;target;limits={minPhi:.98,maxPhi:1.68,minRadius:9.5,maxRadius:25};theta=0;phi=1.415;radius=17;baseFov=42;gain=2.4;enabled=!0;dragging=!1;idleDrift=!0;radiusTarget=17;pendingTheta=0;pendingPhi=0;thetaVel=0;phiVel=0;shakeAmp=0;idleTime=0;position=new y;targetThetaVel=0;targetPhiVel=0;velocityDriven=!1;constructor(e=new ht(42,16/9,.1,1e3),t=new y(0,4,0)){this.camera=e,this.target=t,this.apply()}idleTimeReset(){this.idleTime=0}orbit(e,t){this.enabled&&(this.pendingTheta-=e*this.gain,this.pendingPhi-=t*this.gain,this.velocityDriven=!1,this.idleTimeReset())}setOrbitVelocity(e,t,n){this.enabled&&(this.targetThetaVel=e,this.targetPhiVel=t,this.velocityDriven=n,n&&this.idleTimeReset())}zoom(e){this.enabled&&e>0&&(this.radiusTarget=I(this.radiusTarget/e,this.limits.minRadius,this.limits.maxRadius),this.idleTimeReset())}setRadius(e){this.radiusTarget=I(e,this.limits.minRadius,this.limits.maxRadius)}snapRadius(e){this.radius=this.radiusTarget=I(e,this.limits.minRadius,this.limits.maxRadius)}shake(e){this.shakeAmp=Math.max(this.shakeAmp,e)}reset(){this.theta=0,this.phi=1.415,this.radiusTarget=17}get distance(){return this.radius}update(e){let t=Math.min(Math.max(e,0),.05),{minPhi:n,maxPhi:r}=this.limits;if(this.velocityDriven){let e=1-Math.exp(-12*t);this.thetaVel+=(this.targetThetaVel-this.thetaVel)*e,this.phiVel+=(this.targetPhiVel-this.phiVel)*e,this.theta+=this.thetaVel*t,this.phi=I(this.phi+this.phiVel*t,n,r),this.idleTime=0}else if(this.pendingTheta!==0||this.pendingPhi!==0){if(t>0){let e=1-Math.exp(-16*t);this.thetaVel=qe(this.thetaVel,this.pendingTheta/t,e),this.phiVel=qe(this.phiVel,this.pendingPhi/t,e)}this.theta+=this.pendingTheta,this.phi=I(this.phi+this.pendingPhi,n,r),this.pendingTheta=0,this.pendingPhi=0,this.idleTime=0}else if(this.dragging)this.thetaVel=0,this.phiVel=0;else{this.theta+=this.thetaVel*t,this.phi=I(this.phi+this.phiVel*t,n,r);let e=Math.exp(-4.4*t);this.thetaVel*=e,this.phiVel*=e,this.idleTime+=t,this.idleDrift&&this.idleTime>3&&this.enabled&&(this.theta+=.022*t*Math.min(1,(this.idleTime-3)/4))}this.radius=tt(this.radius,this.radiusTarget,6,t),this.shakeAmp*=Math.exp(-5.5*t),this.apply()}apply(){let e=Math.sin(this.phi);this.position.set(e*Math.sin(this.theta),Math.cos(this.phi),e*Math.cos(this.theta)).multiplyScalar(this.radius).add(this.target);let t=performance.now()*.001,n=.035;this.position.x+=Math.sin(t*.37)*n,this.position.y+=Math.sin(t*.29+1.3)*n*.6,this.position.z+=Math.cos(t*.23+.7)*n,this.shakeAmp>5e-4&&(this.position.x+=Math.sin(t*47)*this.shakeAmp,this.position.y+=Math.sin(t*53+1.7)*this.shakeAmp,this.position.z+=Math.sin(t*41+3.1)*this.shakeAmp*.6),this.camera.position.copy(this.position),this.camera.lookAt(this.target)}adaptFov(e){let t=this.baseFov,n=t;if(e<1.25){let r=Math.tan(t*Math.PI/180/2)*1.25;n=2*Math.atan(r/Math.max(e,.35))*180/Math.PI,n=I(n,t,96)}Math.abs(this.camera.fov-n)>.01&&(this.camera.fov=n,this.camera.updateProjectionMatrix())}},Su=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Cu=`
  uniform sampler2D tMap;
  uniform vec2 uTexel;
  uniform vec2 uDirection;
  varying vec2 vUv;

  void main() {
    vec2 step = uTexel * uDirection;
    vec3 c = texture2D(tMap, vUv).rgb * 0.2270270270;
    c += texture2D(tMap, vUv + step * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(tMap, vUv - step * 1.3846153846).rgb * 0.3162162162;
    c += texture2D(tMap, vUv + step * 3.2307692308).rgb * 0.0702702703;
    c += texture2D(tMap, vUv - step * 3.2307692308).rgb * 0.0702702703;
    gl_FragColor = vec4(c, 1.0);
  }
`,wu=`
  uniform sampler2D tColor;
  uniform sampler2D tBlurA;
  uniform sampler2D tBlurB;
  uniform sampler2D tDepth;
  uniform sampler2D tMask;
  uniform float uNear;
  uniform float uFar;
  uniform float uFocus;
  uniform float uAperture;
  uniform float uMaxFar;
  uniform float uEnabled;
  uniform float uVignette;
  uniform float uTime;
  varying vec2 vUv;

  float viewDistance(vec2 uv) {
    float d = texture2D(tDepth, uv).x;
    // 透视投影的深度可逆化，得到沿视轴的正距离
    return (uNear * uFar) / (uFar - d * (uFar - uNear));
  }

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
  }

  void main() {
    vec3 sharp = texture2D(tColor, vUv).rgb;
    vec3 color = sharp;

    // 照片卡片涂在掩码里（SceneManager 单独渲染卡片层生成）：这些像素永远保持锐利。
    // 卡片绕到树后面时视轴距离超过焦平面，会被下面的远景柔化糊掉——观感像「画面发虚」，
    // 但卡片上的内容恰恰是用户要看的东西，不该被景深吞掉。
    float keepSharp = texture2D(tMask, vUv).r;

    if (uEnabled > 0.5 && keepSharp < 0.5) {
      float z = viewDistance(vUv);
      float lum = max(max(sharp.r, sharp.g), sharp.b);
      float behind = (z - uFocus) / (uFocus * uAperture);
      // 近景虚化只留给明显比焦点近的物体（凑到镜头前的雪花等）；
      // 环绕到相机一侧的照片、被抓起抬向相机的照片都仍在清晰范围内。
      float front = (uFocus * 0.62 - z) / (uFocus * 0.25);

      vec3 a = texture2D(tBlurA, vUv).rgb;
      vec3 b = texture2D(tBlurB, vUv).rgb;

      if (behind > 0.0) {
        // 不写深度的加色粒子 / 星空 / 极光读到的都是远平面清除值：一律保持锐利。
        // 否则 1~2px 的细尘会被 σ≈3.6px 的高斯摊掉大半亮度，整棵树发灰。
        // 远景柔化只留给真正写深度的物体（山脉、天空球）。
        float k = z > 0.9 * uFar ? 0.0 : smoothstep(0.0, 0.35, clamp(behind, 0.0, uMaxFar));
        // 加色粒子之间的暗隙也可能读到山脉的深度，直接模糊会把亮星点的光晕抹进暗隙——
        // 所以限制模糊结果不能比原像素更亮。
        color = min(mix(sharp, a, k), sharp + vec3(0.03));
      } else if (lum < 0.9) {
        // 近景：真正的焦外虚化（凑近的雪花、照片），越近越糊
        float coc = clamp(front, 0.0, 1.0);
        color = mix(sharp, a, smoothstep(0.0, 0.4, coc));
        color = mix(color, b, smoothstep(0.3, 1.0, coc));
      }
    }

    // 电影感暗角 + 极轻微颗粒
    vec2 q = vUv - 0.5;
    float vig = 1.0 - uVignette * smoothstep(0.25, 0.95, dot(q, q) * 2.2);
    color *= vig;
    color += (hash(vUv * 1024.0 + uTime) - 0.5) * 0.012;

    gl_FragColor = vec4(max(color, 0.0), 1.0);
  }
`,Tu=class{material;enabled=!0;aperture=.9;maxFar=.42;vignette=.42;blurMaterial;quad;halfA;halfB;quarterA;quarterB;width=1;height=1;constructor(){let e={type:ve,depthBuffer:!1,stencilBuffer:!1,minFilter:z,magFilter:z};this.halfA=new _(1,1,e),this.halfB=new _(1,1,e),this.quarterA=new _(1,1,e),this.quarterB=new _(1,1,e),this.blurMaterial=new K({uniforms:{tMap:{value:null},uTexel:{value:new F},uDirection:{value:new F}},vertexShader:Su,fragmentShader:Cu,depthTest:!1,depthWrite:!1}),this.material=new K({uniforms:{tColor:{value:null},tBlurA:{value:null},tBlurB:{value:null},tDepth:{value:null},tMask:{value:null},uNear:{value:.1},uFar:{value:1e3},uFocus:{value:15},uAperture:{value:this.aperture},uMaxFar:{value:this.maxFar},uEnabled:{value:1},uVignette:{value:this.vignette},uTime:{value:0}},vertexShader:Su,fragmentShader:wu,depthTest:!1,depthWrite:!1}),this.quad=new du(this.blurMaterial)}setSize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t);let n=Math.max(1,Math.floor(this.width/2)),r=Math.max(1,Math.floor(this.height/2)),i=Math.max(1,Math.floor(this.width/4)),a=Math.max(1,Math.floor(this.height/4));this.halfA.setSize(n,r),this.halfB.setSize(n,r),this.quarterA.setSize(i,a),this.quarterB.setSize(i,a)}setFocus(e){this.material.uniforms.uFocus.value=Math.max(.01,e)}blur(e,t,n,r,i,a,o){let s=this.blurMaterial.uniforms;s.tMap.value=t,s.uTexel.value.set(1/r.x,1/r.y),s.uDirection.value.set(i*o,a*o),this.quad.material=this.blurMaterial,e.setRenderTarget(n),this.quad.render(e)}render(e,t,n,r,i){let a=new F(this.halfA.width,this.halfA.height),o=new F(this.quarterA.width,this.quarterA.height),s=new F(this.width,this.height);this.blur(e,t,this.halfA,s,0,0,0),this.blur(e,this.halfA.texture,this.halfB,a,1,0,1.1),this.blur(e,this.halfB.texture,this.halfA,a,0,1,1.1),this.blur(e,this.halfA.texture,this.quarterA,a,0,0,0),this.blur(e,this.quarterA.texture,this.quarterB,o,1,0,2.2),this.blur(e,this.quarterB.texture,this.quarterA,o,0,1,2.2);let c=this.material.uniforms;c.tColor.value=t,c.tBlurA.value=this.halfA.texture,c.tBlurB.value=this.quarterA.texture,c.tDepth.value=n,c.tMask.value=r,c.uEnabled.value=+!!this.enabled,c.uAperture.value=this.aperture,c.uMaxFar.value=this.maxFar,c.uVignette.value=this.vignette,c.uTime.value=performance.now()%1e3,this.quad.material=this.material,e.setRenderTarget(i),this.quad.render(e)}dispose(){this.halfA.dispose(),this.halfB.dispose(),this.quarterA.dispose(),this.quarterB.dispose(),this.blurMaterial.dispose(),this.material.dispose(),this.quad.dispose()}},Eu=class{renderer;scene=new s;camera;rig;dof;bloomPass;lights={hemisphere:new N(8378623,659504,.9),star:new ft(0xfff0c4,30,40,2),auroraFill:new ft(5228799,26,30,2),key:new i(0xdfeaff,.9)};composer;texturePass;outputPass;sceneTarget;compositeTarget;depthTexture;maskTarget;maskMaterial=new je({color:0xffffff,fog:!1});_quality;width=1;height=1;focusOverride=null;constructor(e={}){let t=e.canvas??document.createElement(`canvas`);this.renderer=new ki({canvas:t,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`}),this.renderer.setClearColor(132111,1),this.renderer.outputColorSpace=mt,this.renderer.toneMapping=4,this.renderer.toneMappingExposure=1,this.camera=new ht(42,16/9,.1,1e3),this.camera.layers.enable(1),this.rig=new xu(this.camera),this._quality=e.quality??ea[ra()],this.depthTexture=new _t(2,2,E);let n={type:ve,minFilter:z,magFilter:z,depthBuffer:!0,stencilBuffer:!1};this.sceneTarget=new _(2,2,{...n,depthTexture:this.depthTexture}),this.compositeTarget=new _(2,2,{...n,depthBuffer:!1}),this.maskTarget=new _(2,2,{format:Je,type:ee,minFilter:xe,magFilter:xe,depthBuffer:!1,stencilBuffer:!1}),this.dof=new Tu,this.composer=new hu(this.renderer),this.texturePass=new vu(this.compositeTarget.texture),this.bloomPass=new bu(new F(256,256),.32,.42,1),this.bloomPass.enabled=e.bloom!==!1,this.outputPass=new _u,this.composer.addPass(this.texturePass),this.composer.addPass(this.bloomPass),this.composer.addPass(this.outputPass),this.setupLights()}get quality(){return this._quality}get drawingBuffer(){return{width:this.width,height:this.height,pixelRatio:this.renderer.getPixelRatio()}}setupLights(){let{hemisphere:e,star:t,auroraFill:n,key:r}=this.lights;t.position.set(0,X.starY-.3,.4),n.position.set(0,X.starY+3,-6),r.position.set(4,9,14),r.target.position.copy(ho),this.scene.add(e,t,n,r,r.target)}setQuality(e){this._quality=e,this.dof.enabled=e.depthOfField,this.resize(this.width,this.height)}resize(e,t){this.width=Math.max(1,e),this.height=Math.max(1,t);let n=Math.min(window.devicePixelRatio||1,this._quality.pixelRatioCap);this.renderer.setPixelRatio(n),this.renderer.setSize(this.width,this.height,!1);let r=this.width/this.height;this.camera.aspect=r,this.rig.adaptFov(r),this.camera.updateProjectionMatrix();let i=Math.max(2,Math.floor(this.width*n)),a=Math.max(2,Math.floor(this.height*n));this.sceneTarget.setSize(i,a),this.compositeTarget.setSize(i,a),this.maskTarget.setSize(i,a),this.dof.setSize(i,a),this.composer.setPixelRatio(n),this.composer.setSize(this.width,this.height);let o=this._quality.bloomResolution;this.bloomPass.setSize(Math.max(2,Math.floor(i*o)),Math.max(2,Math.floor(a*o))),Io(a,this.camera)}setFocusDistance(e){this.focusOverride=e}set exposure(e){this.renderer.toneMappingExposure=e}get exposure(){return this.renderer.toneMappingExposure}render(e=0){if(this.dof.setFocus(this.focusOverride??this.rig.distance),this.renderer.setRenderTarget(this.sceneTarget),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.dof.enabled){let e=this.camera.layers.mask,t=this.scene.overrideMaterial;this.scene.overrideMaterial=this.maskMaterial,this.camera.layers.set(1),this.renderer.setRenderTarget(this.maskTarget),this.renderer.clear(),this.renderer.render(this.scene,this.camera),this.camera.layers.mask=e,this.scene.overrideMaterial=t}this.dof.render(this.renderer,this.sceneTarget.texture,this.depthTexture,this.maskTarget.texture,this.compositeTarget),this.renderer.setRenderTarget(null),this.composer.render(e)}capture(e=`image/png`){return this.render(),this.renderer.domElement.toDataURL(e)}dispose(){this.composer.dispose(),this.bloomPass.dispose(),this.texturePass.dispose(),this.outputPass.dispose(),this.dof.dispose(),this.sceneTarget.dispose(),this.compositeTarget.dispose(),this.maskTarget.dispose(),this.maskMaterial.dispose(),this.depthTexture.dispose(),this.renderer.dispose()}},Du=`
  attribute vec3 aTarget;
  attribute vec3 aStart;
  attribute vec4 aSeed;
  attribute vec3 aColor;
  attribute float aSize;
  attribute float aKind;

  uniform float uTime;
  uniform float uReveal;
  uniform float uViewScale;
  uniform float uPulse;
  uniform float uOpacity;

  varying vec3 vColor;
  varying float vAlpha;
  varying float vKind;

  void main() {
    // 按从左到右的顺序错峰飞入，aSeed.x 就是文字上的横向位置
    float k = smoothstep(0.0, 1.0, clamp((uReveal * 1.45 - aSeed.x * 0.45) / 1.0, 0.0, 1.0));
    float e = 1.0 - pow(1.0 - k, 3.0);

    vec3 p = mix(aStart, aTarget, e);
    // 就位后的轻微波动：一道沿文字横向传播的波
    p.y += sin(p.x * 1.1 - uTime * 1.4 + aSeed.y * TAU) * 0.018 * k;
    p.x += sin(uTime * 0.6 + aSeed.z * TAU) * 0.008 * k;

    // 每隔一段时间有一道高光从左到右扫过（幅度压低：只做轻微的呼吸感，不做刺眼扫光）
    float sweep = fract(aSeed.x * 0.7 - uTime * 0.055);
    float glint = smoothstep(0.08, 0.0, sweep) * step(0.72, aSeed.w);
    float twinkle = 0.72 + 0.28 * sin(uTime * (1.6 + aSeed.y * 2.6) + aSeed.z * TAU);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    float size = aSize * (0.9 + 0.3 * twinkle) * (1.0 + glint * 0.6 + uPulse * 0.6);
    gl_PointSize = clamp(size * uViewScale / -mv.z, 1.0, 64.0);

    // 整体亮度压住：字形要靠轮廓读出来，加色叠加下亮过头就是一团白雾
    vColor = aColor * (0.72 + 0.32 * twinkle + glint * 0.9 + uPulse * 0.8);
    vAlpha = k * uOpacity;
    vKind = aKind;
    gl_Position = projectionMatrix * mv;
  }
`,Ou=`
  varying vec3 vColor;
  varying float vAlpha;
  varying float vKind;

  void main() {
    vec2 q = gl_PointCoord - 0.5;
    float d = length(q);
    if (d > 0.5) discard;
    // 字形需要「实」：边缘只留很窄的柔化，光晕交给 Bloom
    float a = smoothstep(0.5, 0.16, d);
    if (vKind > 1.5) {
      // 四芒星：细长的十字
      float spikes = max(0.0, 1.0 - abs(q.x) * 34.0) + max(0.0, 1.0 - abs(q.y) * 34.0);
      a = max(a * 0.8, spikes * (1.0 - d * 2.0) * 0.9);
    }
    gl_FragColor = vec4(vColor * a, a * vAlpha);
  }
`,ku=class{object3D=new he;camera;quality;options;points=null;geometry=null;material;targetReveal=0;pulseValue=0;opacity=1;constructor(e,t,n={}){this.camera=e,this.quality=t,this.options={text:`Merry Christmas`,width:11.8,fontFamily:`'Playfair Display', 'Georgia', 'Times New Roman', serif`,position:[0,9.2,0],...n},this.object3D.position.set(...this.options.position),this.object3D.renderOrder=20,this.material=new K({uniforms:{uTime:{value:0},uReveal:{value:0},uViewScale:{value:600},uPulse:{value:0},uOpacity:{value:1}},vertexShader:`const float TAU = ${R.toFixed(7)};\n${Du}`,fragmentShader:Ou,transparent:!0,depthWrite:!1,depthTest:!0,blending:2})}get particleCount(){return this.points?.geometry.getAttribute(`position`).count??0}get reveal(){return this.material.uniforms.uReveal.value}setReveal(e){this.targetReveal=Math.min(1,Math.max(0,e))}pulse(e){this.pulseValue=Math.max(this.pulseValue,e)}setOpacity(e){this.opacity=Math.min(1,Math.max(0,e))}setQuality(e){e.tier!==this.quality.tier&&(this.quality=e,this.points&&this.rebuild())}async build(e=this.options.text){let t=`900 240px ${this.options.fontFamily}`;try{await Promise.all([document.fonts.load(t,e),document.fonts.ready])}catch{}this.options.text=e,this.rebuild()}rebuild(){let e=document.createElement(`canvas`),t=e.getContext(`2d`,{willReadFrequently:!0});if(!t)return;e.width=2400,e.height=520;let n=300,r=()=>{t.font=`900 ${n}px ${this.options.fontFamily}`,`letterSpacing`in t&&(t.letterSpacing=`${Math.round(n*.015)}px`)};r();let i=t.measureText(this.options.text),a=Math.min(1,2200/Math.max(1,i.width));n=Math.floor(n*a),r(),t.textAlign=`center`,t.textBaseline=`middle`,t.fillStyle=`#fff`,t.fillText(this.options.text,e.width/2,e.height/2);let s=t.getImageData(0,0,e.width,e.height).data,c={high:7200,medium:4800,low:2800}[this.quality.tier]??4800,l=[];for(let t=0;t<e.height;t+=4)for(let n=0;n<e.width;n+=4)s[(t*e.width+n)*4+3]>120&&l.push([n,t]);let u=Ve(20261224),d=Math.max(1,l.length/c),f=Math.max(1,Math.min(c,Math.floor(l.length/d))),p=new Float32Array(f*3),m=new Float32Array(f*3),h=new Float32Array(f*4),g=new Float32Array(f*3),_=new Float32Array(f),v=new Float32Array(f),y=new Float32Array(f*3),b=1/0,x=-1/0;for(let[e]of l)e<b&&(b=e),e>x&&(x=e);let S=this.options.width/Math.max(1,x-b),C=(b+x)/2,w=e.height/2,T=new V(Y.silverWhite),E=new V(Y.iceBlue),D=new V(Y.gold),O=new V;for(let e=0;e<f;e++){let[t,n]=l[Math.min(l.length-1,Math.floor(e*d+u()*d))],r=(u()-.5)*4,i=(u()-.5)*4,a=(t+r-C)*S,o=-(n+i-w)*S;p[e*3]=a,p[e*3+1]=o,p[e*3+2]=L(u)*.035;let s=u()*R,c=u()*2-1,f=Math.sqrt(1-c*c),b=9+u()*14;m[e*3]=Math.cos(s)*f*b*1.5,m[e*3+1]=c*b*.45,m[e*3+2]=Math.sin(s)*f*b*.6,h[e*4]=Math.min(1,Math.max(0,(a/this.options.width+.5)*.82+u()*.18)),h[e*4+1]=u(),h[e*4+2]=u(),h[e*4+3]=u();let x=u(),k=x>.975,A=!k&&x>.88;O.copy(A?D:T).lerp(E,A?u()*.25:.15+u()*.6);let ee=k?1.3:.17+u()*.15;g[e*3]=O.r*ee,g[e*3+1]=O.g*ee,g[e*3+2]=O.b*ee,_[e]=k?.1+u()*.05:.036+u()*.02,v[e]=k?2:0,y[e*3]=a,y[e*3+1]=o,y[e*3+2]=0}this.geometry?.dispose();let k=new dt;k.setAttribute(`position`,new o(y,3)),k.setAttribute(`aTarget`,new o(p,3)),k.setAttribute(`aStart`,new o(m,3)),k.setAttribute(`aSeed`,new o(h,4)),k.setAttribute(`aColor`,new o(g,3)),k.setAttribute(`aSize`,new o(_,1)),k.setAttribute(`aKind`,new o(v,1)),k.boundingSphere=null,this.geometry=k,this.points?this.points.geometry=k:(this.points=new P(k,this.material),this.points.frustumCulled=!1,this.object3D.add(this.points))}update(e,t){let n=this.material.uniforms;n.uTime.value=t,n.uReveal.value+=(this.targetReveal-n.uReveal.value)*(1-Math.exp(-2.2*e)),n.uOpacity.value=this.opacity,this.pulseValue*=Math.exp(-5*e),n.uPulse.value=this.pulseValue,this.object3D.quaternion.copy(this.camera.quaternion)}resize(e,t,n){let r=this.camera.fov*Math.PI/180;this.material.uniforms.uViewScale.value=.5*t*n/Math.tan(r/2)}dispose(){this.geometry?.dispose(),this.material.dispose(),this.points=null,this.geometry=null}},Au=e=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${e}</svg>`,ju=`<path d="M4 4l16 16"/>`,$={camera:Au(`<path d="M4 9a2.5 2.5 0 0 1 2.5-2.5h1.6l1.1-1.7a1.5 1.5 0 0 1 1.25-.67h3.1a1.5 1.5 0 0 1 1.25.67l1.1 1.7h1.6A2.5 2.5 0 0 1 20 9v7.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/><circle cx="12" cy="12.6" r="3.2"/>`),cameraOff:Au(`<path d="M4 9a2.5 2.5 0 0 1 2.5-2.5h1.6l1.1-1.7a1.5 1.5 0 0 1 1.25-.67h3.1a1.5 1.5 0 0 1 1.25.67l1.1 1.7h1.6A2.5 2.5 0 0 1 20 9v7.5a2.5 2.5 0 0 1-2.5 2.5h-11A2.5 2.5 0 0 1 4 16.5z"/>${ju}`),eye:Au(`<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/>`),eyeOff:Au(`<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/>${ju}`),upload:Au(`<path d="M12 15.5V4"/><path d="M7.5 8.5 12 4l4.5 4.5"/><path d="M5 15v3.5A1.5 1.5 0 0 0 6.5 20h11a1.5 1.5 0 0 0 1.5-1.5V15"/>`),tree:Au(`<path d="M12 3l3.8 5.2h-2.1l3.3 4.8h-2.5l3.5 5.5H6l3.5-5.5H7l3.3-4.8H8.2z"/><path d="M12 18.5V21"/>`),galaxy:Au(`<circle cx="12" cy="12" r="2.1"/><path d="M12 3.5c4 0 5.6 4.4 3.3 7.1"/><path d="M20.5 12c0 4-4.4 5.6-7.1 3.3"/><path d="M12 20.5c-4 0-5.6-4.4-3.3-7.1"/><path d="M3.5 12c0-4 4.4-5.6 7.1-3.3"/>`),burst:Au(`<path d="M12 2.5v4.2M12 17.3v4.2M2.5 12h4.2M17.3 12h4.2M5.3 5.3l3 3M15.7 15.7l3 3M18.7 5.3l-3 3M8.3 15.7l-3 3"/><circle cx="12" cy="12" r="2.3"/>`),replay:Au(`<path d="M4 12a8 8 0 1 0 2.6-5.9"/><path d="M4 4.5v4.2h4.2"/>`),music:Au(`<path d="M9 18.5V6.3l10-2v12.2"/><circle cx="6.7" cy="18.5" r="2.4"/><circle cx="16.7" cy="16.5" r="2.4"/>`),musicOff:Au(`<path d="M9 18.5V6.3l10-2v12.2"/><circle cx="6.7" cy="18.5" r="2.4"/><circle cx="16.7" cy="16.5" r="2.4"/>${ju}`),screenshot:Au(`<path d="M4 8V5.5A1.5 1.5 0 0 1 5.5 4H8"/><path d="M16 4h2.5A1.5 1.5 0 0 1 20 5.5V8"/><path d="M20 16v2.5a1.5 1.5 0 0 1-1.5 1.5H16"/><path d="M8 20H5.5A1.5 1.5 0 0 1 4 18.5V16"/><circle cx="12" cy="12" r="3"/>`),gauge:Au(`<path d="M4.5 16.5a8 8 0 1 1 15 0"/><path d="M12 12.5l3.6-3.6"/><circle cx="12" cy="12.8" r="1.2"/>`),help:Au(`<circle cx="12" cy="12" r="9"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.6 2.3c-.8.4-1.2.9-1.2 1.8"/><path d="M12 17h.01"/>`),close:Au(`<path d="M6 6l12 12M18 6 6 18"/>`),skip:Au(`<path d="M6 5l8 7-8 7z"/><path d="M17.5 5v14"/>`),fist:Au(`<path d="M7 12V7.6a1.5 1.5 0 0 1 3 0V11"/><path d="M10 11V6.2a1.5 1.5 0 0 1 3 0V11"/><path d="M13 11V7a1.5 1.5 0 0 1 3 0v4.6"/><path d="M16 11.6v-1a1.5 1.5 0 0 1 3 0v4.9a5.6 5.6 0 0 1-5.6 5.6h-2.2a5 5 0 0 1-3.8-1.8l-2.3-2.8a1.6 1.6 0 0 1 2.4-2.1L8.5 15"/>`),palm:Au(`<path d="M8 12.5V6a1.4 1.4 0 0 1 2.8 0v5"/><path d="M10.8 11V4.6a1.4 1.4 0 0 1 2.8 0V11"/><path d="M13.6 11V6a1.4 1.4 0 0 1 2.8 0v7"/><path d="M16.4 10.2a1.4 1.4 0 0 1 2.8.4v3.9a6 6 0 0 1-6 6h-1.5a6 6 0 0 1-4.6-2.2l-2.1-2.6a1.6 1.6 0 0 1 2.4-2.1l1.3 1.2"/>`),pinch:Au(`<path d="M8.6 20.2A8.5 8.5 0 0 1 3.5 12"/><path d="M15.4 20.2A8.5 8.5 0 0 0 20.5 12"/><circle cx="12" cy="10" r="2.3"/><path d="M12 3.6v3.4M9.6 5.4 12 3.6l2.4 1.8"/>`),pinchZoom:Au(`<path d="M9.5 12H3.8"/><path d="M6.3 9.5 3.8 12l2.5 2.5"/><path d="M14.5 12h5.7"/><path d="M17.7 9.5 20.2 12l-2.5 2.5"/>`),orbit:Au(`<path d="M3.6 12a8.4 8.4 0 0 1 14.5-5.8"/><path d="M18.6 3.6v3.7h-3.7"/><path d="M20.4 12a8.4 8.4 0 0 1-14.5 5.8"/><path d="M5.4 20.4v-3.7h3.7"/>`),wave:Au(`<path d="M2.5 9c2.3-2.2 4.5-2.2 6.8 0s4.5 2.2 6.8 0 4.4-2.2 5.4-.6"/><path d="M2.5 15c2.3-2.2 4.5-2.2 6.8 0s4.5 2.2 6.8 0 4.4-2.2 5.4-.6"/>`)},Mu=[[0,1],[1,2],[2,3],[3,4],[0,5],[5,6],[6,7],[7,8],[5,9],[9,10],[10,11],[11,12],[9,13],[13,14],[14,15],[15,16],[13,17],[17,18],[18,19],[19,20],[0,17]],Nu=new Set([4,8,12,16,20]),Pu={off:`未启动`,loading:`正在加载手势模型…`,searching:`寻找手…`,tracking:`追踪中`},Fu=class{root;video;actions;overlay;context;idle;idleTitle;idleText;cameraButton;trackerChip;trackerText;privacy;skeletonButton;stopButton;deviceSelect;showSkeleton;hands=[];rawHands=[];constructor(e,t){this.actions=e,this.showSkeleton=t.skeleton,this.root=document.createElement(`aside`),this.root.className=`preview glass`,this.root.dataset.testid=`camera-preview`,this.root.innerHTML=`
      <div class="preview__stage">
        <video class="preview__video" playsinline muted autoplay></video>
        <canvas class="preview__overlay"></canvas>
        <div class="preview__idle" data-interactive>
          <div class="preview__art">${$.orbit}</div>
          <p class="preview__idle-title">用手势控制这片星河</p>
          <p class="preview__idle-text">握拳聚合、张开扩散、捏合看照片</p>
          <button class="btn btn--primary" type="button" data-testid="btn-camera">${$.camera}<span>启动摄像头</span></button>
        </div>
      </div>
      <div class="preview__bar">
        <div class="preview__tracker" data-testid="tracker-chip"><i></i><span>手势识别未启动</span></div>
        <div class="preview__tools">
          <button class="icon-btn" type="button" data-testid="btn-skeleton" title="显示 / 隐藏手部骨骼" aria-label="显示或隐藏手部骨骼" aria-pressed="true"></button>
          <button class="icon-btn icon-btn--danger" type="button" data-testid="btn-camera-stop" title="关闭摄像头" aria-label="关闭摄像头">${$.cameraOff}</button>
        </div>
      </div>
      <div class="preview__foot">
        <select class="preview__device" data-testid="camera-device" aria-label="选择摄像头" hidden></select>
        <p class="preview__privacy">画面仅在本地处理，不会上传</p>
      </div>
    `,this.video=this.root.querySelector(`.preview__video`),this.deviceSelect=this.root.querySelector(`[data-testid="camera-device"]`),this.overlay=this.root.querySelector(`.preview__overlay`),this.idle=this.root.querySelector(`.preview__idle`),this.idleTitle=this.root.querySelector(`.preview__idle-title`),this.idleText=this.root.querySelector(`.preview__idle-text`),this.trackerChip=this.root.querySelector(`.preview__tracker`),this.trackerText=this.trackerChip.querySelector(`span`),this.privacy=this.root.querySelector(`.preview__privacy`),this.skeletonButton=this.root.querySelector(`[data-testid="btn-skeleton"]`),this.stopButton=this.root.querySelector(`[data-testid="btn-camera-stop"]`),this.context=this.overlay.getContext(`2d`),this.cameraButton=this.root.querySelector(`[data-testid="btn-camera"]`),this.cameraButton.addEventListener(`click`,()=>this.actions.startCamera()),this.skeletonButton.addEventListener(`click`,()=>this.setSkeleton(!this.showSkeleton)),this.stopButton.addEventListener(`click`,()=>this.actions.stopCamera()),this.deviceSelect.addEventListener(`change`,()=>{this.deviceSelect.value&&this.actions.selectCamera(this.deviceSelect.value)}),this.setSkeleton(this.showSkeleton),this.setCamera(`idle`)}get skeletonVisible(){return this.showSkeleton}setSkeleton(e){this.showSkeleton=e,this.skeletonButton.innerHTML=e?$.eye:$.eyeOff,this.skeletonButton.setAttribute(`aria-pressed`,String(e)),this.overlay.classList.toggle(`is-hidden`,!e),e||this.clear()}setCamera(e,t){this.root.dataset.camera=e;let n=e===`streaming`;switch(this.idle.classList.toggle(`is-hidden`,n),this.root.classList.toggle(`is-live`,n),e){case`idle`:this.idleTitle.textContent=`用手势控制这片星河`,this.idleText.textContent=`握拳聚合、张开扩散、捏合看照片`,this.cameraButton.innerHTML=`${$.camera}<span>启动摄像头</span>`;break;case`starting`:this.idleTitle.textContent=`正在启动摄像头…`,this.idleText.textContent=`请留意浏览器弹出的授权窗口，选择「允许」`,this.cameraButton.innerHTML=`${$.camera}<span>启动中…</span>`;break;case`denied`:this.idleTitle.textContent=`没有获得摄像头权限`,this.idleText.textContent=`点击地址栏旁的摄像头图标选择「允许」，然后再试一次`,this.cameraButton.innerHTML=`${$.camera}<span>重试</span>`;break;case`unavailable`:this.idleTitle.textContent=`没有找到摄像头`,this.idleText.textContent=`请连接摄像头，或检查它是否被其他程序占用`,this.cameraButton.innerHTML=`${$.camera}<span>重试</span>`;break;case`error`:this.idleTitle.textContent=`摄像头启动失败`,this.idleText.textContent=t??`请检查摄像头是否被其他程序占用`,this.cameraButton.innerHTML=`${$.camera}<span>重试</span>`}this.cameraButton.disabled=e===`starting`,n||(this.deviceSelect.hidden=!0),n||(this.clear(),this.hands=[])}setDevices(e,t){let n=this.deviceSelect;this.root.classList.contains(`is-live`)&&e.length>1&&e.every(e=>e.label!==``)?(n.replaceChildren(...e.map(e=>{let n=document.createElement(`option`);return n.value=e.deviceId,n.textContent=e.label,n.selected=e.label===t,n})),n.hidden=!1):(n.hidden=!0,n.replaceChildren())}setTracker(e,t,n){this.root.dataset.tracker=e,this.trackerChip.classList.toggle(`is-tracking`,e===`tracking`),this.trackerChip.classList.toggle(`is-loading`,e===`loading`),e===`loading`?this.trackerText.textContent=Pu.loading:e===`tracking`?this.trackerText.textContent=t||Pu.tracking:e===`searching`?this.trackerText.textContent=n>0?`追踪中`:Pu.searching:this.trackerText.textContent=`手势识别未启动`}setMeta(e,t,n=!1){let r=n?`后台线程`:`主线程`;this.privacy.textContent=e&&t>0?`本地识别 · ${e} · ${r} · ${t.toFixed(0)} 次/秒 · 不上传`:`画面仅在本地处理，不会上传`}setHands(e){this.hands=e,this.draw()}setRawHands(e){this.rawHands=e,this.draw()}clear(){this.rawHands=[],this.context?.clearRect(0,0,this.overlay.width,this.overlay.height)}draw(){let e=this.context;if(!e||!this.showSkeleton)return;let t=this.overlay.getBoundingClientRect();if(t.width===0||t.height===0)return;let n=Math.min(2,window.devicePixelRatio||1),r=Math.round(t.width*n),i=Math.round(t.height*n);(this.overlay.width!==r||this.overlay.height!==i)&&(this.overlay.width=r,this.overlay.height=i),e.clearRect(0,0,r,i);let a=this.video.videoWidth,o=this.video.videoHeight,s=a>0&&o>0?(()=>{let e=Math.max(r/a,i/o),t=a*e,n=o*e;return{offX:(r-t)/2,offY:(i-n)/2,dispW:t,dispH:n}})():{offX:0,offY:0,dispW:r,dispH:i},c=(e,t)=>({x:r-(s.offX+e*s.dispW),y:s.offY+t*s.dispH});if(this.rawHands.length>0)for(let t of this.rawHands){if(!t||t.landmarks.length!==21)continue;let r=t.handedness===`Left`?`#4ff0d0`:`#ffd27a`,i=t.landmarks.map(e=>c(e.x,e.y));this.strokeSkeleton(e,r,i,n)}else for(let t of this.hands){if(!t)continue;let r=t.hand===`Left`?`#4ff0d0`:`#ffd27a`,i=t.landmarks.map(e=>c(1-e.x,e.y));i.length<21||this.strokeSkeleton(e,r,i,n)}for(let t of this.hands){if(!t||!t.pinching)continue;let r=c(1-t.x,t.y);e.strokeStyle=`#ffffff`,e.lineWidth=1.4*n,e.beginPath(),e.arc(r.x,r.y,7*n,0,Math.PI*2),e.stroke()}e.globalAlpha=1,e.shadowBlur=0}strokeSkeleton(e,t,n,r){e.lineCap=`round`,e.lineJoin=`round`,e.shadowColor=t,e.shadowBlur=6*r,e.strokeStyle=t,e.globalAlpha=.85,e.lineWidth=1.6*r,e.beginPath();for(let[t,r]of Mu)e.moveTo(n[t].x,n[t].y),e.lineTo(n[r].x,n[r].y);e.stroke(),e.fillStyle=`#ffffff`;for(let t=0;t<n.length;t++){let i=Nu.has(t);e.beginPath(),e.arc(n[t].x,n[t].y,(i?3:1.9)*r,0,Math.PI*2),e.fill()}}dispose(){this.clear()}},Iu=[{icon:$.fist,gesture:`握拳`,effect:`粒子聚合成完整的圣诞树`},{icon:$.palm,gesture:`张开手掌`,effect:`粒子散开，化成璀璨星河`},{icon:$.pinch,gesture:`拇指与食指捏合`,effect:`随机展示一张照片，张开手收回`},{icon:$.pinchZoom,gesture:`双手拉开 / 靠近`,effect:`放大 / 缩小照片或整个场景`},{icon:$.orbit,gesture:`移动手掌`,effect:`左右旋转、上下倾斜整个场景`},{icon:$.wave,gesture:`快速挥手`,effect:`触发能量爆发，粒子定向扩散`}],Lu=class{root;closeButton;startButton;constructor(e){this.root=document.createElement(`div`),this.root.className=`guide`,this.root.dataset.testid=`guide`,this.root.setAttribute(`role`,`dialog`),this.root.setAttribute(`aria-modal`,`true`),this.root.setAttribute(`aria-label`,`手势操作说明`),this.root.innerHTML=`
      <div class="guide__scrim" data-interactive data-testid="guide-scrim"></div>
      <div class="guide__card glass" data-interactive>
        <button class="icon-btn guide__close" type="button" data-testid="btn-guide-close" aria-label="关闭说明">${$.close}</button>
        <p class="guide__kicker">GESTURE GUIDE</p>
        <h2 class="guide__title">3 秒学会用手操作</h2>
        <p class="guide__lead">点击「启动摄像头」并允许访问，然后把手举到镜头前。画面只在你的电脑上识别，不会上传。</p>
        <ul class="guide__list">
          ${Iu.map(e=>`
            <li class="guide__row">
              <span class="guide__icon">${e.icon}</span>
              <b>${e.gesture}</b>
              <span>${e.effect}</span>
            </li>`).join(``)}
        </ul>
        <button class="btn btn--primary guide__start" type="button" data-testid="btn-guide-start">开始体验</button>
        <p class="guide__foot">没有摄像头？鼠标拖动旋转、滚轮缩放，右下角按钮同样可以切换所有效果。</p>
      </div>
    `,this.closeButton=this.root.querySelector(`[data-testid="btn-guide-close"]`),this.startButton=this.root.querySelector(`[data-testid="btn-guide-start"]`),this.closeButton.addEventListener(`click`,e),this.startButton.addEventListener(`click`,e),this.root.querySelector(`[data-testid="guide-scrim"]`).addEventListener(`click`,e),this.setVisible(!1)}get visible(){return this.root.classList.contains(`is-visible`)}setVisible(e){this.root.classList.toggle(`is-visible`,e),this.root.setAttribute(`aria-hidden`,String(!e))}},Ru=class{region;timers=new Map;constructor(e){this.region=e}show(e){let t=typeof e==`string`?{message:e}:e,n=t.kind??`info`,r=document.createElement(`div`);r.className=`toast toast--${n}`,r.setAttribute(`role`,n===`error`?`alert`:`status`),r.textContent=t.message;for(let e of Array.from(this.region.children))e.textContent===r.textContent&&(window.clearTimeout(this.timers.get(e)??0),e.remove());for(this.region.append(r);this.region.children.length>4;)this.region.firstElementChild?.remove();let i=window.setTimeout(()=>this.dismiss(r),t.duration??3200);this.timers.set(r,i)}dismiss(e){window.clearTimeout(this.timers.get(e)??0),this.timers.delete(e),e.classList.add(`toast--leaving`),window.setTimeout(()=>e.remove(),260)}clear(){for(let e of this.timers.values())window.clearTimeout(e);this.timers.clear(),this.region.replaceChildren()}},zu={high:`高画质`,medium:`中画质`,low:`低画质`},Bu={none:`未检测到手`,fist:`握拳`,open:`张开手掌`,pinch:`捏合`,point:`指向`},Vu=[`auto`,`high`,`medium`,`low`],Hu=`aurora.guideSeen`,Uu=[{icon:$.fist,name:`握拳`,effect:`聚合成圣诞树`},{icon:$.palm,name:`张开`,effect:`散成星河`},{icon:$.pinch,name:`捏合`,effect:`展示照片`},{icon:$.pinchZoom,name:`双手拉开 / 靠近`,effect:`放大 / 缩小`},{icon:$.orbit,name:`移动手掌`,effect:`旋转场景`},{icon:$.wave,name:`快速挥手`,effect:`能量爆发`}],Wu={camera:`idle`,cameraMessage:``,tracker:`off`,gesture:`none`,gestureText:Bu.none,handCount:0,morph:0,morphTarget:null,fps:0,tier:`high`,qualityMode:`auto`,musicOn:!1,focused:!1,delegate:null,inferenceFps:0,trackerThreaded:!1,renderCapped:!1,intro:`playing`},Gu=class{root;actions;state=Wu;preview;guide;toasts;titleSub;skipButton;qualityChip;fpsChip;computeChip;meter;meterDot;gestureLabel;hints;focusLayer;qualityButton;musicButton;onKeyDown=e=>{e.key===`Escape`&&this.guide.visible&&this.closeGuide()};constructor(e,t,n){this.root=e,this.actions=t,e.classList.add(`ui`),e.innerHTML=`
      <header class="brand">
        <span class="brand__mark">${$.tree}</span>
        <span class="brand__text"><strong>Aurora Tree</strong><em>极光粒子圣诞树</em></span>
        <span class="brand__meta">
          <span class="chip" data-testid="quality-chip">高画质</span>
          <span class="chip" data-testid="fps-chip">— FPS</span>
          <span class="chip chip--dim" data-testid="compute-chip">WebGL</span>
        </span>
      </header>

      <div class="title-sub" data-testid="title-sub">
        <p class="title-sub__cn">用双手，点亮圣诞</p>
        <p class="title-sub__en">Gesture · Controlled · Particle · Art</p>
      </div>

      <nav class="panel glass" aria-label="效果控制">
        <input class="panel__file" type="file" accept="image/png,image/jpeg,image/webp" multiple data-testid="file-input" />
        <button class="tool" type="button" data-testid="btn-upload" data-tip="上传照片，生成拍立得卡片"></button>
        <button class="tool" type="button" data-testid="btn-replay" data-tip="重播开场构建（R）"></button>
        <button class="tool" type="button" data-testid="btn-morph-tree" data-tip="聚合成圣诞树（T）"></button>
        <button class="tool" type="button" data-testid="btn-morph-galaxy" data-tip="散成星河（G）"></button>
        <button class="tool" type="button" data-testid="btn-burst" data-tip="能量爆发（B）"></button>
        <button class="tool" type="button" data-testid="btn-music" data-tip="背景音乐（M）" aria-pressed="false"></button>
        <button class="tool" type="button" data-testid="btn-screenshot" data-tip="保存画面截图（S）"></button>
        <button class="tool" type="button" data-testid="btn-quality" data-tip="画质：自动"></button>
        <button class="tool" type="button" data-testid="btn-guide" data-tip="手势说明" aria-label="手势说明">${$.help}</button>
      </nav>

      <button class="skip" type="button" data-testid="btn-skip-intro">跳过开场 ${$.skip}</button>

      <div class="meter" data-testid="morph-meter">
        <span class="meter__label">聚合</span>
        <span class="meter__track"><i class="meter__dot"></i></span>
        <span class="meter__label">扩散</span>
        <span class="meter__gesture" data-testid="gesture-label">未检测到手</span>
      </div>

      <div class="hints" aria-label="手势提示">
        ${Uu.map(e=>`
          <div class="hint">
            <span class="hint__icon">${e.icon}</span>
            <b>${e.name}</b><span>${e.effect}</span>
          </div>`).join(``)}
      </div>

      <div class="focus-layer" data-testid="focus-layer">
        <div class="focus-layer__scrim" data-interactive></div>
        <button class="focus-layer__close" type="button" data-testid="btn-focus-close" aria-label="关闭照片展示">${$.close}</button>
        <p class="focus-layer__hint">双手靠近 或 点击空白处，回到星河</p>
      </div>

      <div class="toasts" data-testid="toast-region" aria-live="polite"></div>
    `;let r=t=>e.querySelector(t);this.titleSub=r(`[data-testid="title-sub"]`),this.skipButton=r(`[data-testid="btn-skip-intro"]`),this.qualityChip=r(`[data-testid="quality-chip"]`),this.fpsChip=r(`[data-testid="fps-chip"]`),this.computeChip=r(`[data-testid="compute-chip"]`),this.meter=r(`[data-testid="morph-meter"]`),this.meterDot=r(`.meter__dot`),this.gestureLabel=r(`[data-testid="gesture-label"]`),this.hints=r(`.hints`),this.focusLayer=r(`[data-testid="focus-layer"]`),this.qualityButton=r(`[data-testid="btn-quality"]`),this.musicButton=r(`[data-testid="btn-music"]`),this.preview=new Fu(t,{skeleton:n?.skeleton??!0}),e.insertBefore(this.preview.root,r(`.panel`)),this.toasts=new Ru(r(`[data-testid="toast-region"]`)),this.guide=new Lu(()=>this.closeGuide()),e.append(this.guide.root),this.wireToolbar(),this.skipButton.addEventListener(`click`,()=>t.skipIntro()),r(`[data-testid="btn-focus-close"]`).addEventListener(`click`,()=>t.closeFocus()),r(`.focus-layer__scrim`).addEventListener(`click`,()=>t.closeFocus()),window.addEventListener(`keydown`,this.onKeyDown),this.render(Wu,()=>!0)}get video(){return this.preview.video}get skeletonVisible(){return this.preview.skeletonVisible}wireToolbar(){let e=this.root,t=t=>e.querySelector(`[data-testid="${t}"]`),n=(e,n,r)=>{let i=t(e);i.innerHTML=n,i.setAttribute(`aria-label`,r)};n(`btn-upload`,$.upload,`上传照片`),n(`btn-morph-tree`,$.tree,`聚合成圣诞树`),n(`btn-morph-galaxy`,$.galaxy,`散成星河`),n(`btn-burst`,$.burst,`能量爆发`),n(`btn-replay`,$.replay,`重播开场构建`),n(`btn-music`,$.music,`背景音乐`),n(`btn-screenshot`,$.screenshot,`保存画面截图`),n(`btn-quality`,$.gauge,`切换画质`);let r=e.querySelector(`[data-testid="file-input"]`);t(`btn-upload`).addEventListener(`click`,()=>r.click()),r.addEventListener(`change`,()=>{let e=Array.from(r.files??[]);r.value=``,e.length&&this.actions.uploadPhotos(e)}),t(`btn-morph-tree`).addEventListener(`click`,()=>this.actions.setMorph(`tree`)),t(`btn-morph-galaxy`).addEventListener(`click`,()=>this.actions.setMorph(`galaxy`)),t(`btn-burst`).addEventListener(`click`,()=>this.actions.burst()),t(`btn-replay`).addEventListener(`click`,()=>this.actions.replayBuild()),t(`btn-music`).addEventListener(`click`,()=>void this.actions.toggleMusic()),t(`btn-screenshot`).addEventListener(`click`,()=>this.actions.screenshot()),t(`btn-quality`).addEventListener(`click`,()=>{let e=Vu.indexOf(this.state.qualityMode);this.actions.setQuality(Vu[(e+1)%Vu.length])}),t(`btn-guide`).addEventListener(`click`,()=>this.guide.setVisible(!0))}closeGuide(){this.guide.setVisible(!1);try{sessionStorage.setItem(Hu,`1`)}catch{}}update(e){let t=this.state,n={...t,...e};this.state=n,this.render(n,n=>e[n]!==void 0&&e[n]!==t[n])}render(e,t){if((t(`camera`)||t(`cameraMessage`))&&this.preview.setCamera(e.camera,e.cameraMessage),(t(`tracker`)||t(`gestureText`)||t(`handCount`))&&this.preview.setTracker(e.tracker,e.gestureText,e.handCount),(t(`delegate`)||t(`inferenceFps`)||t(`trackerThreaded`))&&this.preview.setMeta(e.delegate,e.inferenceFps,e.trackerThreaded),t(`gestureText`)&&e.gestureText!==this.gestureLabel.textContent&&(this.gestureLabel.textContent=e.gestureText),t(`morph`)){let t=Math.min(1,Math.max(0,e.morph));this.meterDot.style.left=`${t*100}%`,this.meter.dataset.morph=t>.66?`galaxy`:t<.33?`tree`:`mix`}if(t(`fps`)||t(`renderCapped`)){let t=e.renderCapped?` · 限帧`:``;this.fpsChip.textContent=e.fps>=0?`${e.fps} FPS${t}`:`— FPS`,this.fpsChip.title=e.renderCapped?`摄像头开着：主动限帧，把显卡让给手势识别`:``}if(t(`tier`)||t(`qualityMode`)){let t=e.qualityMode===`auto`;this.qualityChip.textContent=`${zu[e.tier]}${t?` · 自动`:``}`,this.qualityButton.dataset.tip=`画质：${t?`自动`:`手动`} · ${zu[e.tier]}`}if(t(`delegate`)&&(this.computeChip.textContent=e.delegate?`推理 ${e.delegate}`:`WebGL`),t(`musicOn`)&&(this.musicButton.innerHTML=e.musicOn?$.music:$.musicOff,this.musicButton.setAttribute(`aria-pressed`,String(e.musicOn)),this.musicButton.classList.toggle(`is-on`,e.musicOn)),t(`focused`)&&(this.focusLayer.classList.toggle(`is-visible`,e.focused),this.root.classList.toggle(`is-focused`,e.focused),e.focused&&this.guide.visible&&this.closeGuide()),t(`intro`)){let t=e.intro===`done`;this.skipButton.classList.toggle(`is-visible`,!t),this.titleSub.classList.toggle(`is-visible`,t);let n=e.handCount>0||e.camera===`streaming`||e.camera===`starting`;t&&!n&&!sessionStorage.getItem(Hu)&&this.guide.setVisible(!0)}if(t(`camera`)||t(`intro`)){let t=e.camera===`streaming`||e.camera===`starting`;this.root.dataset.cameraOn=t?`1`:`0`,this.meter.classList.toggle(`is-visible`,t),this.hints.classList.toggle(`is-dim`,!t)}}setHands(e){this.preview.setHands(e)}setRawHands(e){this.preview.setRawHands(e)}setCameraDevices(e,t){this.preview.setDevices(e,t)}toast(e){this.toasts.show(e)}dispose(){window.removeEventListener(`keydown`,this.onKeyDown),this.toasts.clear(),this.preview.dispose(),this.root.classList.remove(`ui`,`is-focused`),this.root.replaceChildren()}};function Ku(e,t,n){return new Gu(e,t,n)}var qu=(e,t,n)=>G((e-t)/(n-t)),Ju=class e{static DURATION={build:9.5,text:2,photos:1.7,settle:.9};onDone=null;onPhotosReveal=null;deps;time=0;playing=!1;photosReleased=!1;doneFired=!0;revealToken=0;constructor(e){this.deps=e}get isPlaying(){return this.playing}get progress(){return G(this.time/e.DURATION.build)}play(){let{tree:e,spiral:t,star:n,ornaments:r,core:i,rings:a,text:o,photos:s}=this.deps;s.unfocus(),s.release(),s.object3D.visible=!1,e.setBuild(0),t.setBuild(0),n.setIgnite(0),r.setReveal(0),a.setReveal(0),i.setGenesis(0),o.setReveal(0),this.time=0,this.playing=!0,this.photosReleased=!1,this.doneFired=!1,this.revealToken++}skip(){if(!this.playing)return;this.playing=!1;let{tree:e,spiral:t,star:n,ornaments:r,core:i,rings:a,text:o}=this.deps;e.setBuild(1),t.setBuild(1),n.setIgnite(1),r.setReveal(1),a.setReveal(1),i.setGenesis(1),o.setReveal(1),this.photosReleased||this.releasePhotos(0),this.finish()}releasePhotos(e){let{photos:t}=this.deps;this.photosReleased=!0;let n=++this.revealToken,r=()=>{n===this.revealToken&&(t.isLoading||t.cards.length===0?window.setTimeout(r,120):(t.object3D.visible=!0,t.reveal(e),this.onPhotosReveal?.()))};r()}update(e){this.playing&&(this.time+=e,this.apply(this.time))}apply(t){let{tree:n,spiral:r,star:i,ornaments:a,core:o,rings:s,text:c}=this.deps,{build:l,text:u,settle:d}=e.DURATION,f=Eo,p=G(t/l),m=p<.05?Ee(p/.05)*.05:.05+(p-.05)/.95*.95;n.setBuild(m),r.setBuild(m),o.setGenesis(Ee(qu(m,f.genesis[0],f.streak[1]))),i.setIgnite(Ee(qu(m,f.starIgnite[0],f.starIgnite[1]))),a.setReveal(qu(m,f.ornaments[0],f.ornaments[1])),s.setReveal(Ee(qu(m,f.rings[0],f.rings[1]))),t>=l&&!this.photosReleased&&this.releasePhotos(.35),c.setReveal(H(qu(t,l-.2,l-.2+u))),t>=l+Math.max(u,2.05)+d&&(this.playing=!1,this.finish())}finish(){this.doneFired||(this.doneFired=!0,this.onDone?.())}},Yu=`aurora.music`,Xu=`aurora.camera`,Zu=3.5,Qu=60,$u=35,ed=.004,td=()=>({hands:[null,null],handCount:0,morphTarget:null,nav:{active:!1,dx:0,dy:0},pinchZoom:{active:!1,scale:1},pointer:{active:!1,x:.5,y:.5,pinching:!1},events:[]}),nd=class{canvas;uiRoot;options;sm;ui;loop=new tu;perf;controls;music=new Ui;tree;spiral;star;ornaments;core;rings;aurora;stars;mountains;ground;snow;meteors;photos;text;director;modules=[];treeRoot=new he;cameraManager;session=null;trackerPhase=`off`;cameraStatus=`idle`;delegate=null;latest=td();hadHands=!1;gestureCard=null;gesturePointerActive=!1;zoomWasActive=!1;lastZoomScale=1;morphSource=`manual`;idleMorph=0;mousePointers=0;pointerTrack=new Zi;pointerSample={x:0,y:0};lastPick={x:-1,y:-1};navActive=!1;renderCapOverride;burstDirection=new y(0,.3,1);exposureKick=0;spiralLevel=1;uiAccumulator=0;disposed=!1;startingCamera=!1;cameraIntent=0;cameraDeviceId=null;cameraPreference=rd();actions={startCamera:()=>void this.startCamera(),stopCamera:()=>void this.stopCamera(),selectCamera:e=>void this.selectCamera(e),uploadPhotos:e=>void this.uploadPhotos(e),setMorph:e=>this.setMorph(e),burst:()=>this.requestBurst(0,0),replayBuild:()=>this.replay(),toggleMusic:()=>void this.toggleMusic(),screenshot:()=>this.screenshot(),setQuality:e=>this.setQuality(e),closeFocus:()=>this.photos?.unfocus(),skipIntro:()=>this.director?.skip()};constructor(e){this.options=e,this.canvas=e.canvas,this.uiRoot=e.uiRoot;let t=e.renderFps;this.renderCapOverride=typeof t==`number`&&Number.isFinite(t)&&t>=0?Math.round(t):null}async start(){let e=ea[this.options.quality??ra()];this.sm=new Eu({canvas:this.canvas,quality:e}),this.aurora=new ha(e),this.stars=new mo(e),this.mountains=new Ba(e),this.ground=new xa(e),this.snow=new Ja(e),this.meteors=new Va(e),this.tree=new As(e),this.spiral=new zs(e),this.ornaments=new Ho(e),this.core=new Po(e),this.star=new Hs(e),this.rings=new Da(e),this.photos=new Vl({camera:this.sm.camera,maxCards:12}),this.text=new ku(this.sm.camera,e),this.modules=[this.aurora,this.stars,this.mountains,this.ground,this.snow,this.meteors,this.tree,this.spiral,this.ornaments,this.core,this.star,this.rings,this.photos,this.text],this.treeRoot.add(this.tree.object3D,this.spiral.object3D,this.ornaments.object3D),this.sm.scene.add(this.aurora.object3D,this.stars.object3D,this.mountains.object3D,this.ground.object3D,this.meteors.object3D,this.tree.reflection,this.treeRoot,this.rings.object3D,this.core.object3D,this.star.object3D,this.photos.object3D,this.snow.object3D,this.text.object3D),this.ui=Ku(this.uiRoot,this.actions),this.cameraManager=new lt(this.ui.video),this.cameraManager.onStatus(e=>this.onCameraStatus(e.status,e.message)),this.controls=new ou(this.canvas,this.sm.rig),this.controls.onHover=e=>this.onMouseHover(e),this.controls.onTap=e=>this.onMouseTap(e),this.controls.capture=(e,t)=>this.onMouseCapture(e,t),this.controls.attach(),this.canvas.addEventListener(`pointerdown`,this.trackPointerDown),this.canvas.addEventListener(`pointerup`,this.trackPointerUp),this.canvas.addEventListener(`pointercancel`,this.trackPointerUp),this.canvas.addEventListener(`webglcontextlost`,this.onContextLost),this.canvas.addEventListener(`webglcontextrestored`,this.onContextRestored),window.addEventListener(`resize`,this.resize),window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`pointerdown`,this.onFirstGesture,{passive:!0}),this.tree.on(`burstPeak`,()=>this.onBurstPeak()),this.photos.on(`focus`,()=>this.onFocusChanged(!0)),this.photos.on(`unfocus`,()=>this.onFocusChanged(!1)),this.perf=new au(e,{auto:this.options.quality===void 0}),this.perf.onTierChange=e=>this.applyQuality(ea[e]),this.director=new Ju({tree:this.tree,spiral:this.spiral,star:this.star,ornaments:this.ornaments,core:this.core,rings:this.rings,text:this.text,photos:this.photos}),this.director.onDone=()=>this.ui.update({intro:`done`}),this.resize(),this.text.build(),this.initPhotos(),this.ui.update({intro:`playing`,tier:e.tier,qualityMode:this.perf.isAuto?`auto`:e.tier}),this.director.play(),this.options.skipIntro&&this.director.skip(),this.loop.onTick=(e,t)=>this.tick(e,t),this.updateRenderCap(),this.loop.start(),this.exposeDebugApi()}dispose(){this.disposed=!0,this.loop.stop(),this.stopCamera(),window.removeEventListener(`resize`,this.resize),window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`pointerdown`,this.onFirstGesture),this.canvas.removeEventListener(`pointerdown`,this.trackPointerDown),this.canvas.removeEventListener(`pointerup`,this.trackPointerUp),this.canvas.removeEventListener(`pointercancel`,this.trackPointerUp),this.canvas.removeEventListener(`webglcontextlost`,this.onContextLost),this.canvas.removeEventListener(`webglcontextrestored`,this.onContextRestored),this.controls.detach();for(let e of this.modules)e.dispose();this.cameraManager.dispose(),this.music.dispose(),this.ui.dispose(),this.sm.dispose()}tick(e,t){if(this.director.update(e),!this.session&&this.injectController&&this.hadHands&&performance.now()-this.lastInjectTime>120){let e=this.injectController.tick(performance.now());(e.events.length>0||e.handCount===0)&&this.onGestureOutput(e)}this.applyGestureState(e,performance.now());let n=this.tree.burstTime,r=Sa.charge+Sa.hold,i=n>=r&&n<r+Sa.flight-.9?0:1,a=n>=0?Math.max(0,1-n/1.1):0,o=this.director.isPlaying?1:(.3+.7*a)*(1-this.tree.morph)*(.06+.94*i);this.spiralLevel=tt(this.spiralLevel,o,5,e),this.spiral.setIntensity(this.spiralLevel),this.ornaments.setPresence(i*(1-be(.05,.6,this.tree.morph)));for(let n of this.modules)n.update(e,t);this.treeRoot.rotation.y+=e*.045;let s=this.photos.focused??this.photos.grabbed;s&&this.sm.setFocusDistance(this.sm.camera.position.distanceTo(s.object3D.position)),this.exposureKick*=Math.exp(-4.5*e),this.sm.exposure=1+this.exposureKick*.75,this.sm.rig.update(e),this.sm.render(t),this.perf.sample(e,this.loop.maxFps),this.pushUiState(e)}applyGestureState(e,t){let n=this.latest,r=this.sm.rig;if(this.director.isPlaying||(n.morphTarget===null?this.morphSource===`gesture`&&(this.idleMorph+=e,this.idleMorph>Zu&&this.tree.setMorphTarget(0)):(this.morphSource=`gesture`,this.idleMorph=0,this.tree.setMorphTarget(n.morphTarget))),n.nav.active){let e=n.pointer.x-.5,t=n.pointer.y-.5,i=.06,a=Math.abs(e)<i?0:e-Math.sign(e)*i,o=Math.abs(t)<i?0:t-Math.sign(t)*i,s=2.2,c=-a*s,l=-o*s;r.setOrbitVelocity(c,l,!0)}else r.setOrbitVelocity(0,0,!1);if(this.sm.rig.dragging=this.navActive||this.mousePointers>0,n.pinchZoom.active){if(this.zoomWasActive){let e=n.pinchZoom.scale/this.lastZoomScale;Number.isFinite(e)&&e>.5&&e<2&&(this.photos.hasSelection()?this.photos.applyZoom(e):r.zoom(e))}this.zoomWasActive=!0,this.lastZoomScale=n.pinchZoom.scale}else this.zoomWasActive=!1,this.lastZoomScale=1;if(this.gesturePointerActive&&this.pointerTrack.sample(t,this.pointerSample)){let e=this.pointerSample,t=this.toNdc(e);this.gestureCard&&this.photos.grabbed===this.gestureCard?this.photos.dragTo(t.x,t.y):this.photos.focused||Math.hypot(e.x-this.lastPick.x,e.y-this.lastPick.y)>ed&&(this.lastPick={x:e.x,y:e.y},this.photos.setHovered(this.photos.pick(t.x,t.y)))}else!n.pointer.active&&this.gesturePointerActive&&(this.gesturePointerActive=!1,this.lastPick={x:-1,y:-1},this.photos.hovered&&this.photos.setHovered(null))}onGestureOutput=e=>{this.latest=e;let t=performance.now();this.navActive=e.nav.active,e.pointer.active&&(this.gesturePointerActive=!0,this.pointerTrack.push(t,e.pointer.x,e.pointer.y));for(let t of e.events)this.onGestureEvent(t);e.events.length=0,(e.handCount>0||this.hadHands)&&this.ui.setHands(e.hands);let n=e.handCount>0!==this.hadHands;this.hadHands=e.handCount>0,n&&this.updateRenderCap(),this.director.isPlaying&&(e.morphTarget??0)>.6&&this.director.skip()};onGestureEvent(e){switch(e.type){case`burst`:{let t=Math.hypot(e.x,e.y)||1;this.requestBurst(e.x/t,e.y/t);break}case`pinchStart`:if(this.director.isPlaying&&this.director.skip(),!this.photos.focused){let e=this.pickRandomPhoto();e&&this.photos.focus(e)}break;case`pinchEnd`:this.gestureCard&&this.photos.grabbed===this.gestureCard&&this.photos.release(),this.gestureCard=null,this.photos.focused&&this.photos.unfocus()}}toNdc(e){return{x:e.x*2-1,y:1-e.y*2}}pickRandomPhoto(){let e=this.photos.cards.filter(e=>e.pickable&&!this.photos.isCovered(e));return e.length===0?this.photos.cards.find(e=>e.pickable)??null:e[Math.floor(Math.random()*e.length)]}requestBurst(e,t){if(this.director.isPlaying){this.director.skip();return}if(this.photos.focused||this.tree.burstTime>=0&&this.tree.burstTime<1.4)return;let n=this.sm.camera.matrixWorld,r=new y().setFromMatrixColumn(n,0),i=new y().setFromMatrixColumn(n,1),a=this.burstDirection.copy(r).multiplyScalar(e).addScaledVector(i,t);a.lengthSq()<.2&&a.set(0,.3,1),a.normalize(),this.tree.burst(a),this.core.burst(a)}onBurstPeak(){let e=this.burstDirection;this.rings.burst(e),this.photos.scatter(e),this.star.pulse(1),this.ornaments.pulse(1),this.ground.pulse(1),this.aurora.pulse(1),this.text.pulse(.6),this.sm.rig.shake(.14),this.exposureKick=1,this.music.burst()}trackPointerDown=()=>{this.mousePointers++};trackPointerUp=()=>{this.mousePointers=Math.max(0,this.mousePointers-1)};onMouseHover(e){this.gesturePointerActive||this.photos.setHovered(this.photos.focused?null:this.photos.pick(e.x,e.y))}onMouseTap(e){let t=this.photos.pick(e.x,e.y);t&&t.state!==`focused`?this.photos.focus(t):!t&&this.photos.focused&&this.photos.unfocus()}onMouseCapture(e,t){if(this.photos.focused)return!1;if(t===`start`){let t=this.photos.pick(e.x,e.y);return t?(this.dragOrigin=e,this.dragCard=t,this.dragMoved=!1,this.photos.grab(t,e.x,e.y),!0):!1}return this.dragCard?(t===`move`?(Math.hypot(e.x-this.dragOrigin.x,e.y-this.dragOrigin.y)>.03&&(this.dragMoved=!0),this.photos.dragTo(e.x,e.y)):(this.dragMoved?this.photos.release():(this.photos.release(),this.photos.focus(this.dragCard)),this.dragCard=null),!0):!1}dragOrigin={x:0,y:0};dragCard=null;dragMoved=!1;onFocusChanged(e){e||this.sm.setFocusDistance(null),this.ui.update({focused:e}),e&&this.music.chime()}async startCamera(){if(this.session||this.startingCamera)return;this.startingCamera=!0;let e=++this.cameraIntent;try{await this.runCamera(e)}finally{this.startingCamera=!1}}async runCamera(e){this.trackerPhase=`loading`;try{await this.openCamera(e)}catch(t){if(console.error(`[摄像头]`,t),this.trackerPhase=`off`,this.cameraManager.stop(),this.cameraDeviceId===null||e!==this.cameraIntent)return;this.ui.toast({message:`之前选择的摄像头不可用，已改用默认摄像头`,kind:`info`}),this.cameraDeviceId=null,this.cameraManager.setDevice(null),this.cameraPreference=``,id(null);try{await this.openCamera(e)}catch(e){console.error(`[摄像头]`,e),this.trackerPhase=`off`,this.cameraManager.stop()}}}async openCamera(e){await this.cameraManager.start();let t=`/HuWenxiBaby/`,n={video:this.ui.video,wasmBaseUrl:`${t}mediapipe/wasm`,modelUrl:`${t}models/hand_landmarker.task`,onOutput:this.onGestureOutput,onObservations:e=>{this.ui.setRawHands(e)},onPhase:e=>{this.trackerPhase=e},onDelegate:e=>{this.delegate=e},onError:e=>{console.error(`[手势识别]`,e),this.ui.toast({message:`手势识别出现问题，已尝试恢复`,kind:`error`})},backend:this.options.tracker??`auto`},r=await rt.start(n);this.disposed||e!==this.cameraIntent?(await r.stop(),this.cameraManager.stop()):(this.session=r,this.delegate=r.delegate,this.updateRenderCap(),await this.syncCameraDevices(e))}async syncCameraDevices(e){let t=await od();if(!this.session||e!==this.cameraIntent)return;let n=this.cameraManager.label;this.ui.setCameraDevices(t,n);let r=this.cameraPreference;if(this.cameraDeviceId!==null||!r||ad(n,r))return;let i=t.find(e=>ad(e.label,r));i&&(this.cameraDeviceId=i.deviceId,this.cameraManager.setDevice(i.deviceId),await this.releaseCamera(),e===this.cameraIntent&&await this.runCamera(e))}async selectCamera(e){let t=(await od()).find(t=>t.deviceId===e);this.cameraDeviceId=e,this.cameraManager.setDevice(e);let n=t?.label??``;this.cameraPreference=n.toLowerCase(),id(n||null),(this.cameraManager.active||this.session)&&(await this.stopCamera(),await this.startCamera())}async stopCamera(){this.cameraIntent++,await this.releaseCamera()}async releaseCamera(){let e=this.session;this.session=null,this.trackerPhase=`off`,this.latest=td(),this.hadHands=!1,this.gestureCard=null,this.sm.rig.setOrbitVelocity(0,0,!1),this.pointerTrack.reset(),this.lastPick={x:-1,y:-1},this.gesturePointerActive=!1,this.ui.setHands([]),this.ui.setRawHands([]),this.cameraManager.stop(),this.updateRenderCap(),e&&await e.stop()}updateRenderCap(){this.renderCapOverride===null?this.session?this.loop.maxFps=this.latest.handCount>0?$u:Qu:this.loop.maxFps=0:this.loop.maxFps=this.renderCapOverride,this.ui?.update({renderCapped:this.loop.maxFps>0})}onCameraStatus(e,t){this.cameraStatus=e,this.ui.update({camera:e,cameraMessage:t}),e===`denied`?this.ui.toast({message:t,kind:`error`,duration:6e3}):e===`streaming`?this.ui.toast({message:`摄像头已启动 · 把手举到镜头前试试`,kind:`success`}):(e===`unavailable`||e===`error`)&&this.ui.toast({message:t,kind:`error`,duration:6e3})}setMorph(e){this.director.isPlaying&&this.director.skip(),this.morphSource=`manual`;let t=e===`tree`?0:1;this.tree.setMorphTarget(t),this.session?.controller.seedMorph(t)}replay(){this.setMorph(`tree`),this.morphSource=`manual`,this.ui.update({intro:`playing`}),this.director.play()}async initPhotos(){let e=await $l(`/HuWenxiBaby/`,!0);if(e.length===0||this.photos.isDisposed)this.photos.loadDefaults();else{this.photos.beginLoading();try{await this.addLibraryCards(e.slice(0,12).reverse())===0&&!this.photos.isDisposed&&this.photos.loadDefaults()}finally{this.photos.endLoading()}}}async addLibraryCards(e){let t=0;for(let n of e){if(this.photos.isDisposed)break;let e=await this.fetchPhotoBitmap(n.url);if(e){if(this.photos.isDisposed){e.close();break}this.photos.addImage(e,Zl(n.name),``,!1),e.close(),t++}}return t}async fetchPhotoBitmap(e){try{let t=await fetch(e,{cache:`no-store`});if(!t.ok)return null;let n=await t.blob();return await createImageBitmap(n,{imageOrientation:`from-image`})}catch{return null}}async uploadPhotos(e){let t=e.filter(e=>/image\/(png|jpe?g|webp)/i.test(e.type));if(t.length===0)this.ui.toast({message:`请选择 JPG、PNG 或 WebP 图片`,kind:`error`});else try{this.director.isPlaying&&this.director.skip();let e=[];try{e=await eu(t,`/HuWenxiBaby/`)}catch(e){console.warn(`[照片] 本地保存不可用，本次只在浏览器里显示：`,e)}if(e.length>0){let t=0;for(let n of e){let e=await this.fetchPhotoBitmap(n.url);e&&(this.photos.addImage(e,Zl(n.name)),e.close(),t++)}if(t>0){this.ui.toast({message:`已添加 ${t} 张照片，已保存到项目 user-photos 目录`,kind:`success`});return}}let n=await this.photos.addFiles(t);this.ui.toast({message:`已添加 ${n.length} 张照片`,kind:`success`})}catch(e){console.error(`[照片]`,e),this.ui.toast({message:`照片读取失败，请换一张试试`,kind:`error`})}}async toggleMusic(){let e=await this.music.toggle();localStorage.setItem(Yu,e?`1`:`0`),this.ui.update({musicOn:e})}onFirstGesture=()=>{this.music.playing||localStorage.getItem(Yu)===`1`&&this.toggleMusic()};screenshot(){let e=this.sm.capture(),t=document.createElement(`a`);t.href=e,t.download=`aurora-tree-${new Date().toISOString().replace(/[:.]/g,`-`)}.png`,t.click(),this.ui.toast({message:`截图已保存`,kind:`success`})}setQuality(e){e===`auto`?this.perf.setAuto():this.perf.setPreset(ea[e]),this.applyQuality(this.perf.preset)}applyQuality(e){this.sm.setQuality(e);for(let t of this.modules)t.setQuality?.(e);this.resize(),this.ui.update({tier:e.tier,qualityMode:this.perf.isAuto?`auto`:e.tier})}resize=()=>{let e=window.innerWidth,t=window.innerHeight;this.sm.resize(e,t);let n=this.sm.renderer.getPixelRatio();for(let r of this.modules)r.resize?.(e,t,n)};pushUiState(e){if(this.uiAccumulator+=e,this.uiAccumulator<.2)return;this.uiAccumulator=0;let t=this.latest,n=t.hands.find(e=>e?.pinching)??t.hands.find(Boolean)??null,r={camera:this.cameraStatus,tracker:this.trackerPhase,gesture:n?.gesture??`none`,gestureText:n?`${n.hand===`Left`?`左手`:`右手`} · ${this.gestureName(n.gesture)}`:`未检测到手`,handCount:t.handCount,morph:this.tree.morph,morphTarget:t.morphTarget,fps:Math.round(this.perf.fps),tier:this.perf.tier,qualityMode:this.perf.isAuto?`auto`:this.perf.tier,musicOn:this.music.playing,focused:this.photos.focused!==null,delegate:this.delegate,inferenceFps:this.session?.inferenceFps??0,trackerThreaded:this.session?.threaded??!1,renderCapped:this.loop.maxFps>0};this.ui.update(r)}gestureName(e){return{none:`未检测到手`,fist:`握拳`,open:`张开手掌`,pinch:`捏合`,point:`指向`}[e]}onKeyDown=e=>{if(!(e.repeat||e.target?.closest(`input, textarea`)))switch(e.code){case`KeyT`:this.setMorph(`tree`);break;case`KeyG`:this.setMorph(`galaxy`);break;case`KeyB`:this.requestBurst(0,0);break;case`KeyR`:this.replay();break;case`KeyM`:this.toggleMusic();break;case`KeyS`:this.screenshot();break;case`Escape`:this.photos.focused&&this.photos.unfocus()}};onContextLost=e=>{e.preventDefault(),this.loop.stop(),this.ui.toast({message:`显卡渲染上下文已丢失，正在尝试恢复…`,kind:`error`,duration:6e3})};onContextRestored=()=>{this.loop.start(),this.ui.toast({message:`画面已恢复`,kind:`success`})};snapshot(){let e=this.latest;return{morph:this.tree?.morph??0,morphTarget:e.morphTarget,burstTime:this.tree?.burstTime??-1,build:this.tree?.build??0,intro:this.director?.isPlaying?`playing`:`done`,rig:{theta:this.sm?.rig.theta??0,phi:this.sm?.rig.phi??0,radius:this.sm?.rig.radius??0},camera:this.cameraStatus,cameraLabel:this.cameraManager?.label??``,tracker:this.trackerPhase,delegate:this.delegate,handCount:e.handCount,pointer:{x:e.pointer.x,y:e.pointer.y,active:e.pointer.active,pinching:e.pointer.pinching},photos:{focused:this.photos?.focused?.id??null,grabbed:this.photos?.grabbed?.id??null,hovered:this.photos?.hovered?.id??null,count:this.photos?.cards.length??0},fps:Math.round(this.perf?.fps??0),tier:this.perf?.tier??`high`,qualityMode:this.perf?.isAuto?`auto`:this.perf?.tier??`high`,musicOn:this.music.playing,time:this.loop?.elapsed??0}}injectObservations(e,t=performance.now()){let n=this.session?.controller??(this.injectController??=new Qe);this.session||(this.lastInjectTime=performance.now());let r=n.update(e,t);return this.onGestureOutput(r),r}injectController=null;lastInjectTime=-1/0;exposeDebugApi(){let e={app:this,snapshot:()=>this.snapshot(),inject:(e,t)=>this.injectObservations(e,t),setMorph:e=>this.setMorph(e),burst:(e=0,t=0)=>this.requestBurst(e,t),skipIntro:()=>this.director.skip(),replay:()=>this.replay(),focus:(e=0)=>{let t=this.photos.cards[e];t&&this.photos.focus(t)},unfocus:()=>this.photos.unfocus(),cardPointers:()=>this.photos.cards.map(e=>{let t=e.object3D.position.clone(),n=t.distanceTo(this.sm.camera.position);return t.project(this.sm.camera),{id:e.id,x:(t.x+1)/2,y:(1-t.y)/2,distance:n,state:e.state}})};window.__aurora=e}};function rd(){let e=new URLSearchParams(location.search).get(`camera`)?.trim().toLowerCase();if(e)return e;try{return(localStorage.getItem(Xu)??``).trim().toLowerCase()}catch{return``}}function id(e){try{e?localStorage.setItem(Xu,e):localStorage.removeItem(Xu)}catch{}}function ad(e,t){let n=e.trim().toLowerCase();return t!==``&&n!==``&&n.includes(t)}async function od(){if(typeof navigator>`u`||!navigator.mediaDevices?.enumerateDevices)return[];try{return(await navigator.mediaDevices.enumerateDevices()).filter(e=>e.kind===`videoinput`&&e.deviceId!==``).map(e=>({deviceId:e.deviceId,label:e.label}))}catch{return[]}}function sd(){document.getElementById(`boot`)?.remove()}function cd(e){sd();let t=document.getElementById(`ui-root`);if(!t)return;let n=document.createElement(`div`);n.setAttribute(`role`,`alert`),n.style.cssText=`position:fixed;inset:0;display:grid;place-items:center;padding:24px;pointer-events:auto;color:#eaf2ff;font:16px/1.7 "Microsoft YaHei",sans-serif;text-align:center;background:#02040f`,n.textContent=e,t.replaceChildren(n)}var ld=document.getElementById(`scene`),ud=document.getElementById(`ui-root`);if(!ld||!ud)cd(`页面结构不完整，请刷新后重试。`);else{let e=new URLSearchParams(location.search),t=e.get(`q`),n=t===`low`||t===`medium`||t===`high`?t:void 0,r=e.get(`renderfps`),i=r===null?void 0:Number(r),a=e.get(`tracker`),o=a===`inline`||a===`worker`?a:void 0;new nd({canvas:ld,uiRoot:ud,skipIntro:e.has(`skipIntro`),quality:n,renderFps:i,tracker:o}).start().then(()=>sd(),e=>{console.error(e),cd(`无法启动三维场景：当前浏览器或设备可能不支持 WebGL。
请使用最新版 Chrome / Edge，并在设置中开启硬件加速后重试。`)})}