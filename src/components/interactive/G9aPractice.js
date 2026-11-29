import React from 'react';
import MixedPractice, { eq } from '@site/src/components/interactive/shell/MixedPractice';
import * as C28 from '@site/src/components/interactive/shell/g9a/ch28Generators';
import * as C29 from '@site/src/components/interactive/shell/g9a/ch29Generators';
import * as C30 from '@site/src/components/interactive/shell/g9a/ch30Generators';
import * as C31 from '@site/src/components/interactive/shell/g9a/ch31Generators';
import * as C32 from '@site/src/components/interactive/shell/g9a/ch32Generators';

/**
 * 九年级上册（五·四学制）练习：<G9aPractice set="28.1.4" /> embeds a typed-answer drill
 * for one section; set="ch28" a chapter review; set="exam" a whole-book paper.
 */
const B = '/classes/math-5';
export const S = {
  '28.1.1': { name: '28.1 二次函数', href: `${B}/quadratic-functions`, pool: [eq('列二次函数', C28.genQuadModel)] },
  '28.1.2': { name: '28.1 y = ax²', href: `${B}/parabola-ax2`, pool: [eq('y = ax²', C28.genAxSquared)] },
  '28.1.3': {
    name: '28.1 y = a(x − h)² + k',
    href: `${B}/vertex-form`,
    pool: [eq('开口、对称轴、顶点', C28.genVertexForm), eq('抛物线的平移', C28.genParabolaShift), eq('喷水池', C28.genFountain)],
  },
  '28.1.4': {
    name: '28.1 y = ax² + bx + c',
    href: `${B}/general-form`,
    pool: [eq('配方求顶点与最值', C28.genGeneralVertex), eq('增减性', C28.genMonotonic), eq('三点求解析式', C28.genThreePoints)],
  },
  '28.2': {
    name: '28.2 二次函数与一元二次方程',
    href: `${B}/parabola-and-equations`,
    pool: [eq('与 x 轴的公共点', C28.genXAxisPoints), eq('由公共点求参数', C28.genDiscParam), eq('小球飞行', C28.genBallFlight), eq('看图解不等式', C28.genGraphInequality), eq('估计根', C28.genApproxRoot)],
  },
  '28.3': {
    name: '28.3 二次函数与实际问题',
    href: `${B}/quadratic-applications`,
    pool: [eq('最大高度', C28.genMaxHeight), eq('围矩形面积最大', C28.genFenceArea), eq('利润最大', C28.genProfit), eq('拱桥', C28.genArchBridge)],
  },
  '29.1.1': { name: '29.1 反比例函数', href: `${B}/inverse-proportion`, pool: [eq('求解析式', C29.genInverseFromPoint), eq('是不是反比例函数', C29.genIsInverse)] },
  '29.1.2': {
    name: '29.1 反比例函数的图象和性质',
    href: `${B}/inverse-graphs`,
    pool: [eq('象限与增减性', C29.genInverseProperties), eq('由图象求参数', C29.genInverseParam), eq('比较大小', C29.genInverseCompare), eq('k 的几何意义', C29.genKArea), eq('与直线的交点', C29.genInverseLine)],
  },
  '29.2': { name: '29.2 反比例函数与实际问题', href: `${B}/inverse-applications`, pool: [eq('实际问题', C29.genInverseApplied)] },
  '30.1': { name: '30.1 图形的旋转', href: `${B}/rotation`, pool: [eq('旋转的性质', C30.genRotationProps), eq('正方形中的旋转', C30.genRotateSquare)] },
  '30.2': {
    name: '30.2 中心对称',
    href: `${B}/central-symmetry`,
    pool: [eq('中心对称图形', C30.genSymmetricShapes), eq('正多边形的旋转', C30.genRegularRotation)],
  },
  '30.2.3': { name: '30.2 关于原点对称的点', href: `${B}/origin-symmetry`, pool: [eq('对称点求参数', C30.genSymmetricPoints), eq('坐标系中的旋转', C30.genRotatePoint)] },
  '31.1.2': { name: '31.1 垂径定理', href: `${B}/perpendicular-chord`, pool: [eq('垂径定理', C31.genChord), eq('拱桥半径', C31.genArchRadius)] },
  '31.1.3': { name: '31.1 弧、弦、圆心角', href: `${B}/arcs-chords-angles`, pool: [eq('弧、弦、圆心角', C31.genCentralAngle)] },
  '31.1.4': {
    name: '31.1 圆周角',
    href: `${B}/inscribed-angles`,
    pool: [eq('圆周角定理', C31.genInscribedAngle), eq('直径所对的圆周角', C31.genDiameterAngle), eq('圆内接四边形', C31.genCyclicQuad)],
  },
  '31.2.1': { name: '31.2 点和圆的位置关系', href: `${B}/point-and-circle`, pool: [eq('点和圆', C31.genPointCircle), eq('外接圆', C31.genCircumradius)] },
  '31.2.2': {
    name: '31.2 直线和圆的位置关系',
    href: `${B}/line-and-circle`,
    pool: [eq('直线和圆', C31.genLineCircle), eq('切线长', C31.genTangentLength), eq('内切圆与切线长', C31.genIncircleSegments), eq('内切圆', C31.genIncircle)],
  },
  '31.3': { name: '31.3 正多边形和圆', href: `${B}/regular-polygons`, pool: [eq('中心角与内角', C31.genRegularAngles), eq('边长、边心距、面积', C31.genRegularPolygon)] },
  '31.4': {
    name: '31.4 弧长和扇形面积',
    href: `${B}/arc-length-sector`,
    pool: [eq('弧长与扇形面积', C31.genArcSector), eq('管道展直长度', C31.genPipeLength), eq('圆锥', C31.genCone), eq('弓形面积', C31.genSegmentArea)],
  },
  '32.1': { name: '32.1 随机事件与概率', href: `${B}/random-events`, pool: [eq('事件的类型', C32.genEventKind), eq('求概率', C32.genSimpleProb), eq('摸球与扫雷', C32.genBallAdjust)] },
  '32.2': { name: '32.2 用列举法求概率', href: `${B}/listing-outcomes`, pool: [eq('两枚骰子', C32.genTwoDice), eq('两次摸球', C32.genTwoDraws), eq('树状图', C32.genTreeDiagram)] },
  '32.3': { name: '32.3 用频率估计概率', href: `${B}/frequency-estimate`, pool: [eq('用频率估计概率', C32.genFrequency)] },
};

