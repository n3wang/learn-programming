import React from 'react';
import MixedPractice, { eq } from '@site/src/components/interactive/shell/MixedPractice';
import * as C33 from '@site/src/components/interactive/shell/g9b/ch33Generators';
import * as C34 from '@site/src/components/interactive/shell/g9b/ch34Generators';
import * as C35 from '@site/src/components/interactive/shell/g9b/ch35Generators';

/**
 * 九年级下册（五·四学制）练习：<G9bPractice set="34.2.2" /> embeds a typed-answer drill
 * for one section; set="ch34" a chapter review; set="exam" a whole-book paper.
 */
const B = '/classes/math-6';
export const S = {
  '33.1': { name: '33.1 图形的相似', href: `${B}/similar-figures`, pool: [eq('成比例线段', C33.genProportion), eq('相似多边形', C33.genSimilarPolygon)] },
  '33.2.1': {
    name: '33.2 相似三角形的判定',
    href: `${B}/similar-triangle-criteria`,
    pool: [eq('平行线分线段成比例', C33.genParallelSplit), eq('三边、两边夹角', C33.genSimilarCriteria), eq('两角相等', C33.genRightSimilar)],
  },
  '33.2.2': { name: '33.2 相似三角形的性质', href: `${B}/similar-triangle-properties`, pool: [eq('周长比与面积比', C33.genSimilarProperties)] },
  '33.2.3': { name: '33.2 相似三角形应用举例', href: `${B}/similarity-applications`, pool: [eq('测高、测宽、截正方形', C33.genSimilarMeasure)] },
  '33.3': { name: '33.3 位似', href: `${B}/homothety`, pool: [eq('位似与坐标', C33.genHomothety), eq('位似图形的面积', C33.genHomothetyRatio)] },
  '34.1': { name: '34.1 锐角三角函数', href: `${B}/trig-ratios`, pool: [eq('由边求三角函数', C34.genTrigFromSides), eq('由三角函数求边', C34.genTrigFromOne)] },
  '34.1.2': { name: '34.1 特殊角的三角函数值', href: `${B}/special-angles`, pool: [eq('特殊角求值', C34.genSpecialValues), eq('由边求角', C34.genAngleFromSides)] },
  '34.2.1': { name: '34.2 解直角三角形', href: `${B}/solving-right-triangles`, pool: [eq('一角一边', C34.genSolveRightTriangle), eq('两边', C34.genSolveRightExact)] },
  '34.2.2': {
    name: '34.2 应用举例',
    href: `${B}/trig-applications`,
    pool: [eq('仰角与俯角', C34.genElevation), eq('方位角', C34.genBearing), eq('坡度与坡角', C34.genSlope)],
  },
  '35.1': { name: '35.1 投影', href: `${B}/projection`, pool: [eq('路灯下的影子', C35.genLampShadow), eq('阳光下的影子', C35.genSunShadow), eq('投影的类型', C35.genProjectionKind)] },
  '35.2': {
    name: '35.2 三视图',
    href: `${B}/three-views`,
    pool: [eq('几何体的三视图', C35.genSolidViews), eq('俯视图标数字', C35.genCubeStack), eq('最少与最多', C35.genCubeRange), eq('由三视图求面积体积', C35.genViewsArea)],
  },
};

export const CHAPTERS = {
  ch33: ['33.1', '33.2.1', '33.2.2', '33.2.3', '33.3'],
  ch34: ['34.1', '34.1.2', '34.2.1', '34.2.2'],
  ch35: ['35.1', '35.2'],
};
CHAPTERS.exam = [...CHAPTERS.ch33, ...CHAPTERS.ch34, ...CHAPTERS.ch35];

const cat = (id, weight = 1) => ({ id, weight, ...S[id] });

export default function G9bPractice({ set, count, children }) {
  if (S[set]) {
    return (
      <MixedPractice categories={[cat(set)]} defaultCount={count || 5} countOptions={[5, 10]} anchorId={`g9b-${set}`}>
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
      anchorId={`g9b-${set}`}
    >
      {children}
    </MixedPractice>
  );
}
