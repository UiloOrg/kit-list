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

test('list：点击选择、禁用项、键盘激活与受控 activeKey', async ({ page }, testInfo) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.goto('/');
  await expect(page.locator('#app > *')).not.toHaveCount(0);

  const coverage = page.locator('#list-coverage');
  const rows = coverage.locator('.u-list__item');
  await expect(rows).toHaveCount(4);
  const events = coverage.locator('#list-events');

  await rows.nth(1).click();
  await expect(events).toContainText('active:b');
  await expect(events).toContainText('select:b');
  await coverage.locator('#list-set-active').click();
  await expect(rows.nth(1)).toHaveClass(/is-active/);
  await rows.nth(0).click();
  await expect(events).toContainText('active:a');
  await expect(events).toContainText('select:a');
  await rows.nth(2).click();
  await rows.nth(3).dispatchEvent('keydown', { key: 'Enter' });
  await rows.nth(2).dispatchEvent('keydown', { key: 'Enter' });
  await expect(events).not.toContainText('select:c');
  await captureStep(page, testInfo, '05-click-select', { selector: '#list-coverage' });

  await rows.nth(0).focus();
  await page.keyboard.press('Enter');
  await expect(events).toContainText('select:a');
  await page.keyboard.press('Space');
  await expect(events).toContainText('select:a');
  await captureStep(page, testInfo, '06-keyboard', { selector: '#list-coverage' });

  const headerFooter = page.locator('#header-footer');
  await headerFooter.locator('.u-list__item').nth(0).click();
  await expect(headerFooter.locator('.u-list__item').nth(0)).toHaveClass(/is-active/);
  await captureStep(page, testInfo, '07-uncontrolled-active', { selector: '#header-footer' });

  const active = page.locator('#active');
  await active.locator('.u-list__item').nth(1).press('Enter');
  await expect(active.locator('.demo-hint')).toContainText('成员');
  await captureStep(page, testInfo, '08-example-keyboard', { selector: '#active' });

  expect(errors).toEqual([]);
});