export const CHAPTERS = {
  ch28: ['28.1.1', '28.1.2', '28.1.3', '28.1.4', '28.2', '28.3'],
  ch29: ['29.1.1', '29.1.2', '29.2'],
  ch30: ['30.1', '30.2', '30.2.3'],
  ch31: ['31.1.2', '31.1.3', '31.1.4', '31.2.1', '31.2.2', '31.3', '31.4'],
  ch32: ['32.1', '32.2', '32.3'],
};
CHAPTERS.exam = [...CHAPTERS.ch28, ...CHAPTERS.ch29, ...CHAPTERS.ch30, ...CHAPTERS.ch31, ...CHAPTERS.ch32];

const cat = (id, weight = 1) => ({ id, weight, ...S[id] });

export default function G9aPractice({ set, count, children }) {
  if (S[set]) {
    return (
      <MixedPractice categories={[cat(set)]} defaultCount={count || 5} countOptions={[5, 10]} anchorId={`g9a-${set}`}>
        {children}
      </MixedPractice>
    );
  }
  const ids = CHAPTERS[set] || [];
  const isExam = set === 'exam';
  return (
    <MixedPractice
      categories={ids.map((id) => cat(id, isExam ? 1 : S[id].pool.length > 2 ? 2 : 1))}
      defaultCount={count || (isExam ? 20 : 10)}
      countOptions={isExam ? [10, 15, 20] : [5, 10, 15]}
      allowPrint
      anchorId={`g9a-${set}`}
    >
      {children}
    </MixedPractice>
  );
}
