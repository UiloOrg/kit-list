import { expect, test } from '@playwright/test';
import { captureStep } from '@uilo/test-utils/playwright';

test('list：基础、激活、头尾与状态', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');

  await expect(page.locator('#app .u-list__item')).toHaveCount(4);
  await expect(page.locator('#app .u-list__item').nth(3)).toHaveClass(/is-disabled/);
  await captureStep(page, testInfo, '01-entry');

  const active = page.locator('#active');
  await expect(active.locator('.demo-hint')).toContainText('概览');
  await active.locator('.u-list__item').nth(1).click();
  await expect(active.locator('.demo-hint')).toContainText('成员');
  await expect(active.locator('.u-list__item').nth(1)).toHaveClass(/is-active/);
  await captureStep(page, testInfo, '02-active');

  const headerFooter = page.locator('#header-footer');
  await expect(headerFooter.locator('.u-list__header')).toHaveText('快捷入口');
  await expect(headerFooter.locator('.u-list__footer')).toContainText('共 3 项');
  await captureStep(page, testInfo, '03-header-footer');

  const states = page.locator('#states');
  await expect(states.locator('.u-list__skeleton')).toHaveCount(3);
  await expect(states.locator('.u-list__status')).toHaveText('加载中…');
  await expect(states.locator('.demo-empty')).toContainText('还没有列表项');
  await captureStep(page, testInfo, '04-states');

  expect(errors).toEqual([]);
});
