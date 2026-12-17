import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_SKIP_LABEL,
  hasSkipLabel,
  hasTargetLinkValue,
  normalizeLinkValue,
  resolveSkipLabel,
} from './skip-label.ts';

test('라벨이 있으면 true', () => {
  assert.equal(hasSkipLabel(['a', 'hmg-sync-skip'], DEFAULT_SKIP_LABEL), true);
});

test('라벨이 없으면 false', () => {
  assert.equal(hasSkipLabel(['a', 'b'], DEFAULT_SKIP_LABEL), false);
  assert.equal(hasSkipLabel([], DEFAULT_SKIP_LABEL), false);
});

test('대소문자 무시', () => {
  assert.equal(hasSkipLabel(['HMG-Sync-Skip'], DEFAULT_SKIP_LABEL), true);
  assert.equal(hasSkipLabel(['hmg-sync-skip'], 'HMG-SYNC-SKIP'), true);
});

test('labels 필드가 없거나 배열이 아니면 false', () => {
  assert.equal(hasSkipLabel(undefined, DEFAULT_SKIP_LABEL), false);
  assert.equal(hasSkipLabel(null, DEFAULT_SKIP_LABEL), false);
  assert.equal(hasSkipLabel('hmg-sync-skip', DEFAULT_SKIP_LABEL), false);
});

test('부분 일치는 제외하지 않음', () => {
  assert.equal(hasSkipLabel(['hmg-sync-skip-x'], DEFAULT_SKIP_LABEL), false);
});

test('설정값: 미설정·공백이면 기본값, 설정 시 그 값', () => {
  assert.equal(resolveSkipLabel(undefined), DEFAULT_SKIP_LABEL);
  assert.equal(resolveSkipLabel('  '), DEFAULT_SKIP_LABEL);
  assert.equal(resolveSkipLabel(' my-skip '), 'my-skip');
});

test('라벨 있고 링크 없음 → 제외', () => {
  assert.equal(hasSkipLabel(['hmg-sync-skip'], DEFAULT_SKIP_LABEL), true);
});

test('라벨 있고 링크 있음 → 링크와 무관하게 제외', () => {
  const linked = hasTargetLinkValue('https://jira.example/browse/HMG-5', 'HMG');
  assert.equal(linked, true);
  assert.equal(hasSkipLabel(['x', 'hmg-sync-skip'], DEFAULT_SKIP_LABEL), true);
});

test('라벨 없음 → 제외 안 함 (링크 유무 무관, 라벨 제거 시 재개)', () => {
  assert.equal(hasSkipLabel(['x'], DEFAULT_SKIP_LABEL), false);
  assert.equal(hasSkipLabel([], DEFAULT_SKIP_LABEL), false);
});

test('link 값 정규화: 문자열·배열·{ value }·그 외', () => {
  assert.equal(normalizeLinkValue(' https://x/browse/HMG-1 '), 'https://x/browse/HMG-1');
  assert.equal(normalizeLinkValue(['HMG-2']), 'HMG-2');
  assert.equal(normalizeLinkValue({ value: 'HMG-3' }), 'HMG-3');
  assert.equal(normalizeLinkValue(undefined), '');
  assert.equal(normalizeLinkValue([]), '');
});

test('에픽: 라벨 있고 HMG 링크 없음 → 링크 없음으로 판정 (신규 생성 안 함)', () => {
  assert.equal(hasSkipLabel(['hmg-sync-skip'], DEFAULT_SKIP_LABEL), true);
  assert.equal(hasTargetLinkValue('', 'HMG'), false);
});

test('에픽: 라벨 있고 HMG 링크 있음 → 링크는 인식 (Epic Link 해석만, HMG 에픽 쓰기 없음)', () => {
  const link = 'https://jira.example/browse/HMG-77';
  assert.equal(hasSkipLabel(['hmg-sync-skip'], DEFAULT_SKIP_LABEL), true);
  assert.equal(hasTargetLinkValue(link, 'HMG'), true);
  assert.equal(hasTargetLinkValue({ value: link }, 'HMG'), true);
});

test('에픽: 다른 프로젝트 키 링크는 HMG 링크로 보지 않음', () => {
  assert.equal(hasTargetLinkValue('https://x/browse/ABC-1', 'HMG'), false);
});

test('자식 티켓 판정은 부모 라벨과 무관 (자신의 라벨만 본다)', () => {
  assert.equal(hasSkipLabel([], DEFAULT_SKIP_LABEL), false);
});

test('프로젝트 키는 경계까지 일치해야 링크로 인식', () => {
  assert.equal(hasTargetLinkValue('https://x/browse/OTHERHMG-1', 'HMG'), false);
  assert.equal(hasTargetLinkValue('HMG-1', 'HMG'), true);
});
