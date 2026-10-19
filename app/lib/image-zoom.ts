export const clampZoom=(value:number)=>Number.isFinite(value)?Math.max(1,Math.min(3,value)):1;
export function pinchDistance(points:{x:number;y:number}[]){return points.length===2?Math.hypot(points[1].x-points[0].x,points[1].y-points[0].y):0;}
/** Keep the same image point at the viewport centre when scale changes. */
export const zoomScrollOffset=(offset:number,viewportSize:number,from:number,to:number)=>Math.max(0,(offset+viewportSize/2)*to/from-viewportSize/2);
