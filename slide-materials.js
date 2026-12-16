/* ══════════════════════════════════════════════════════════════
   slide-materials.js — 전개도 수업 슬라이드 20장에서 자료 열기 (작도와 투상)
   _작업/모듈편성/작도투상-장별자료.mjs 가 만든다. 손으로 고치면 다음 생성 때 덮인다.

   ▸ 선생님이 띄우는 장(lesson.js)마다 공용 뷰어(links/board-pro.js)의 「이 장의 활동지」가 생긴다.
     그 활동지는 같은 장의 그림 · 요점 · 「같이 복습하자」 발문을 그대로 쓰는 학생 PC 화면이고,
     같은 화면에서 A4 로 인쇄한다. 여기서는 장 주소(materialId)와 관련 자료(materials)만 붙인다.
   ▸ 주소
       index.html?bp-slide=nt-1   → 선생님 · 1장을 바로 연다
       index.html?bp-sheet=nt-1   → 학생 · 1장의 PC 활동지를 바로 연다
   ▸ 주차 유인물은 다른 수치·부품을 쓰므로 이름 앞에 「응용」을 붙였다.
   ══════════════════════════════════════════════════════════════ */
(function (W) {
  'use strict';
  var L = W.LESSON;
  if (!L || !L.length) return;
  var ROWS = [["입체를 펼쳐 놓은 그림",[["응용 · 접으면 만날 두 변 — 정육면체 짝 선택과 A4","index.html?pair=1"],["응용 · 15주 모듈 설명 「각기둥 전개도 — 펼친 순서와 모서리 짝」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=15#slides"],
    ["응용 · 15주 유인물 「접으면 만나는 두 변 찾기」(다른 사례: 상자 X)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w15.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["접었을 때 딱 닫혀야 한다",[["응용 · 접으면 만날 두 변 — 정육면체 짝 선택과 A4","index.html?pair=1"],["응용 · 15주 모듈 설명 「각기둥 전개도 — 펼친 순서와 모서리 짝」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=15#slides"],
    ["응용 · 15주 유인물 「접으면 만나는 두 변 찾기」(다른 사례: 상자 X)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w15.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["전개도법은 세 가지",[["응용 · 15주 모듈 설명 「각기둥 전개도 — 펼친 순서와 모서리 짝」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=15#slides"],
    ["응용 · 15주 유인물 「접으면 만나는 두 변 찾기」(다른 사례: 상자 X)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w15.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["무엇을 보고 고르나 — 모선",[["응용 · 15주 모듈 설명 「각기둥 전개도 — 펼친 순서와 모서리 짝」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=15#slides"],
    ["응용 · 15주 유인물 「접으면 만나는 두 변 찾기」(다른 사례: 상자 X)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w15.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["각기둥 — 옆면이 일렬로 펴진다",[["응용 · 접으면 만날 두 변 — 정육면체 짝 선택과 A4","index.html?pair=1"],["응용 · 15주 모듈 설명 「각기둥 전개도 — 펼친 순서와 모서리 짝」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=15#slides"],
    ["응용 · 17주 모듈 설명 「새 부품을 혼자 설명하고 전개하기」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=17#slides"],
    ["응용 · 15주 유인물 「접으면 만나는 두 변 찾기」(다른 사례: 상자 X)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w15.html"],
    ["응용 · 17주 유인물 「새 부품을 혼자 설명하고 펼치기」(다른 사례: 정삼각기둥 한 변 30)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w17.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["각이 늘어나면 원기둥에 가까워진다",[["응용 · 15주 모듈 설명 「각기둥 전개도 — 펼친 순서와 모서리 짝」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=15#slides"],
    ["응용 · 17주 모듈 설명 「새 부품을 혼자 설명하고 전개하기」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=17#slides"],
    ["응용 · 15주 유인물 「접으면 만나는 두 변 찾기」(다른 사례: 상자 X)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w15.html"],
    ["응용 · 17주 유인물 「새 부품을 혼자 설명하고 펼치기」(다른 사례: 정삼각기둥 한 변 30)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w17.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["원기둥 — 펼치면 직사각형",[["응용 · 15주 모듈 설명 「각기둥 전개도 — 펼친 순서와 모서리 짝」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=15#slides"],
    ["응용 · 17주 모듈 설명 「새 부품을 혼자 설명하고 전개하기」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=17#slides"],
    ["응용 · 15주 유인물 「접으면 만나는 두 변 찾기」(다른 사례: 상자 X)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w15.html"],
    ["응용 · 17주 유인물 「새 부품을 혼자 설명하고 펼치기」(다른 사례: 정삼각기둥 한 변 30)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w17.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["원기둥을 실제로 그리는 순서",[["응용 · 15주 모듈 설명 「각기둥 전개도 — 펼친 순서와 모서리 짝」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=15#slides"],
    ["응용 · 17주 모듈 설명 「새 부품을 혼자 설명하고 전개하기」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=17#slides"],
    ["응용 · 15주 유인물 「접으면 만나는 두 변 찾기」(다른 사례: 상자 X)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w15.html"],
    ["응용 · 17주 유인물 「새 부품을 혼자 설명하고 펼치기」(다른 사례: 정삼각기둥 한 변 30)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w17.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["경사로 잘린 원기둥도 같은 방법",[["응용 · 15주 모듈 설명 「각기둥 전개도 — 펼친 순서와 모서리 짝」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=15#slides"],
    ["응용 · 17주 모듈 설명 「새 부품을 혼자 설명하고 전개하기」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=17#slides"],
    ["응용 · 15주 유인물 「접으면 만나는 두 변 찾기」(다른 사례: 상자 X)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w15.html"],
    ["응용 · 17주 유인물 「새 부품을 혼자 설명하고 펼치기」(다른 사례: 정삼각기둥 한 변 30)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w17.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["뿔 — 모선이 한 점에 모인다",[["응용 · 16주 모듈 설명 「접히는 후보와 겹치는 후보」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=16#slides"],
    ["응용 · 16주 유인물 「겹치는 면을 찾아 전개도 고치기」(다른 사례: 상자 50×30×20)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w16.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["모선 ℓ 이 부채꼴의 반지름",[["응용 · 16주 모듈 설명 「접히는 후보와 겹치는 후보」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=16#slides"],
    ["응용 · 16주 유인물 「겹치는 면을 찾아 전개도 고치기」(다른 사례: 상자 50×30×20)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w16.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["부채꼴 중심각 = 360° × r / ℓ",[["응용 · 16주 모듈 설명 「접히는 후보와 겹치는 후보」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=16#slides"],
    ["응용 · 16주 유인물 「겹치는 면을 찾아 전개도 고치기」(다른 사례: 상자 50×30×20)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w16.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["r · h · ℓ 을 섞지 않기",[["응용 · 16주 모듈 설명 「접히는 후보와 겹치는 후보」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=16#slides"],
    ["응용 · 16주 유인물 「겹치는 면을 찾아 전개도 고치기」(다른 사례: 상자 50×30×20)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w16.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["각뿔은 삼각형, 원뿔은 부채꼴",[["응용 · 16주 모듈 설명 「접히는 후보와 겹치는 후보」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=16#slides"],
    ["응용 · 16주 유인물 「겹치는 면을 찾아 전개도 고치기」(다른 사례: 상자 50×30×20)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w16.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["평행선법도 방사선법도 안 될 때",[["응용 · 16주 모듈 설명 「접히는 후보와 겹치는 후보」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=16#slides"],
    ["응용 · 16주 유인물 「겹치는 면을 찾아 전개도 고치기」(다른 사례: 상자 50×30×20)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w16.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["삼각형으로 쪼개는 이유",[["응용 · 16주 모듈 설명 「접히는 후보와 겹치는 후보」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=16#slides"],
    ["응용 · 16주 유인물 「겹치는 면을 찾아 전개도 고치기」(다른 사례: 상자 50×30×20)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w16.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["실제 길이를 구해서 쓴다",[["응용 · 16주 모듈 설명 「접히는 후보와 겹치는 후보」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=16#slides"],
    ["응용 · 16주 유인물 「겹치는 면을 찾아 전개도 고치기」(다른 사례: 상자 50×30×20)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w16.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["깔때기 · 경사 절단에 쓰인다",[["응용 · 16주 모듈 설명 「접히는 후보와 겹치는 후보」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=16#slides"],
    ["응용 · 16주 유인물 「겹치는 면을 찾아 전개도 고치기」(다른 사례: 상자 50×30×20)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w16.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["한 줄로 가르기",[["응용 · 17주 모듈 설명 「새 부품을 혼자 설명하고 전개하기」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=17#slides"],
    ["응용 · 17주 유인물 「새 부품을 혼자 설명하고 펼치기」(다른 사례: 정삼각기둥 한 변 30)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w17.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]],
    ["검산은 접어 보는 것",[["응용 · 접으면 만날 두 변 — 정육면체 짝 선택과 A4","index.html?pair=1"],["응용 · 17주 모듈 설명 「새 부품을 혼자 설명하고 전개하기」","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html?w=17#slides"],
    ["응용 · 17주 유인물 「새 부품을 혼자 설명하고 펼치기」(다른 사례: 정삼각기둥 한 변 30)","https://hongyul67-cpu.github.io/basic-construction-master/handout/w17.html"],
    ["보충 · 쉬운 단계 「등각 그림과 변의 짝」","https://hongyul67-cpu.github.io/basic-construction-master/handout/m4-plus.html"],
    ["응용 · 오려 접는 전개도(배율 100% 인쇄)","https://hongyul67-cpu.github.io/basic-construction-master/handout/net-cut.html"],
    ["응용 · 실습 과제 · 용도에 맞는 특수 투상과 전개도 고르기","https://hongyul67-cpu.github.io/teuksu-tusang-master/special-net.html#assignment"],
    ["작도와 투상 전체 장 순서 · 8벌 180장","https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html"]]]];
  L.forEach(function (s, i) {
    var row = ROWS[i];
    var title = String(s.t || '').replace(/<[^>]+>/g, '').replace(/\{\{([^}]*)\}\}/g, '$1').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ').trim();
    if (!row || row[0] !== title) {           /* 원고의 장이 바뀌면 엉뚱한 자료를 붙이지 않는다 */
      if (W.console) console.warn('slide-materials: ' + (i + 1) + '장 제목 확인 필요 — ' + title);
      return;
    }
    s.materialId = 'nt-' + (i + 1);
    s.materials = row[1].map(function (m) { return { label: m[0], url: m[1] }; });
  });

  /* 과목 홈의 선생님 입구 옆에 작도와 투상 전체 장 순서를 둔다 */
  function entry() {
    var b = document.getElementById('openBoard') || document.getElementById('openBoardBtn') ||
      document.querySelector('[onclick="openBoard()"]');
    if (!b || document.getElementById('proj-order')) return b;
    var a = document.createElement('a');
    a.id = 'proj-order'; a.href = 'https://hongyul67-cpu.github.io/basic-construction-master/slide-order.html';
    a.textContent = '작도와 투상 전체 장 순서 · 장별 PC·A4 활동지';
    a.style.cssText = 'display:inline-block;margin:6px 10px;font-weight:700;color:inherit;text-decoration:underline;text-underline-offset:3px';
    b.insertAdjacentElement('afterend', a);
    return b;
  }
  /* 공용 활동지는 장 그림의 HTML을 복사한다. canvas 로 그린 그림은 빈 칸이 되므로
     화면에 그려진 같은 그림을 이미지로 옮긴다(PC 활동지와 A4 인쇄 모두 같은 그림). */
  function copyCanvas() {
    var dlg = document.getElementById('bp-sheet'), host = document.getElementById('bp-in');
    var fig = dlg && dlg.querySelector('.sheet-source-figure');
    if (!fig || !host) return;
    var src = host.querySelectorAll('.bp-fig canvas');
    fig.querySelectorAll('canvas').forEach(function (cv, k) {
      var img = document.createElement('img');
      img.setAttribute('data-cv', k); img.alt = (cv.parentNode && cv.parentNode.textContent.trim()) || '장 그림';
      cv.replaceWith(img);
    });
    fig.querySelectorAll('img[data-cv]').forEach(function (img) {
      var cv = src[Number(img.getAttribute('data-cv'))];
      if (!cv || !cv.width) return;
      try {
        var data = cv.toDataURL('image/png');
        if (img.src !== data) img.src = data;
        img.style.cssText = 'display:block;max-width:100%;height:auto;width:' + Math.round(cv.getBoundingClientRect().width || cv.width) + 'px';
      } catch (e) { /* 다른 출처 그림은 옮기지 않는다 */ }
    });
  }
  var sheetWatch = new MutationObserver(function () {
    if (!document.getElementById('bp-sheet')) return;
    copyCanvas(); setTimeout(copyCanvas, 120); setTimeout(copyCanvas, 600);
  });
  function watchSheet() { sheetWatch.observe(document.body, {childList: true, subtree: true}); }
  if (document.body) watchSheet(); else document.addEventListener('DOMContentLoaded', watchSheet);

  /* 장 주소로 들어오면 수업 슬라이드를 바로 연다 */
  var q = new URLSearchParams(location.search), tries = 0;
  function boot() {
    var b = entry();
    if (!(q.has('bp-slide') || q.has('bp-sheet'))) return;
    if (!W.BoardPro) { if (++tries < 40) setTimeout(boot, 150); return; }
    if (b && typeof b.click === 'function') b.click();
    else if (typeof W.openBoard === 'function') W.openBoard();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})(window);
